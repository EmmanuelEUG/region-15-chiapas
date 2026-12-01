"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: "montebello" | "amber" | "guayaba" | "olivo" | "coral";
  surface?: "light" | "dark";
}

const ACCENT_RGBA: Record<
  NonNullable<SpotlightCardProps["accent"]>,
  string
> = {
  montebello: "rgba(147, 153, 71, 0.18)",
  olivo: "rgba(147, 153, 71, 0.2)",
  amber: "rgba(255, 224, 74, 0.24)",
  guayaba: "rgba(255, 151, 129, 0.24)",
  coral: "rgba(233, 85, 67, 0.2)",
};

/**
 * Artisanal editorial card with subtle warm sunlight hover illumination.
 */
export function SpotlightCard({
  children,
  className = "",
  accent = "amber",
  surface = "light",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const baseSurface =
    surface === "dark"
      ? "border-[#FFF994]/15 bg-[#2F241A]/90 text-[#FCF8EE] hover:border-[#FFE04A]/40"
      : "border-[#939947]/25 bg-[#FFFDF7] text-[#241C14] shadow-[0_10px_30px_rgba(36,28,20,0.06)] hover:border-[#E95543]/40";

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${baseSurface} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, ${ACCENT_RGBA[accent]}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
