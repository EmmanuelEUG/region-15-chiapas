"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HeartHandshake, Sparkles } from "lucide-react";
import { REGIONAL_COSTUMES, TOJOLABAL_INFO } from "@/data/region15";

export function CultureCostumesSection() {
  const [costumeTab, setCostumeTab] = useState<"femenino" | "masculino">(
    "femenino",
  );
  const currentCostume = REGIONAL_COSTUMES[costumeTab];

  return (
    <section
      id="cultura"
      className="relative bg-[#F7F3EB] py-20 text-[#13211E] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part A: Pueblo Maya Tojolabal (Etnias) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#0F766E]">
              Capítulo 04 · Etnias y Trajes Regionales
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#13211E] sm:text-6xl">
              {TOJOLABAL_INFO.name}:{" "}
              <span className="italic text-[#0F766E]">la fuerza del nosotros</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#13211E]/80 sm:text-lg">
              {TOJOLABAL_INFO.description}
            </p>
          </div>

          <div className="rounded-2xl border border-[#13211E]/12 bg-[#EBE4D6]/80 p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              <HeartHandshake className="h-4 w-4" />
              <span>Identidad Lingüística</span>
            </div>
            <p className="font-display mt-2 text-3xl font-semibold text-[#13211E]">
              {TOJOLABAL_INFO.nativeTerm}
            </p>
            <p className="mt-1 text-sm font-medium text-[#9A6B19]">
              {TOJOLABAL_INFO.meaning}
            </p>
            <p className="mt-3 border-t border-[#13211E]/10 pt-3 text-xs leading-relaxed text-[#13211E]/75">
              <strong className="text-[#13211E]">Presencia principal:</strong>{" "}
              {TOJOLABAL_INFO.heartland}
            </p>
          </div>
        </div>

        {/* 3 Tojolabal Cultural Pillars */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TOJOLABAL_INFO.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#13211E]/10 bg-white/75 p-5 shadow-sm"
            >
              <span className="font-mono-code text-xs text-[#0F766E]">
                0{idx + 1}
              </span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#13211E]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#13211E]/75">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Part B: Trajes Regionales Interactive Showcase */}
        <div className="mt-16 rounded-3xl border border-[#13211E]/12 bg-[#071A17] p-6 text-[#F7F3EB] shadow-[0_24px_70px_rgba(7,26,23,0.2)] sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-code inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#5EEAD4]">
                <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" />
                Indumentaria Tradicional
              </p>
              <h3 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
                Trajes Regionales de la Meseta
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Selector de traje regional"
              className="inline-flex self-start rounded-full border border-white/15 bg-black/35 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={costumeTab === "femenino"}
                onClick={() => setCostumeTab("femenino")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  costumeTab === "femenino"
                    ? "bg-[#E86F68] text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Traje Femenino
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={costumeTab === "masculino"}
                onClick={() => setCostumeTab("masculino")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  costumeTab === "masculino"
                    ? "bg-[#14B8A6] text-[#050C0B]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Traje Masculino
              </button>
            </div>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            {/* Editorial Costume Portrait */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050C0B]">
                <Image
                  key={currentCostume.image}
                  src={currentCostume.image}
                  alt={currentCostume.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050C0B]/85 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="font-display text-2xl font-semibold text-[#F7F3EB]">
                    {currentCostume.title}
                  </p>
                  <p className="text-xs text-[#5EEAD4]">
                    {currentCostume.subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Numbered Garment Breakdown */}
            <div className="lg:col-span-7">
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {currentCostume.summary}
              </p>

              <ol className="mt-6 space-y-3.5">
                {currentCostume.garments.map((item, idx) => (
                  <li
                    key={item.name}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="font-mono-code flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D9A441]/20 text-xs font-semibold text-[#F3C969]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-[#F7F3EB]">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
