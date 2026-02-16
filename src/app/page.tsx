"use client";

import { SmoothScroll } from "@/components/SmoothScroll";
import { Navigation } from "@/components/Navigation";
import { HeroScroll } from "@/components/HeroScroll";
import { PlaneMorph } from "@/components/PlaneMorph";
import { Globe } from "@/components/Globe";
import { motion } from "framer-motion";

// Frame counts for sequence-1 (hero) and sequence-2 (plane morph)
const SEQUENCE_1_FRAME_COUNT = 120; // Hero — from Sequence 1 folder
const SEQUENCE_2_FRAME_COUNT = 120; // Plane morph — from Sequence 2 folder

const FEATURES = [
  {
    title: "Fast",
    description: "Time is your most valuable asset. We respect it.",
  },
  {
    title: "Precise",
    description: "Intelligently managed flights. No compromises.",
  },
  {
    title: "Global",
    description: "150+ countries. Your world, your schedule.",
  },
];

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navigation />

        {/* Hero — Sequence 1 (scroll-driven image sequence) */}
        <HeroScroll
          frameCount={SEQUENCE_1_FRAME_COUNT}
          basePath="/sequence-1"
        />

        {/* Plane Morph Sequence */}
        <PlaneMorph
          frameCount={SEQUENCE_2_FRAME_COUNT}
          basePath="/sequence-2"
        />

        {/* Features Section */}
        <section
          id="features"
          className="relative py-20 sm:py-28 md:py-40 lg:py-48 px-4 sm:px-6 md:px-12 bg-background"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="text-center mb-12 sm:mb-16 md:mb-20"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.1em] md:tracking-[0.2em] text-white mb-3 md:mb-4">
                The Jesko Difference
              </h2>
              <p className="text-muted text-xs sm:text-sm tracking-widest uppercase">
                Your freedom to enjoy life
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-14 md:gap-20 lg:gap-24">
              {FEATURES.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center px-2"
                >
                  <h3 className="text-lg sm:text-xl md:text-2xl font-light tracking-[0.1em] md:tracking-[0.15em] text-white mb-3 md:mb-4 uppercase">
                    {feature.title}
                  </h3>
                  <p className="text-muted text-sm md:text-base leading-relaxed tracking-wide">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Globe Footer */}
        <Globe />

        {/* Footer */}
        <footer
          className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-12 bg-background border-t border-white/10"
          style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <span className="text-muted text-xs tracking-widest uppercase order-2 md:order-1">
              © {new Date().getFullYear()} Jesko Jets. All rights reserved.
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 order-1 md:order-2">
              <a
                href="#"
                className="text-muted text-xs tracking-widest uppercase hover:text-white transition-colors py-2 min-h-[44px] inline-flex items-center"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-muted text-xs tracking-widest uppercase hover:text-white transition-colors py-2 min-h-[44px] inline-flex items-center"
              >
                Terms
              </a>
            </div>
          </div>
        </footer>
      </main>
    </SmoothScroll>
  );
}
