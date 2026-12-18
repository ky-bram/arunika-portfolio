"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Mail,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { CONTACT_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { UkiranDivider } from "@/components/ornaments/JavaneseOrnaments";

function SocialBrandIcon({ id, className = "h-5 w-5" }: { id: string; className?: string }) {
  if (id === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderSubject, setSenderSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is restricted
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || `Kolaborasi ARUNIKA — ${senderName || "Pengunjung"}`
    );
    const body = encodeURIComponent(
      `Halo Eky Bryan Ramadhana,\n\nNama: ${senderName || "-"}\n\n${message}`
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#E2CFB0]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <UkiranDivider className="mb-14" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#A47A42]">
                {CONTACT_DATA.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-[#36251D] sm:text-5xl">
                {CONTACT_DATA.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6A5244]">
                {CONTACT_DATA.description}
              </p>

              {/* Email Card with Copy Button */}
              <div className="mt-8 rounded-2xl border border-[#A47A42]/40 bg-[#FAF4EA] p-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A47A42]">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#36251D] hover:text-[#A47A42]"
                  >
                    <Mail className="h-4 w-4 text-[#A47A42]" />
                    <span className="break-all text-sm sm:text-base">
                      {CONTACT_DATA.email}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#A47A42]/45 bg-[#F4EBDD] px-3.5 py-1.5 text-xs font-semibold text-[#36251D] transition-colors hover:bg-[#36251D] hover:text-[#F4EBDD]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 space-y-3">
                {CONTACT_DATA.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#A47A42]/30 bg-[#FAF4EA]/85 px-5 py-4 transition-all duration-200 hover:border-[#36251D] hover:bg-[#FAF4EA]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2CFB0]/75 text-[#36251D] transition-colors group-hover:bg-[#36251D] group-hover:text-[#F4EBDD]">
                          <SocialBrandIcon id={social.id} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-display text-xl font-bold text-[#36251D]">
                            {social.label}
                          </p>
                          <p className="text-xs text-[#6A5244]">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A47A42] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Client-side Mailto Composer */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-[#A47A42]/40 bg-[#FAF4EA] p-7 sm:p-9 shadow-[0_14px_34px_rgba(54,37,29,0.06)]"
              >
                <h3 className="font-display text-3xl font-bold text-[#36251D]">
                  Kirim Pesan Cepat
                </h3>
                <p className="mt-1 text-sm text-[#6A5244]">
                  Pesan akan membuka aplikasi email Anda secara langsung tanpa
                  perantara server.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#36251D]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Misal: Budi Santoso"
                      className="mt-2 w-full rounded-xl border border-[#A47A42]/40 bg-[#F4EBDD]/60 px-4 py-3 text-sm text-[#36251D] placeholder:text-[#6A5244]/55 focus:border-[#36251D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#36251D]"
                    >
                      Topik / Subjek
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={senderSubject}
                      onChange={(e) => setSenderSubject(e.target.value)}
                      placeholder="Misal: Riset IoT / Robotika"
                      className="mt-2 w-full rounded-xl border border-[#A47A42]/40 bg-[#F4EBDD]/60 px-4 py-3 text-sm text-[#36251D] placeholder:text-[#6A5244]/55 focus:border-[#36251D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#36251D]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pesan, ajakan kolaborasi, atau diskusi akademik Anda..."
                    className="mt-2 w-full rounded-xl border border-[#A47A42]/40 bg-[#F4EBDD]/60 px-4 py-3 text-sm text-[#36251D] placeholder:text-[#6A5244]/55 focus:border-[#36251D] focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#36251D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F4EBDD] transition-all duration-200 hover:bg-[#A47A42]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Buka di Aplikasi Email</span>
                  </button>

                  {sentNotice && (
                    <span className="text-xs font-medium text-[#A47A42]">
                      Membuka draf email Anda...
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
