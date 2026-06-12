"use client";

import { motion } from "framer-motion";

type Status = "online" | "offline" | "processing";

const dotColors = {
  online: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]",
  offline: "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]",
  processing: "bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.8)] animate-pulse",
};

export function StatusDot({ status = "offline", className = "" }: { status?: Status; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.span
        className={`w-2 h-2 rounded-full ${dotColors[status]}`}
        animate={status === "processing" ? { scale: [1, 1.3, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
      />
      <span className="text-xs uppercase tracking-widest text-gray-400">{status}</span>
    </div>
  );
}
