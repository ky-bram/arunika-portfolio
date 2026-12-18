import React from "react";
import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { ParangBorder } from "@/components/ornaments/JavaneseOrnaments";

export function Footer() {
  return (
    <footer className="relative bg-[#36251D] text-[#F4EBDD]">
      <ParangBorder />

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A47A42] bg-[#241711] font-display text-xl font-bold text-[#E2CFB0]">
                A
              </span>
              <div>
                <p className="font-display text-2xl font-bold tracking-[0.16em] text-[#F4EBDD]">
                  {SITE_CONFIG.brand}
                </p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#A47A42]">
                  {SITE_CONFIG.owner}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E2CFB0]/80">
              {SITE_CONFIG.tagline}. Dokumentasi pribadi proyek perkuliahan,
              eksperimen IoT, dan kegiatan robotika.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A47A42]">
              Navigasi Halaman
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-2 text-[#E2CFB0]/85 transition-colors hover:text-[#F4EBDD]"
                  >
                    <span className="font-display text-xs italic text-[#A47A42]">
                      {item.javaneseNumeral}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex md:col-span-2 md:justify-end">
            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex items-center gap-2 rounded-full border border-[#A47A42]/60 bg-[#241711] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#E2CFB0] transition-colors hover:bg-[#A47A42] hover:text-[#F4EBDD]"
            >
              <span>Ke Atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#A47A42]/25 pt-6 text-xs text-[#E2CFB0]/65 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.brand} · {SITE_CONFIG.owner}. Seluruh hak cipta
            dilindungi.
          </p>
          <p className="font-display italic text-sm text-[#A47A42]">
            Modern Javanese Heritage
          </p>
        </div>
      </div>
    </footer>
  );
}
