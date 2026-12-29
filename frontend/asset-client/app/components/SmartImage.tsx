"use client";

import { useEffect, useMemo, useState } from "react";
import { resolveMediaSrc } from "@/lib/media";

interface SmartImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackSrc?: string;
  width?: number;
  height?: number;
}

export function SmartImage({
  src,
  alt,
  className = "",
  fallbackText,
  fallbackSrc = "",
  width,
  height,
}: SmartImageProps) {
  const resolvedSrc = useMemo(
    () => resolveMediaSrc(src, { fallback: fallbackSrc, preferProxy: true }),
    [src, fallbackSrc]
  );

  const [currentSrc, setCurrentSrc] = useState(resolvedSrc);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setCurrentSrc(resolvedSrc);
    setExhausted(false);
  }, [resolvedSrc]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setExhausted(true);
  };

  if (!currentSrc || exhausted) {
    const label = (fallbackText || alt || "U").slice(0, 1).toUpperCase();
    return (
      <div
        style={width || height ? { width, height } : undefined}
        className={`flex shrink-0 items-center justify-center bg-zinc-800 text-xs font-semibold text-zinc-200 ${className}`}
        aria-label={alt}
      >
        {label}
      </div>
    );
  }

  return (
    <img
      key={currentSrc}
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={className}
      onError={handleError}
    />
  );
}