"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, Feather, Music, Quote } from "lucide-react";
import { HISTORICAL_FIGURES, type HistoricalFigure } from "@/data/region15";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const ROLE_ICONS: Record<HistoricalFigure["role"], React.ElementType> = {
  Político: Award,
  "Poeta y Escritora": Feather,
  "Músico y Compositor": Music,
};

export function FiguresSection() {
  const [expandedId, setExpandedId] = useState<string>(
    HISTORICAL_FIGURES[0].id,
  );

  return (
    <section
      id="personajes"
      className="relative bg-[#241C14] py-20 text-[#FCF8EE] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#FFE04A]">
            Capítulo 06 · Personajes Ilustres y Biografías
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#FCF8EE] sm:text-6xl">
            Voces de la meseta que{" "}
            <span className="italic text-[#FF9781]">marcaron a México</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#FCF8EE]/78 sm:text-lg">
            Desde la defensa heroica de la libertad de expresión hasta la poesía
            universal y los valses comitecos, tres figuras encarnan el legado
            político, literario y musical de la Región XV.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {HISTORICAL_FIGURES.map((fig) => {
            const Icon = ROLE_ICONS[fig.role];
            const isExpanded = expandedId === fig.id;

            return (
              <SpotlightCard
                key={fig.id}
                surface="dark"
                className="flex flex-col overflow-hidden"
                accent={fig.role === "Político" ? "amber" : "guayaba"}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#FFF994]/15 bg-[#1B140E]">
                  {fig.portraitUrl ? (
                    <>
                      <Image
                        src={fig.portraitUrl}
                        alt={fig.portraitAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="archival-duotone object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#241C14] via-transparent to-[#241C14]/25" />
                    </>
                  ) : (
                    <div
                      data-testid={`portrait-monogram-${fig.id}`}
                      className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(255,224,74,0.22),rgba(36,28,20,0.96)_70%)] p-6 text-center"
                    >
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FFE04A]/50 bg-[#2F241A] shadow-[0_0_35px_rgba(255,224,74,0.18)]">
                        <span className="font-display text-4xl font-semibold tracking-wider text-[#FFE04A]">
                          {fig.monogram}
                        </span>
                      </div>
                      <span className="font-mono-code mt-3 text-[10px] uppercase tracking-[0.25em] text-[#CFD55F]">
                        Archivo Musical Comiteco
                      </span>
                    </div>
                  )}

                  <span className="font-mono-code absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#FFE04A] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#241C14]">
                    <Icon className="h-3 w-3" />
                    {fig.role}
                  </span>
                  <span className="font-mono-code absolute top-3 right-3 rounded-full bg-[#241C14]/80 px-2.5 py-1 text-[10px] text-[#FFF994] backdrop-blur-md">
                    {fig.years}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono-code text-[11px] text-[#CFD55F]">
                    {fig.origin}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#FCF8EE] sm:text-3xl">
                    {fig.name}
                  </h3>

                  <blockquote className="mt-3 flex gap-2 rounded-xl border border-[#FFF994]/15 bg-[#241C14]/75 p-3 text-xs italic leading-relaxed text-[#FFF994]/90">
                    <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF9781]" />
                    <span>{fig.quote}</span>
                  </blockquote>

                  <p className="mt-4 text-sm leading-relaxed text-[#FCF8EE]/80">
                    {fig.biography}
                  </p>

                  <div className="mt-5 border-t border-[#FFF994]/15 pt-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? "" : fig.id)}
                      aria-expanded={isExpanded}
                      className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#FFE04A] transition hover:text-[#FF9781]"
                    >
                      {isExpanded
                        ? "Ocultar hitos biográficos −"
                        : "Ver hitos biográficos +"}
                    </button>

                    {isExpanded && (
                      <ol className="mt-3 space-y-2.5">
                        {fig.milestones.map((m) => (
                          <li
                            key={m.year + m.event}
                            className="flex gap-3 text-xs leading-relaxed text-[#FCF8EE]/85"
                          >
                            <span className="font-mono-code shrink-0 font-semibold text-[#FF9781]">
                              {m.year}
                            </span>
                            <span>{m.event}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
