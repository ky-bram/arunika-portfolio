"use client";

import React, { useState } from "react";
import { Calendar, Layers } from "lucide-react";
import { JOURNEY_DATA, JourneyItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

const CATEGORIES: Array<"Semua" | JourneyItem["category"]> = [
  "Semua",
  "Akademik",
  "Riset & Akademik",
  "Riset & Kompetisi",
  "Organisasi",
];

export function JourneySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("Semua");

  const filteredItems =
    selectedCategory === "Semua"
      ? JOURNEY_DATA
      : JOURNEY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="journey"
      className="relative bg-[#E2CFB0]/28 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                03 · PERJALANAN AKADEMIK & PENGALAMAN
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-[#36251D] sm:text-5xl">
                Pengalaman & Proses Belajar
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter kategori perjalanan"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                      active
                        ? "bg-[#36251D] text-[#F4EBDD] shadow-sm"
                        : "border border-[#A47A42]/40 bg-[#FAF4EA] text-[#6A5244] hover:border-[#36251D] hover:text-[#36251D]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Editorial Timeline */}
        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#A47A42] via-[#A47A42]/50 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="group relative rounded-2xl border border-[#A47A42]/30 bg-[#FAF4EA]/90 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A47A42] hover:shadow-[0_14px_30px_rgba(54,37,29,0.08)]">
                  {/* Batik Kawung Diamond Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A47A42] bg-[#F4EBDD] transition-transform duration-300 group-hover:scale-110 sm:-left-[33px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#36251D]" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#A47A42]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.period}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A47A42]/35 bg-[#E2CFB0]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#36251D]">
                      <Layers className="h-3 w-3 text-[#A47A42]" />
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#36251D] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#A47A42]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#6A5244] sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#A47A42]/25 bg-[#F4EBDD] px-2.5 py-1 text-xs font-medium text-[#36251D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
