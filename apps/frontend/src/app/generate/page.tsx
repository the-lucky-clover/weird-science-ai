"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { GlassButton, GlassPanel, ProgressRing, StatusDot } from "@/components";
import { useJobStore } from "@/store/job-store";
import type { JobStatus } from "@weird-science/types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

export default function GeneratePage() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [targetFile, setTargetFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"photo" | "video">("photo");
  const [isDragging, setIsDragging] = useState<string | null>(null);

  const { jobs, addJob, updateJobStatus, isConnected } = useJobStore();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging("all");
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(null);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, type: "source" | "target") => {
      e.preventDefault();
      setIsDragging(null);
      const file = e.dataTransfer.files[0];
      if (file) {
        if (type === "source") setSourceFile(file);
        else setTargetFile(file);
      }
    },
    []
  );

  const handleGenerate = async () => {
    if (!sourceFile || !targetFile) return;
    const jobId = addJob({
      mode,
      sourceName: sourceFile.name,
      targetName: targetFile.name,
    });

    // Send to backend
    const formData = new FormData();
    formData.append("source", sourceFile);
    formData.append("target", targetFile);
    formData.append("mode", mode);

    try {
      const ws = new WebSocket(process.env.NEXT_PUBLIC_BACKEND_WS || "ws://localhost:4000/ws");
      ws.onopen = () => {
        ws.send(JSON.stringify({ type: "generate", jobId, mode, sourceFile: sourceFile.name, targetFile: targetFile.name }));
      };
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === "progress") {
          updateJobStatus(jobId, data.status as JobStatus, data.progress);
        } else if (data.type === "complete") {
          updateJobStatus(jobId, "completed", 100, data.outputPath);
          ws.close();
        } else if (data.type === "error") {
          updateJobStatus(jobId, "error", 0, undefined, data.error);
          ws.close();
        }
      };
    } catch (err) {
      updateJobStatus(jobId, "error", 0, undefined, "Connection failed");
    }
  };

  const activeJobs = jobs.filter((j) => j.status === "queued" || j.status === "processing");

  return (
    <div className="min-h-screen bg-grid px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-neon-cyan">GENERATE</span>
          </h1>
          <p className="text-gray-400">Drop your media. Let the forge do the rest.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Drop Zones */}
          <motion.div variants={itemVariants} className="space-y-6">
            <GlassPanel className="p-8">
              <h3 className="text-neon-cyan text-sm uppercase tracking-widest mb-6">
                Source Face
              </h3>
              <DropZone
                file={sourceFile}
                onDrop={(f) => setSourceFile(f)}
                isDragging={isDragging === "source"}
                onDragOver={(e) => { e.preventDefault(); setIsDragging("source"); }}
                onDragLeave={() => setIsDragging(null)}
                label="Drop source face image"
                accept="image/*"
              />
            </GlassPanel>

            <GlassPanel className="p-8">
              <h3 className="text-neon-magenta text-sm uppercase tracking-widest mb-6">
                Target Media
              </h3>
              <DropZone
                file={targetFile}
                onDrop={(f) => setTargetFile(f)}
                isDragging={isDragging === "target"}
                onDragOver={(e) => { e.preventDefault(); setIsDragging("target"); }}
                onDragLeave={() => setIsDragging(null)}
                label={
                  mode === "photo"
                    ? "Drop target image"
                    : "Drop target video (MP4, MOV)"
                }
                accept={mode === "photo" ? "image/*" : "video/*"}
              />
            </GlassPanel>

            {/* Mode Toggle */}
            <GlassPanel className="p-6">
              <div className="flex gap-4">
                <GlassButton
                  variant={mode === "photo" ? "primary" : "secondary"}
                  onClick={() => setMode("photo")}
                  className="flex-1"
                >
                  Photo Swap
                </GlassButton>
                <GlassButton
                  variant={mode === "video" ? "primary" : "secondary"}
                  onClick={() => setMode("video")}
                  className="flex-1"
                >
                  Video Deepfake
                </GlassButton>
              </div>
            </GlassPanel>

            <GlassButton
              variant="primary"
              size="xl"
              onClick={handleGenerate}
              disabled={!sourceFile || !targetFile || !isConnected}
              className="w-full"
            >
              {isConnected ? "INITIATE TRANSFER" : "CONNECT TO FORGE"}
            </GlassButton>

            {!isConnected && (
              <p className="text-center text-red-400 text-sm">
                Backend not connected. Configure in Settings.
              </p>
            )}
          </motion.div>

          {/* Job Queue */}
          <motion.div variants={itemVariants}>
            <GlassPanel className="p-8 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm uppercase tracking-widest text-neon-yellow">
                  Active Queue
                </h3>
                <StatusDot status={isConnected ? "online" : "offline"} />
              </div>

              <AnimatePresence mode="popLayout">
                {jobs.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 text-gray-600"
                  >
                    No active jobs. Drop files to begin.
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {jobs.map((job) => (
                      <motion.div
                        key={job.id}
                        variants={itemVariants}
                        layout
                        className="glass-panel p-4 rounded-xl"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-mono truncate">
                              {job.sourceName} → {job.targetName}
                            </div>
                            <div className="text-xs text-gray-500 mt-1 capitalize">
                              {job.mode} • {job.status}
                            </div>
                          </div>
                          {job.status === "processing" && (
                            <ProgressRing progress={job.progress || 0} />
                          )}
                        </div>
                        {job.status === "processing" && (
                          <div className="h-1 bg-glass-border rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta"
                              initial={{ width: 0 }}
                              animate={{ width: `${job.progress || 0}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                        )}
                        {job.status === "completed" && job.outputPath && (
                          <a
                            href={job.outputPath}
                            className="text-neon-cyan text-sm hover:underline"
                            download
                          >
                            Download Result
                          </a>
                        )}
                        {job.status === "error" && job.error && (
                          <div className="text-red-400 text-xs">{job.error}</div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </GlassPanel>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function DropZone({
  file,
  onDrop,
  isDragging,
  onDragOver,
  onDragLeave,
  label,
  accept,
}: {
  file: File | null;
  onDrop: (f: File) => void;
  isDragging: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  label: string;
  accept: string;
}) {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        const f = e.dataTransfer.files[0] || e.dataTransfer.items[0] as any;
        if (f) onDrop(f);
      }}
      className={`
        relative border-2 border-dashed rounded-xl p-8 text-center
        transition-all duration-300 cursor-pointer
        ${isDragging ? "border-neon-cyan bg-neon-cyan/10 scale-[1.02]" : "border-glass-border hover:border-neon-cyan/50"}
      `}
    >
      <input
        type="file"
        accept={accept}
        onChange={(e) => e.target.files?.[0] && onDrop(e.target.files[0])}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
      {file ? (
        <div>
          <div className="text-2xl mb-2">✓</div>
          <div className="text-sm font-mono truncate">{file.name}</div>
          <div className="text-xs text-gray-500 mt-1">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </div>
        </div>
      ) : (
        <div>
          <div className="text-4xl mb-3 opacity-50">+</div>
          <div className="text-sm text-gray-400">{label}</div>
        </div>
      )}
    </div>
  );
}
