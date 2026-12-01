"use client";

import React from "react";

const ELEVATION_POINTS = [
  { x: 65, y: 268, label: "Maravilla Tenejapa", alt: "160 m", note: "Selva cálida húmeda" },
  { x: 205, y: 175, label: "Tzimol / El Chiflón", alt: "1,360 m", note: "Cascadas y río San Vicente" },
  { x: 355, y: 145, label: "Lagunas de Montebello", alt: "1,545 m", note: "Sistema kárstico lagunar" },
  { x: 480, y: 132, label: "Comitán (Meseta)", alt: "1,635 m", note: "Cabecera regional" },
  { x: 615, y: 68, label: "Cerro Campo José", alt: "2,401 m", note: "Bosque de pino y encino" },
  { x: 735, y: 42, label: "Cumbres Norte", alt: "2,614 m", note: "Techo de la Región XV" },
];

export function AltitudeProfileSvg() {
  return (
    <div
      data-testid="altitude-profile-svg"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#939947]/35 bg-gradient-to-b from-[#33291E] via-[#2B2218] to-[#241C14] p-5 text-[#FCF8EE] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#CFD55F]">
            Corte Topográfico Regional
          </p>
          <h4 className="font-display mt-1 text-2xl font-semibold text-[#FCF8EE]">
            De la selva oriental a las cumbres de los Altos
          </h4>
        </div>
        <span className="font-mono-code rounded-full border border-[#FFE04A]/40 bg-[#FFE04A]/15 px-3 py-1 text-xs text-[#FFF994]">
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
            <stop offset="0%" stopColor="#CFD55F" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#939947" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#241C14" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="ridgeStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E95543" />
            <stop offset="38%" stopColor="#FF9781" />
            <stop offset="70%" stopColor="#FFE04A" />
            <stop offset="100%" stopColor="#CFD55F" />
          </linearGradient>
        </defs>

        {[60, 130, 200, 270].map((y, idx) => (
          <g key={y}>
            <line
              x1="20"
              y1={y}
              x2="780"
              y2={y}
              stroke="rgba(255,249,148,0.12)"
              strokeDasharray="4 6"
            />
            <text
              x="24"
              y={y - 6}
              fill="rgba(255,249,148,0.6)"
              fontSize="10"
              fontFamily="monospace"
            >
              {["2,500 m", "1,650 m", "900 m", "160 m"][idx]}
            </text>
          </g>
        ))}

        <path
          d="M 40 285 L 65 268 C 120 250, 155 190, 205 175 C 260 158, 305 152, 355 145 C 405 138, 440 135, 480 132 C 535 128, 565 86, 615 68 C 660 52, 695 54, 735 42 L 775 75 L 775 295 L 40 295 Z"
          fill="url(#altitudeFill)"
        />

        <path
          d="M 65 268 C 120 250, 155 190, 205 175 C 260 158, 305 152, 355 145 C 405 138, 440 135, 480 132 C 535 128, 565 86, 615 68 C 660 52, 695 54, 735 42"
          fill="none"
          stroke="url(#ridgeStroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {ELEVATION_POINTS.map((pt, idx) => (
          <g key={pt.label}>
            <line
              x1={pt.x}
              y1={pt.y}
              x2={pt.x}
              y2={288}
              stroke="rgba(255,224,74,0.22)"
              strokeDasharray="2 4"
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r="6"
              fill="#241C14"
              stroke={idx === 0 ? "#E95543" : idx >= 4 ? "#FFE04A" : "#CFD55F"}
              strokeWidth="2.5"
            />
            <text
              x={pt.x}
              y={pt.y - 14}
              textAnchor="middle"
              fill="#FCF8EE"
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
            className="rounded-xl border border-[#FFF994]/15 bg-[#FCF8EE]/[0.05] px-3 py-2"
          >
            <p className="text-xs font-semibold text-[#FCF8EE]">{pt.label}</p>
            <p className="font-mono-code text-[11px] text-[#FFE04A]">
              {pt.alt} ·{" "}
              <span className="font-sans text-[#FCF8EE]/70">{pt.note}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
