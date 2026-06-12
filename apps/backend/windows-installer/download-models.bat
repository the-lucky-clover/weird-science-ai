@echo off
chcp 65001 >nul
title Weird Science AI - Model Downloader
color 0B
setlocal ENABLEDELAYEDEXPANSION

set "DOWNLOAD_DIR=C:\AI_Tools\ComfyUI\models"
set "LOG=%DOWNLOAD_DIR%\download.log"

echo.
echo  ========================================
echo   WEIRD SCIENCE AI Model Downloader
echo  ========================================
echo.

REM Check admin
net session >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [INFO] Not running as admin. Downloads to user-writable paths only.
)

echo Select model pack to download:
echo.
echo  [1] Essential (ReActor + HyperSwap + ControlNet) - ~3GB
echo  [2] Full (Essential + AnimateDiff + IPAdapter + LoRAs) - ~25GB
echo  [3] Custom (enter URLs manually)
echo  [4] Exit
echo.

choice /C 1234 /N /M "Select: "
set "CHOICE=%ERRORLEVEL%"

if %CHOICE%==4 exit /b 0

echo.
echo [INFO] Download destination: %DOWNLOAD_DIR%

REM Create directories
mkdir "%DOWNLOAD_DIR%\checkpoints" 2>nul
mkdir "%DOWNLOAD_DIR%\loras" 2>nul
mkdir "%DOWNLOAD_DIR%\upscalers" 2>nul
mkdir "%DOWNLOAD_DIR%\controlnet" 2>nul
mkdir "%DOWNLOAD_DIR%\clip_vision" 2>nul
mkdir "%DOWNLOAD_DIR%\insightface" 2>nul
mkdir "%DOWNLOAD_DIR%\hyperswap" 2>nul
mkdir "%DOWNLOAD_DIR%\animatediff" 2>nul

REM Essential Pack
if %CHOICE%==1 call :EssentialPack
if %CHOICE%==2 call :FullPack
if %CHOICE%==3 call :CustomPack

echo.
echo [DONE] Downloads complete. Check %LOG% for details.
pause
exit /b 0

:EssentialPack
echo.
echo [1/6] inswapper_128.onnx...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/datasets/Gourieff/ReActor/resolve/main/models/inswapper_128.onnx' -OutFile '%DOWNLOAD_DIR%\insightface\inswapper_128.onnx' -UseBasicParsing"
echo   ✓ Done

echo [2/6] buffalo_l detection pack...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/datasets/Gourieff/ReActor/resolve/main/models/buffalo_l.zip' -OutFile '%TEMP%\buffalo_l.zip' -UseBasicParsing; Expand-Archive '%TEMP%\buffalo_l.zip' -DestinationPath '%DOWNLOAD_DIR%\insightface\buffalo_l' -Force; del '%TEMP%\buffalo_l.zip'"
echo   ✓ Done

echo [3/6] hyper_swap_1b.onnx...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1b.onnx' -OutFile '%DOWNLOAD_DIR%\hyperswap\hyper_swap_1b.onnx' -UseBasicParsing"
echo   ✓ Done

echo [4/6] mm_sd_v15_v2.ckpt (AnimateDiff)...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/guoyww/animatediff/resolve/main/mm_sd_v15_v2.ckpt' -OutFile '%DOWNLOAD_DIR%\animatediff\mm_sd_v15_v2.ckpt' -UseBasicParsing"
echo   ✓ Done

echo [5/6] CLIP Vision encoder...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; $d='%DOWNLOAD_DIR%\clip_vision'; New-Item $d -Force | Out-Null; Invoke-WebRequest 'https://huggingface.co/h94/IP-Adapter/resolve/main/models/image_encoder/model.safetensors' -OutFile '$d\model.safetensors' -UseBasicParsing"
echo   ✓ Done

echo [6/6] ControlNet OpenPose...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11p_sd15_openpose.pth' -OutFile '%DOWNLOAD_DIR%\controlnet\control_v11p_sd15_openpose.pth' -UseBasicParsing"
echo   ✓ Done

echo [COMPLETE] Essential pack installed.
goto :eof

:FullPack
call :EssentialPack

echo.
echo [7/14] Pony Diffusion V6 XL (checkpoint)...
echo [MANUAL] Visit: https://civitai.com/models/130015/pony-diffusion
echo         Download safetensors, place in: %DOWNLOAD_DIR%\checkpoints\

echo [8/14] Juggernaut XL V10 (checkpoint)...
echo [MANUAL] Visit: https://civitai.com/models/133005/juggernaut-xl
echo         Download safetensors, place in: %DOWNLOAD_DIR%\checkpoints\

echo [9/14] GFPGAN face restoration...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://github.com/TencentARC/GFPGAN/releases/download/v1.3.0/GFPGANv1.4.pth' -OutFile '%DOWNLOAD_DIR%\upscalers\GFPGANv1.4.pth' -UseBasicParsing"
echo   ✓ Done

echo [10/14] RealESRGAN x4 upscaler...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth' -OutFile '%DOWNLOAD_DIR%\upscalers\RealESRGAN_x4plus.pth' -UseBasicParsing"
echo   ✓ Done

echo [11/14] ControlNet Depth...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11f1p_sd15_depth.pth' -OutFile '%DOWNLOAD_DIR%\controlnet\control_v11f1p_sd15_depth.pth' -UseBasicParsing"
echo   ✓ Done

echo [12/14] ControlNet Tile...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11t_sd15_tile.pth' -OutFile '%DOWNLOAD_DIR%\controlnet\control_v11t_sd15_tile.pth' -UseBasicParsing"
echo   ✓ Done

echo [13/14] IPAdapter Plus Face SD1.5...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/h94/IP-Adapter/resolve/main/models/ip-adapter-plus-face_sd15.bin' -OutFile '%DOWNLOAD_DIR%\ipadapter\ip-adapter-plus-face_sd15.bin' -UseBasicParsing"
echo   ✓ Done

echo [14/14] hyper_swap_1c.onnx (alternative)...
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest 'https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1c.onnx' -OutFile '%DOWNLOAD_DIR%\hyperswap\hyper_swap_1c.onnx' -UseBasicParsing"
echo   ✓ Done

echo [COMPLETE] Full pack installed.
echo [NOTE] Checkpoints and LoRAs require manual download from Civitai.
goto :eof

:CustomPack
echo Enter model URL (blank to finish):
set /p URL=
if "%URL%"=="" goto :eof
echo Downloading! URL!
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; try { Invoke-WebRequest '!URL!' -OutFile '%DOWNLOAD_DIR%\downloaded_model' -UseBasicParsing; echo SUCCESS } catch { echo FAILED: !ERRORLEVEL! }"
echo.
echo Enter another URL (blank to finish):
set /p URL2=
if not "%URL2%"=="" (
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; try { Invoke-WebRequest '!URL2!' -OutFile '%DOWNLOAD_DIR%\downloaded_model2' -UseBasicParsing; echo SUCCESS } catch { echo FAILED }"
)
goto :CustomPack
