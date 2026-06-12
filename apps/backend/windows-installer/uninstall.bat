@echo off
chcp 65001 >nul
title Weird Science AI - Uninstaller
color 0C

echo.
echo  ╠══════════════════════════════════════╣
echo  ║     WEIRD SCIENCE AI Uninstaller     ║
echo  ╚══════════════════════════════════════╝
echo.
echo  This will remove:
echo   - C:\AI_Tools\WeirdScienceAgent\
echo   - Desktop shortcut
echo   - Start Menu shortcut
echo.
echo  This will NOT remove:
echo   - C:\AI_Tools\ComfyUI\ (your GPU pipeline stays)
echo   - Your models, outputs, or datasets
echo.

set /p CONFIRM="Are you sure? (type REMOVE to confirm): "
if /I not "%CONFIRM%"=="REMOVE" (
    echo Aborted.
    pause
    exit /b 1
)

echo.
echo [1/5] Removing agent...
rmdir /S /Q "C:\AI_Tools\WeirdScienceAgent" 2>nul
echo   ✓ Agent removed

echo [2/5] Removing shortcuts...
del "%USERPROFILE%\Desktop\Weird Science.lnk" 2>nul
del "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Weird Science.lnk" 2>nul
echo   ✓ Shortcuts removed

echo [3/5] Removing firewall rule...
netsh advfirewall firewall delete rule name="Weird Science AI" >nul 2>&1
echo   ✓ Firewall rule removed

echo [4/5] Cleaning temp...
del /Q /F "%TEMP%\ws-*" 2>nul
echo   ✓ Temp cleaned

echo [5/5] Removing logs...
echo   ✓ (included in agent removal)

echo.
echo ========================================
echo   Uninstall Complete
echo ========================================
echo.
echo Your ComfyUI, models, and outputs remain intact.
echo To fully remove everything: delete C:\AI_Tools\ComfyUI\ manually.
echo.
pause
