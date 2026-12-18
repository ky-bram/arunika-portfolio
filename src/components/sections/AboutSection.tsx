import React from "react";
import { BookOpen, GraduationCap, MapPin, Quote } from "lucide-react";
import { ABOUT_DATA, SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { HeritageImage } from "@/components/HeritageImage";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        {/* Row 1: Asymmetric Profile Narrative (left) + Profile Photo Frame (right) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Asymmetric Column: Profile & Heritage Philosophy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                {ABOUT_DATA.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-[#36251D] sm:text-5xl">
                {ABOUT_DATA.title}
              </h2>
              <p className="mt-5 font-display text-xl italic leading-relaxed text-[#6A5244]">
                {ABOUT_DATA.lead}
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#6A5244]">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Javanese Philosophy Plaque */}
              <div className="mt-8 rounded-2xl border border-[#A47A42]/45 bg-[#36251D] p-6 text-[#F4EBDD] shadow-[0_14px_30px_rgba(54,37,29,0.14)]">
                <div className="flex items-start gap-3">
                  <Quote className="mt-1 h-5 w-5 shrink-0 text-[#A47A42]" />
                  <div>
                    <p className="font-display text-xl italic font-semibold tracking-wide text-[#E2CFB0]">
                      “{SITE_CONFIG.javaneseQuote.text}”
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#F4EBDD]/80">
                      {SITE_CONFIG.javaneseQuote.meaning}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Asymmetric Column: Personal Profile Photo with Javanese Gold Frame */}
          <div className="lg:col-span-5">
            <Reveal delayMs={100}>
              <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
                <div className="relative rounded-3xl border border-[#A47A42]/55 bg-[#FAF4EA] p-3.5 shadow-[0_18px_40px_rgba(54,37,29,0.1)]">
                  {/* Inner gold hairline & Javanese corner accents */}
                  <div className="relative overflow-hidden rounded-2xl border border-[#A47A42]/40">
                    <div className="aspect-[4/5] w-full">
                      <HeritageImage
                        src="/images/profile.png"
                        alt={`Foto profil ${SITE_CONFIG.owner}`}
                        fallbackTitle={SITE_CONFIG.owner}
                        fallbackHint="/public/images/profile.png"
                        variant="profile"
                      />
                    </div>
                  </div>

                  {/* Subtle caption plate */}
                  <div className="mt-3.5 flex items-center justify-between px-1.5 pb-1">
                    <div>
                      <p className="font-display text-lg font-bold text-[#36251D]">
                        {SITE_CONFIG.owner}
                      </p>
                      <p className="text-[11px] font-medium tracking-wider uppercase text-[#A47A42]">
                        {SITE_CONFIG.brand} · Profil Pribadi
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rotate-45 border border-[#A47A42] bg-[#E2CFB0]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Row 2: Education & Academic Focus */}
        <div className="mt-14">
          <Reveal delayMs={140}>
            <div className="rounded-3xl border border-[#A47A42]/35 bg-[#FAF4EA]/85 p-6 sm:p-9 shadow-[0_10px_32px_rgba(54,37,29,0.05)]">
              <div className="flex items-center justify-between border-b border-[#A47A42]/25 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E2CFB0] text-[#36251D]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#36251D]">
                      Pendidikan & Fokus Belajar
                    </h3>
                    <p className="text-xs tracking-wider uppercase text-[#A47A42]">
                      Riwayat Pendidikan
                    </p>
                  </div>
                </div>
                <BookOpen className="hidden h-5 w-5 text-[#A47A42]/70 sm:block" />
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {ABOUT_DATA.education.map((edu, index) => (
                  <article
                    key={edu.degree}
                    className={`relative rounded-2xl border border-[#A47A42]/25 bg-[#F4EBDD]/70 p-5 sm:p-6 transition-all duration-300 hover:border-[#A47A42]/60 hover:bg-[#FAF4EA] ${
                      index === 0 ? "ring-1 ring-[#A47A42]/20" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#E2CFB0]/80 px-3 py-1 text-xs font-semibold text-[#36251D]">
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#6A5244]">
                        <MapPin className="h-3.5 w-3.5 text-[#A47A42]" />
                        {edu.location}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-2xl font-bold text-[#36251D]">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-medium text-[#A47A42]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-sm text-[#6A5244]">
                      <span className="font-semibold text-[#36251D]">
                        Konsentrasi:
                      </span>{" "}
                      {edu.focus}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#A47A42]/20 pt-3">
                      {edu.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6A5244]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A47A42]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
