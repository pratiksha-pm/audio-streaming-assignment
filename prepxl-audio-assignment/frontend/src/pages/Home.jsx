import React from "react";
import CircularVisualizer from "../components/CircularVisualizer";

export default function Home() {
  return (
    <div
      style={{
        padding: 18,
        fontFamily: "system-ui, sans-serif",
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 18,
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>AI Audio Visualizer</h1>
          <div style={{ color: "#666" }}>
            Live transcription + low-latency streaming demo
          </div>
        </div>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "1fr", gap: 18 }}>
        <div>
          <CircularVisualizer />
        </div>

        <aside aria-hidden style={{ width: 0 }} />
      </section>
    </div>
  );
}
