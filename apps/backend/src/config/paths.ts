import Conf from "conf";
import { Paths } from "../types";

const defaults: Paths = {
  comfyUiRoot: "C:\\AI_Tools\\ComfyUI",
  pythonExe: "C:\\AI_Tools\\ComfyUI\\python_embeded\\python.exe",
  comfyMainPy: "C:\\AI_Tools\\ComfyUI\\ComfyUI\\main.py",
  modelsCheckpoints: "C:\\AI_Tools\\ComfyUI\\models\\checkpoints",
  modelsLoras: "C:\\AI_Tools\\ComfyUI\\models\\loras",
  modelsUpscalers: "C:\\AI_Tools\\ComfyUI\\models\\upscalers",
  modelsControlNet: "C:\\AI_Tools\\ComfyUI\\models\\controlnet",
  modelsClipVision: "C:\\AI_Tools\\ComfyUI\\models\\clip_vision",
  modelsInsightFace: "C:\\AI_Tools\\ComfyUI\\models\\insightface",
  modelsHyperSwap: "C:\\AI_Tools\\ComfyUI\\models\\hyperswap",
  modelsAnimateDiff: "C:\\AI_Tools\\ComfyUI\\models\\animatediff",
  modelsEmbeddings: "C:\\AI_Tools\\ComfyUI\\models\\embeddings",
  outputDir: "C:\\AI_Tools\\ComfyUI\\output",
  tempDir: "C:\\AI_Tools\\ComfyUI\\temp",
};

export const config = new Conf<Paths>({
  projectName: "weird-science-ai",
  schema: { paths: { type: "object", properties: {} as any, default: defaults } },
  defaults: { paths: defaults },
});

export function getPaths(): Paths {
  return config.get("paths") as Paths;
}

export function setPaths(paths: Partial<Paths>): void {
  const current = getPaths();
  config.set("paths", { ...current, ...paths });
}

export function getPath(key: keyof Paths): string {
  return getPaths()[key];
}

export function setPath(key: keyof Paths, value: string): void {
  setPaths({ [key]: value });
}
