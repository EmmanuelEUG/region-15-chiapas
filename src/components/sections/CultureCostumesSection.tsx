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
      className="relative bg-[#F4ECDC] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#E95543]">
              Capítulo 04 · Etnias y Trajes Regionales
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
              {TOJOLABAL_INFO.name}:{" "}
              <span className="italic text-[#939947]">la fuerza del nosotros</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3B3024]/85 sm:text-lg">
              {TOJOLABAL_INFO.description}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#E95543]/30 bg-[#FFFDF7] p-6 shadow-sm lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E95543]">
              <HeartHandshake className="h-4 w-4" />
              <span>Identidad Lingüística</span>
            </div>
            <p className="font-display mt-2 text-3xl font-semibold text-[#241C14]">
              {TOJOLABAL_INFO.nativeTerm}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#666B2B]">
              {TOJOLABAL_INFO.meaning}
            </p>
            <p className="mt-3 border-t border-[#939947]/20 pt-3 text-xs leading-relaxed text-[#3B3024]/80">
              <strong className="text-[#241C14]">Presencia principal:</strong>{" "}
              {TOJOLABAL_INFO.heartland}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TOJOLABAL_INFO.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#939947]/25 bg-[#FFFDF7] p-5 shadow-sm"
            >
              <span className="font-mono-code inline-block rounded-full bg-[#FFF994] px-2.5 py-0.5 text-xs font-semibold text-[#241C14]">
                0{idx + 1}
              </span>
              <h3 className="font-display mt-2.5 text-2xl font-semibold text-[#241C14]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B3024]/85">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Trajes Regionales Warm Heritage Showcase */}
        <div className="mt-16 rounded-3xl border-2 border-[#939947]/35 bg-[#241C14] p-6 text-[#FCF8EE] shadow-[0_24px_65px_rgba(36,28,20,0.22)] sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-code inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#FFE04A]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF9781]" />
                Indumentaria Tradicional
              </p>
              <h3 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
                Trajes Regionales de la Meseta
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Selector de traje regional"
              className="inline-flex self-start rounded-full border border-[#FFF994]/25 bg-[#35291E] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={costumeTab === "femenino"}
                onClick={() => setCostumeTab("femenino")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  costumeTab === "femenino"
                    ? "bg-[#E95543] text-[#FCF8EE]"
                    : "text-[#FCF8EE]/80 hover:text-[#FFF994]"
                }`}
              >
                Traje Femenino
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={costumeTab === "masculino"}
                onClick={() => setCostumeTab("masculino")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  costumeTab === "masculino"
                    ? "bg-[#FFE04A] text-[#241C14]"
                    : "text-[#FCF8EE]/80 hover:text-[#FFF994]"
                }`}
              >
                Traje Masculino
              </button>
            </div>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#FFF994]/25 bg-[#1B150F]">
                <Image
                  key={currentCostume.image}
                  src={currentCostume.image}
                  alt={currentCostume.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241C14]/90 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="font-display text-2xl font-semibold text-[#FCF8EE]">
                    {currentCostume.title}
                  </p>
                  <p className="text-xs text-[#FFF994]">
                    {currentCostume.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm leading-relaxed text-[#FCF8EE]/85 sm:text-base">
                {currentCostume.summary}
              </p>

              <ol className="mt-6 space-y-3.5">
                {currentCostume.garments.map((item, idx) => (
                  <li
                    key={item.name}
                    className="flex gap-4 rounded-2xl border border-[#FFF994]/15 bg-[#35291E]/75 p-4"
                  >
                    <span className="font-mono-code flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFE04A] text-xs font-bold text-[#241C14]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-[#FCF8EE]">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#FCF8EE]/78">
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
