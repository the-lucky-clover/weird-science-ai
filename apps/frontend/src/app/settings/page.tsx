"use client";

import { motion } from "framer-motion";
import { NeonButton, GlassPanel } from "@/components";
import { useJobStore } from "@/store/job-store";

export default function SettingsPage() {
  const { backend, setBackend, setConnected } = useJobStore();

  const testConnection = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/gpu");
      if (res.ok) {
        setConnected(true);
        const data = await res.json();
        alert(`Connected!\nGPU: ${data.name}\nVRAM: ${data.vramMb}MB\nTier: ${data.vramTier}`);
      }
    } catch {
      setConnected(false);
      alert("Connection failed. Is the backend running on Windows?");
    }
  };

  return (
    <div className="min-h-screen bg-grid px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-12"
        >
          <span className="text-neon-yellow">SETTINGS</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <GlassPanel className="p-8">
            <h2 className="text-neon-cyan text-sm uppercase tracking-widest mb-6">
              Windows PC Backend
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-2">Host IP</label>
                <input
                  type="text"
                  defaultValue={backend?.host || "192.168.1.100"}
                  className="w-full bg-glass border border-glass-border rounded-lg px-4 py-3 text-white font-mono focus:border-neon-cyan focus:outline-none"
                  placeholder="192.168.1.100"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-2">Port</label>
                <input
                  type="number"
                  defaultValue={backend?.port || 4000}
                  className="w-full bg-glass border border-glass-border rounded-lg px-4 py-3 text-white font-mono focus:border-neon-cyan focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-2">Auth Token (optional)</label>
                <input
                  type="password"
                  defaultValue={backend?.authToken || ""}
                  className="w-full bg-glass border border-glass-border rounded-lg px-4 py-3 text-white font-mono focus:border-neon-cyan focus:outline-none"
                />
              </div>
              <NeonButton variant="primary" onClick={testConnection}>
                TEST CONNECTION
              </NeonButton>
            </div>
          </GlassPanel>

          <GlassPanel className="p-8">
            <h2 className="text-neon-magenta text-sm uppercase tracking-widest mb-4">
              GPU Backend Setup (Windows PC)
            </h2>
            <div className="text-sm text-gray-400 space-y-3">
              <p>1. Install the Weird Science Agent on your Windows PC with RTX 3080.</p>
              <p>2. Launch the agent — it auto-detects your GPU and starts listening on port 4000.</p>
              <p>3. Enter your PC&apos;s local IP address above and test connection.</p>
              <p>4. All inference runs locally on your RTX 3080. No cloud involved.</p>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </div>
  );
}
