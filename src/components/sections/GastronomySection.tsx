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
      className="paper-texture relative bg-[#FCF8EE] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#E95543]">
              Capítulo 05 · Comidas Tradicionales y Recetas
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
              Sazón comiteca:{" "}
              <span className="italic text-[#E95543]">
                recetario de la meseta
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3B3024]/85 sm:text-lg">
              Considerada una de las cocinas con mayor personalidad de Chiapas,
              funde ingredientes mayas con especias mestizas. Toca cualquier
              platillo para abrir su receta completa.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#939947]/30 shadow-md lg:col-span-5">
            <Image
              src={GASTRONOMY_HERO_IMAGE}
              alt="Butifarras tradicionales de Chiapas servidas al estilo regional"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241C14]/85 via-transparent to-transparent" />
            <span className="font-mono-code absolute bottom-3 left-4 text-[11px] uppercase tracking-wider text-[#FFF994]">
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
              accent="coral"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full bg-[#FFF994] px-3 py-1 text-[11px] font-semibold text-[#241C14]">
                    0{idx + 1} · {recipe.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-[#666B2B]">
                    <Clock className="h-3.5 w-3.5 text-[#E95543]" />
                    {recipe.prepTime}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl font-semibold text-[#241C14]">
                  {recipe.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3B3024]/85">
                  {recipe.summary}
                </p>

                <p className="mt-3 text-xs text-[#666B2B]">
                  {recipe.ingredients.length} ingredientes ·{" "}
                  {recipe.steps.length} pasos
                </p>
              </div>

              <div className="mt-6 border-t border-[#939947]/20 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  aria-label={`Ver receta de ${recipe.name}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E95543] px-4 py-3 text-xs font-semibold text-[#FCF8EE] shadow-sm transition hover:bg-[#D14231]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Ver receta completa</span>
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Drinks & Sweets Strip */}
        <div className="mt-10 rounded-3xl border border-[#939947]/30 bg-[#F4ECDC] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#666B2B]">
            <UtensilsCrossed className="h-4 w-4 text-[#E95543]" />
            <span>Bebidas, Antojitos y Dulcería Tradicional</span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRADITIONAL_DRINKS_SWEETS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#939947]/20 bg-[#FFFDF7] p-4 shadow-sm"
              >
                <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#E95543]">
                  {item.type}
                </span>
                <h4 className="font-display mt-1 text-xl font-semibold text-[#241C14]">
                  {item.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3B3024]/80">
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
