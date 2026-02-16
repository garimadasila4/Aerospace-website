"use client";

import Lenis from "@studio-freight/lenis";

export function createLenis(options?: ConstructorParameters<typeof Lenis>[0]) {
  return new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    ...options,
  });
}
