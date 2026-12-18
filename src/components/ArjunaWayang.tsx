"use client";

import React, { useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GununganWatermark } from "@/components/ornaments/JavaneseOrnaments";

/**
 * Renders `/public/images/arjuna.png` as the primary traditional Wayang Kulit
 * Arjuna illustration. If the PNG asset has not been placed yet, it falls back
 * gracefully to a full-body traditional Javanese Wayang Kulit Arjuna SVG.
 */
export function ArjunaWayang({ className = "" }: { className?: string }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Subtle Gunungan silhouette centered behind Arjuna with generous breathing room */}
      <GununganWatermark className="absolute -z-10 h-[76%] w-[76%] max-w-[320px] opacity-40" />

      {/* Soft warm radial glow */}
      <div
        aria-hidden="true"
        className="absolute -z-10 h-60 w-60 sm:h-72 sm:w-72 rounded-full bg-[#E2CFB0]/45 blur-3xl"
      />

      {!imageUnavailable ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={SITE_CONFIG.arjunaImagePath}
          alt="Ilustrasi Wayang Kulit Arjuna Tradisional Jawa"
          onError={() => setImageUnavailable(true)}
          className="animate-wayang-float relative z-10 mx-auto h-[360px] sm:h-[450px] lg:h-[530px] w-auto max-w-full object-contain drop-shadow-[0_18px_26px_rgba(54,37,29,0.2)]"
        />
      ) : (
        <div className="animate-wayang-float relative z-10 flex flex-col items-center">
          <WayangArjunaSvgFallback />
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#A47A42]/35 bg-[#FAF4EA]/90 px-3 py-1 text-[11px] font-medium tracking-wide text-[#6A5244] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A47A42]" />
            Arjuna · Wayang Kulit Purwa
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Full-body traditional Javanese Wayang Kulit Arjuna SVG fallback:
 * - Gelung Supit Urang headdress
 * - Muka tunduk (noble bowed profile)
 * - Tatah sungging filigree & dodot garment
 * - Cempurit/gapit central horn stick
 */
function WayangArjunaSvgFallback() {
  return (
    <svg
      viewBox="0 0 360 640"
      role="img"
      aria-label="Ilustrasi Wayang Kulit Arjuna Tradisional"
      className="h-[350px] sm:h-[440px] lg:h-[510px] w-auto max-w-full drop-shadow-[0_18px_26px_rgba(54,37,29,0.22)]"
    >
      <defs>
        <linearGradient id="pradaGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7B277" />
          <stop offset="50%" stopColor="#A47A42" />
          <stop offset="100%" stopColor="#7C5728" />
        </linearGradient>
        <linearGradient id="kulitDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3227" />
          <stop offset="100%" stopColor="#261812" />
        </linearGradient>
        <linearGradient id="kainBeige" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2CFB0" />
          <stop offset="100%" stopColor="#C1A47A" />
        </linearGradient>
      </defs>

      {/* Gapit / Cempurit Central Support Stick */}
      <path
        d="M177 500 L174 624 C174 629, 184 629, 184 624 L181 500 Z"
        fill="url(#kulitDark)"
        stroke="#A47A42"
        strokeWidth="1.2"
      />
      <rect
        x="170"
        y="494"
        width="18"
        height="10"
        rx="4"
        fill="url(#pradaGold)"
      />

      {/* Left & Right Tuding (Hand Sticks) */}
      <line
        x1="88"
        y1="300"
        x2="64"
        y2="545"
        stroke="#5A4032"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="274"
        y1="292"
        x2="294"
        y2="538"
        stroke="#5A4032"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Flowing Selendang / Sampur (Traditional Sash) */}
      <path
        d="M150 226 C115 268, 108 350, 126 435 C132 465, 118 492, 104 512 C122 508, 144 482, 146 446 C148 395, 145 325, 165 256 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.5"
      />
      <path
        d="M214 226 C248 270, 250 356, 232 438 C226 468, 240 494, 252 510 C235 506, 214 482, 212 444 C210 392, 214 322, 196 254 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.5"
      />

      {/* Traditional Feet & Anklets (Palemahan stance) */}
      <path
        d="M148 476 L132 512 C124 522, 108 525, 102 520 C106 510, 120 502, 134 494 L140 472 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.5"
      />
      <path
        d="M206 476 L224 512 C234 522, 250 524, 256 518 C250 508, 236 502, 222 494 L214 472 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.5"
      />

      {/* Kain Dodot / Kampuh (Lower Batik Garment) */}
      <path
        d="M138 258 L222 258 C236 335, 246 418, 228 482 L190 482 L180 422 L170 482 L130 482 C114 418, 124 335, 138 258 Z"
        fill="url(#kulitDark)"
        stroke="#A47A42"
        strokeWidth="2"
      />
      {/* Batik Kawung & Tatah Sungging Lace Details on Kain */}
      <path
        d="M144 276 L216 276 L222 466 L188 466 L180 402 L172 466 L138 466 Z"
        fill="url(#kainBeige)"
        fillOpacity="0.18"
        stroke="#D7B277"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      {[305, 345, 385, 425].map((y) => (
        <g key={y} stroke="#A47A42" strokeWidth="1" opacity="0.75">
          <circle cx="156" cy={y} r="7" fill="none" />
          <circle cx="204" cy={y} r="7" fill="none" />
          <circle cx="156" cy={y} r="1.5" fill="#D7B277" />
          <circle cx="204" cy={y} r="1.5" fill="#D7B277" />
        </g>
      ))}

      {/* Ornate Belt (Pending & Epek) */}
      <path
        d="M136 242 Q180 256 224 242 L222 266 Q180 280 138 266 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.6"
      />
      <circle cx="180" cy="256" r="7" fill="#36251D" stroke="#F4EBDD" strokeWidth="1.2" />

      {/* Slender Torso (Tapered Wayang Waist) */}
      <path
        d="M132 168 Q180 182 228 168 L218 244 Q180 254 142 244 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.8"
      />
      {/* Kalung Ulur / Chest Ornament */}
      <path
        d="M150 172 C158 214, 202 214, 210 172"
        fill="none"
        stroke="#36251D"
        strokeWidth="2.2"
      />
      <path
        d="M158 174 C165 204, 195 204, 202 174"
        fill="none"
        stroke="#FAF4EA"
        strokeWidth="1.1"
        strokeDasharray="2 2"
      />

      {/* Articulated Slender Wayang Arms */}
      {/* Left Arm */}
      <path
        d="M134 172 L96 228 L88 298"
        fill="none"
        stroke="#36251D"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M134 172 L96 228 L88 298"
        fill="none"
        stroke="url(#pradaGold)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left Hand Mudra */}
      <path
        d="M88 296 C80 306, 82 320, 90 322 C96 318, 95 304, 88 296 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.3"
      />

      {/* Right Arm */}
      <path
        d="M226 172 L264 224 L274 292"
        fill="none"
        stroke="#36251D"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M226 172 L264 224 L274 292"
        fill="none"
        stroke="url(#pradaGold)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Hand Mudra */}
      <path
        d="M274 290 C282 300, 280 314, 272 316 C266 312, 267 298, 274 290 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.3"
      />

      {/* Kelat Bahu (Upper Armbands) */}
      <circle cx="128" cy="182" r="7" fill="url(#pradaGold)" stroke="#36251D" strokeWidth="1.4" />
      <circle cx="232" cy="182" r="7" fill="url(#pradaGold)" stroke="#36251D" strokeWidth="1.4" />

      {/* Neck */}
      <path d="M170 144 L190 144 L192 170 L168 170 Z" fill="url(#pradaGold)" stroke="#36251D" strokeWidth="1.4" />

      {/* Noble Bowed Face (Muka Tunduk - Classic Arjuna Profile) */}
      <path
        d="M168 96 C152 100, 144 114, 142 126 L132 132 L144 136 C146 146, 158 152, 174 150 C190 148, 200 132, 198 110 Z"
        fill="#36251D"
        stroke="#A47A42"
        strokeWidth="1.5"
      />
      {/* Refined Almond Eye (Mata Gabahan) */}
      <path
        d="M150 119 Q158 115 166 119 Q158 123 150 119 Z"
        fill="#F4EBDD"
      />
      <circle cx="157" cy="119" r="2" fill="#36251D" />

      {/* Gelung Supit Urang (Signature Arjuna Headdress) */}
      <path
        d="M162 98 C164 68, 192 42, 224 44 C244 46, 250 66, 232 80 C220 88, 206 82, 212 68 C216 58, 202 56, 194 68 C186 80, 192 102, 206 114 C196 122, 184 116, 162 98 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.8"
      />
      {/* Jamang & Garuda Mungkur Filigree */}
      <path
        d="M156 98 C170 86, 188 86, 204 102"
        fill="none"
        stroke="#FAF4EA"
        strokeWidth="1.4"
        strokeDasharray="2 2"
      />
      <path
        d="M200 108 C214 114, 224 128, 218 144 C210 140, 202 130, 198 116 Z"
        fill="url(#pradaGold)"
        stroke="#36251D"
        strokeWidth="1.4"
      />
    </svg>
  );
}
