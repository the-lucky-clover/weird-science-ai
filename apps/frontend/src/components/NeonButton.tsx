"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
}

const variants = {
  primary: `
    relative overflow-hidden bg-gradient-to-r from-neon-cyan to-neon-blue
    text-black font-bold uppercase tracking-wider
    hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]
    transition-all duration-300
  `,
  secondary: `
    glass-panel-neon text-neon-cyan font-bold uppercase tracking-wider
    hover:bg-neon-cyan/10 hover:scale-105
    transition-all duration-300
  `,
  ghost: `
    text-neon-cyan/60 hover:text-neon-cyan
    transition-colors duration-300
  `,
};

const sizes = {
  sm: "px-4 py-2 text-xs rounded-lg",
  md: "px-6 py-3 text-sm rounded-xl",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export function NeonButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  ...props
}: NeonButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </motion.button>
  );
}
