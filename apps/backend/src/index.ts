import Fastify from "fastify";
import cors from "@fastify/cors";
import websocket from "@fastify/websocket";
import static from "@fastify/static";
import { TypeBoxTypeProvider } from "fastify-type-provider-typebox";
import { JobStatus, GpuInfo, Paths, Job, Model, Component } from "./types";
import { detectGPU, getOptimalSettings } from "./services/gpu";
import { comfyUi } from "./services/comfyui";
import { getPaths, setPaths } from "./config/paths";
import { promises as fs } from "fs";
import path from "path";

const app = Fastify({
  server: { requestTimeout: 60000 },
}).withTypeProvider<TypeBoxTypeProvider>();

app.register(cors, { origin: "*" });
app.register(websocket);
app.register(static, { root: path.join(__dirname, "../../public"), prefix: "/public/" });

// In-memory job store (production: swap for Redis/DB)
const jobs = new Map<string, Job>();

// === ROUTES ===

app.get("/api/health", async () => ({ status: "online", timestamp: new Date().toISOString() }));

app.get<{ Reply: GpuInfo }>(
  "/api/gpu",
  { schema: { response: { 200: require("./types").GpuInfoSchema } } },
  async () => detectGPU()
);

app.get<{ Reply: Paths }>(
  "/api/paths",
  { schema: { response: { 200: require("./types").PathsSchema } } },
  async () => getPaths()
);

app.put<{ Body: Partial<Paths>; Reply: Paths }>(
  "/api/paths",
  {
    schema: {
      body: require("./types").PathsSchema.Partial(),
      response: { 200: require("./types").PathsSchema },
    },
  },
  async (request, reply) => {
    setPaths(request.body);
    return getPaths();
  }
);

app.get<{ Reply: Model[] }>(
  "/api/models",
  { schema: { response: { 200: { type: "array", items: require("./types").ModelSchema } } } },
  async () => {
    const paths = getPaths();
    const models: Model[] = [];

    const scanDir = async (dir: string, type: Model["type"]): Promise<Model[]> => {
      try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        return entries
          .filter((e) => e.isFile() && /\.(safetensors|ckpt|onnx|bin|pth)$/.test(e.name))
          .map((f) => ({
            name: path.basename(f.name, path.extname(f.name)),
            type,
            filename: f.name,
            size: 0, // Would stat in real impl
            path: path.join(dir, f.name),
            installed: true,
            required: false,
          }));
      } catch {
        return [];
      }
    };

    models.push(...(await scanDir(paths.modelsCheckpoints, "checkpoint")));
    models.push(...(await scanDir(paths.modelsLoras, "lora")));
    models.push(...(await scanDir(paths.modelsControlNet, "controlnet")));
    models.push(...(await scanDir(paths.modelsClipVision, "clip_vision")));
    models.push(...(await scanDir(paths.modelsInsightFace, "insightface")));
    models.push(...(await scanDir(paths.modelsAnimateDiff, "animatediff")));

    return models;
  }
);

app.post<{ Body: { mode: "photo" | "video"; sourceFilename: string; targetFilename?: string } }>(
  "/api/generate",
  { schema: { body: require("./types").GenerateRequestSchema } },
  async (request, reply) => {
    const { mode, sourceFilename, targetFilename } = request.body as any;
    const jobId = `job_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const job: Job = {
      id: jobId,
      mode,
      sourceName: sourceFilename,
      targetName: targetFilename || "",
      status: "queued",
      progress: 0,
      log: [`Queued ${mode} job: ${jobId}`],
      createdAt: new Date().toISOString(),
    };

    jobs.set(jobId, job);

    // In production: spawn ComfyUI subprocess or call API
    // Simulate for scaffold
    simulateProcessing(jobId);

    return { jobId, status: "queued" };
  }
);

app.get<{ Params: { id: string } }>(
  "/api/jobs/:id",
  { schema: { params: require("./types").JobSchema.Pick({ id: true }) } },
  async (request) => {
    const job = jobs.get(request.params.id);
    if (!job) return reply.status(404).send({ error: "Job not found" });
    return job;
  }
);

// === WEBSOCKET ===
app.register(async function (fastify) {
  fastify.get("/ws", { websocket: true }, (connection) => {
    fastify.log.info("WebSocket connected");

    connection.socket.on("message", (raw) => {
      try {
        const msg = JSON.parse(raw.toString());
        fastify.log.info(`WS message: ${msg.type}`);
      } catch {}
    });

    connection.socket.on("close", () => {
      fastify.log.info("WebSocket disconnected");
    });
  });
});

const start = async () => {
  try {
    await app.listen({ host: "0.0.0.0", port: 4000 });
    console.log("🚀 Weird Science backend running on :4000");
    console.log("🔌 WebSocket :4000/ws");
    console.log("📊 GPU endpoint: /api/gpu");
    console.log("💡 Settings: /api/paths");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

function simulateProcessing(id: string) {
  const job = jobs.get(id);
  if (!job) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += 5;
    job.progress = Math.min(progress, 100);
    job.status = progress < 100 ? "processing" : "completed";
    if (progress >= 100) {
      job.completedAt = new Date().toISOString();
      job.outputPath = `output_${id}.mp4`;
      clearInterval(interval);
    }
  }, 500);
}

start();
