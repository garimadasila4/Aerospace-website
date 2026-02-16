"use client";

import { useState, useEffect } from "react";

interface UseImagePreloaderOptions {
  basePath: string;
  frameCount: number;
  extension?: string;
  padLength?: number;
}

interface UseImagePreloaderReturn {
  images: HTMLImageElement[];
  isLoading: boolean;
  progress: number;
  error: Error | null;
}

/**
 * Preloads a sequence of images for canvas-based scroll animations.
 * Prevents flickering by caching all frames before playback.
 */
export function useImagePreloader({
  basePath,
  frameCount,
  extension = "jpg",
  padLength = 5,
}: UseImagePreloaderOptions): UseImagePreloaderReturn {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (frameCount <= 0) {
      setIsLoading(false);
      setProgress(1);
      return;
    }

    let loaded = 0;
    let cancelled = false;
    const imgElements: HTMLImageElement[] = new Array(frameCount);

    const onLoad = () => {
      if (cancelled) return;
      loaded++;
      setProgress(loaded / frameCount);
      if (loaded === frameCount) {
        setImages(imgElements);
        setIsLoading(false);
      }
    };

    const onError = () => {
      if (cancelled) return;
      loaded++;
      setError(new Error("Failed to load image sequence"));
      if (loaded === frameCount) {
        setImages(imgElements);
        setIsLoading(false);
      }
    };

    for (let i = 1; i <= frameCount; i++) {
      const index = i - 1;
      const padded = String(i).padStart(padLength, "0");
      const path = basePath.endsWith("/")
        ? `${basePath}${padded}.${extension}`
        : `${basePath}/${padded}.${extension}`;

      const img = new Image();
      img.onload = onLoad;
      img.onerror = onError;
      img.src = path;
      imgElements[index] = img;
    }

    return () => {
      cancelled = true;
      imgElements.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.src = "";
      });
    };
  }, [basePath, frameCount, extension, padLength]);

  return { images, isLoading, progress, error };
}
