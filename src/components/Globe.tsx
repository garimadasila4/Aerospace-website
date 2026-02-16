"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Globe() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Autoplay may be blocked; playsInline + muted should allow it
      });
    }
  }, []);

  return (
    <section
      id="globe"
      className="relative w-full overflow-hidden bg-background isolate min-h-screen min-h-[100dvh]"
    >
      {/* Video layer — visible, behind overlay only */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
          preload="auto"
          aria-hidden
          onError={() => setVideoError(true)}
          onLoadedData={() => setVideoError(false)}
        >
          <source src="/globe-loop.mp4" type="video/mp4" />
          <source src="/Earth.mp4" type="video/mp4" />
        </video>
        {videoError && (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-background flex items-center justify-center">
            <p className="text-white/70 text-sm tracking-widest uppercase">
              Globe video unavailable
            </p>
          </div>
        )}
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/30 pointer-events-none px-4 sm:px-6">
        <div className="pointer-events-auto w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center px-2"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] text-white mb-4 sm:mb-6">
            The World Awaits
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 tracking-[0.1em] sm:tracking-widest font-light">
            Where will you go next?
          </p>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
