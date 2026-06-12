"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="border-t border-glass-border mt-20 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-500 text-sm">
          © 2026 Weird Science. All processing local.
        </div>
        <div className="flex gap-8 text-sm text-gray-500">
          <span className="hover:text-neon-cyan cursor-pointer transition-colors">Docs</span>
          <span className="hover:text-neon-cyan cursor-pointer transition-colors">Models</span>
          <span className="hover:text-neon-cyan cursor-pointer transition-colors">GitHub</span>
        </div>
      </div>
    </footer>
  );
}
