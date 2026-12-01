"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BookOpen, Clock, UtensilsCrossed } from "lucide-react";
import {
  GASTRONOMY_HERO_IMAGE,
  TRADITIONAL_DRINKS_SWEETS,
  TRADITIONAL_RECIPES,
  type Recipe,
} from "@/data/region15";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RecipeModal } from "@/components/RecipeModal";

export function GastronomySection() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <section
      id="gastronomia"
      className="relative bg-[#050C0B] py-20 text-[#F7F3EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#F3C969]">
              Capítulo 05 · Comidas Tradicionales y Recetas
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#F7F3EB] sm:text-6xl">
              Sazón comiteca:{" "}
              <span className="italic text-[#E86F68]">recetario de la meseta</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Considerada una de las cocinas con mayor personalidad de Chiapas,
              funde ingredientes mayas con especias mestizas. Toca cualquier
              platillo para abrir su receta completa.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 lg:col-span-5">
            <Image
              src={GASTRONOMY_HERO_IMAGE}
              alt="Butifarras tradicionales de Chiapas servidas al estilo regional"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050C0B]/85 via-transparent to-transparent" />
            <span className="font-mono-code absolute bottom-3 left-4 text-[11px] uppercase tracking-wider text-[#F3C969]">
              Cocina Tradicional · Comitán de Domínguez
            </span>
          </div>
        </div>

        {/* 4 Interactive Recipe Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {TRADITIONAL_RECIPES.map((recipe, idx) => (
            <SpotlightCard
              key={recipe.id}
              className="flex flex-col justify-between p-6"
              accent="amber"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full border border-[#D9A441]/30 bg-[#D9A441]/12 px-3 py-1 text-[11px] text-[#F3C969]">
                    0{idx + 1} · {recipe.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-white/60">
                    <Clock className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    {recipe.prepTime}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl font-semibold text-[#F7F3EB]">
                  {recipe.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {recipe.summary}
                </p>

                <p className="mt-3 text-xs text-white/55">
                  {recipe.ingredients.length} ingredientes · {recipe.steps.length} pasos
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  aria-label={`Ver receta de ${recipe.name}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9A441]/18 px-4 py-3 text-xs font-semibold text-[#F3C969] ring-1 ring-[#D9A441]/35 transition hover:bg-[#D9A441] hover:text-[#050C0B]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Ver receta completa</span>
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Drinks & Sweets Strip */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#071A17]/80 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5EEAD4]">
            <UtensilsCrossed className="h-4 w-4" />
            <span>Bebidas, Antojitos y Dulcería Tradicional</span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRADITIONAL_DRINKS_SWEETS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/8 bg-[#050C0B]/60 p-4"
              >
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#E86F68]">
                  {item.type}
                </span>
                <h4 className="font-display mt-1 text-xl font-semibold text-[#F7F3EB]">
                  {item.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </section>
  );
}
