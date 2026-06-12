@echo off
chcp 65001 >nul
title Weird Science AI - Post-Install Verification
color 0E

set "INSTALL_DIR=C:\AI_Tools\WeirdScienceAgent"

echo.
echo  ========================================
echo   Post-Install Verification
echo  ========================================
echo.

set "PASS=0"
set "FAIL=0"

REM Check 1: Agent executable
if exist "%INSTALL_DIR%\weird-science.exe" (
    echo [PASS] weird-science.exe exists
    set /a PASS+=1
) else (
    echo [FAIL] weird-science.exe missing
    set /a FAIL+=1
)

REM Check 2: Config
if exist "%INSTALL_DIR%\config\default-paths.json" (
    echo [PASS] config\default-paths.json exists
    set /a PASS+=1
) else (
    echo [FAIL] config missing
    set /a FAIL+=1
)

REM Check 3: Workflows
if exist "%INSTALL_DIR%\workflows\reactor-photo-swap.json" (
    echo [PASS] photo-swap workflow exists
    set /a PASS+=1
) else (
    echo [FAIL] photo-swap workflow missing
    set /a FAIL+=1
)

REM Check 4: ComfyUI
if exist "C:\AI_Tools\ComfyUI\run_nvidia_gpu.bat" (
    echo [PASS] ComfyUI Portable detected
    set /a PASS+=1
) else (
    echo [FAIL] ComfyUI not found at C:\AI_Tools\ComfyUI
    echo        Edit config\default-paths.json to match your path
    set /a FAIL+=1
)

REM Check 5: Python
if exist "C:\AI_Tools\ComfyUI\python_embeded\python.exe" (
    echo [PASS] Portable Python found
    set /a PASS+=1
) else (
    echo [FAIL] python_embeded\python.exe missing
    set /a FAIL+=1
)

REM Check 6: Models
if exist "C:\AI_Tools\ComfyUI\models\insightface\inswapper_128.onnx" (
    echo [PASS] inswapper_128.onnx found
    set /a PASS+=1
) else (
    echo [FAIL] inswapper_128.onnx missing ^(run download-models.bat^)
    set /a FAIL+=1
)

if exist "C:\AI_Tools\ComfyUI\models\hyperswap\hyper_swap_1b.onnx" (
    echo [PASS] hyper_swap_1b.onnx found
    set /a PASS+=1
) else (
    echo [FAIL] hyper_swap_1b.onnx missing
    set /a FAIL+=1
)

if exist "C:\AI_Tools\ComfyUI\models\animatediff\mm_sd_v15_v2.ckpt" (
    echo [PASS] AnimateDiff motion module found
    set /a PASS+=1
) else (
    echo [FAIL] AnimateDiff model missing
    set /a FAIL+=1
)

REM Check 7: Checkpoints (manual)
if exist "C:\AI_Tools\ComfyUI\models\checkpoints\*.safetensors" (
    echo [PASS] At least one checkpoint found
    set /a PASS+=1
) else (
    echo [WARN] No checkpoints found ^(download from Civitai^)
)

echo.
echo  Results: !PASS! passed, !FAIL! failed
echo.

if !FAIL! GTR 0 (
    echo [ACTION] Fix failures above before generating.
    echo [HELP] Run download-models.bat for core models
    echo [HELP] Download checkpoints from civitai.com manually
) else (
    echo [READY] All checks passed! You can generate.
    echo [NEXT] 1. Launch agent: launch.bat
    echo [NEXT] 2. Open frontend: http://localhost:3000
    echo [NEXT] 3. Go to Settings, enter this PC's IP
    echo [NEXT] 4. Test connection ^> Generate
)

echo.
pause
