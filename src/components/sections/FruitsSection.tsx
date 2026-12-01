"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Citrus, Sparkles, Sprout } from "lucide-react";
import { FEATURED_FRUIT, FRUIT_TREES } from "@/data/region15";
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
      className="relative bg-[#F7F3EB] py-20 text-[#13211E] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#0F766E]">
            Capítulo 07 · Árboles Frutales de la Región
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#13211E] sm:text-6xl">
            Huertas y solares{" "}
            <span className="italic text-[#B94A44]">de la Meseta Comiteca</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#13211E]/80 sm:text-lg">
            El clima templado y semicálido de la Región XV favorece solares llenos
            de árboles frutales que perfuman los barrios tradicionales y nutren la
            cocina y dulcería local.
          </p>
        </div>

        {/* Regional Fruit Trees Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FRUIT_TREES.map((tree) => (
            <article
              key={tree.id}
              className={`rounded-2xl border p-5 transition ${
                tree.featured
                  ? "border-[#E86F68]/50 bg-[#FFF8F6] shadow-md ring-1 ring-[#E86F68]/25"
                  : "border-[#13211E]/10 bg-white/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#0F766E]">
                  {tree.featured ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#E86F68]" />
                  ) : (
                    <Citrus className="h-3.5 w-3.5" />
                  )}
                  {tree.season}
                </span>
                {tree.featured && (
                  <span className="rounded-full bg-[#E86F68]/15 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[#B94A44]">
                    Fruta elegida
                  </span>
                )}
              </div>
              <h3 className="font-display mt-2.5 text-2xl font-semibold text-[#13211E]">
                {tree.name}
              </h3>
              <p className="font-mono-code text-[11px] italic text-[#13211E]/55">
                {tree.scientificName}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#13211E]/80">
                {tree.uses}
              </p>
            </article>
          ))}
        </div>

        {/* Balanced Highlight: Selected Fruit — Guayaba (with interactive 3D viewer) */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#13211E]/12 bg-[#071A17] text-[#F7F3EB] shadow-[0_24px_70px_rgba(7,26,23,0.18)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Info & Botanical Photography */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[#E86F68]/40 bg-[#E86F68]/15 px-3 py-1 text-[11px] text-[#FCA5A5]">
                <Sprout className="h-3.5 w-3.5" />
                {FEATURED_FRUIT.badge}
              </span>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-4xl font-semibold text-[#F7F3EB] sm:text-5xl">
                  {FEATURED_FRUIT.name}
                </h3>
                <span className="font-mono-code text-xs italic text-[#5EEAD4]">
                  {FEATURED_FRUIT.scientificName}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {FEATURED_FRUIT.summary}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {FEATURED_FRUIT.properties.map((prop) => (
                  <div
                    key={prop.label}
                    className="rounded-xl border border-white/10 bg-[#050C0B]/65 p-3.5"
                  >
                    <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#F3C969]">
                      {prop.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">
                      {prop.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15">
                  <Image
                    src={FEATURED_FRUIT.image}
                    alt={FEATURED_FRUIT.imageAlt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs leading-relaxed text-white/80">
                  {FEATURED_FRUIT.nextStepNote}
                </p>
              </div>
            </div>

            {/* Right Interactive 3D Guava Viewer */}
            <div className="h-[300px] border-t border-white/10 bg-[#050C0B]/70 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l">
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
