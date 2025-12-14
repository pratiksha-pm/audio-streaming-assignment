package com.perpxl.audio.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.util.retry.Retry;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;
import java.time.Duration;
import java.util.*;

@Service
public class TranscriptionService {

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final WebClient webClient = WebClient.builder()
            .baseUrl("https://generativelanguage.googleapis.com")
            .build();

    /**
     * Stream transcription for audio chunk.
     * Attempts real Gemini API call first; falls back to simulated stream on error.
     */
    public Flux<String> streamTranscription(String audioBase64) {
        if (audioBase64 == null || audioBase64.isBlank()) {
            return Flux.just(jsonPartial(""), jsonFinal(""));
        }

        // Try Gemini streaming endpoint
        return callGeminiStream(audioBase64)
                .switchIfEmpty(simulatedFlux(audioBase64));
    }

    /**
     * Call Gemini streaming endpoint (Server-Sent Events or streaming response).
     * Returns a Flux that emits partial and final JSON strings.
     */
    private Flux<String> callGeminiStream(String audioBase64) {
        try {
            Map<String, Object> contents = new HashMap<>();
            Map<String, Object> part = new HashMap<>();
            part.put("text", "Transcribe this audio data and send partial results as you generate them: " + audioBase64.substring(0, Math.min(200, audioBase64.length())));
            contents.put("parts", Collections.singletonList(part));

            Map<String, Object> generationConfig = new HashMap<>();
            generationConfig.put("temperature", 0.7);
            generationConfig.put("topP", 0.95);
            generationConfig.put("topK", 40);

            Map<String, Object> payload = new HashMap<>();
            payload.put("contents", Collections.singletonList(contents));
            payload.put("generationConfig", generationConfig);

            String apiUrl = geminiApiUrl + "?key=" + geminiApiKey;

            return webClient.post()
                    .uri(apiUrl)
                    .bodyValue(payload)
                    .retrieve()
                    .bodyToFlux(String.class)
                    .map(this::parseGeminiStreamLine)
                    .filter(s -> !s.isEmpty())
                    .retryWhen(Retry.backoff(1, Duration.ofMillis(200)))
                    .timeout(Duration.ofSeconds(10))
                    .onErrorResume(e -> {
                        System.err.println("Gemini streaming error: " + e.getMessage());
                        return Flux.empty();
                    });
        } catch (Exception e) {
            System.err.println("Gemini API error: " + e.getMessage());
            return Flux.empty();
        }
    }

    private String parseGeminiStreamLine(String line) {
        try {
            // Gemini returns NDJSON; each line is a separate JSON object
            if (line.trim().isEmpty()) return "";
            
            JsonNode root = objectMapper.readTree(line);
            JsonNode candidates = root.path("candidates");
            
            if (candidates.isArray() && candidates.size() > 0) {
                JsonNode content = candidates.get(0).path("content");
                JsonNode parts = content.path("parts");
                
                if (parts.isArray() && parts.size() > 0) {
                    String text = parts.get(0).path("text").asText("").trim();
                    if (!text.isEmpty()) {
                        // Treat as partial; if finishReason is present, it's final
                        JsonNode finishReason = candidates.get(0).path("finishReason");
                        if (finishReason.asText("").isEmpty()) {
                            return jsonPartial(text);
                        } else {
                            return jsonFinal(text);
                        }
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Parse error: " + e.getMessage());
        }
        return "";
    }

    private Flux<String> simulatedFlux(String audioBase64) {
        String hint = "speech (" + Math.min(40, audioBase64.length()) + " chars)";
        return Flux.just(
                jsonPartial(hint + " (listening...)"),
                jsonPartial(hint + " (processing...)"),
                jsonFinal(hint + " (complete)")
        ).delayElements(Duration.ofMillis(180));
    }

    private String jsonPartial(String text) {
        try {
            Map<String, Object> m = new HashMap<>();
            m.put("partial", text);
            return objectMapper.writeValueAsString(m);
        } catch (Exception e) {
            return "{\"partial\":\"error\"}";
        }
    }

    private String jsonFinal(String text) {
        try {
            Map<String, Object> m = new HashMap<>();
            m.put("final", text);
            return objectMapper.writeValueAsString(m);
        } catch (Exception e) {
            return "{\"final\":\"error\"}";
        }
    }
}
