@echo off
chcp 65001 >nul
title Weird Science AI - Update
color 0E

echo.
echo  ========================================
echo   Weird Science AI - Update & Restart
echo  ========================================
echo.

set "INSTALL_DIR=C:\AI_Tools\WeirdScienceAgent"

REM Stop existing
echo [1/4] Stopping existing agent...
call "%INSTALL_DIR%\stop.bat"

REM Backup config
echo [2/4] Backing up config...
if exist "%INSTALL_DIR%\config\default-paths.json" (
    copy "%INSTALL_DIR%\config\default-paths.json" "%TEMP%\ws-config-backup.json" >nul
)

REM Update (in real impl, pull from source or replace EXE)
echo [3/4] Updating executable...
echo [INFO] Place new weird-science.exe in: %INSTALL_DIR%

REM Restore config
echo [4/4] Restoring config...
if exist "%TEMP%\ws-config-backup.json" (
    copy "%TEMP%\ws-config-backup.json" "%INSTALL_DIR%\config\default-paths.json" >nul
    del "%TEMP%\ws-config-backup.json"
)

echo.
echo Update complete. Launch with: launch.bat
pause
