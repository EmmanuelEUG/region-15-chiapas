"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bird, Leaf, Trees } from "lucide-react";
import {
  FAUNA_SPECIES,
  VEGETATION_BIOMES,
  type FaunaItem,
} from "@/data/region15";
import { prefersReducedMotion } from "@/components/three/webglSupport";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

type HabitatFilter = "todos" | FaunaItem["habitat"];

const HABITAT_LABELS: { id: HabitatFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "bosque", label: "Bosque" },
  { id: "selva", label: "Selva" },
  { id: "agua", label: "Agua" },
];

const BIOME_SWATCHES = ["#939947", "#CFD55F", "#E95543"];

export function BiodiversitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [habitat, setHabitat] = useState<HabitatFilter>("todos");

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !parallaxRef.current)
      return;

    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredFauna =
    habitat === "todos"
      ? FAUNA_SPECIES
      : FAUNA_SPECIES.filter((item) => item.habitat === habitat);

  return (
    <section
      id="naturaleza"
      ref={sectionRef}
      className="paper-texture relative overflow-hidden bg-[#FCF8EE] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#939947]">
            Capítulo 03 · Vegetación y Fauna
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
            Donde el bosque de niebla{" "}
            <span className="italic text-[#939947]">abraza la selva</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#3B3024]/85 sm:text-lg">
            La convivencia de climas templados y húmedos convierte a la Región XV
            en un corredor biológico vivo, desde los pinares de Montebello hasta
            los refugios selváticos del oriente.
          </p>
        </div>

        {/* Parallax Editorial Hero Banner */}
        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border-2 border-[#939947]/30 shadow-[0_24px_60px_rgba(36,28,20,0.16)] sm:aspect-[21/9]">
          <div ref={parallaxRef} className="absolute -inset-y-12 inset-x-0">
            <Image
              src="/images/biodiversidad-bosque.webp"
              alt="Quetzal resplandeciente en bosque húmedo de montaña"
              fill
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#241C14] via-[#241C14]/25 to-transparent" />
          <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4 sm:right-8 sm:bottom-7 sm:left-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE04A] px-3 py-1 font-mono-code text-[11px] font-semibold text-[#241C14]">
                <Bird className="h-3.5 w-3.5" />
                Pharomachrus mocinno
              </span>
              <p className="font-display mt-2 text-2xl font-semibold text-[#FCF8EE] sm:text-3xl">
                Santuario de aves, bosques de pino-encino y neblina
              </p>
            </div>
          </div>
        </div>

        {/* Vegetación — 3 Biomes */}
        <div className="mt-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#939947]">
            <Trees className="h-4 w-4" />
            <span>Tipo de Vegetación</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {VEGETATION_BIOMES.map((biome, idx) => (
              <SpotlightCard key={biome.id} className="p-6" accent="olivo">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: BIOME_SWATCHES[idx % BIOME_SWATCHES.length] }}
                  />
                  <span className="font-mono-code text-[11px] text-[#3B3024]/70">
                    {biome.altitudeRange}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-semibold text-[#241C14]">
                  {biome.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3B3024]/85">
                  {biome.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#939947]/20 pt-4">
                  {biome.species.map((sp) => (
                    <span
                      key={sp}
                      className="inline-flex items-center gap-1 rounded-full bg-[#CFD55F]/30 px-2.5 py-1 text-[11px] font-medium text-[#2F3412]"
                    >
                      <Leaf className="h-3 w-3 text-[#666B2B]" />
                      {sp}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Fauna — Filterable by Habitat */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E95543]">
              <Bird className="h-4 w-4" />
              <span>Tipo de Fauna por Hábitat</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {HABITAT_LABELS.map((tab) => {
                const isActive = habitat === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHabitat(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-[#939947] text-[#FCF8EE]"
                        : "border border-[#939947]/35 bg-[#F4ECDC] text-[#241C14] hover:border-[#E95543]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFauna.map((animal) => (
              <article
                key={animal.id}
                className="rounded-2xl border border-[#939947]/25 bg-[#FFFDF7] p-5 shadow-sm transition hover:border-[#E95543]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FF9781]/30 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#9F2E21]">
                    {animal.category}
                  </span>
                  <span className="font-mono-code text-[10px] uppercase text-[#939947]">
                    {animal.habitat}
                  </span>
                </div>
                <h4 className="font-display mt-3 text-2xl font-semibold text-[#241C14]">
                  {animal.name}
                </h4>
                <p className="font-mono-code mt-0.5 text-[11px] italic text-[#666B2B]">
                  {animal.scientificName}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3B3024]/85">
                  {animal.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
