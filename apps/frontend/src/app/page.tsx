"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GlitchText, NeonButton, BentoGrid, BentoCard } from "@/components";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main ref={containerRef} className="relative min-h-screen bg-grid overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Background 3D Canvas */}
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 via-transparent to-neon-magenta/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-blue/20 via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Brand */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass-panel text-xs tracking-[0.3em] uppercase text-neon-cyan/80">
              RTX 3080 Local Processing
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="text-7xl md:text-9xl font-black tracking-tighter mb-6"
          >
            <GlitchText className="neon-text">WEIRD</GlitchText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-magenta via-neon-purple to-neon-cyan">
              SCIENCE
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Create hyper-realistic NSFW deepfakes with{" "}
            <span className="text-neon-cyan">ReActor</span>,{" "}
            <span className="text-neon-magenta">AnimateDiff</span>, and your own RTX 3080.
            No cloud. No subscriptions. Pure local power.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/generate">
              <NeonButton variant="primary" size="lg">
                CREATE NOW
              </NeonButton>
            </Link>
            <Link href="/gallery">
              <NeonButton variant="secondary" size="lg">
                VIEW GALLERY
              </NeonButton>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {[
              { label: "VRAM", value: "10GB" },
              { label: "Models", value: "50+" },
              { label: "Speed", value: "Real-time" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-neon-cyan text-glow">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest text-gray-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neon-cyan/50"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="text-neon-magenta">POWER</span> FEATURES
          </motion.h2>

          <BentoGrid>
            <BentoCard
              title="ReActor Face Swap"
              description="Industry-leading face replacement with HyperSwap 1B/1C models. Photorealistic skin, lighting, and expressions."
              icon="🎭"
              variant="neon"
              className="md:col-span-2"
            />
            <BentoCard
              title="AnimateDiff Video"
              description="Generate custom NSFW video sequences with motion modules and ControlNet pose control."
              icon="🎬"
              variant="glass"
            />
            <BentoCard
              title="Custom LoRA"
              description="Train personalized face models with Kohya_ss. 1,500–4,000 steps on RTX 3080."
              icon="🧠"
              variant="glass"
            />
            <BentoCard
              title="IP-Adapter"
              description="Rock-solid face consistency across frames. Zero drift. Maximum likeness."
              icon="🔗"
              variant="neon"
              className="md:col-span-2"
            />
            <BentoCard
              title="100% Local"
              description="No cloud uploads. Your media stays on your machine. Full privacy, full control."
              icon="🔒"
              variant="glass"
            />
          </BentoGrid>
        </div>
      </section>
    </main>
  );
}
