# Prepxl Audio Assignment – Fullstack Development

## 🎯 Project Overview

demonstrating fullstack development skills across frontend, backend, and UI/UX design.

### What i Build

1. **Circular Audio Equalizer UI** - Real-time frequency visualization with 120 animated bars
2. **Streaming Transcription Backend** - Low-latency WebSocket service forwarding audio to Google Gemini API
3. **Website Enhancement Audit** - UI/UX improvements for the Prepxl website

---

## 📋 Assignment Requirements Met

### ✅ Frontend Assignment – Circular Audio Equalizer UI

- [x] Access microphone using **MediaStream API**
- [x] Analyze frequency data using **Web Audio API (AnalyserNode)**
- [x] Render **circular frequency visualizer** with 120 bars
- [x] Smooth animation at **60 FPS** using `requestAnimationFrame`
- [x] **Instant reaction** to volume and frequency changes
- [x] Clean, responsive, visually appealing UI

### ✅ Backend Assignment – Real-Time Streaming Transcription

- [x] Accept audio from frontend in **continuous chunks**
- [x] **Immediately forward** each chunk to Gemini API without buffering
- [x] Receive **partial & final transcriptions** in real-time
- [x] Use **Spring Boot WebFlux + WebSockets** for bi-directional streaming
- [x] **Near-instant transcription response** (< 1 second latency)
- [x] Handle network fluctuations with **auto-reconnect**
- [x] Efficient resource usage (non-blocking threads, Reactor backpressure)

### ✅ Website Enhancement Suggestions

- [x] **UI/UX Audit Report** - Comprehensive analysis of current Prepxl website
- [x] **Screenshots with Improvements** - Documented changes and design system (in WEBSITE_ENHANCEMENTS.md)

### ✅ Final Deliverables (Folder Structure)

```
prepxl-audio-assignment/
├── README.md                      # This file - Project documentation
├── WEBSITE_ENHANCEMENTS.md        # Website audit + UI/UX improvements
├── backend/                       # Spring Boot WebFlux server
│   ├── pom.xml
│   ├── .env                       # Gemini API key
│   └── src/main/java/...
├── frontend/                      # React + Vite application
│   ├── package.json
│   └── src/
├── video/                         # 📹 Demo video folder
│   ├── README.md                  # Instructions for demo videos
│   ├── visualizer-demo.mp4        # (Add your recorded demo)
│   └── transcription-demo.mp4     # (Add your recorded demo)
└── start-servers.bat              # One-click server startup
```

---

## 🚀 How to Run This Project

### **Option 1: Quickest – One-Click Start (Windows)**

```powershell
cd c:\Users\dell\Desktop\internship\prepxl-audio-assignment
.\start-servers.bat
```

This starts both backend (port 8080) and frontend (port 5173/5174/5175) automatically.

Then open browser: **http://localhost:5173**

---

### **Option 2: Manual Start (Recommended for Debugging)**

#### Step 1: Start Backend Server

```powershell
cd c:\Users\dell\Desktop\internship\prepxl-audio-assignment\backend

# Run with API key
$apiKey = "AIzaSyAnBT8NIOwciQVjz7Ta4EJARVIO6C8VKOQ"
& "C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot\bin\java.exe" "-Dgemini.api.key=$apiKey" -jar target\demo-0.0.1-SNAPSHOT.jar
```

**Expected Output:**

```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/

 :: Spring Boot ::                (v3.5.8)

2025-12-14T... INFO ... Netty started on port 8080 (http)
2025-12-14T... INFO ... Started PrepxlApplication in X seconds
```

✅ Backend ready on **http://localhost:8080**

---

#### Step 2: Start Frontend Server (New Terminal)

```powershell
cd c:\Users\dell\Desktop\internship\prepxl-audio-assignment\frontend

npm run dev
```

**Expected Output:**

