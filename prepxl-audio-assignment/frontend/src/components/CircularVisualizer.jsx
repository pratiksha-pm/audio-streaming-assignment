import React, { useRef, useState } from "react";
import { createWS } from "../services/websocket";
import { floatTo16BitPCM } from "../hooks/useMicrophone";

export default function CircularVisualizer() {
  const canvasRef = useRef(null);
  const audioState = useRef({});
  const [running, setRunning] = useState(false);
  const [transcript, setTranscript] = useState("");

  const start = async () => {
    if (running) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext({ latencyHint: "interactive" });
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.85;
      source.connect(analyser);

      const wsClient = createWS((data) => {
        if (data.partial) setTranscript(() => data.partial);
        if (data.final)
          setTranscript((t) => (t ? t + "\n" + data.final : data.final));
      });

      // ScriptProcessor (simple). For production use AudioWorklet.
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      source.connect(processor);
      // Connect processor to a silent gain to avoid playing the mic back
      const silentGain = ctx.createGain();
      silentGain.gain.value = 0;
      processor.connect(silentGain);
      silentGain.connect(ctx.destination);

      processor.onaudioprocess = (ev) => {
        // send audio as 16-bit PCM ArrayBuffer via websocket client
        const input = ev.inputBuffer.getChannelData(0);
        const ab = floatTo16BitPCM(input);
        wsClient.sendAudio(ab);
      };

      audioState.current = {
        stream,
        ctx,
        source,
        analyser,
        processor,
        wsClient,
        silentGain,
      };
      setRunning(true);
      drawLoop();
    } catch (err) {
      console.error("Start error", err);
      alert("Microphone permission required");
    }
  };

  const stop = () => {
    const s = audioState.current;
    if (!s) return;
    s.processor?.disconnect();
    s.source?.disconnect();
    s.stream?.getTracks?.forEach((t) => t.stop());
    s.wsClient?.close();
    s.silentGain?.disconnect();
    s.ctx?.close?.();
    cancelAnimationFrame(s.raf);
    audioState.current = {};
    setRunning(false);
  };

  const drawLoop = () => {
    const s = audioState.current;
    if (!s || !s.analyser || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx2d = canvas.getContext("2d");

    const render = () => {
      const dpr = devicePixelRatio || 1;
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      // Only resize if size changed to avoid layout thrash
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(cx, cy) / 2.2;

      const data = new Uint8Array(s.analyser.frequencyBinCount);
      s.analyser.getByteFrequencyData(data);

      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = "#0b0b0b";
      ctx2d.fillRect(0, 0, w, h);

      const bars = 120;
      const slice = Math.floor(data.length / bars);

      for (let i = 0; i < bars; i++) {
        let sum = 0;
        for (let j = 0; j < slice; j++) sum += data[i * slice + j] || 0;
        const val = sum / slice;
        const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const len = (val / 255) * radius * 1.6;
        const x1 = cx + Math.cos(angle) * radius;
        const y1 = cy + Math.sin(angle) * radius;
        const x2 = cx + Math.cos(angle) * (radius + len);
        const y2 = cy + Math.sin(angle) * (radius + len);

        ctx2d.strokeStyle = `hsl(${(i / bars) * 360} 85% 60%)`;
        ctx2d.lineWidth = Math.max(1, len / 20);
        ctx2d.beginPath();
        ctx2d.moveTo(x1, y1);
        ctx2d.lineTo(x2, y2);
        ctx2d.stroke();
      }

      s.raf = requestAnimationFrame(render);
    };

    s.raf = requestAnimationFrame(render);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={start} disabled={running}>
          Start
        </button>
        <button onClick={stop} disabled={!running}>
          Stop
        </button>
      </div>

      <div
        style={{
          width: "100%",
          height: 380,
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      </div>

      <div
        style={{
          color: "black",
          marginTop: 12,
          background: "#fff",
          padding: 8,
          borderRadius: 8,
        }}
      >
        <strong>Transcript (real-time):</strong>
        <div
          style={{
            whiteSpace: "pre-wrap",
            marginTop: 8,
            maxHeight: 160,
            overflowY: "auto",
          }}
        >
          {transcript || "—"}
        </div>
      </div>
    </div>
  );
}
