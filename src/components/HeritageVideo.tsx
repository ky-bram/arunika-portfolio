"use client";

import React, { useState } from "react";
import { Film } from "lucide-react";

interface HeritageVideoProps {
  src: string;
  title: string;
  caption?: string;
}

/**
 * Renders a local HTML5 `<video>` player styled with the ARUNIKA Modern Javanese
 * Heritage palette and falls back to a clean placeholder if the file is missing.
 */
export function HeritageVideo({ src, title, caption }: HeritageVideoProps) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#A47A42]/40 bg-[#FAF4EA] p-2.5 sm:p-3">
      {!unavailable ? (
        <div className="overflow-hidden rounded-xl border border-[#A47A42]/25 bg-[#241711]">
          <video
            src={src}
            controls
            playsInline
            preload="metadata"
            onError={() => setUnavailable(true)}
            aria-label={title}
            className="aspect-video w-full bg-[#241711] object-contain"
          />
        </div>
      ) : (
        <div
          role="status"
          className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#A47A42]/30 bg-gradient-to-br from-[#FAF4EA] via-[#F4EBDD] to-[#E2CFB0]/75 p-6 text-center"
        >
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
            <Film className="h-5 w-5" />
          </span>
          <p className="mt-3 font-display text-lg font-bold text-[#36251D]">
            {title}
          </p>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#6A5244]">
            Video dokumentasi belum tersedia. Letakkan file video pada{" "}
            <code className="rounded bg-[#E2CFB0]/65 px-1.5 py-0.5 text-[11px] font-semibold text-[#36251D]">
              /public{src}
            </code>{" "}
            untuk menampilkan pemutar video.
          </p>
        </div>
      )}

      {caption && (
        <p className="mt-2 px-1 text-xs text-[#6A5244]">{caption}</p>
      )}
    </div>
  );
}
