"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Cpu,
  ExternalLink,
  IdCard,
  ParkingSquare,
  X,
  CheckCircle2,
  Camera,
  Film,
} from "lucide-react";
import { PROJECTS_DATA, ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { HeritageImage } from "@/components/HeritageImage";
import { HeritageVideo } from "@/components/HeritageVideo";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

function getProjectIcon(slug: string) {
  switch (slug) {
    case "senscro":
      return IdCard;
    case "smart-parking":
      return ParkingSquare;
    case "robot-line-follower":
      return Cpu;
    case "mini-soccer-robot":
    default:
      return Bot;
  }
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                04 · PROYEK
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-[#36251D] sm:text-5xl">
                Proyek yang Pernah Dikerjakan
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6A5244]">
              Beberapa proyek dari tugas kuliah, kegiatan robotika, dan
              eksperimen pribadi di bidang IoT, robot, dan web.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Grid: 1st Featured Full-Width + Staggered Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {PROJECTS_DATA.map((project, idx) => {
            const Icon = getProjectIcon(project.slug);
            const isFeatured = idx === 0;
            const coverImage = project.images[0];

            return (
              <Reveal
                key={project.id}
                delayMs={idx * 80}
                className={
                  isFeatured
                    ? "lg:col-span-12"
                    : idx === 1
                    ? "lg:col-span-6"
                    : idx === 2
                    ? "lg:col-span-6"
                    : "lg:col-span-12"
                }
              >
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#A47A42]/35 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#A47A42] hover:shadow-[0_18px_40px_rgba(54,37,29,0.1)] ${
                    isFeatured
                      ? "bg-[#36251D] text-[#F4EBDD]"
                      : "bg-[#FAF4EA]/90 text-[#36251D]"
                  }`}
                >
                  <div
                    className={
                      isFeatured
                        ? "grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
                        : "flex flex-col"
                    }
                  >
                    {/* Project Cover Photo Area */}
                    {coverImage && (
                      <div
                        className={
                          isFeatured
                            ? "lg:col-span-5"
                            : "mb-6 w-full"
                        }
                      >
                        <div
                          className={`overflow-hidden rounded-2xl border ${
                            isFeatured
                              ? "border-[#A47A42]/50 bg-[#241711]"
                              : "border-[#A47A42]/35 bg-[#F4EBDD]"
                          }`}
                        >
                          <div className="aspect-[16/10] w-full">
                            <HeritageImage
                              src={coverImage.src}
                              alt={coverImage.alt}
                              fallbackTitle={project.title}
                              fallbackHint={`/public${coverImage.src}`}
                              variant="project"
                              imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Project Header & Summary */}
                    <div className={isFeatured ? "lg:col-span-7" : ""}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
                              isFeatured
                                ? "border-[#A47A42]/60 bg-[#A47A42]/20 text-[#E2CFB0]"
                                : "border-[#A47A42]/35 bg-[#E2CFB0]/60 text-[#36251D]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <span
                              className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${
                                isFeatured ? "text-[#E2CFB0]" : "text-[#A47A42]"
                              }`}
                            >
                              {project.category} · {project.year}
                            </span>
                            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                            isFeatured
                              ? "bg-[#E2CFB0] text-[#36251D] hover:bg-[#A47A42] hover:text-[#F4EBDD]"
                              : "border border-[#36251D]/25 bg-[#F4EBDD] text-[#36251D] hover:bg-[#36251D] hover:text-[#F4EBDD]"
                          }`}
                        >
                          <span>Detail Teknis</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p
                        className={`mt-3 font-display text-lg italic ${
                          isFeatured ? "text-[#E2CFB0]/90" : "text-[#A47A42]"
                        }`}
                      >
                        {project.subtitle}
                      </p>

                      <p
                        className={`mt-3 max-w-3xl text-sm leading-relaxed sm:text-base ${
                          isFeatured ? "text-[#F4EBDD]/85" : "text-[#6A5244]"
                        }`}
                      >
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Metrics & Tech Stack */}
                  <div className="mt-7 space-y-5">
                    <div
                      className={`grid grid-cols-1 gap-3 rounded-2xl border p-4 sm:grid-cols-3 ${
                        isFeatured
                          ? "border-[#A47A42]/35 bg-[#241711]/60"
                          : "border-[#A47A42]/20 bg-[#F4EBDD]/75"
                      }`}
                    >
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p
                            className={`text-[10px] font-semibold uppercase tracking-wider ${
                              isFeatured ? "text-[#E2CFB0]/75" : "text-[#6A5244]"
                            }`}
                          >
                            {metric.label}
                          </p>
                          <p className="mt-1 font-display text-lg font-bold sm:text-xl">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              isFeatured
                                ? "border border-[#E2CFB0]/25 bg-[#F4EBDD]/10 text-[#F4EBDD]"
                                : "border border-[#A47A42]/25 bg-[#E2CFB0]/45 text-[#36251D]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline ${
                            isFeatured ? "text-[#E2CFB0]" : "text-[#A47A42]"
                          }`}
                        >
                          <span>Repositori</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Technical Specification Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241711]/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#A47A42]/50 bg-[#F4EBDD] p-6 sm:p-8 text-[#36251D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Tutup detail proyek"
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#A47A42]/40 bg-[#FAF4EA] text-[#36251D] transition-colors hover:bg-[#36251D] hover:text-[#F4EBDD]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A47A42]">
              {selectedProject.category} · {selectedProject.year}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 pr-10 font-display text-3xl font-bold sm:text-4xl"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 font-display text-lg italic text-[#6A5244]">
              {selectedProject.subtitle}
            </p>

            <div className="mt-6 space-y-6 border-t border-[#A47A42]/25 pt-5">
              <div>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                  Arsitektur & Cara Kerja
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#6A5244] sm:text-base">
                  {selectedProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                  Catatan Pengerjaan
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#36251D]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A47A42]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.video && (
                <div>
                  <div className="flex items-center gap-2">
                    <Film className="h-4 w-4 text-[#A47A42]" />
                    <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                      {selectedProject.video.title}
                    </h4>
                  </div>
                  <div className="mt-3">
                    <HeritageVideo
                      src={selectedProject.video.src}
                      title={selectedProject.video.title}
                      caption={selectedProject.video.caption}
                    />
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                  Teknologi & Perangkat
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#A47A42]/35 bg-[#FAF4EA] px-3 py-1 text-xs font-medium text-[#36251D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dokumentasi Foto Gallery */}
              <div>
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 text-[#A47A42]" />
                  <h4 className="text-xs font-bold tracking-wider uppercase text-[#A47A42]">
                    Dokumentasi Foto
                  </h4>
                </div>
                <div
                  className={`mt-3 grid gap-4 ${
                    selectedProject.images.length > 1
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {selectedProject.images.map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-2xl border border-[#A47A42]/40 bg-[#FAF4EA] p-2.5"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#A47A42]/25">
                        <HeritageImage
                          src={img.src}
                          alt={img.alt}
                          fallbackTitle={selectedProject.title}
                          fallbackHint={`/public${img.src}`}
                          variant="project"
                        />
                      </div>
                      {img.caption && (
                        <figcaption className="mt-2 px-1 text-xs text-[#6A5244]">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
