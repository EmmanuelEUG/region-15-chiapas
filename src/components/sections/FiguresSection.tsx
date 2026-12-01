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
  const [expandedId, setExpandedId] = useState<string>(HISTORICAL_FIGURES[0].id);

  return (
    <section
      id="personajes"
      className="relative border-t border-white/8 bg-[#071A17] py-20 text-[#F7F3EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#5EEAD4]">
            Capítulo 06 · Personajes Ilustres y Biografías
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#F7F3EB] sm:text-6xl">
            Voces de la meseta que{" "}
            <span className="italic text-[#D9A441]">marcaron a México</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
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
                className="flex flex-col overflow-hidden"
                accent={fig.role === "Político" ? "amber" : "montebello"}
              >
                {/* Portrait or Monogram Archival Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#050C0B]">
                  {fig.portraitUrl ? (
                    <>
                      <Image
                        src={fig.portraitUrl}
                        alt={fig.portraitAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="archival-duotone object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071A17] via-transparent to-[#071A17]/25" />
                    </>
                  ) : (
                    <div
                      data-testid={`portrait-monogram-${fig.id}`}
                      className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(217,164,65,0.22),rgba(5,12,11,0.95)_70%)] p-6 text-center"
                    >
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D9A441]/45 bg-[#071A17]/90 shadow-[0_0_40px_rgba(217,164,65,0.2)]">
                        <span className="font-display text-4xl font-semibold tracking-wider text-[#F3C969]">
                          {fig.monogram}
                        </span>
                      </div>
                      <span className="font-mono-code mt-3 text-[10px] uppercase tracking-[0.25em] text-[#5EEAD4]">
                        Archivo Musical Comiteco
                      </span>
                    </div>
                  )}

                  <span className="font-mono-code absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050C0B]/80 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F3C969] backdrop-blur-md">
                    <Icon className="h-3 w-3" />
                    {fig.role}
                  </span>
                  <span className="font-mono-code absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] text-white/75 backdrop-blur-md">
                    {fig.years}
                  </span>
                </div>

                {/* Biography Content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono-code text-[11px] text-[#5EEAD4]">
                    {fig.origin}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                    {fig.name}
                  </h3>

                  <blockquote className="mt-3 flex gap-2 rounded-xl border border-white/8 bg-[#050C0B]/55 p-3 text-xs italic leading-relaxed text-[#F7F3EB]/85">
                    <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A441]" />
                    <span>{fig.quote}</span>
                  </blockquote>

                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {fig.biography}
                  </p>

                  {/* Interactive Milestones */}
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? "" : fig.id)
                      }
                      aria-expanded={isExpanded}
                      className="font-mono-code text-xs uppercase tracking-wider text-[#5EEAD4] transition hover:text-[#F3C969]"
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
                            className="flex gap-3 text-xs leading-relaxed text-white/80"
                          >
                            <span className="font-mono-code shrink-0 font-semibold text-[#D9A441]">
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
