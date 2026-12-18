"use client";

import React, { useState } from "react";
import { Bot, Code2, Cpu, Globe } from "lucide-react";
import { SKILLS_DATA, SkillDomain } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

function DomainIcon({
  id,
  className = "h-5 w-5",
}: {
  id: SkillDomain["id"];
  className?: string;
}) {
  switch (id) {
    case "web":
      return <Globe className={className} />;
    case "iot":
      return <Cpu className={className} />;
    case "programming":
      return <Code2 className={className} />;
    case "robotics":
      return <Bot className={className} />;
  }
}

export function SkillsSection() {
  const [activeDomainId, setActiveDomainId] =
    useState<SkillDomain["id"]>("web");

  const activeDomain =
    SKILLS_DATA.find((d) => d.id === activeDomainId) ?? SKILLS_DATA[0];

  return (
    <section
      id="skills"
      className="relative bg-[#E2CFB0]/28 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                05 · KEAHLIAN
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-[#36251D] sm:text-5xl">
                Bidang yang Ditekuni
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6A5244]">
              Teknologi dan alat yang biasa saya gunakan saat mengerjakan proyek
              web, mikrokontroler, maupun robotika.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 4-Domain Selector Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {SKILLS_DATA.map((domain) => {
              const isSelected = domain.id === activeDomain.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveDomainId(domain.id)}
                  className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#36251D] bg-[#36251D] text-[#F4EBDD] shadow-[0_14px_28px_rgba(54,37,29,0.16)]"
                      : "border-[#A47A42]/30 bg-[#FAF4EA]/90 text-[#36251D] hover:border-[#A47A42] hover:bg-[#FAF4EA]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-[#A47A42] text-[#F4EBDD]"
                        : "bg-[#E2CFB0]/70 text-[#36251D] group-hover:bg-[#E2CFB0]"
                    }`}
                  >
                    <DomainIcon id={domain.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold">
                      {domain.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs ${
                        isSelected ? "text-[#E2CFB0]" : "text-[#A47A42]"
                      }`}
                    >
                      {domain.javaneseSubtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Domain Detail Panel */}
          <div className="lg:col-span-7">
            <Reveal key={activeDomain.id}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#A47A42]/35 bg-[#FAF4EA] p-7 sm:p-9 shadow-[0_12px_32px_rgba(54,37,29,0.06)]">
                <div>
                  <div className="flex items-center gap-3 border-b border-[#A47A42]/20 pb-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2CFB0] text-[#36251D]">
                      <DomainIcon id={activeDomain.id} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-3xl font-bold text-[#36251D]">
                        {activeDomain.title}
                      </h3>
                      <p className="text-xs font-medium tracking-wider uppercase text-[#A47A42]">
                        {activeDomain.javaneseSubtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#6A5244] sm:text-base">
                    {activeDomain.description}
                  </p>

                  {/* Capability Bars */}
                  <div className="mt-7 space-y-4">
                    {activeDomain.capabilities.map((cap) => (
                      <div key={cap.name}>
                        <div className="flex items-center justify-between text-xs font-semibold text-[#36251D] sm:text-sm">
                          <span>{cap.name}</span>
                          <span className="font-display text-base text-[#A47A42]">
                            {cap.level}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E2CFB0]/70">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#36251D] to-[#A47A42] transition-all duration-500"
                            style={{ width: `${cap.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Tools & Stack */}
                <div className="mt-8 border-t border-[#A47A42]/20 pt-5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A47A42]">
                    Perangkat & Teknologi Inti
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDomain.coreTools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[#A47A42]/35 bg-[#F4EBDD] px-3.5 py-1.5 text-xs font-semibold text-[#36251D]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
