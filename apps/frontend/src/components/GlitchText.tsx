"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GlitchTextProps extends HTMLMotionProps<"span"> {
  children: ReactNode;
  className?: string;
}

export function GlitchText({ children, className = "", ...props }: GlitchTextProps) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      whileHover={{
        textShadow: [
          "2px 0 #ff00ff, -2px 0 #00f0ff",
          "-2px 0 #ff00ff, 2px 0 #00f0ff",
          "2px 0 #ff00ff, -2px 0 #00f0ff",
        ],
        transition: { duration: 0.3 },
      }}
      {...props}
    >
      {children}
    </motion.span>
  );
}
