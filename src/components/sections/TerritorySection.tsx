"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Mountain, Waves } from "lucide-react";
import { REGION_OVERVIEW, TERRITORY_FRAMES } from "@/data/region15";
import { prefersReducedMotion } from "@/components/three/webglSupport";
import { AltitudeProfileSvg } from "@/components/sections/AltitudeProfileSvg";

gsap.registerPlugin(ScrollTrigger);

const FRAME_ICONS = {
  orografia: Mountain,
  hidrografia: Waves,
  altitud: Layers,
};

export function TerritorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".territory-step");
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentFrame = TERRITORY_FRAMES[activeIndex];

  return (
    <section
      id="territorio"
      ref={sectionRef}
      className="relative bg-[#050C0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#5EEAD4]">
            Capítulo 01 · Áreas, Orografía e Hidrografía
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#F7F3EB] sm:text-6xl">
            Un territorio moldeado por{" "}
            <span className="italic text-[#D9A441]">mesetas, cumbres y agua</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            Con <strong className="text-[#F7F3EB]">7,243.35 km²</strong> (
            {REGION_OVERVIEW.shareOfState}), la Región XV es la{" "}
            <strong className="text-[#5EEAD4]">{REGION_OVERVIEW.rankInChiapas.toLowerCase()}</strong>.
            Desliza para recorrer cómo el relieve y la hidrología esculpen sus paisajes.
          </p>
        </div>

        {/* Interactive Frame Selector Pills (handy on mobile + desktop) */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TERRITORY_FRAMES.map((frame, idx) => {
            const Icon = FRAME_ICONS[frame.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                  isActive
                    ? "bg-[#14B8A6] text-[#050C0B] shadow-[0_0_24px_rgba(20,184,166,0.35)]"
                    : "border border-white/15 bg-white/5 text-white/80 hover:border-[#14B8A6]/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  0{idx + 1}. {frame.eyebrow}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrollytelling Split Stage: Sticky visual frame on desktop + Scroll narrative steps */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Visual Frame Viewport (desktop) / Active Frame Viewport (mobile) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div
              data-testid="territory-stage-viewport"
              className={`relative w-full rounded-3xl border border-white/12 bg-[#071A17] shadow-[0_24px_70px_rgba(0,0,0,0.55)] ${
                currentFrame.image
                  ? "aspect-[16/10] overflow-hidden"
                  : "overflow-visible"
              }`}
            >
              {currentFrame.image ? (
                TERRITORY_FRAMES.filter((f) => Boolean(f.image)).map((frame) => {
                  const frameIdx = TERRITORY_FRAMES.findIndex(
                    (f) => f.id === frame.id,
                  );
                  const isVisible = frameIdx === activeIndex;
                  return (
                    <div
                      key={frame.id}
                      aria-hidden={!isVisible}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isVisible
                          ? "scale-100 opacity-100"
                          : "pointer-events-none scale-105 opacity-0"
                      }`}
                    >
                      <Image
                        src={frame.image!}
                        alt={frame.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050C0B] via-[#050C0B]/20 to-transparent" />
                      <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#5EEAD4]">
                            Frame 0{frameIdx + 1} / 03
                          </span>
                          <p className="font-display text-2xl font-semibold text-[#F7F3EB]">
                            {frame.eyebrow}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/15 bg-[#050C0B]/80 px-3.5 py-2 backdrop-blur-md">
                          <p className="font-display text-xl font-semibold text-[#D9A441]">
                            {frame.metric.value}
                          </p>
                          <p className="text-[11px] text-white/70">
                            {frame.metric.label}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <AltitudeProfileSvg />
              )}
            </div>

            {/* Frame progress indicator dots */}
            <div className="mt-4 flex items-center justify-between text-xs text-white/60">
              <span className="font-mono-code uppercase tracking-wider text-[#5EEAD4]">
                Vista activa: {currentFrame.eyebrow}
              </span>
              <div className="flex items-center gap-1.5">
                {TERRITORY_FRAMES.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-label={`Ver ${f.eyebrow}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-[#14B8A6]"
                        : "w-2 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Scroll-triggered Narrative Steps */}
          <div className="space-y-6 lg:col-span-5">
            {TERRITORY_FRAMES.map((frame, idx) => {
              const Icon = FRAME_ICONS[frame.id];
              const isActive = idx === activeIndex;
              return (
                <article
                  key={frame.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`territory-step cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? "border-[#14B8A6]/50 bg-[#0A221E] shadow-[0_14px_40px_rgba(20,184,166,0.12)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-[#14B8A6]/20 text-[#5EEAD4]"
                          : "bg-white/5 text-white/60"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#D9A441]">
                      0{idx + 1} · {frame.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#F7F3EB]">
                    {frame.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {frame.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {frame.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#F7F3EB]/85"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14B8A6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
