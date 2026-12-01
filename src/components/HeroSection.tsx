"use client";

import React from "react";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { REGION_OVERVIEW } from "@/data/region15";
import {
  ScrollFrameCanvas,
  type ScrollBeat,
} from "@/components/ScrollFrameCanvas";

const HERO_JOURNEY_BEATS: ScrollBeat[] = [
  {
    at: 0,
    eyebrow: "Desliza para iniciar el viaje · Meseta Comiteca",
    title: "Amanecer sobre los altos y mesetas",
    caption: "Sobrevolamos los pinares y valles escalonados de la Región XV.",
  },
  {
    at: 0.35,
    eyebrow: "Viaje frame por frame · Lagunas de Montebello",
    title: "Espejos de agua entre bosques de niebla",
    caption: "Más de cincuenta lagos kársticos brillan bajo el sol chiapaneco.",
  },
  {
    at: 0.72,
    eyebrow: "Llegada · Comitán de Domínguez",
    title: "Tejados de barro, portales y tradición viva",
    caption: "Balún Canán: lugar de las nueve estrellas y cabecera regional.",
  },
];

export function HeroSection() {
  return (
    <ScrollFrameCanvas
      id="inicio"
      frameDir="/frames/hero"
      frameCount={60}
      posterSrc="/frames/hero/frame_001.webp"
      alt="Viaje aéreo cinematográfico por la Meseta Comiteca, Lagunas de Montebello y Comitán de Domínguez en Chiapas"
      beats={HERO_JOURNEY_BEATS}
      heightClass="h-[260svh]"
      overlayChildren={
        <div className="flex h-full flex-col justify-between pt-20 pb-2 sm:pt-24">
          {/* Top Traditional Metadata Pills */}
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 sm:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF994]/35 bg-[#241C14]/70 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#FFE04A]" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#FCF8EE]">
                Exhibición Cultural · {REGION_OVERVIEW.state}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF994]/25 bg-[#241C14]/65 px-3.5 py-1.5 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#FF9781]" />
              <span className="font-mono-code text-[11px] tracking-widest text-[#FFF994]">
                {REGION_OVERVIEW.coordinates}
              </span>
            </div>
          </div>

          {/* Center Monumental Heritage Typography */}
          <div className="mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-5 py-4 text-center sm:px-8">
            <p className="font-mono-code mb-3 rounded-full border border-[#FFE04A]/40 bg-[#241C14]/55 px-4 py-1 text-[11px] uppercase tracking-[0.28em] text-[#FFF994] backdrop-blur-sm">
              {REGION_OVERVIEW.code} de Chiapas · 7 Municipios
            </p>

            <h1 className="font-display text-5xl leading-[0.94] font-semibold tracking-tight text-[#FCF8EE] drop-shadow-[0_6px_28px_rgba(36,28,20,0.75)] sm:text-7xl md:text-8xl lg:text-[6.2rem]">
              Meseta Comiteca
              <span className="mt-1 block italic text-[#FFE04A]">
                Tojolabal
              </span>
            </h1>

            <p className="mt-5 max-w-2xl rounded-2xl bg-[#241C14]/45 px-5 py-3 text-sm leading-relaxed text-[#FCF8EE]/95 backdrop-blur-sm sm:text-lg">
              {REGION_OVERVIEW.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#territorio"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E95543] px-6 py-3 text-sm font-semibold text-[#FCF8EE] shadow-[0_12px_30px_rgba(233,85,67,0.45)] transition hover:bg-[#D74331]"
              >
                Desliza para viajar
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#mapa"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF994]/50 bg-[#241C14]/65 px-6 py-3 text-sm font-medium text-[#FFF994] backdrop-blur-md transition hover:bg-[#FFE04A] hover:text-[#241C14]"
              >
                Explorar los 7 municipios
              </a>
            </div>
          </div>

          {/* Warm Traditional Stats Ribbon */}
          <div className="mx-auto mb-2 w-full max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[#FFF994]/25 bg-[#241C14]/75 p-3.5 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-4">
              {REGION_OVERVIEW.stats.map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-semibold text-[#FCF8EE] sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="font-mono-code text-[11px] text-[#FFE04A]">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#FCF8EE]/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
