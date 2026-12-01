"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  CloudSun,
  Compass,
  Grid2x2,
  Map as MapIcon,
  MapPin,
  Mountain,
  Ruler,
  ScrollText,
} from "lucide-react";
import { MUNICIPALITIES } from "@/data/region15";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const RegionMapClient = dynamic(
  () => import("@/components/map/RegionMapClient"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-[#14B8A6]/25 bg-[#071A17] text-sm text-white/65 sm:h-[430px]">
        Cargando mapa interactivo de la Región XV...
      </div>
    ),
  },
);

export function MunicipalitiesSection() {
  const [selectedId, setSelectedId] = useState<string>("comitan");
  const [viewMode, setViewMode] = useState<"map" | "table">("map");

  const active =
    MUNICIPALITIES.find((m) => m.id === selectedId) ?? MUNICIPALITIES[0];

  return (
    <section
      id="mapa"
      className="relative border-t border-white/8 bg-[#071A17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + View switcher */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-[#5EEAD4]">
              Capítulo 02 · Mapa Interactivo, Climas y Toponimia
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#F7F3EB] sm:text-6xl">
              Siete municipios,{" "}
              <span className="italic text-[#D9A441]">siete nombres con historia</span>
            </h2>
            <p className="mt-3 text-base text-white/75">
              Toca cualquier punto del mapa o selecciona un municipio para descubrir
              el <strong className="text-[#F7F3EB]">significado de su nombre</strong>,{" "}
              su <strong className="text-[#F7F3EB]">tipo de clima</strong> y su extensión.
            </p>
          </div>

          <div className="inline-flex self-start rounded-full border border-white/15 bg-[#050C0B]/70 p-1">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                viewMode === "map"
                  ? "bg-[#14B8A6] text-[#050C0B]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Mapa interactivo
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                viewMode === "table"
                  ? "bg-[#14B8A6] text-[#050C0B]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              Ver tabla comparativa
            </button>
          </div>
        </div>

        {/* Touch-friendly 7-Municipality Pill Selector */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Municipios de la Región XV">
          {MUNICIPALITIES.map((m) => {
            const isSelected = m.id === active.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedId(m.id);
                  if (viewMode === "table") setViewMode("map");
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                  isSelected
                    ? "bg-[#E86F68] text-white shadow-[0_0_24px_rgba(232,111,104,0.35)]"
                    : "border border-white/12 bg-[#050C0B]/60 text-white/80 hover:border-[#14B8A6]/45"
                }`}
              >
                <MapPin className="h-3 w-3" />
                <span>{m.name}</span>
                {m.isRegionalCapital && (
                  <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[10px]">
                    Cabecera
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {viewMode === "map" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Interactive Map */}
            <div className="lg:col-span-7">
              <RegionMapClient selectedId={active.id} onSelect={setSelectedId} />
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E86F68]" />
                  Municipio seleccionado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D9A441]" />
                  Cabecera regional (Comitán)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]" />
                  Municipios de la Región XV
                </span>
              </div>
            </div>

            {/* Active Municipality Detail Card */}
            <div className="lg:col-span-5">
              <SpotlightCard className="h-full p-6 sm:p-7" accent="montebello">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                      {active.isRegionalCapital
                        ? "Cabecera Regional · Región XV"
                        : "Municipio · Región XV"}
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-semibold text-[#F7F3EB]">
                      {active.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#D9A441]/35 bg-[#D9A441]/12 px-3 py-1 font-mono-code text-[11px] text-[#F3C969]">
                    {active.climateGroup}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {active.highlight}
                </p>

                {/* Metrics Grid */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-[#050C0B]/65 p-3">
                    <Ruler className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#F7F3EB]">
                      {active.areaKm2.toFixed(2)} km²
                    </p>
                    <p className="text-[11px] text-white/55">Superficie</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#050C0B]/65 p-3">
                    <Mountain className="h-3.5 w-3.5 text-[#D9A441]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#F7F3EB]">
                      {active.altitudeM.toLocaleString("es-MX")} m
                    </p>
                    <p className="text-[11px] text-white/55">Altitud media</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#050C0B]/65 p-3">
                    <CloudSun className="h-3.5 w-3.5 text-[#E86F68]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#F7F3EB]">
                      {active.avgTempC}
                    </p>
                    <p className="text-[11px] text-white/55">Temp. anual</p>
                  </div>
                </div>

                {/* Climate Detail */}
                <div className="mt-5 rounded-xl border border-[#14B8A6]/25 bg-[#14B8A6]/[0.07] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                    <CloudSun className="h-4 w-4" />
                    Tipo de clima
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7F3EB]/90">
                    {active.climate}
                  </p>
                </div>

                {/* Toponymy / Name Meaning */}
                <div className="mt-4 rounded-xl border border-[#D9A441]/25 bg-[#D9A441]/[0.07] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F3C969]">
                      <ScrollText className="h-4 w-4" />
                      Significado del nombre
                    </span>
                    <span className="font-mono-code text-[10px] text-white/60">
                      {active.etymologyOrigin}
                    </span>
                  </div>
                  <p className="font-mono-code mt-1.5 text-xs text-[#5EEAD4]">
                    Raíz histórica: {active.prehispanicName}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7F3EB]/90">
                    {active.etymology}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 font-mono-code text-[11px] text-white/50">
                  <Compass className="h-3.5 w-3.5 text-[#14B8A6]" />
                  <span>
                    {active.coords[0].toFixed(4)}° N, {Math.abs(active.coords[1]).toFixed(4)}° O
                  </span>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : (
          /* Quick-scan Comparison Grid of All 7 Municipalities */
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MUNICIPALITIES.map((m) => (
              <SpotlightCard key={m.id} className="p-5" accent="amber">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#F7F3EB]">
                    {m.name}
                  </h3>
                  <span className="font-mono-code shrink-0 rounded-full bg-[#14B8A6]/15 px-2.5 py-0.5 text-[11px] text-[#5EEAD4]">
                    {m.areaKm2.toFixed(1)} km²
                  </span>
                </div>
                <p className="font-mono-code mt-1 text-[11px] text-[#F3C969]">
                  {m.prehispanicName} ({m.etymologyOrigin})
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                  <strong className="text-[#F7F3EB]">Significado:</strong>{" "}
                  {m.etymology}
                </p>
                <p className="mt-2.5 border-t border-white/10 pt-2.5 text-xs leading-relaxed text-white/75">
                  <strong className="text-[#5EEAD4]">Clima ({m.avgTempC}):</strong>{" "}
                  {m.climate}
                </p>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
