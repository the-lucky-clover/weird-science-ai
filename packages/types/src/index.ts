import { Type, Static } from "@sinclair/typebox";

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
  outputPath: Type.Optional(Type.String()),
  error: Type.Optional(Type.String()),
  createdAt: Type.String(),
});

export type Job = Static<typeof JobSchema>;

export const GpuInfoSchema = Type.Object({
  name: Type.String(),
  vramMb: Type.Number(),
  vramTier: Type.Union([Type.Literal("low"), Type.Literal("mid"), Type.Literal("high")]),
  driverVersion: Type.String(),
  cudaVersion: Type.String(),
  computeCapability: Type.String(),
});

export type GpuInfo = Static<typeof GpuInfoSchema>;

export const BackendConfigSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  host: Type.String(),
  port: Type.Number(),
  authToken: Type.Optional(Type.String()),
  isActive: Type.Boolean(),
  lastSeen: Type.Optional(Type.String()),
});

export type BackendConfig = Static<typeof BackendConfigSchema>;

export const WebSocketMessageSchema = Type.Union([
  Type.Object({
    type: Type.Literal("progress"),
    jobId: Type.String(),
    status: JobStatusSchema,
    progress: Type.Number(),
  }),
  Type.Object({
    type: Type.Literal("complete"),
    jobId: Type.String(),
    outputPath: Type.String(),
  }),
  Type.Object({
    type: Type.Literal("error"),
    jobId: Type.String(),
    error: Type.String(),
  }),
  Type.Object({
    type: Type.Literal("log"),
    message: Type.String(),
  }),
]);

export type WebSocketMessage = Static<typeof WebSocketMessageSchema>;
