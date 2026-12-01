"use client";

import React from "react";

const ELEVATION_POINTS = [
  { x: 65, y: 268, label: "Maravilla Tenejapa", alt: "160 m", note: "Selva cálida húmeda" },
  { x: 205, y: 175, label: "Tzimol / El Chiflón", alt: "1,360 m", note: "Cascadas y río San Vicente" },
  { x: 355, y: 145, label: "Lagunas de Montebello", alt: "1,545 m", note: "Sistema kárstico turquesa" },
  { x: 480, y: 132, label: "Comitán (Meseta)", alt: "1,635 m", note: "Cabecera regional" },
  { x: 615, y: 68, label: "Cerro Campo José", alt: "2,401 m", note: "Bosque de pino y encino" },
  { x: 735, y: 42, label: "Cumbres Norte", alt: "2,614 m", note: "Techo de la Región XV" },
];

export function AltitudeProfileSvg() {
  return (
    <div
      data-testid="altitude-profile-svg"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#14B8A6]/25 bg-gradient-to-b from-[#071F1B] via-[#061412] to-[#050C0B] p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#5EEAD4]">
            Corte Topográfico Regional
          </p>
          <h4 className="font-display mt-1 text-2xl font-semibold text-[#F7F3EB]">
            De la selva oriental a las cumbres de los Altos
          </h4>
        </div>
        <span className="font-mono-code rounded-full border border-[#D9A441]/35 bg-[#D9A441]/10 px-3 py-1 text-xs text-[#F3C969]">
          Desnivel: 2,454 m
        </span>
      </div>

      <svg
        viewBox="0 0 800 320"
        className="mt-4 h-auto w-full"
        role="img"
        aria-label="Perfil altitudinal desde 160 metros en Maravilla Tenejapa hasta 2,614 metros al norte de Comitán"
      >
        <defs>
          <linearGradient id="altitudeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#0E4A40" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#050C0B" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="ridgeStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E86F68" />
            <stop offset="45%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#D9A441" />
          </linearGradient>
        </defs>

        {/* Horizontal altitude guide lines */}
        {[60, 130, 200, 270].map((y, idx) => (
          <g key={y}>
            <line
              x1="20"
              y1={y}
              x2="780"
              y2={y}
              stroke="rgba(247,243,235,0.08)"
              strokeDasharray="4 6"
            />
            <text
              x="24"
              y={y - 6}
              fill="rgba(247,243,235,0.42)"
              fontSize="10"
              fontFamily="monospace"
            >
              {["2,500 m", "1,650 m", "900 m", "160 m"][idx]}
            </text>
          </g>
        ))}

        {/* Filled mountain silhouette */}
        <path
          d="M 40 285 L 65 268 C 120 250, 155 190, 205 175 C 260 158, 305 152, 355 145 C 405 138, 440 135, 480 132 C 535 128, 565 86, 615 68 C 660 52, 695 54, 735 42 L 775 75 L 775 295 L 40 295 Z"
          fill="url(#altitudeFill)"
        />

        {/* Animated topographic curve */}
        <path
          d="M 65 268 C 120 250, 155 190, 205 175 C 260 158, 305 152, 355 145 C 405 138, 440 135, 480 132 C 535 128, 565 86, 615 68 C 660 52, 695 54, 735 42"
          fill="none"
          stroke="url(#ridgeStroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Waypoint pins */}
        {ELEVATION_POINTS.map((pt, idx) => (
          <g key={pt.label}>
            <line
              x1={pt.x}
              y1={pt.y}
              x2={pt.x}
              y2={288}
              stroke="rgba(94,234,212,0.22)"
              strokeDasharray="2 4"
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r="6"
              fill="#050C0B"
              stroke={idx === 0 ? "#E86F68" : idx >= 4 ? "#D9A441" : "#14B8A6"}
              strokeWidth="2.5"
            />
            <text
              x={pt.x}
              y={pt.y - 14}
              textAnchor="middle"
              fill="#F7F3EB"
              fontSize="11"
              fontWeight="600"
              fontFamily="monospace"
            >
              {pt.alt}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ELEVATION_POINTS.map((pt) => (
          <div
            key={pt.label}
            className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2"
          >
            <p className="text-xs font-semibold text-[#F7F3EB]">{pt.label}</p>
            <p className="font-mono-code text-[11px] text-[#5EEAD4]">
              {pt.alt} · <span className="font-sans text-white/60">{pt.note}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
