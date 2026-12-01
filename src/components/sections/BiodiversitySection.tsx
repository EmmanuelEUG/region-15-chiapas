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
      className="relative overflow-hidden bg-[#050C0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#5EEAD4]">
            Capítulo 03 · Vegetación y Fauna
          </p>
          <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#F7F3EB] sm:text-6xl">
            Donde el bosque de niebla{" "}
            <span className="italic text-[#14B8A6]">abraza la selva</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            La convivencia de climas templados y húmedos convierte a la Región XV
            en un corredor biológico vital, desde los pinares de Montebello hasta
            los refugios selváticos del oriente.
          </p>
        </div>

        {/* Parallax Editorial Hero Banner */}
        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/12 sm:aspect-[21/9]">
          <div ref={parallaxRef} className="absolute -inset-y-12 inset-x-0">
            <Image
              src="/images/biodiversidad-bosque.webp"
              alt="Quetzal resplandeciente en bosque húmedo de montaña"
              fill
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050C0B] via-[#050C0B]/30 to-transparent" />
          <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4 sm:right-8 sm:bottom-7 sm:left-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14B8A6]/20 px-3 py-1 font-mono-code text-[11px] text-[#5EEAD4] backdrop-blur-md">
                <Bird className="h-3.5 w-3.5" />
                Pharomachrus mocinno
              </span>
              <p className="font-display mt-2 text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                Santuario de aves, bosques de pino-encino y neblina
              </p>
            </div>
          </div>
        </div>

        {/* Vegetación — 3 Biomes */}
        <div className="mt-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A441]">
            <Trees className="h-4 w-4" />
            <span>Tipo de Vegetación</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {VEGETATION_BIOMES.map((biome) => (
              <SpotlightCard key={biome.id} className="p-6" accent="montebello">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: biome.accent }}
                  />
                  <span className="font-mono-code text-[11px] text-white/60">
                    {biome.altitudeRange}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-semibold text-[#F7F3EB]">
                  {biome.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {biome.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {biome.species.map((sp) => (
                    <span
                      key={sp}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-[#F7F3EB]/85"
                    >
                      <Leaf className="h-3 w-3 text-[#5EEAD4]" />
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
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5EEAD4]">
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
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-[#14B8A6] text-[#050C0B]"
                        : "border border-white/15 bg-white/5 text-white/75 hover:border-[#14B8A6]/40"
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
                className="rounded-2xl border border-white/10 bg-[#071A17]/80 p-5 transition hover:border-[#14B8A6]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#14B8A6]/15 px-2.5 py-0.5 font-mono-code text-[10px] uppercase tracking-wider text-[#5EEAD4]">
                    {animal.category}
                  </span>
                  <span className="font-mono-code text-[10px] uppercase text-white/45">
                    {animal.habitat}
                  </span>
                </div>
                <h4 className="font-display mt-3 text-2xl font-semibold text-[#F7F3EB]">
                  {animal.name}
                </h4>
                <p className="font-mono-code mt-0.5 text-[11px] italic text-[#D9A441]">
                  {animal.scientificName}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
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
