"use client";

import React, { useEffect, useRef } from "react";
import { ChefHat, Clock, Users, X } from "lucide-react";
import type { Recipe } from "@/data/region15";

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!recipe) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [recipe]);

  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/15 bg-[#071A17] p-6 text-[#F7F3EB] shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[#D9A441]/15 px-3 py-1 text-[11px] text-[#F3C969]">
              <ChefHat className="h-3.5 w-3.5" />
              Receta Tradicional · {recipe.tag}
            </span>
            <h3
              id="recipe-modal-title"
              className="font-display mt-2 text-3xl font-semibold sm:text-4xl"
            >
              {recipe.name}
            </h3>
            <div className="mt-2 flex items-center gap-4 text-xs text-white/65">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#5EEAD4]" />
                {recipe.prepTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#5EEAD4]" />
                {recipe.servings}
              </span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar receta"
            className="rounded-full border border-white/15 bg-white/5 p-2 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/80">
          {recipe.summary}
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#050C0B]/70 p-4 sm:col-span-5">
            <h4 className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#5EEAD4]">
              Ingredientes
            </h4>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/85">
              {recipe.ingredients.map((ing) => (
                <li key={ing} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A441]" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-7">
            <h4 className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#F3C969]">
              Preparación paso a paso
            </h4>
            <ol className="mt-3 space-y-3">
              {recipe.steps.map((step, idx) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-white/85">
                  <span className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#14B8A6]/20 text-[11px] font-semibold text-[#5EEAD4]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#D9A441]/25 bg-[#D9A441]/[0.08] p-4 text-xs leading-relaxed text-[#F7F3EB]/90">
          <strong className="text-[#F3C969]">Nota cultural:</strong>{" "}
          {recipe.culturalNote}
        </div>
      </div>
    </div>
  );
}
