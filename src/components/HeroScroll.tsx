"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

interface HeroScrollProps {
  frameCount: number;
  basePath?: string;
}

const SEQUENCE_1_FRAME_COUNT = 150;

export function HeroScroll({
  frameCount = SEQUENCE_1_FRAME_COUNT,
  basePath = "/sequence-1",
}: HeroScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const rafRef = useRef<number>(0);

  const { images, isLoading, progress } = useImagePreloader({
    basePath,
    frameCount,
    extension: "jpg",
    padLength: 5,
  });

  const frameSrcs = useRef<string[]>([]);

  useEffect(() => {
    if (frameCount <= 0) return;
    const srcs: string[] = [];
    for (let i = 1; i <= frameCount; i++) {
      const padded = String(i).padStart(5, "0");
      srcs.push(`${basePath}/${padded}.jpg`);
    }
    frameSrcs.current = srcs;
  }, [basePath, frameCount]);

  const updateFrame = useCallback(() => {
    const container = containerRef.current;
    if (!container || frameSrcs.current.length === 0) return;

    const viewportHeight = window.innerHeight;
    const sectionHeight = container.offsetHeight;
    const scrollTop = window.scrollY;
    const sectionTop = container.offsetTop;
    const maxScroll = sectionHeight - viewportHeight;
    const currentScroll = scrollTop - sectionTop;

    const scrollProgress =
      maxScroll <= 0
        ? 0
        : Math.min(1, Math.max(0, currentScroll / maxScroll));

    const totalFrames = frameSrcs.current.length;
    const frameIndex = Math.min(
      Math.floor(scrollProgress * (totalFrames - 1)),
      totalFrames - 1
    );

    setCurrentFrame(frameIndex);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;

    updateFrame();

    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateFrame);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [images, updateFrame]);

  const hasFrames =
    images.length > 0 &&
    images.some((img) => img.complete && img.naturalWidth > 0);

  if (isLoading) {
    return (
      <section className="relative h-screen min-h-[100dvh] bg-background flex items-center justify-center px-4">
        <div className="text-center w-full max-w-sm">
          <p className="text-muted text-xs sm:text-sm tracking-widest uppercase mb-3">
            Loading experience
          </p>
          <div className="w-full max-w-48 h-0.5 bg-muted/30 rounded-full overflow-hidden mx-auto">
            <motion.div
              className="h-full bg-white"
              initial={{ width: "0%" }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className="relative h-[300vh] sm:h-[350vh] md:h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden min-h-[100dvh]">
        {hasFrames && frameSrcs.current[currentFrame] ? (
          <img
            src={frameSrcs.current[currentFrame]}
            alt=""
            className="absolute inset-0 z-0 w-full h-full object-cover object-center"
            draggable={false}
          />
        ) : (
          <div
            className="absolute inset-0 z-0 w-full h-full bg-gradient-to-b from-zinc-900 via-zinc-950 to-background"
            aria-hidden
          />
        )}
        {/* Dark overlay so white text is readable */}
        <div className="absolute inset-0 z-10 bg-black/40" aria-hidden />
        {/* Heading and subheading — responsive padding and type */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center max-w-4xl w-full"
          >
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] text-white mb-4 sm:mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Your Freedom to Enjoy Life
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 tracking-[0.1em] sm:tracking-widest font-light max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Seamless worldwide flights across 150+ countries. Private aviation, redefined.
            </p>
          </motion.div>
        </div>
        {/* Overlay to hide "Book the Flight" button/icon baked into hero images */}
        <div
          className="absolute bottom-0 left-0 right-0 z-[15] h-28 sm:h-32 md:h-40 bg-gradient-to-t from-background to-transparent pointer-events-none"
          aria-hidden
        />
      </div>
    </section>
  );
}
