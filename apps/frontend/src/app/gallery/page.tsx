import { GlitchText } from "@/components/GlitchText";
import { NeonButton } from "@/components/NeonButton";
import { BentoCard, BentoGrid } from "@/components/BentoGrid";
import { Footer } from "@/components/Footer";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.7 },
  }),
};

export default function GalleryPage() {
  const items = [
    { title: "Portrait Swap", mode: "photo", date: "2026-06-09" },
    { title: "Scene Reconstruction", mode: "video", date: "2026-06-08" },
    { title: "Full Body Swap", mode: "photo", date: "2026-06-07" },
    { title: "Motion Sequence", mode: "video", date: "2026-06-06" },
  ];

  return (
    <div className="min-h-screen bg-grid px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <GlitchText className="text-neon-magenta">GALLERY</GlitchText>
          </h1>
          <p className="text-gray-400">Your generated outputs. Local only.</p>
        </motion.div>

        <BentoGrid>
          {items.map((item, i) => (
            <motion.div key={item.title} variants={fadeUp} initial="hidden" animate="visible" custom={i}>
              <BentoCard
                title={item.title}
                description={`${item.mode.toUpperCase()} • ${item.date}`}
                icon={item.mode === "video" ? "🎬" : "🖼"}
                variant="glass"
                className="h-64"
              />
            </motion.div>
          ))}
        </BentoGrid>

        <div className="mt-12 text-center">
          <Link href="/generate">
            <NeonButton variant="secondary">BACK TO FORGE</NeonButton>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
