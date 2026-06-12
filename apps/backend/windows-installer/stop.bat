@echo off
title Weird Science AI - Stop Backend
color 0C
chcp 65001 >nul

set "PID_FILE=C:\AI_Tools\WeirdScienceAgent\agent.pid"

echo Stopping Weird Science Agent...

if exist "%PID_FILE%" (
    for /f "delims=" %%i in ('type "%PID_FILE%"') do set "PID=%%i"
    echo Found PID: !PID!
    taskkill /PID !PID! /F >nul 2>&1
    if !ERRORLEVEL! EQU 0 (
        echo [OK] Agent stopped
    ) else (
        echo [WARN] PID not found, trying process name...
        taskkill /FI "WINDOWTITLE eq Weird Science Agent*" /F >nul 2>&1
    )
) else (
    echo [WARN] No PID file, searching by name...
    for /f "tokens=2" %%i in ('tasklist /FI "IMAGENAME eq weird-science.exe" /FO CSV /NH 2^>nul') do (
        set "PID=%%~i"
        echo Found PID: !PID!
        taskkill /PID !PID! /F >nul 2>&1
    )
)

echo.
pause
