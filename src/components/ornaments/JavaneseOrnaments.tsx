import React from "react";

/**
 * Subtle repeating Batik Kawung geometric pattern for editorial backgrounds.
 */
export function KawungPattern({
  className = "",
  opacity = 0.06,
}: {
  className?: string;
  opacity?: number;
}) {
  const patternId = React.useId();
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="32"
            cy="12"
            r="10"
            fill="none"
            stroke="#A47A42"
            strokeWidth="1.2"
          />
          <circle
            cx="32"
            cy="52"
            r="10"
            fill="none"
            stroke="#A47A42"
            strokeWidth="1.2"
          />
          <circle
            cx="12"
            cy="32"
            r="10"
            fill="none"
            stroke="#A47A42"
            strokeWidth="1.2"
          />
          <circle
            cx="52"
            cy="32"
            r="10"
            fill="none"
            stroke="#A47A42"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="2.2" fill="#A47A42" />
          <circle cx="0" cy="0" r="1.5" fill="#36251D" />
          <circle cx="64" cy="0" r="1.5" fill="#36251D" />
          <circle cx="0" cy="64" r="1.5" fill="#36251D" />
          <circle cx="64" cy="64" r="1.5" fill="#36251D" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Horizontal Batik Parang inspired diagonal trim strip.
 */
export function ParangBorder({ className = "" }: { className?: string }) {
  const patternId = React.useId();
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden ${className}`}
    >
      <svg className="h-3 w-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 12 C7 12, 7 0, 14 0 C21 0, 21 12, 28 12"
              fill="none"
              stroke="#A47A42"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
            <path
              d="M-14 12 C-7 12, -7 0, 0 0 C7 0, 7 12, 14 12"
              fill="none"
              stroke="#36251D"
              strokeWidth="0.9"
              strokeOpacity="0.25"
            />
            <circle cx="14" cy="6" r="1.3" fill="#A47A42" fillOpacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="12" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Javanese Ukiran / Gunungan-inspired symmetrical section divider.
 */
export function UkiranDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 py-2 ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#A47A42]/45 to-[#A47A42]/70" />
      <svg
        width="72"
        height="24"
        viewBox="0 0 72 24"
        fill="none"
        className="shrink-0 text-[#A47A42]"
      >
        <path
          d="M36 2L42 12L36 22L30 12L36 2Z"
          stroke="currentColor"
          strokeWidth="1.3"
          fill="#E2CFB0"
          fillOpacity="0.45"
        />
        <path
          d="M24 12C19 7 14 7 10 12C14 17 19 17 24 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M48 12C53 7 58 7 62 12C58 17 53 17 48 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="36" cy="12" r="2" fill="currentColor" />
        <circle cx="5" cy="12" r="1.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="67" cy="12" r="1.5" fill="currentColor" fillOpacity="0.6" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#A47A42]/45 to-[#A47A42]/70" />
    </div>
  );
}

/**
 * Subtle Kayon / Gunungan watermark silhouette for framing hero or cards.
 */
export function GununganWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 340"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M120 12 C142 58, 198 126, 212 224 C218 268, 196 306, 120 326 C44 306, 22 268, 28 224 C42 126, 98 58, 120 12 Z"
        stroke="#A47A42"
        strokeWidth="1"
        strokeOpacity="0.22"
        fill="#E2CFB0"
        fillOpacity="0.18"
      />
      <circle
        cx="120"
        cy="176"
        r="28"
        stroke="#A47A42"
        strokeWidth="0.9"
        strokeOpacity="0.2"
      />
    </svg>
  );
}
