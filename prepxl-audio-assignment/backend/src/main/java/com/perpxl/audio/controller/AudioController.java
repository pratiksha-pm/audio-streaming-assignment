package com.perpxl.audio.controller;

import com.perpxl.audio.handler.StreamSocketHandler;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AudioController implements WebSocketHandler {

    private final StreamSocketHandler streamSocketHandler;

    public AudioController(StreamSocketHandler streamSocketHandler) {
        this.streamSocketHandler = streamSocketHandler;
    }

    @PostMapping("/health")
    public String health() {
        return "OK";
    }

    @Override
    public Mono<Void> handle(WebSocketSession session) {
        return streamSocketHandler.handle(session);
    }
}
