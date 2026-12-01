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
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#241C14]/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border-2 border-[#939947]/35 bg-[#FCF8EE] p-6 text-[#241C14] shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#939947]/25 pb-5">
          <div>
            <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[#FFE04A] px-3 py-1 text-[11px] font-semibold text-[#241C14]">
              <ChefHat className="h-3.5 w-3.5" />
              Receta Tradicional · {recipe.tag}
            </span>
            <h3
              id="recipe-modal-title"
              className="font-display mt-2 text-3xl font-semibold text-[#241C14] sm:text-4xl"
            >
              {recipe.name}
            </h3>
            <div className="mt-2 flex items-center gap-4 text-xs text-[#3B3024]/75">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#E95543]" />
                {recipe.prepTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#939947]" />
                {recipe.servings}
              </span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar receta"
            className="rounded-full border border-[#939947]/35 bg-[#F4ECDC] p-2 text-[#241C14] transition hover:bg-[#E95543] hover:text-[#FCF8EE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#3B3024]">
          {recipe.summary}
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-12">
          <div className="rounded-2xl border border-[#939947]/25 bg-[#F4ECDC] p-4 sm:col-span-5">
            <h4 className="font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-[#666B2B]">
              Ingredientes
            </h4>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#241C14]">
              {recipe.ingredients.map((ing) => (
                <li key={ing} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E95543]" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-7">
            <h4 className="font-mono-code text-xs font-bold uppercase tracking-[0.2em] text-[#E95543]">
              Preparación paso a paso
            </h4>
            <ol className="mt-3 space-y-3">
              {recipe.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex gap-3 text-sm leading-relaxed text-[#241C14]"
                >
                  <span className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E95543] text-[11px] font-bold text-[#FCF8EE]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#FFE04A]/65 bg-[#FFF994]/35 p-4 text-xs leading-relaxed text-[#241C14]">
          <strong className="text-[#9F2E21]">Nota cultural:</strong>{" "}
          {recipe.culturalNote}
        </div>
      </div>
    </div>
  );
}
