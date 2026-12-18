import React from "react";
import { ArrowDownRight, Compass, Sparkles } from "lucide-react";
import { HERO_DATA } from "@/data/portfolio";
import { ArjunaWayang } from "@/components/ArjunaWayang";
import { KawungPattern } from "@/components/ornaments/JavaneseOrnaments";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      {/* Subtle Kawung batik texture in background */}
      <div className="absolute inset-0 -z-20">
        <KawungPattern opacity={0.055} />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Grid: Intro Left (7 cols), Large Full-Body Arjuna Right (5 cols) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Introduction */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#A47A42]/45 bg-[#FAF4EA]/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A47A42]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>

            <p className="mt-7 font-display text-xl italic text-[#A47A42] sm:text-2xl">
              {HERO_DATA.greeting}
            </p>

            <h1 className="mt-2 font-display text-5xl font-bold leading-[1.03] tracking-tight text-[#36251D] sm:text-6xl xl:text-7xl">
              {HERO_DATA.name}
            </h1>

            <div className="mt-5 flex items-center gap-4">
              <span className="h-px w-12 bg-[#A47A42]" />
              <p className="font-display text-xl font-medium text-[#6A5244] sm:text-2xl">
                {HERO_DATA.headline}
              </p>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6A5244] sm:text-lg">
              {HERO_DATA.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={HERO_DATA.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#36251D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F4EBDD] shadow-[0_10px_24px_rgba(54,37,29,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A47A42]"
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={HERO_DATA.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#A47A42]/60 bg-[#FAF4EA]/75 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#36251D] transition-all duration-300 hover:border-[#36251D] hover:bg-[#E2CFB0]/70"
              >
                <Compass className="h-4 w-4 text-[#A47A42]" />
                <span>{HERO_DATA.secondaryCta.label}</span>
              </a>
            </div>

            {/* Editorial Metadata Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#A47A42]/30 pt-6 sm:grid-cols-3">
              {HERO_DATA.editorialMetrics.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A47A42]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#36251D]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Large Full-Body Traditional Wayang Arjuna */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative flex w-full max-w-[440px] items-center justify-center rounded-t-[13rem] rounded-b-[2rem] border border-[#A47A42]/40 bg-gradient-to-b from-[#FAF4EA]/75 via-[#F4EBDD]/45 to-[#E2CFB0]/25 px-6 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-10">
              <ArjunaWayang className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
