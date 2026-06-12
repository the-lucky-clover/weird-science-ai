@echo off
SETLOCAL ENABLEDELAYEDEXPANSION
chcp 65001 >nul
title Weird Science AI Installer
color 0A

echo.
echo  ========================================
echo   WEIRD SCIENCE AI ^| Windows Installer
echo  ========================================
echo.

REM Check Administrator
net session >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Run as Administrator. Right-click ^> Run as administrator
    pause
    exit /b 1
)

REM Install location prompt
set "INSTALL_DIR=C:\AI_Tools\WeirdScienceAgent"
if exist "%INSTALL_DIR%" (
    echo [WARN] Installation directory exists: %INSTALL_DIR%
    set /p OVERWRITE="Overwrite? (y/N): "
    if /I not "!OVERWRITE!"=="y" (
        echo Aborted.
        pause
        exit /b 1
    )
)

echo [1/6] Creating directories...
mkdir "%INSTALL_DIR%" 2>nul
mkdir "%INSTALL_DIR%\config" 2>nul
mkdir "%INSTALL_DIR%\workflows" 2>nul
mkdir "%INSTALL_DIR%\logs" 2>nul

echo [2/6] Copying executable...
if exist "%~dp0dist\weird-science.exe" (
    copy "%~dp0dist\weird-science.exe" "%INSTALL_DIR%\weird-science.exe" >nul
    echo   → weird-science.exe
) else (
    echo [ERROR] weird-science.exe not found in dist/
    echo        Build with: npm run build:win
    pause
    exit /b 1
)

echo [3/6] Installing config...
if exist "%~dp0config\default-paths.json" (
    copy "%~dp0config\default-paths.json" "%INSTALL_DIR%\config\default-paths.json" >nul
) else (
    echo {"comfyUiRoot":"C:\\AI_Tools\\ComfyUI","pythonExe":"C:\\AI_Tools\\ComfyUI\\python_embeded\\python.exe","comfyMainPy":"C:\\AI_Tools\\ComfyUI\\ComfyUI\\main.py","modelsCheckpoints":"C:\\AI_Tools\\ComfyUI\\models\\checkpoints","modelsLoras":"C:\\AI_Tools\\ComfyUI\\models\\loras","modelsUpscalers":"C:\\AI_Tools\\ComfyUI\\models\\upscalers","modelsControlNet":"C:\\AI_Tools\\ComfyUI\\models\\controlnet","modelsClipVision":"C:\\AI_Tools\\ComfyUI\\models\\clip_vision","modelsInsightFace":"C:\\AI_Tools\\ComfyUI\\models\\insightface","modelsHyperSwap":"C:\\AI_Tools\\ComfyUI\\models\\hyperswap","modelsAnimateDiff":"C:\\AI_Tools\\ComfyUI\\models\\animatediff","modelsEmbeddings":"C:\\AI_Tools\\ComfyUI\\models\\embeddings","outputDir":"C:\\AI_Tools\\ComfyUI\\output","tempDir":"C:\\AI_Tools\\ComfyUI\\temp"} > "%INSTALL_DIR%\config\default-paths.json"
)
echo   → config\default-paths.json

echo [4/6] Copying workflows...
if exist "%~dp0workflows\reactor-photo-swap.json" copy "%~dp0workflows\*.json" "%INSTALL_DIR%\workflows\" >nul
echo   → workflows\ (2 workflows included)

echo [5/6] Creating shortcuts...
set "DESKTOP=%USERPROFILE%\Desktop"
set "STARTMENU=%APPDATA%\Microsoft\Windows\Start Menu\Programs"

powershell -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%DESKTOP%\Weird Science.lnk'); $s.TargetPath = '%INSTALL_DIR%\weird-science.exe'; $s.WorkingDirectory = '%INSTALL_DIR%'; $s.Save()"
powershell -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%STARTMENU%\Weird Science.lnk'); $s.TargetPath = '%INSTALL_DIR%\weird-science.exe'; $s.WorkingDirectory = '%INSTALL_DIR%'; $s.Save()"
echo   → Desktop shortcut
echo   → Start Menu shortcut

echo [6/6] Firewall rule (optional, for LAN access)...
netsh advfirewall firewall add rule name="Weird Science AI" dir=in action=allow protocol=TCP localport=4000 profile=private description="Weird Science AI Backend" >nul 2>&1
echo   → Port 4000 open for local network

echo.
echo  ========================================
echo   Installation Complete!
echo  ========================================
echo.
echo   Install dir: %INSTALL_DIR%
echo   Shortcuts: Desktop + Start Menu
echo.
echo   First run:
echo   1. Double-click "Weird Science" on Desktop
echo   2. Terminal shows: "backend running on :4000"
echo   3. In browser: http://localhost:3000/settings
echo   4. Edit paths if your ComfyUI is elsewhere
echo   5. Test connection from frontend
echo.
pause
