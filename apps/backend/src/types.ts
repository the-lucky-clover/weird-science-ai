import { Type, Static } from "@sinclair/typebox";

export const PathsSchema = Type.Object({
  comfyUiRoot: Type.String({ description: "Root ComfyUI installation path" }),
  pythonExe: Type.String({ description: "Path to Python executable" }),
  comfyMainPy: Type.String({ description: "Path to ComfyUI main.py" }),
  modelsCheckpoints: Type.String(),
  modelsLoras: Type.String(),
  modelsUpscalers: Type.String(),
  modelsControlNet: Type.String(),
  modelsClipVision: Type.String(),
  modelsInsightFace: Type.String(),
  modelsHyperSwap: Type.String(),
  modelsAnimateDiff: Type.String(),
  modelsEmbeddings: Type.String(),
  outputDir: Type.String(),
  tempDir: Type.String(),
});

export type Paths = Static<typeof PathsSchema>;

export const GpuInfoSchema = Type.Object({
  name: Type.String(),
  vramMb: Type.Number(),
  vramTier: Type.Union([Type.Literal("low"), Type.Literal("mid"), Type.Literal("high")]),
  driverVersion: Type.String(),
  cudaVersion: Type.Optional(Type.String()),
  computeCapability: Type.String(),
  recommendedRes: Type.String(),
  recommendedBatch: Type.Number(),
});

export type GpuInfo = Static<typeof GpuInfoSchema>;

export const JobStatusSchema = Type.Enum({
  Queued: "queued",
  Processing: "processing",
  Completed: "completed",
  Error: "error",
});

export type JobStatus = Static<typeof JobStatusSchema>;

export const JobSchema = Type.Object({
  id: Type.String(),
  mode: Type.Union([Type.Literal("photo"), Type.Literal("video")]),
  sourceName: Type.String(),
  targetName: Type.String(),
  status: JobStatusSchema,
  progress: Type.Optional(Type.Number()),
  log: Type.Array(Type.String()),
  outputPath: Type.Optional(Type.String()),
  error: Type.Optional(Type.String()),
  createdAt: Type.String(),
  startedAt: Type.Optional(Type.String()),
  completedAt: Type.Optional(Type.String()),
});

export type Job = Static<typeof JobSchema>;

export const GenerateRequestSchema = Type.Object({
  mode: Type.Union([Type.Literal("photo"), Type.Literal("video")]),
  sourceFilename: Type.String(),
  targetFilename: Type.String(),
  options: Type.Optional(
    Type.Object({
      guidance: Type.Optional(Type.Number()),
      steps: Type.Optional(Type.Number()),
      strength: Type.Optional(Type.Number()),
      seed: Type.Optional(Type.Number()),
      resolution: Type.Optional(Type.String()),
    })
  ),
});

export type GenerateRequest = Static<typeof GenerateRequestSchema>;

export const WebSocketMessageSchema = Type.Union([
  Type.Object({
    type: Type.Literal("progress"),
    jobId: Type.String(),
    status: JobStatusSchema,
    progress: Type.Number(),
    eta: Type.Optional(Type.Number()),
  }),
  Type.Object({
    type: Type.Literal("complete"),
    jobId: Type.String(),
    outputPath: Type.String(),
    duration: Type.Optional(Type.Number()),
  }),
  Type.Object({
    type: Type.Literal("error"),
    jobId: Type.String(),
    error: Type.String(),
  }),
  Type.Object({
    type: Type.Literal("log"),
    jobId: Type.Optional(Type.String()),
    message: Type.String(),
    level: Type.Optional(Type.Union([Type.Literal("info"), Type.Literal("warn"), Type.Literal("error")])),
  }),
  Type.Object({
    type: Type.Literal("queued"),
    jobId: Type.String(),
    position: Type.Number(),
  }),
]);

export type WebSocketMessage = Static<typeof WebSocketMessageSchema>;

export const ModelSchema = Type.Object({
  name: Type.String(),
  type: Type.String(),
  filename: Type.String(),
  size: Type.Number(),
  path: Type.String(),
  installed: Type.Boolean(),
  required: Type.Boolean(),
});

export type Model = Static<typeof ModelSchema>;

export const ComponentSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  description: Type.String(),
  version: Type.Optional(Type.String()),
  path: Type.String(),
  installed: Type.Boolean(),
  installCommand: Type.Optional(Type.String()),
});

export type Component = Static<typeof ComponentSchema>;
