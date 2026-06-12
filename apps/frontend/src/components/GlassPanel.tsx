"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GlassPanelProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export function GlassPanel({ children, className = "", hoverGlow = false, ...props }: GlassPanelProps) {
  return (
    <motion.div
      whileHover={hoverGlow ? { y: -4 } : undefined}
      className={`
        relative bg-glass border border-glass-border rounded-2xl
        backdrop-blur-2xl backdrop-saturate-150
        transition-all duration-500
        ${hoverGlow ? "hover:border-neon-cyan/40 hover:shadow-[0_0_40px_rgba(0,240,255,0.15)]" : ""}
        ${className}
      `}
      {...props}
    >
      {/* Inner highlight */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
}
