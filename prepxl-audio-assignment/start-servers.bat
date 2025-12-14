@echo off
REM Start Backend Server
echo Starting Spring Boot Backend on port 8080...
cd /d "C:\Users\dell\Desktop\internship\prepxl-audio-assignment\backend"
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot
set GEMINI_API_KEY=your-gemini-api-key-here
start "Spring Boot Server" "C:\Users\dell\.maven\maven-3.9.11\bin\mvn.cmd" spring-boot:run

REM Wait a bit for backend to start
timeout /t 5

REM Start Frontend Server
echo Starting Frontend Dev Server on port 5173...
cd /d "C:\Users\dell\Desktop\internship\prepxl-audio-assignment\frontend"
start "Frontend Server" cmd /k "C:\Program Files\nodejs\npm run dev"

REM Display instructions
echo.
echo.
echo ===========================================
echo Both servers are starting...
echo.
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Press any key to close...
pause
