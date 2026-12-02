"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Compass, Menu, X } from "lucide-react";
import { NAV_CHAPTERS, ROSAYABA_URL } from "@/data/region15";

export function FloatingNav() {
  const [activeId, setActiveId] = useState<string>(NAV_CHAPTERS[0].id);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(
          Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)),
        );
      }

      for (let i = NAV_CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          setActiveId(NAV_CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Navegación de capítulos"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#939947]/30 bg-[#FCF8EE]/92 px-4 py-2.5 text-[#241C14] shadow-[0_12px_36px_rgba(36,28,20,0.16)] backdrop-blur-xl"
      >
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[#241C14] transition hover:text-[#E95543]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E95543] text-[#FCF8EE]">
            <Compass className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#241C14]">
            Región XV
          </span>
          <span className="hidden text-xs font-medium text-[#6C6B32] sm:inline">
            · Chiapas
          </span>
        </a>

        {/* Desktop chapter links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <li key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#E95543] text-[#FCF8EE] shadow-sm"
                      : "text-[#3B3024]/80 hover:bg-[#FFF994]/55 hover:text-[#241C14]"
                  }`}
                >
                  <span className="font-mono-code mr-1 text-[10px] opacity-75">
                    {ch.number}
                  </span>
                  {ch.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={ROSAYABA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full bg-[#FFE04A] px-3.5 py-1.5 text-xs font-bold text-[#241C14] shadow-sm transition hover:bg-[#E95543] hover:text-[#FCF8EE] sm:inline-flex"
          >
            <span>Rosayaba</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Abrir índice de capítulos"
            className="flex items-center gap-1.5 rounded-full border border-[#939947]/35 bg-[#F4ECDC] px-3 py-1.5 text-xs font-semibold text-[#241C14] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Capítulos</span>
          </button>
        </div>
      </nav>

      {/* Warm Heritage Scroll Progress Hairline */}
      <div className="mx-auto mt-1.5 h-[3px] max-w-5xl overflow-hidden rounded-full bg-[#241C14]/15">
        <div
          className="h-full bg-gradient-to-r from-[#939947] via-[#FFE04A] to-[#E95543] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile collapsible chapter drawer */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-md rounded-2xl border border-[#939947]/30 bg-[#FCF8EE]/98 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                  activeId === ch.id
                    ? "bg-[#E95543] text-[#FCF8EE]"
                    : "bg-[#F4ECDC] text-[#241C14] hover:bg-[#FFF994]/60"
                }`}
              >
                <span
                  className={`font-mono-code text-[10px] ${
                    activeId === ch.id ? "text-[#FFF994]" : "text-[#939947]"
                  }`}
                >
                  {ch.number}
                </span>
                <span>{ch.label}</span>
              </a>
            ))}
            <a
              href={ROSAYABA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 mt-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#FFE04A] px-3 py-2.5 text-xs font-bold text-[#241C14]"
            >
              <span>Conoce nuestra empresa: Rosayaba</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
