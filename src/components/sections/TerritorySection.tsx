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
      className="paper-texture relative bg-[#FCF8EE] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#939947]">
            Capítulo 01 · Áreas, Orografía e Hidrografía
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
            Un territorio moldeado por{" "}
            <span className="italic text-[#E95543]">mesetas, cumbres y agua</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#3B3024]/85 sm:text-lg">
            Con <strong className="text-[#241C14]">7,243.35 km²</strong> (
            {REGION_OVERVIEW.shareOfState}), la Región XV es la{" "}
            <strong className="text-[#939947]">
              {REGION_OVERVIEW.rankInChiapas.toLowerCase()}
            </strong>
            . Recorre cómo el relieve y la hidrología esculpen sus paisajes.
          </p>
        </div>

        {/* Selector pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TERRITORY_FRAMES.map((frame, idx) => {
            const Icon = FRAME_ICONS[frame.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#E95543] text-[#FCF8EE] shadow-md"
                    : "border border-[#939947]/35 bg-[#F4ECDC] text-[#241C14] hover:border-[#E95543]/50"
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

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div
              data-testid="territory-stage-viewport"
              className={`relative w-full rounded-3xl border-2 border-[#939947]/30 bg-[#241C14] shadow-[0_24px_60px_rgba(36,28,20,0.18)] ${
                currentFrame.image
                  ? "aspect-[16/10] overflow-hidden"
                  : "overflow-visible"
              }`}
            >
              {currentFrame.image ? (
                TERRITORY_FRAMES.filter((f) => Boolean(f.image)).map(
                  (frame) => {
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#241C14] via-[#241C14]/20 to-transparent" />
                        <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                          <div>
                            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#FFF994]">
                              Vista 0{frameIdx + 1} / 03
                            </span>
                            <p className="font-display text-2xl font-semibold text-[#FCF8EE]">
                              {frame.eyebrow}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#FFF994]/25 bg-[#241C14]/82 px-3.5 py-2 backdrop-blur-md">
                            <p className="font-display text-xl font-semibold text-[#FFE04A]">
                              {frame.metric.value}
                            </p>
                            <p className="text-[11px] text-[#FCF8EE]/80">
                              {frame.metric.label}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  },
                )
              ) : (
                <AltitudeProfileSvg />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#3B3024]/75">
              <span className="font-mono-code uppercase tracking-wider text-[#939947]">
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
                        ? "w-8 bg-[#E95543]"
                        : "w-2 bg-[#939947]/40 hover:bg-[#939947]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            {TERRITORY_FRAMES.map((frame, idx) => {
              const Icon = FRAME_ICONS[frame.id];
              const isActive = idx === activeIndex;
              return (
                <article
                  key={frame.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`territory-step cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? "border-[#E95543]/55 bg-[#FFFDF7] shadow-[0_14px_35px_rgba(233,85,67,0.12)] ring-1 ring-[#FFE04A]/50"
                      : "border-[#939947]/25 bg-[#F4ECDC]/70 hover:border-[#939947]/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-[#E95543] text-[#FCF8EE]"
                          : "bg-[#939947]/20 text-[#666B2B]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#939947]">
                      0{idx + 1} · {frame.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#241C14]">
                    {frame.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3B3024]/85">
                    {frame.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#939947]/20 pt-4">
                    {frame.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#241C14]/85"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E95543]" />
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
