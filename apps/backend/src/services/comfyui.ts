import systeminformation from "systeminformation";
import { exec, spawn } from "child_process";
import { promises as fs } from "fs";
import path from "path";
import { getPaths } from "../config/paths";
import { Job } from "../types";

export class ComfyUiService {
  private comfyProcess: ReturnType<typeof spawn> | null = null;
  private jobCallbacks = new Map<string, (job: Job) => void>();

  async isInstalled(): Promise<boolean> {
    const paths = getPaths();
    try {
      await fs.access(paths.comfyMainPy);
      return true;
    } catch {
      return false;
    }
  }

  async start(): Promise<void> {
    const paths = getPaths();
    const flags = this.buildLaunchFlags();

    this.comfyProcess = spawn(paths.pythonExe, [paths.comfyMainPy, ...flags], {
      cwd: path.dirname(paths.comfyMainPy),
      windowsHide: true,
    });

    this.comfyProcess.stdout.on("data", (data) => {
      console.log(`[ComfyUI] ${data}`);
    });

    this.comfyProcess.stderr.on("data", (data) => {
      console.error(`[ComfyUI] ${data}`);
    });

    await new Promise((resolve, reject) => {
      const checkReady = () => {
        // In production, hit /system_stats endpoint
        resolve(true);
      };
      setTimeout(checkReady, 8000);
    });
  }

  async stop(): Promise<void> {
    if (this.comfyProcess) {
      this.comfyProcess.kill("SIGTERM");
      this.comfyProcess = null;
    }
  }

  async getStatus() {
    const paths = getPaths();
    try {
      const res = await fetch(`http://127.0.0.1:8188/system_stats`);
      if (!res.ok) throw new Error("ComfyUI not responding");
      return await res.json();
    } catch {
      return { system: { ram: "unknown" }, devices: [{ name: "unknown" }] };
    }
  }

  async queueJob(prompt: any): Promise<{ promptId: string }> {
    const res = await fetch("http://127.0.0.1:8188/prompt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    if (!res.ok) throw new Error(`ComfyUI error: ${res.statusText}`);
    return res.json();
  }

  async getJobHistory(promptId: string): Promise<any> {
    const res = await fetch(`http://127.0.0.1:8188/history/${promptId}`);
    return res.json();
  }

  async getOutputFiles(history: any[]): Promise<string[]> {
    const outputs: string[] = [];
    for (const entry of history) {
      for (const output of entry.outputs ?? []) {
        for (const images of Object.values(output.images ?? {}) as any[]) {
          outputs.push(...(Array.isArray(images) ? images.map((i) => i.filename) : [images.filename]));
        }
      }
    }
    return outputs;
  }

  updateJob(job: Job): void {
    const cb = this.jobCallbacks.get(job.id);
    if (cb) cb(job);
  }

  onJobUpdate(id: string, cb: (job: Job) => void): () => void {
    this.jobCallbacks.set(id, cb);
    return () => this.jobCallbacks.delete(id);
  }

  getModelPath(type: "checkpoints" | "loras" | "controlnet" | "clip_vision" | "insightface" | "hyperswap" | "animatediff" | "upscalers" | "embeddings"): string {
    const key = `models${type.charAt(0).toUpperCase() + type.slice(1).replace(/s$/, "s")}` as keyof ReturnType<typeof getPaths>;
    return getPaths()[key] as string;
  }

  private buildLaunchFlags(): string[] {
    const paths = getPaths();
    const flags: string[] = ["--windows-standalone-build", "--listen", "0.0.0.0", "--port", "8188"];

    const vram = parseInt(process.env.WS_GPU_VRAM || "10000");
    if (vram < 8000) flags.push("--lowvram", "--force-fp16");
    else if (vram < 16000) flags.push("--bf16");
    else flags.push("--vram-mode", "auto");

    return flags;
  }
}

export const comfyUi = new ComfyUiService();