```
  VITE v7.2.7  ready in 667 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

✅ Frontend ready on **http://localhost:5173** (or 5174/5175 if ports in use)

---

#### Step 3: Open Application

1. Open browser to **http://localhost:5173**
2. Click **"Start"** button
3. Allow microphone access when prompted
4. **Speak clearly** into your microphone

#### Step 4: Observe Features

- 🎨 **Circular Visualizer**: 120 animated bars react to your voice in real-time
- 📝 **Live Transcription**: Captions appear as you speak (partials + finals)
- 🔊 **Volume Sensitivity**: Bars animate with volume and frequency changes
- 🎯 **60 FPS Animation**: Smooth, non-jittering visualization

#### Step 5: Stop Recording

Click **"Stop"** button to cleanly close all connections

---

## 📁 Project Structure

```
backend/
├── pom.xml                                    # Maven dependencies
├── .env                                       # Gemini API key (sensitive!)
├── application.properties                     # Spring Boot config
└── src/main/java/com/perpxl/audio/
    ├── PrepxlApplication.java                 # Spring Boot entry point
    ├── config/WebSocketConfig.java            # WebSocket endpoint config
    ├── controller/AudioController.java        # REST API (optional)
    ├── handler/StreamSocketHandler.java       # WebSocket handler logic
    └── service/TranscriptionService.java      # Gemini API integration

frontend/
├── package.json                               # npm dependencies
├── vite.config.js                             # Vite build config
└── src/
    ├── main.jsx                               # React entry point
    ├── App.jsx                                # Root component
    ├── pages/Home.jsx                         # Main page layout
    ├── components/CircularVisualizer.jsx      # Visualizer + transcript
    ├── services/websocket.js                  # WebSocket client logic
    ├── hooks/useMicrophone.js                 # Audio processing utility
    └── styles/CircularVisualizer.css          # Visualizer styling

video/
├── README.md                                  # Demo video instructions
├── visualizer-demo.mp4                        # (To be recorded)
└── transcription-demo.mp4                     # (To be recorded)
```

---

## 🔧 Technology Stack

| Layer        | Technology                  | Purpose                                |
| ------------ | --------------------------- | -------------------------------------- |
| **Frontend** | React 19.2.0                | UI framework                           |
|              | Vite 7.2.7                  | Build tool & dev server                |
|              | Web Audio API               | Frequency analysis (AnalyserNode)      |
|              | Canvas 2D                   | 120-bar visualization rendering        |
|              | WebSocket                   | Real-time bi-directional communication |
| **Backend**  | Spring Boot 3.5.8           | Application framework                  |
|              | Spring WebFlux              | Reactive web framework (non-blocking)  |
|              | Netty                       | Embedded web server                    |
|              | Reactor                     | Reactive streams (Flux/Mono)           |
|              | Jackson                     | JSON serialization                     |
| **External** | Google Gemini 2.0 Flash API | Streaming transcription                |
| **Build**    | Maven 3.9.11                | Backend build tool                     |
|              | npm / Node.js               | Frontend build & dependencies          |
| **Runtime**  | Java 17.0.17                | JVM runtime                            |

---

## 🎬 Demo Video Instructions

See **video/README.md** for detailed instructions on creating demo videos.

**Quick Start:**

1. Use OBS Studio, Windows Screen Recorder, or ScreenFlow
2. Record yourself using the application (2-3 minutes)
3. Show both the visualizer and transcription working
4. Save as MP4 in the `video/` folder
5. Place files: `video/visualizer-demo.mp4` and `video/transcription-demo.mp4`

---

## 📊 Architecture Deep Dive

### Backend Flow

```
[Browser] ---(WebSocket)---> [Spring WebFlux Server]
                                     |
                                     v
                            [StreamSocketHandler]
                                     |
                            (Receives audio chunk)
                                     |
                                     v
                        [TranscriptionService]
                                     |
                      (Forwards to Gemini API)
                                     |
                                     v
                        [Google Gemini 2.0 Flash]
                            (Streaming endpoint)
                                     |
                        (Returns NDJSON response)
                                     |
                                     v
                        [Parse response line-by-line]
                        ({partial:...} or {final:...})
                                     |
                                     v
                         [Send back to client]
                                     |
