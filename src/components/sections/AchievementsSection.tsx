"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  BadgeCheck,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileBadge,
  Maximize2,
  X,
} from "lucide-react";
import { ACHIEVEMENTS_DATA, AchievementItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { HeritageImage } from "@/components/HeritageImage";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

const ACHIEVEMENT_FILTERS: Array<"Semua" | AchievementItem["category"]> = [
  "Semua",
  "Kompetisi Robotika",
  "Sertifikasi Teknis",
  "Akademik",
];

export function AchievementsSection() {
  const [filter, setFilter] =
    useState<(typeof ACHIEVEMENT_FILTERS)[number]>("Semua");
  const [activeItem, setActiveItem] = useState<AchievementItem | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const items =
    filter === "Semua"
      ? ACHIEVEMENTS_DATA
      : ACHIEVEMENTS_DATA.filter((a) => a.category === filter);

  const activeImages = activeItem?.images ?? [];

  const handleCloseDetail = () => {
    setPreviewIndex(null);
    setActiveItem(null);
  };

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewIndex !== null) {
          setPreviewIndex(null);
        } else {
          setActiveItem(null);
        }
      } else if (previewIndex !== null && activeImages.length > 1) {
        if (e.key === "ArrowRight") {
          setPreviewIndex((prev) =>
            prev === null ? 0 : (prev + 1) % activeImages.length
          );
        } else if (e.key === "ArrowLeft") {
          setPreviewIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + activeImages.length) % activeImages.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, previewIndex, activeImages.length]);

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                06 · SERTIFIKAT & PENCAPAIAN
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-[#36251D] sm:text-5xl">
                Catatan Pencapaian & Sertifikat
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ACHIEVEMENT_FILTERS.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#36251D] text-[#F4EBDD]"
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#A47A42]/35 bg-[#FAF4EA]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A47A42] hover:shadow-[0_14px_30px_rgba(54,37,29,0.08)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2CFB0]/75 text-[#36251D]">
                      <Award className="h-5 w-5 text-[#A47A42]" />
                    </span>
                    <span className="rounded-full border border-[#A47A42]/30 bg-[#F4EBDD] px-3 py-1 text-xs font-semibold text-[#36251D]">
                      {item.year}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A47A42]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#36251D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#6A5244]">
                    {item.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#6A5244]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#A47A42]/20 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6A5244]">
                    <BadgeCheck className="h-4 w-4 text-[#A47A42]" />
                    {item.credentialId ?? item.year}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setPreviewIndex(null);
                      setActiveItem(item);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#36251D] underline-offset-4 hover:text-[#A47A42] hover:underline"
                  >
                    <FileBadge className="h-3.5 w-3.5" />
                    <span>Detail</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Achievement Detail Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ach-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241711]/70 p-4 backdrop-blur-sm"
          onClick={handleCloseDetail}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#A47A42]/60 bg-[#FAF4EA] p-6 sm:p-8 text-[#36251D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Tutup detail pencapaian"
              onClick={handleCloseDetail}
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#A47A42]/40 bg-[#F4EBDD] text-[#36251D] transition-colors hover:bg-[#36251D] hover:text-[#F4EBDD]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="rounded-2xl border border-[#A47A42]/40 bg-[#F4EBDD]/80 p-6 text-center">
              <Award className="mx-auto h-10 w-10 text-[#A47A42]" />
              <p className="mt-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                {activeItem.category} · {activeItem.year}
              </p>
              <h3
                id="ach-modal-title"
                className="mt-2 font-display text-2xl font-bold text-[#36251D] sm:text-3xl"
              >
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#6A5244]">
                {activeItem.issuer}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#6A5244]">
                {activeItem.description}
              </p>
              {activeItem.credentialId && (
                <p className="mt-5 inline-block rounded-full border border-[#A47A42]/40 bg-[#FAF4EA] px-4 py-1 text-xs font-semibold tracking-wider text-[#36251D]">
                  ID Kredensial: {activeItem.credentialId}
                </p>
              )}
            </div>

            {/* Dokumentasi Pencapaian Gallery */}
            {activeImages.length > 0 && (
              <div className="mt-6 border-t border-[#A47A42]/25 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Camera className="h-4 w-4 text-[#A47A42]" />
                    <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                      Dokumentasi Pencapaian
                    </h4>
                  </div>
                  <span className="text-[11px] text-[#6A5244]">
                    Klik gambar untuk memperbesar
                  </span>
                </div>

                <div
                  className={`mt-3 grid gap-4 ${
                    activeImages.length > 1
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {activeImages.map((src, idx) => (
                    <button
                      key={`${activeItem.id}-${src}-${idx}`}
                      type="button"
                      onClick={() => setPreviewIndex(idx)}
                      aria-label={`Perbesar dokumentasi ${idx + 1} untuk ${activeItem.title}`}
                      className="group relative overflow-hidden rounded-2xl border border-[#A47A42]/40 bg-[#F4EBDD] p-2 text-left transition-all duration-200 hover:border-[#36251D] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#A47A42]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#A47A42]/25">
                        <HeritageImage
                          src={src}
                          alt={`${activeItem.title} — Dokumentasi ${idx + 1}`}
                          fallbackTitle={activeItem.title}
                          fallbackHint={`/public${src}`}
                          variant="project"
                          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#A47A42]/50 bg-[#36251D]/85 px-2.5 py-1 text-[10px] font-semibold text-[#F4EBDD] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3" />
                          <span>Perbesar</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lightbox / Image Preview Modal */}
      {activeItem && previewIndex !== null && activeImages[previewIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar dokumentasi pencapaian"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#241711]/88 p-4 backdrop-blur-md"
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl border border-[#A47A42]/60 bg-[#FAF4EA] p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Tutup pratinjau gambar"
              onClick={() => setPreviewIndex(null)}
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#A47A42]/50 bg-[#36251D] text-[#F4EBDD] transition-colors hover:bg-[#A47A42]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#A47A42]/30 bg-[#F4EBDD]">
              <HeritageImage
                src={activeImages[previewIndex]}
                alt={`${activeItem.title} — Pratinjau ${previewIndex + 1}`}
                fallbackTitle={activeItem.title}
                fallbackHint={`/public${activeImages[previewIndex]}`}
                variant="project"
                imgClassName="object-contain bg-[#241711]"
              />

              {activeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Gambar sebelumnya"
                    onClick={() =>
                      setPreviewIndex(
                        (previewIndex - 1 + activeImages.length) %
                          activeImages.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#A47A42]/50 bg-[#36251D]/85 text-[#F4EBDD] transition-colors hover:bg-[#A47A42]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Gambar berikutnya"
                    onClick={() =>
                      setPreviewIndex((previewIndex + 1) % activeImages.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#A47A42]/50 bg-[#36251D]/85 text-[#F4EBDD] transition-colors hover:bg-[#A47A42]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[#6A5244]">
              <span className="font-display text-base font-bold text-[#36251D]">
                {activeItem.title}
              </span>
              <span>
                Gambar {previewIndex + 1} dari {activeImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
