export function createWS(onTranscript) {
  const WS_URL = import.meta.env.DEV
    ? "ws://localhost:8080/ws"
    : "wss://YOUR_PROD_HOST/ws";

  let ws = null;
  let backoff = 250;
  let shouldReconnect = true;

  function connect() {
    ws = new WebSocket(WS_URL);
    ws.binaryType = "arraybuffer";

    ws.onopen = () => {
      console.log("WebSocket opened");
      backoff = 250;
    };

    ws.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        onTranscript(data);
      } catch (e) {
        console.warn("Malformed WS message", e);
      }
    };

    ws.onerror = (err) => console.error("WS error", err);

    ws.onclose = (ev) => {
      console.log("WS closed", ev.code, ev.reason);
      if (shouldReconnect) {
        setTimeout(() => {
          backoff = Math.min(5000, backoff * 1.5);
          connect();
        }, backoff);
      }
    };
  }

  connect();

  function sendAudio(ab) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    try {
      ws.send(ab);
      return true;
    } catch (e) {
      console.warn("Send failed", e);
      return false;
    }
  }

  function close() {
    shouldReconnect = false;
    try {
      ws?.close();
    } catch (e) {}
  }

  return {
    sendAudio,
    close,
    get readyState() {
      return ws?.readyState;
    },
  };
}
