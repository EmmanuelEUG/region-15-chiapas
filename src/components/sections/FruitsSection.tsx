"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Citrus, Sparkles, Sprout } from "lucide-react";
import { FEATURED_FRUIT, FRUIT_TREES, ROSAYABA_URL } from "@/data/region15";
import {
  usePrefersReducedMotion,
  useWebGLSupported,
} from "@/components/three/webglSupport";
import { GuavaViewerFallback } from "@/components/three/GuavaViewerFallback";

const GuavaViewer3D = dynamic(
  () => import("@/components/three/GuavaViewer3D"),
  {
    ssr: false,
    loading: () => <GuavaViewerFallback />,
  },
);

export function FruitsSection() {
  const webglReady = useWebGLSupported();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="frutales"
      className="paper-texture relative bg-[#FCF8EE] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#939947]">
            Capítulo 07 · Árboles Frutales de la Región
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
            Huertas y solares{" "}
            <span className="italic text-[#E95543]">de la Meseta Comiteca</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#3B3024]/85 sm:text-lg">
            El clima templado y semicálido de la Región XV favorece solares
            llenos de árboles frutales que perfuman los barrios tradicionales y
            nutren la cocina y dulcería local.
          </p>
        </div>

        {/* Regional Fruit Trees Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FRUIT_TREES.map((tree) => (
            <article
              key={tree.id}
              className={`rounded-2xl border p-5 transition ${
                tree.featured
                  ? "border-[#E95543]/55 bg-[#FFF9E8] shadow-md ring-2 ring-[#FFE04A]/65"
                  : "border-[#939947]/25 bg-[#FFFDF7]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#666B2B]">
                  {tree.featured ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#E95543]" />
                  ) : (
                    <Citrus className="h-3.5 w-3.5 text-[#939947]" />
                  )}
                  {tree.season}
                </span>
                {tree.featured && (
                  <span className="rounded-full bg-[#E95543] px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[#FCF8EE]">
                    Fruta elegida
                  </span>
                )}
              </div>
              <h3 className="font-display mt-2.5 text-2xl font-semibold text-[#241C14]">
                {tree.name}
              </h3>
              <p className="font-mono-code text-[11px] italic text-[#939947]">
                {tree.scientificName}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3B3024]/85">
                {tree.uses}
              </p>
            </article>
          ))}
        </div>

        {/* Balanced Highlight: Selected Fruit — Guayaba (with interactive 3D viewer) */}
        <div className="mt-12 overflow-hidden rounded-3xl border-2 border-[#939947]/35 bg-[#241C14] text-[#FCF8EE] shadow-[0_24px_65px_rgba(36,28,20,0.2)]">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[#FF9781]/25 px-3 py-1 text-[11px] font-semibold text-[#FF9781]">
                <Sprout className="h-3.5 w-3.5 text-[#FFE04A]" />
                {FEATURED_FRUIT.badge}
              </span>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-4xl font-semibold text-[#FCF8EE] sm:text-5xl">
                  {FEATURED_FRUIT.name}
                </h3>
                <span className="font-mono-code text-xs italic text-[#CFD55F]">
                  {FEATURED_FRUIT.scientificName}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#FCF8EE]/85 sm:text-base">
                {FEATURED_FRUIT.summary}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {FEATURED_FRUIT.properties.map((prop) => (
                  <div
                    key={prop.label}
                    className="rounded-xl border border-[#FFF994]/18 bg-[#35291E]/85 p-3.5"
                  >
                    <p className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#FFE04A]">
                      {prop.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#FCF8EE]/85">
                      {prop.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#FFF994]/25 bg-[#35291E]/75 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#FFE04A]/35">
                    <Image
                      src={FEATURED_FRUIT.image}
                      alt={FEATURED_FRUIT.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[#FFF994]/95">
                    {FEATURED_FRUIT.nextStepNote}
                  </p>
                </div>
                <a
                  href={ROSAYABA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FFE04A] px-4 py-2.5 text-xs font-bold text-[#241C14] shadow-md transition hover:bg-[#FFF994]"
                >
                  <span>Visitar Rosayaba</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="h-[300px] border-t border-[#FFF994]/15 bg-[#1C150F] lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l">
              {webglReady ? (
                <GuavaViewer3D reducedMotion={reducedMotion} />
              ) : (
                <GuavaViewerFallback />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
