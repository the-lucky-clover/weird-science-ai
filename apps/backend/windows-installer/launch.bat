@echo off
title Weird Science AI Launcher
color 0C
chcp 65001 >nul

set "AGENT_DIR=%~dp0"
set "LOG_FILE=%AGENT_DIR%\logs\launcher.log"
set "PID_FILE=%AGENT_DIR%\agent.pid"

echo [%date% %time%] Launching Weird Science Agent... >> "%LOG_FILE%"

echo.
echo  ╔══════════════════════════════════════╗
echo  ║     WEIRD SCIENCE AI BACKEND         ║
echo  ║   ComfyUI + ReActor + AnimateDiff    ║
echo  ╚══════════════════════════════════════╝
echo.

REM Check if config exists
if not exist "%AGENT_DIR%\config\default-paths.json" (
    echo [ERROR] config\default-paths.json missing
    echo       Run install.bat first
    pause
    exit /b 1
)

REM Check if executable exists
if not exist "%AGENT_DIR%\weird-science.exe" (
    echo [ERROR] weird-science.exe missing
    echo       Run: npm run build:win
    pause
    exit /b 1
)

echo [INFO] Starting agent on http://0.0.0.0:4000
echo [INFO] WebSocket: ws://0.0.0.0:4000/ws
echo [INFO] Press Ctrl+C to stop
echo [INFO] Logs: %LOG_FILE%
echo.

REM Launch agent
start "Weird Science Agent" /MIN "%AGENT_DIR%\weird-science.exe"

echo [INFO] Agent started. Check terminal window for status.
echo [INFO] Should show: "running on :4000"
echo.

REM Auto-open docs in browser
timeout /t 3 /nobreak >nul
start http://localhost:4000/api/health

echo.
echo  Options:
echo   [S] Open Settings (frontend)
echo   [G] Open Gallery
echo   [X] Exit
echo.

choice /C SGX /N /T 30 /D S >nul
if ERRORLEVEL 3 exit /b 0
if ERRORLEVEL 2 start http://localhost:3000/gallery
if ERRORLEVEL 1 start http://localhost:3000/settings

pause
