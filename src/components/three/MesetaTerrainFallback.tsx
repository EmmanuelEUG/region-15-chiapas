import React from "react";

export function MesetaTerrainFallback() {
  return (
    <div
      data-testid="hero-3d-fallback"
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[#050C0B]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,rgba(20,184,166,0.28),transparent_60%),radial-gradient(ellipse_at_20%_25%,rgba(217,164,65,0.16),transparent_50%),linear-gradient(180deg,#050C0B_0%,#071A17_55%,#050C0B_100%)]" />
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <path
          d="M0 520 Q 260 410 520 480 T 1200 440 L 1200 700 L 0 700 Z"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="1.5"
        />
        <path
          d="M0 560 Q 320 450 640 525 T 1200 490"
          fill="none"
          stroke="#D9A441"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M0 605 Q 380 510 760 570 T 1200 545"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
