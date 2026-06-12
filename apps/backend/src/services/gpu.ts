import si from "systeminformation";
import { GpuInfo } from "../types";

export async function detectGPU(): Promise<GpuInfo> {
  try {
    const graphics = await si.graphics();
    const nvidia = graphics.controllers.find((g) => g.vendor.toLowerCase().includes("nvidia"));

    if (!nvidia) {
      return {
        name: "Unknown GPU",
        vramMb: 0,
        vramTier: "low",
        driverVersion: "",
        computeCapability: "unknown",
        recommendedRes: "512x512",
        recommendedBatch: 1,
      };
    }

    const mem = graphics.memory || 0;
    const vramMb = typeof mem === "number" ? mem : parseInt(mem) || 0;

    let tier: "low" | "mid" | "high";
    if (vramMb < 8000) tier = "low";
    else if (vramMb < 16000) tier = "mid";
    else tier = "high";

    return {
      name: nvidia.model || "NVIDIA GPU",
      vramMb,
      vramTier: tier,
      driverVersion: nvidia.driverVersion || "unknown",
      computeCapability: determineComputeCapability(nvidia.model || ""),
      recommendedRes: tier === "low" ? "512x512" : tier === "mid" ? "768x512" : "1024x768",
      recommendedBatch: tier === "low" ? 1 : tier === "mid" ? 2 : 4,
    };
  } catch {
    return {
      name: "Detection Failed",
      vramMb: 0,
      vramTier: "low",
      driverVersion: "unknown",
      computeCapability: "unknown",
      recommendedRes: "512x512",
      recommendedBatch: 1,
    };
  }
}

export function getComfyUiLaunchFlags(vramMb: number): string[] {
  if (vramMb < 8000) return ["--lowvram", "--force-fp16"];
  if (vramMb < 16000) return ["--bf16"];
  return ["--vram-mode", "auto"];
}

export function getOptimalSettings(vramMb: number) {
  const tier = vramMb < 8000 ? "low" : vramMb < 16000 ? "mid" : "high";
  return {
    tier,
    resolution: tier === "low" ? "512x512" : tier === "mid" ? "768x512" : "1024x768",
    maxFrames: tier === "low" ? 24 : tier === "mid" ? 48 : 96,
    batchSize: tier === "low" ? 1 : tier === "mid" ? 2 : 4,
    sampler: "euler" as const,
    steps: tier === "low" ? 20 : tier === "mid" ? 25 : 30,
    cfg: 7,
    useLCM: tier !== "low",
  };
}

function determineComputeCapability(model: string): string {
  const smMap: Record<string, string> = {
    "RTX 5090": "sm_120", "RTX 5080": "sm_120", "RTX 5070": "sm_120",
    "RTX 4090": "sm_89", "RTX 4080": "sm_89", "RTX 4070": "sm_89",
    "RTX 3090": "sm_86", "RTX 3080": "sm_86", "RTX 3070": "sm_86", "RTX 3060": "sm_86",
    "RTX 2080": "sm_75", "RTX 2070": "sm_75", "RTX 2060": "sm_75",
    "RTX 4090Ti": "sm_89", "RTX 4080Super": "sm_89", "RTX 4070Ti": "sm_89",
  };
  for (const [gpu, sm] of Object.entries(smMap)) {
    if (model.includes(gpu)) return sm;
  }
  return "sm_70+";
}
