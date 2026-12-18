"use client";

import React, { useState } from "react";
import { Image as ImageIcon, User } from "lucide-react";

interface HeritageImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackHint?: string;
  variant?: "profile" | "project";
  className?: string;
  imgClassName?: string;
}

/**
 * Renders a local image from `/public/images/` and falls back gracefully
 * to a Modern Javanese Heritage placeholder when the asset is not yet placed.
 */
export function HeritageImage({
  src,
  alt,
  fallbackTitle,
  fallbackHint,
  variant = "project",
  className = "",
  imgClassName = "",
}: HeritageImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (!unavailable) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setUnavailable(true)}
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF4EA] via-[#F4EBDD] to-[#E2CFB0]/75 p-5 text-center ${className}`}
    >
      {/* Subtle corner ornaments */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-[#A47A42]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#A47A42]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#A47A42]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#A47A42]/55"
      />

      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A47A42]/45 bg-[#FAF4EA] text-[#A47A42] shadow-sm">
        {variant === "profile" ? (
          <User className="h-5 w-5" />
        ) : (
          <ImageIcon className="h-5 w-5" />
        )}
      </span>

      <p className="mt-3 font-display text-lg font-bold text-[#36251D]">
        {fallbackTitle}
      </p>
      {fallbackHint && (
        <p className="mt-1 rounded-full border border-[#A47A42]/30 bg-[#FAF4EA]/85 px-3 py-0.5 text-[11px] font-medium text-[#6A5244]">
          {fallbackHint}
        </p>
      )}
    </div>
  );
}
