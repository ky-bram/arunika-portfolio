"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { ParangBorder } from "@/components/ornaments/JavaneseOrnaments";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F4EBDD]/92 backdrop-blur-md shadow-[0_6px_28px_rgba(54,37,29,0.08)]"
          : "bg-[#F4EBDD]/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#A47A42]/60 bg-[#36251D] font-display text-lg font-semibold text-[#F4EBDD] transition-transform duration-300 group-hover:scale-105">
            A
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-[0.16em] text-[#36251D]">
              {SITE_CONFIG.brand}
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-[0.2em] uppercase text-[#A47A42]">
              Javanese Heritage
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#36251D] bg-[#E2CFB0]/70"
                    : "text-[#6A5244] hover:text-[#36251D] hover:bg-[#E2CFB0]/35"
                }`}
              >
                <span className="mr-1 font-display text-xs italic text-[#A47A42]">
                  {item.javaneseNumeral}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Quick CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#36251D] bg-[#36251D] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#F4EBDD] transition-all duration-200 hover:bg-[#A47A42] hover:border-[#A47A42]"
          >
            <span>Kontak</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A47A42]/45 bg-[#FAF4EA] text-[#36251D] transition-colors hover:bg-[#E2CFB0] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Parang border under header */}
      <ParangBorder className="opacity-70" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#A47A42]/30 bg-[#F4EBDD] px-5 pb-6 pt-4 shadow-lg lg:hidden">
          <nav aria-label="Navigasi Mobile" className="grid grid-cols-1 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#36251D] text-[#F4EBDD]"
                      : "text-[#36251D] hover:bg-[#E2CFB0]/60"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-display text-xs italic ${
                      isActive ? "text-[#E2CFB0]" : "text-[#A47A42]"
                    }`}
                  >
                    {item.javaneseNumeral}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
