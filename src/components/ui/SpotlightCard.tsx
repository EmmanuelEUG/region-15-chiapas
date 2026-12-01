"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: "montebello" | "amber" | "guayaba";
}

const ACCENT_RGBA: Record<NonNullable<SpotlightCardProps["accent"]>, string> = {
  montebello: "rgba(20, 184, 166, 0.22)",
  amber: "rgba(217, 164, 65, 0.22)",
  guayaba: "rgba(232, 111, 104, 0.24)",
};

/**
 * Interactive cursor-tracking spotlight card adapted from 21st.dev Spotlight Card
 * with mobile-safe touch scrolling preserved.
 */
export function SpotlightCard({
  children,
  className = "",
  accent = "montebello",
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

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A201C]/80 backdrop-blur-md transition-colors duration-300 hover:border-[#14B8A6]/35 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${ACCENT_RGBA[accent]}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
