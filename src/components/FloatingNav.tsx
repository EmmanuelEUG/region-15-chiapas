"use client";

import React, { useEffect, useState } from "react";
import { Compass, Menu, X } from "lucide-react";
import { NAV_CHAPTERS } from "@/data/region15";

export function FloatingNav() {
  const [activeId, setActiveId] = useState<string>(NAV_CHAPTERS[0].id);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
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
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/12 bg-[#061513]/82 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-[#F7F3EB] transition hover:text-[#14B8A6]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14B8A6]/40 bg-[#14B8A6]/15 text-[#14B8A6]">
            <Compass className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#D9A441]">
            Región XV
          </span>
          <span className="hidden text-xs text-white/60 sm:inline">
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
                      ? "bg-[#14B8A6]/20 text-[#5EEAD4] ring-1 ring-[#14B8A6]/40"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="font-mono-code mr-1 text-[10px] opacity-60">
                    {ch.number}
                  </span>
                  {ch.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Abrir índice de capítulos"
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F7F3EB] lg:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>Capítulos</span>
        </button>
      </nav>

      {/* Scroll progress hairline */}
      <div className="mx-auto mt-1.5 h-[2px] max-w-5xl overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-[#14B8A6] via-[#D9A441] to-[#E86F68] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile collapsible chapter drawer */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-md rounded-2xl border border-white/15 bg-[#071A17]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                  activeId === ch.id
                    ? "bg-[#14B8A6]/20 text-[#5EEAD4] ring-1 ring-[#14B8A6]/40"
                    : "bg-white/5 text-white/80 hover:bg-white/10"
                }`}
              >
                <span className="font-mono-code text-[10px] text-[#D9A441]">
                  {ch.number}
                </span>
                <span>{ch.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
