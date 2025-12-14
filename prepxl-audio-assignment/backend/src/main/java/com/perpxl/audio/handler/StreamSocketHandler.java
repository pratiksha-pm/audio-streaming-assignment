package com.perpxl.audio.handler;

import com.perpxl.audio.service.TranscriptionService;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketSession;
import org.springframework.web.reactive.socket.WebSocketMessage;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Component
public class StreamSocketHandler implements WebSocketHandler {

    private final TranscriptionService transcriptionService;

    public StreamSocketHandler(TranscriptionService transcriptionService) {
        this.transcriptionService = transcriptionService;
    }

    @Override
    public Mono<Void> handle(WebSocketSession session) {
        // For each incoming message (audio chunk), stream back transcription parts
        Flux<WebSocketMessage> outbound = session.receive()
                .map(msg -> msg.getPayloadAsText())
                .flatMap(audioChunk ->
                        transcriptionService.streamTranscription(audioChunk)
                                .map(session::textMessage)
                );
        return session.send(outbound);
    }
}