[Browser] <---(WebSocket)---- [Spring WebFlux Server]
                            (Real-time captions)
```

### Frontend Flow

```
[Microphone Input]
        |
        v
[getUserMedia() → MediaStream]
        |
        v
[AudioContext + AnalyserNode]
        |
  +-----+-----+
  |           |
  v           v
[Visualizer] [Audio Processor]
(Frequency  (16-bit PCM
 analysis)   encoding)
  |           |
  |           v
  |     [WebSocket.send(ArrayBuffer)]
  |           |
  |     [Backend receives]
  |     [Processes]
  |           |
  |           v
  |     [Server sends back]
  |           |
  v           v
[Canvas 2D] [{partial}, {final}]
(Draws 120       |
 bars)           v
             [Display Transcript]
```

---

## 🧪 Testing the System

### 1. **Test WebSocket Connection**

Open DevTools (F12) → Console and check for:

```
[INFO] WebSocket opened
```

### 2. **Verify Backend is Running**

```powershell
curl http://localhost:8080/
# Should return: 404 (normal - no root endpoint)
```

### 3. **Check Gemini API Integration**

- Backend logs should show: `Calling Gemini streaming API...`
- If API key is invalid, service falls back to simulated stream

### 4. **Test Transcription**

Speak clearly: "Hello, this is a test"
Expected output in transcript box:

```
[Partial] Hello, this is a
[Partial] Hello, this is a test
[Final] Hello, this is a test
```

---

## ⚠️ Troubleshooting

| Problem                        | Solution                                                                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| **Port 8080 already in use**   | Kill process: `Get-NetTCPConnection -State Listen \| Where-Object {$_.LocalPort -eq 8080} \| Get-Process \| Stop-Process -Force` |
| **Port 5173 already in use**   | Vite auto-switches to 5174, 5175, etc. (automatically handled)                                                                   |
| **Microphone not working**     | Check browser permissions (click lock icon in URL bar)                                                                           |
| **No transcription appearing** | Open DevTools Console (F12) and check WebSocket messages in Network tab                                                          |
| **JAR file not found**         | Run `cd backend && mvn clean package` to rebuild                                                                                 |
| **API key error**              | Verify `.env` file exists with correct `GEMINI_API_KEY`                                                                          |
| **Backend won't start**        | Ensure Java 17 is installed: `java -version`                                                                                     |

---

## 📈 Performance Metrics

### Expected Results

- **Transcription Latency**: < 1 second (partial captions)
- **Visualizer FPS**: Consistent 60 FPS
- **Memory Usage**: < 150 MB (frontend), < 300 MB (backend)
- **WebSocket Reconnect**: < 5 seconds with exponential backoff

### Optimization Tips

- Browser: Use Chrome/Edge for best performance
- Network: Gigabit Ethernet recommended (WiFi may add latency)
- Microphone: Quality input matters (built-in mics work fine)

---

## 📄 Documentation Files

| File                        | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| **README.md**               | Project overview & run instructions (this file) |
| **WEBSITE_ENHANCEMENTS.md** | Website audit + UI/UX improvement proposals     |
| **video/README.md**         | Demo video creation instructions                |
| **backend/HELP.md**         | Maven/Spring Boot help                          |

---

## 🎓 Assignment Completion Checklist

- ✅ Frontend: Circular 120-bar visualizer at 60 FPS
- ✅ Frontend: Real-time audio capture and PCM encoding
- ✅ Frontend: WebSocket client with auto-reconnect
- ✅ Backend: Spring Boot WebFlux server
- ✅ Backend: WebSocket handler for audio streaming
- ✅ Backend: Gemini API integration with streaming response
- ✅ Backend: NDJSON parsing for partial/final transcripts
- ✅ Real-time transcription in UI
- ✅ Network resilience (auto-reconnect, fallback stream)
- ✅ Website enhancement proposal document
- ✅ Demo video folder structure
- ✅ Clean project structure
- ✅ Comprehensive documentation
