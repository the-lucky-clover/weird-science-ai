"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoCardProps {
  title: string;
  description: string;
  icon: string;
  variant?: "neon" | "glass";
  className?: string;
}

export function BentoCard({ title, description, icon, variant = "glass", className = "" }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className={`
        group relative overflow-hidden rounded-3xl p-8
        backdrop-blur-2xl border border-glass-border
        transition-all duration-500
        ${variant === "neon" ? "border-neon-cyan/30 shadow-[0_0_40px_rgba(0,240,255,0.1)]" : "hover:border-neon-cyan/40"}
        ${className}
      `}
    >
      {/* Background shimmer */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon */}
      <div className="text-5xl mb-6 relative z-10">{icon}</div>

      {/* Content */}
      <h3 className={`text-xl font-bold mb-3 ${variant === "neon" ? "text-neon-cyan" : "text-white"}`}>
        {title}
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed relative z-10">{description}</p>

      {/* Corner glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-neon-cyan/10 rounded-full blur-3xl group-hover:bg-neon-cyan/20 transition-colors duration-500" />
    </motion.div>
  );
}

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
      {children}
    </div>
  );
}
