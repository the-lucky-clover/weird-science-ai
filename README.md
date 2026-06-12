# Weird Science AI — Windows Native NSFW Video Generation Platform

**Local-only NSFW deepfake video generation from image upload.**
**RTX 3080 optimized. ComfyUI backend. Zero cloud. Zero telemetry.**

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Phase 1: Windows System Prep](#phase-1-windows-system-prep)
3. [Phase 2: Install ComfyUI Portable](#phase-2-install-comfyui-portable)
4. [Phase 3: Install ComfyUI Manager + Custom Nodes](#phase-3-install-comfyui-manager--custom-nodes)
5. [Phase 4: Download Models (with direct links + storage locations)](#phase-4-download-models)
6. [Phase 5: Install Weird Science Backend](#phase-5-install-weird-science-backend)
7. [Phase 6: Configure Paths (in-app settings)](#phase-6-configure-paths)
8. [Phase 7: Launch & Generate](#phase-7-launch--generate)
9. [Model Reference Table](#model-reference-table)
10. [Troubleshooting](#troubleshooting)
11. [OPSEC Guide](#opsec-guide)

---

## System Requirements

| Component | Minimum | Recommended |
|---|---|---|
| GPU | NVIDIA RTX 20xx (8GB VRAM) | **RTX 3080 (10GB VRAM)** |
| RAM | 16GB | 32GB |
| Storage | 100GB free SSD | 200GB NVMe |
| OS | Windows 10 21H2+ | Windows 11 22H2+ |
| Drivers | NVIDIA 525+ | NVIDIA Studio 551+ |
| CUDA | 12.1 | 12.4 |

---

## Phase 1: Windows System Prep

Open **PowerShell as Administrator** and run:

```powershell
# 1. Update Windows
Settings > Windows Update > Install all updates > Reboot

# 2. Install Chocolatey (package manager)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# 3. Install Git
choco install git -y
# Verify: git --version

# 4. Install 7-Zip
choco install 7zip -y

# 5. Install Python 3.11 (ComfyUI portable handles this, but useful for scripts)
choco install python -y

# 6. Install NVIDIA CUDA Toolkit 12.4
# Download manually: https://developer.nvidia.com/cuda-12-4-0-download-archive
# Or via Chocolatey:
choco install cuda -y

# 7. Reboot after driver install
Restart-Computer
```

Verify CUDA:
```powershell
nvcc --version
nvidia-smi
```

---

## Phase 2: Install ComfyUI Portable

```powershell
# 1. Create base directory
New-Item -ItemType Directory -Path "C:\AI_Tools" -Force

# 2. Download ComfyUI Windows Portable (NVIDIA CUDA version)
# Go to: https://github.com/YanWenKun/ComfyUI-Windows-Portable/releases
# Download the latest .7z file (e.g., ComfyUI_windows_portable_nvidia_cu124.7z.001)

# 3. Extract with 7-Zip
7z x ComfyUI_windows_portable_nvidia_cu124.7z.001 -oC:\AI_Tools\ComfyUI

# OR via PowerShell:
Expand-7Zip -Path ".\ComfyUI_windows_portable_nvidia_cu124.7z.001" -DestinationPath "C:\AI_Tools\ComfyUI"

# 4. Verify structure
C:\AI_Tools\ComfyUI\
├── ComfyUI\                    ← Main application
├── python_embeded\             ← Portable Python
├── run_nvidia_gpu.bat          ← Launch script
├── update\                     ← Updater
└── user\                       ← Custom configs
```

```powershell
# 5. Launch ComfyUI (first run = 10-15 min dependency download)
cd C:\AI_Tools\ComfyUI
.\run_nvidia_gpu.bat

# Browser opens at: http://127.0.0.1:8188
# Verify in console: "CUDA available" and your RTX 3080 listed
```

---

## Phase 3: Install ComfyUI Manager + Custom Nodes

**Method A: Via ComfyUI Manager (easiest)**

```powershell
# 1. In ComfyUI browser UI, click "Manager" button (bottom-right)

# 2. Search and install these custom nodes:
#    - ComfyUI-AnimateDiff-Evolved    (for video generation)
#    - ComfyUI-ReActor               (for face swapping)
#    - ComfyUI-IPAdapter-Plus         (for face consistency)
#    - ComfyUI-VideoHelperSuite       (for video frame handling)
#    - ComfyUI-UltimateSDUpscale      (for resolution enhancement)
#    - ComfyUI-ControlNet-Aux        (for pose/edge detection)
#    - ComfyUI-Impact-Pack           (for masking/inpainting)
#    - ComfyUI-Manager               (if not already present)

# 3. Click "Install" for each, then "Restart" ComfyUI
```

**Method B: Manual git clone (fallback if Manager fails)**

```powershell
cd C:\AI_Tools\ComfyUI\ComfyUI\custom_nodes

# ReActor (Gourieff uncensored fork)
git clone https://github.com/Gourieff/ComfyUI-ReActor.git
cd ComfyUI-ReActor
..\..\..\python_embeded\python.exe -m pip install -r requirements.txt
cd ..

# AnimateDiff-Evolved
git clone https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved.git
cd ComfyUI-AnimateDiff-Evolved
..\..\..\python_embeded\python.exe -m pip install -r requirements.txt
cd ..

# IPAdapter-Plus
git clone https://github.com/cubiq/ComfyUI_IPAdapter_Plus.git
cd ComfyUI_IPAdapter_Plus
..\..\..\python_embeded\python.exe -m pip install -r requirements.txt
cd ..

# VideoHelperSuite
git clone https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite.git

# Restart ComfyUI
```

---

## Phase 4: Download Models

### Model Directory Reference

| Model Type | Default Location | Can Change Via Settings? |
|---|---|---|
| Checkpoints (SD/XL base) | `C:\AI_Tools\ComfyUI\models\checkpoints\` | ✅ Yes |
| LoRAs | `C:\AI_Tools\ComfyUI\models\loras\` | ✅ Yes |
| Upscalers | `C:\AI_Tools\ComfyUI\models\upscalers\` | ✅ Yes |
| ControlNet | `C:\AI_Tools\ComfyUI\models\controlnet\` | ✅ Yes |
| CLIP Vision | `C:\AI_Tools\ComfyUI\models\clip_vision\` | ✅ Yes |
| InsightFace | `C:\AI_Tools\ComfyUI\models\insightface\` | ✅ Yes |
| HyperSwap | `C:\AI_Tools\ComfyUI\models\hyperswap\` | ✅ Yes |
| AnimateDiff | `C:\AI_Tools\ComfyUI\models\animatediff\` | ✅ Yes |
| Embeddings | `C:\AI_Tools\ComfyUI\models\embeddings\` | ✅ Yes |

### Download Commands

#### 4A: Core Checkpoints (NSFW-capable base models)

```powershell
# Create directories
$base = "C:\AI_Tools\ComfyUI\models"
New-Item -ItemType Directory -Path "$base\checkpoints","$base\loras","$base\upscalers","$base\controlnet","$base\clip_vision","$base\insightface","$base\hyperswap","$base\animatediff","$base\embeddings" -Force

# === CHECKPOINTS ===

# Pony Diffusion V6 XL (NSFW-capable stylized)
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri "https://civitai.com/api/download/models/130015?type=Model&format=SafeTensor&fp=fp16&size=pruned&filename=pony-diffusion-v6-xl.safetensors" `
  -OutFile "$base\checkpoints\pony-diffusion-v6-xl.safetensors"

# Juggernaut XL V10 (photoreal NSFW)
# Visit https://civitai.com/models/133005/juggernaut-xl
# Download latest V10 version, place in checkpoints folder

# Flux Dev Uncensored (if using Flux nodes)
# Visit https://civitai.com/models/108805/flux-uncensored
# Download and place in checkpoints
```

#### 4B: InsightFace + ReActor Models (face detection + swap)

```powershell
# InsightFace models (buffalo_l detection pack)
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri "https://huggingface.co/datasets/Gourieff/ReActor/resolve/main/models/inswapper_128.onnx" `
  -OutFile "$base\insightface\inswapper_128.onnx"

# buffalo_l (RetinaFace + ArcFace detection)
Invoke-WebRequest -Uri "https://huggingface.co/datasets/Gourieff/ReActor/resolve/main/models/buffalo_l.zip" `
  -OutFile "$base\insightface\buffalo_l.zip"
Expand-Archive "$base\insightface\buffalo_l.zip" -DestinationPath "$base\insightface\buffalo_l" -Force
RemoveItem "$base\insightface\buffalo_l.zip"

# HyperSwap 1B/1C (best NSFW realism)
# Primary: https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1b.onnx
Invoke-WebRequest -Uri "https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1b.onnx" `
  -OutFile "$base\hyperswap\hyper_swap_1b.onnx"

# hyper_swap_1c.onnx (alternative)
Invoke-WebRequest -Uri "https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1c.onnx" `
  -OutFile "$base\hyperswap\hyper_swap_1c.onnx"
```

#### 4C: AnimateDiff Motion Modules (for video generation)

```powershell
# AnimateDiff V1.5 v2 (standard motion)
Invoke-WebRequest -Uri "https://huggingface.co/guoyww/animatediff/resolve/main/mm_sd_v15_v2.ckpt" `
  -OutFile "$base\animatediff\mm_sd_v15_v2.ckpt"

# AnimateDiff V2 (higher quality, needs more VRAM)
# Invoke-WebRequest -Uri "https://huggingface.co/guoyww/animatediff/resolve/main/mm_sd_v2.safetensors" `
#   -OutFile "$base\animatediff\mm_sd_v2.safetensors"

# For RTX 3080 (10GB): stick with V1.5 v2, 48 frames max, 768x512 res
```

#### 4D: IPAdapter Models (face consistency)

```powershell
# IP-Adapter Plus Face (SD 1.5)
Invoke-WebRequest -Uri "https://huggingface.co/h94/IP-Adapter/resolve/main/models/ip-adapter-plus-face_sd15.bin" `
  -OutFile "$base\ipadapter\ip-adapter-plus-face_sd15.bin"

# IP-Adapter Plus Face (SDXL)
# Invoke-WebRequest -Uri "https://huggingface.co/h94/IP-Adapter/resolve/main/models/ip-adapter-plus-face_sdxl.bin" `
#   -OutFile "$base\ipadapter\ip-adapter-plus-face_sdxl.bin"

# CLIP Vision encoder (required for IPAdapter)
New-Item -ItemType Directory -Path "$base\clip_vision" -Force
Invoke-WebRequest -Uri "https://huggingface.co/h94/IP-Adapter/resolve/main/models/image_encoder/model.safetensors" `
  -OutFile "$base\clip_vision\model.safetensors"
```

#### 4E: ControlNet Models

```powershell
# OpenPose (body pose control)
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri "https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11p_sd15_openpose.pth" `
  -OutFile "$base\controlnet\control_v11p_sd15_openpose.pth"

# Depth
Invoke-WebRequest -Uri "https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11f1p_sd15_depth.pth" `
  -OutFile "$base\controlnet\control_v11f1p_sd15_depth.pth"

# Tile (for upscaling/inpainting)
Invoke-WebRequest -Uri "https://huggingface.co/lllyasviel/ControlNet-v1-1/resolve/main/control_v11t_sd15_tile.pth" `
  -OutFile "$base\controlnet\control_v11t_sd15_tile.pth"
```

#### 4F: Upscalers + Face Restoration

```powershell
# RealESRGAN x4 (upscaling)
Invoke-WebRequest -Uri "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth" `
  -OutFile "$base\upscalers\RealESRGAN_x4plus.pth"

# GFPGAN (face restoration)
Invoke-WebRequest -Uri "https://github.com/TencentARC/GFPGAN/releases/download/v1.3.0/GFPGANv1.4.pth" `
  -OutFile "$base\upscalers\GFPGANv1.4.pth"

# CodeFormer (alternative face restoration)
Invoke-WebRequest -Uri "https://github.com/sczhou/CodeFormer/releases/download/v0.1.0/codeformer_v0.1.0.pth" `
  -OutFile "$base\upscalers\codeformer_v0.1.0.pth"
```

#### 4G: Optional LoRAs (NSFW enhancement)

```powershell
# Scan Civitai for "NSFW anatomy" or "explicit detail" LoRAs
# Download .safetensors files → place in:
# C:\AI_Tools\ComfyUI\models\loras\

# Recommended search terms on civitai.com:
# - "NSFW anatomy"
# - "explicit detail"
# - "body detail"
# - "skin texture"
# Size: 10-144MB each
# Start with 2-3 LoRAs, test at weight 0.6-0.8
```

---

## Phase 5: Install Weird Science Backend

```powershell
# 1. Navigate to project
cd C:\dev\weird-science-ai\apps\backend

# 2. Install dependencies
npm install

# 3. Build TypeScript
npm run build

# 4. Install global pkg for Windows EXE bundling
npm install -g pkg

# 5. Build Windows native executable
npm run build:win

# Output: apps/backend/dist/weird-science.exe
# This is your standalone Windows backend agent
```

```powershell
# 6. Move to Windows PC deployment location
# Copy entire apps/backend/dist/ folder to:
# C:\AI_Tools\WeirdScienceAgent\

# Final structure on Windows:
# C:\AI_Tools\WeirdScienceAgent\
# ├── weird-science.exe          ← Main executable
# ├── config\
# │   └── default-paths.json    ← Editable paths
# └── workflows\
#     ├── reactor-photo-swap.json
#     └── reactor-video-deepfake.json
```

---

## Phase 6: Configure Paths

Paths are configurable from **both the app settings UI and the JSON config file**.

### Via App Settings UI

1. Launch Weird Science frontend (macOS/any)
2. Go to **Settings** → **Paths Configuration**
3. Edit any path (ComfyUI root, model folders, output dir)
4. Click **Save** → paths persist via `conf` (localStorage on frontend, config file on backend)

### Via JSON Config File (Windows)

Edit `C:\AI_Tools\WeirdScienceAgent\config\default-paths.json`:

```json
{
  "comfyUiRoot": "C:\\Your\\Custom\\ComfyUI\\Path",
  "pythonExe": "C:\\Your\\Python\\python.exe",
  "comfyMainPy": "C:\\Your\\ComfyUI\\main.py",
  "modelsCheckpoints": "C:\\Your\\Checkpoints",
  "modelsLoras": "C:\\Your\\LoRAs",
  "...": "..."
}
```

### Path Rules

- Use **double backslashes** (`\\`) in JSON
- No trailing backslash
- Paths auto-created if missing
- Changes apply on next launch

---

## Phase 7: Launch & Generate

### Step-by-Step First Run

```powershell
# ON WINDOWS PC (RTX 3080):
# 1. Open PowerShell as Administrator
cd C:\AI_Tools\WeirdScienceAgent
.\weird-science.exe

# Terminal shows:
# 🚀 Weird Science backend running on :4000
# 🔌 WebSocket :4000/ws
# 📊 GPU endpoint: /api/gpu
# 💡 Settings: /api/paths
```

```powershell
# ON MACOS / ANY (Frontend):
cd C:\dev\weird-science-ai\apps\frontend
npm install
npm run dev

# Browser opens at: http://localhost:3000
```

```powershell
# 1. Go to http://localhost:3000/settings
# 2. Enter your Windows PC's local IP (e.g. 192.168.1.105)
# 3. Port: 4000
# 4. Click TEST CONNECTION
# 5. Should show: RTX 3080 + 10GB VRAM + "mid" tier

# 6. Go to http://localhost:3000/generate
# 7. Drop source face image + target media
# 8. Select mode (Photo Swap or Video Deepfake)
# 9. Click INITIATE TRANSFER
# 10. Watch live progress in WebSocket stream
```

---

## Model Reference Table

| Model | Type | Size | Download Source | Storage Path |
|---|---|---|---|---|
| `pony-diffusion-v6-xl` | Checkpoint | ~7GB | Civitai #130015 | `models\checkpoints\` |
| `juggernaut-xl-v10` | Checkpoint | ~7GB | Civitai #133005 | `models\checkpoints\` |
| `inswapper_128.onnx` | Face Swap | ~500MB | HF Gourieff/ReActor | `models\insightface\` |
| `hyper_swap_1b.onnx` | Face Swap | ~700MB | HF facefusion | `models\hyperswap\` |
| `hyper_swap_1c.onnx` | Face Swap | ~350MB | HF facefusion | `models\hyperswap\` |
| `mm_sd_v15_v2.ckpt` | Motion | ~2GB | HF guoyww/animatediff | `models\animatediff\` |
| `ip-adapter-plus-face_sd15.bin` | IPAdapter | ~1GB | HF h94/IP-Adapter | `models\ipadapter\` |
| `model.safetensors` | CLIP Vision | ~500MB | HF h94/IP-Adapter | `models\clip_vision\` |
| `control_v11p_sd15_openpose.pth` | ControlNet | ~1GB | HF lllyasviel/ControlNet | `models\controlnet\` |
| `RealESRGAN_x4plus.pth` | Upscaler | ~17MB | GitHub xinntao | `models\upscalers\` |
| `GFPGANv1.4.pth` | Face Restore | ~350MB | GitHub TencentARC | `models\upscalers\` |

**Total core download: ~20GB**
**With full LoRA pack: ~50GB**

---

## RTX 3080 Optimized Settings

| Setting | Low VRAM (<8GB) | **RTX 3080 (10GB)** | High VRAM (>16GB) |
|---|---|---|---|
| Resolution | 512x512 | **768x512** | 1024x768 |
| Video Frames | 24 | **48** | 96 |
| Batch Size | 1 | **2** | 4 |
| Sampler | Euler | **Euler/DPM++** | DPM++ 2M Karras |
| Steps | 20 | **25** | 30 |
| CFG Scale | 7 | **7** | 8 |
| FP16 | Required | **bf16** | Full FP32 |
| VRAM Mode | `--lowvram` | `--bf16` | `--vram-mode auto` |

### Launch Flags for RTX 3080

```powershell
# In Weird Science Agent, RTX 3080 auto-sets:
--windows-standalone-build --listen 0.0.0.0 --port 8188 --bf16

# Fallback if OOM:
--windows-standalone-build --listen 0.0.0.0 --lowvram --force-fp16
```

---

## Troubleshooting

### ComfyUI won't launch
```powershell
# Check Python works
cd C:\AI_Tools\ComfyUI
.\python_embeded\python.exe --version

# Reinstall dependencies
.\python_embeded\python.exe -m pip install --upgrade torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu124
.\python_embeded\python.exe -m pip install -r requirements.txt
```

### Models not detected
```powershell
# Verify file exists
Test-Path "C:\AI_Tools\ComfyUI\models\checkpoints\pony-diffusion-v6-xl.safetensors"

# Refresh ComfyUI: Click "Refresh" button in Models section
# Restart ComfyUI completely
```

### VRAM OOM during generation
```powershell
# Solution 1: Lower resolution to 512x512
# Solution 2: Enable --lowvram flag
# Solution 3: Close browser tabs, disable Wi-Fi (free RAM)
# Solution 4: Use GGUF quantized models
```

### Backend can't connect to ComfyUI
```powershell
# Verify ComfyUI is running
curl http://127.0.0.1:8188

# Check port conflict
netstat -ano | findstr 8188

# Restart both services
```

---

## OPSEC Guide

| Practice | Implementation |
|---|---|
| No cloud uploads | All processing local on RTX 3080 |
| No telemetry | Zero external calls after model download |
| Encrypted storage | Store bundle on VeraCrypt volume |
| Metadata stripping | Post-process with ExifTool |
| VPN for downloads | Use only for initial model acquisition |
| Air gap | Disconnect from network after setup |
| Randomization | Vary seeds, add noise layers, randomize filenames |
| Fingerprint jitter | Post-process with Topaz / DaVinci Resolve |

```powershell
# Strip metadata from outputs:
# Download ExifTool: https://exiftool.org/
exiftool -all= output.mp4
```

---

## Project Structure

```
weird-science-ai/
├── apps/
│   ├── frontend/                  ← Next.js webapp (macOS/any)
│   │   └── src/app/
│   │       ├── page.tsx           ← Landing (Bento grid, Framer Motion)
│   │       ├── generate/          ← Photo/video upload + job queue
│   │       ├── gallery/           ← Results viewer
│   │       └── settings/          ← Backend config + path editor
│   │
│   └── backend/                   ← Fastify Windows agent
│       ├── src/
│       │   ├── index.ts           ← Entry point (HTTP + WS)
│       │   ├── types.ts           ← TypeBox schemas
│       │   ├── routes/            ← API endpoints
│       │   ├── services/
│       │   │   ├── comfyui.ts     ← ComfyUI wrapper
│       │   │   └── gpu.ts         ← NVIDIA detection
│       │   └── config/
│       │       └── paths.ts       ← Editable path system
│       ├── workflows/
│       │   ├── reactor-photo-swap.json
│       │   └── reactor-video-deepfake.json
│       └── config/
│           └── default-paths.json
│
├── packages/
│   └── types/                     ← Shared TypeBox schemas
│
├── README.md
└── package.json                   ← Root monorepo
```

---

## API Reference (Backend)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Server status |
| `/api/gpu` | GET | RTX 3080 detection + VRAM tier |
| `/api/paths` | GET | Current configured paths |
| `/api/paths` | PUT | Update paths (JSON body) |
| `/api/models` | GET | Scan installed models |
| `/api/generate` | POST | Queue photo/video job |
| `/api/jobs/:id` | GET | Job status + output |
| `/ws` | WS | Live progress streaming |

### Example: Update Paths

```bash
curl -X PUT http://192.168.1.105:4000/api/paths \
  -H "Content-Type: application/json" \
  -d '{"modelsCheckpoints": "D:\\Models\\Checkpoints", "outputDir": "D:\\Output"}'
```

### Example: Queue Job

```bash
curl -X POST http://192.168.1.105:4000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "mode": "photo",
    "sourceFilename": "source_face.png",
    "targetFilename": "target.png",
    "options": {
      "steps": 25,
      "cfg": 7.0,
      "strength": 0.75,
      "resolution": "768x512"
    }
  }'
```

---

## Quick Reference: One-Command Setup

```powershell
# Windows RTX 3080 — paste entire block into Admin PowerShell

# System prep
choco install git 7zip python cuda -y
Restart-Computer

# ComfyUI
New-Item C:\AI_Tools -Force
7z x ComfyUI_windows_portable_nvidia.7z -oC:\AI_Tools\ComfyUI
cd C:\AI_Tools\ComfyUI; .\run_nvidia_gpu.bat

# Models (run AFTER ComfyUI Manager installs nodes)
$b = "C:\AI_Tools\ComfyUI\models"
New-Item "$b\checkpoints","$b\loras","$b\hyperswap","$b\animatediff","$b\ipadapter","$b\clip_vision","$b\controlnet","$b\insightface","$b\upscalers" -Force
Invoke-WebRequest "https://huggingface.co/datasets/Gourieff/ReActor/resolve/main/models/inswapper_128.onnx" -OutFile "$b\insightface\inswapper_128.onnx"
Invoke-WebRequest "https://huggingface.co/facefusion/models-3.3.0/resolve/main/hyper_swap_1b.onnx" -OutFile "$b\hyperswap\hyper_swap_1b.onnx"
Invoke-WebRequest "https://huggingface.co/guoyww/animatediff/resolve/main/mm_sd_v15_v2.ckpt" -OutFile "$b\animatediff\mm_sd_v15_v2.ckpt"
Invoke-WebRequest "https://huggingface.co/h94/IP-Adapter/resolve/main/models/image_encoder/model.safetensors" -OutFile "$b\clip_vision\model.safetensors"

# Weird Science Agent
cd C:\dev\weird-science-ai\apps\backend
npm install && npm run build:win
mkdir C:\AI_Tools\WeirdScienceAgent
Copy-Item dist\weird-science.exe C:\AI_Tools\WeirdScienceAgent\
Copy-Item config\default-paths.json C:\AI_Tools\WeirdScienceAgent\config\

# Launch
cd C:\AI_Tools\WeirdScienceAgent
.\weird-science.exe
```

---

## Legal & Ethics

This software is provided as an **infrastructure tool** only. Users are solely responsible for:

- Content legality in their jurisdiction
- Consent from all individuals depicted
- Compliance with local laws regarding synthetic media
- Ethical use of generated content

The developers do not endorse, encourage, or facilitate non-consensual content creation.

---

## Support

- **GitHub Issues**: https://github.com/the-lucky-clover/weird-science-ai/issues
- **ComfyUI Docs**: https://docs.comfy.org/
- **ReActor Guide**: https://github.com/Gourieff/ComfyUI-ReActor
- **Kohya_ss**: https://github.com/bmaltais/kohya_ss
