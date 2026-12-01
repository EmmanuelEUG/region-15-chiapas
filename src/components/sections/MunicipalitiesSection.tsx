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
      <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-[#939947]/30 bg-[#241C14] text-sm text-[#FFF994]/80 sm:h-[430px]">
        Cargando mapa satelital de la Región XV...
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
      className="relative bg-[#F4ECDC] py-20 text-[#241C14] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#939947]">
              Capítulo 02 · Mapa Interactivo, Climas y Toponimia
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight font-semibold text-[#241C14] sm:text-6xl">
              Siete municipios,{" "}
              <span className="italic text-[#E95543]">
                siete nombres con historia
              </span>
            </h2>
            <p className="mt-3 text-base text-[#3B3024]/85">
              Toca cualquier punto del mapa satelital o elige un municipio para
              descubrir el{" "}
              <strong className="text-[#241C14]">significado de su nombre</strong>
              , su <strong className="text-[#241C14]">tipo de clima</strong> y su
              extensión territorial.
            </p>
          </div>

          <div className="inline-flex self-start rounded-full border border-[#939947]/35 bg-[#FCF8EE] p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === "map"
                  ? "bg-[#E95543] text-[#FCF8EE]"
                  : "text-[#3B3024] hover:text-[#E95543]"
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Mapa interactivo
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === "table"
                  ? "bg-[#E95543] text-[#FCF8EE]"
                  : "text-[#3B3024] hover:text-[#E95543]"
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              Ver tabla comparativa
            </button>
          </div>
        </div>

        {/* Touch-friendly 7-Municipality Pill Selector */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Municipios de la Región XV"
        >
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
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-[#E95543] text-[#FCF8EE] shadow-[0_8px_22px_rgba(233,85,67,0.3)]"
                    : "border border-[#939947]/35 bg-[#FCF8EE] text-[#241C14] hover:border-[#E95543]/50"
                }`}
              >
                <MapPin className="h-3 w-3" />
                <span>{m.name}</span>
                {m.isRegionalCapital && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      isSelected
                        ? "bg-[#FFE04A] text-[#241C14]"
                        : "bg-[#FFF994] text-[#241C14]"
                    }`}
                  >
                    Cabecera
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {viewMode === "map" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RegionMapClient selectedId={active.id} onSelect={setSelectedId} />
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#3B3024]/80">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E95543]" />
                  Municipio seleccionado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFE04A] ring-1 ring-[#939947]" />
                  Cabecera regional (Comitán)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#939947]" />
                  Municipios de la Región XV
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="h-full p-6 sm:p-7" accent="amber">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#939947]">
                      {active.isRegionalCapital
                        ? "Cabecera Regional · Región XV"
                        : "Municipio · Región XV"}
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-semibold text-[#241C14]">
                      {active.name}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FFF994] px-3 py-1 font-mono-code text-[11px] font-semibold text-[#241C14]">
                    {active.climateGroup}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3B3024]/85">
                  {active.highlight}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-[#939947]/25 bg-[#F4ECDC]/75 p-3">
                    <Ruler className="h-3.5 w-3.5 text-[#939947]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#241C14]">
                      {active.areaKm2.toFixed(2)} km²
                    </p>
                    <p className="text-[11px] text-[#3B3024]/65">Superficie</p>
                  </div>
                  <div className="rounded-xl border border-[#939947]/25 bg-[#F4ECDC]/75 p-3">
                    <Mountain className="h-3.5 w-3.5 text-[#E95543]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#241C14]">
                      {active.altitudeM.toLocaleString("es-MX")} m
                    </p>
                    <p className="text-[11px] text-[#3B3024]/65">Altitud media</p>
                  </div>
                  <div className="rounded-xl border border-[#939947]/25 bg-[#F4ECDC]/75 p-3">
                    <CloudSun className="h-3.5 w-3.5 text-[#D18B00]" />
                    <p className="font-mono-code mt-1.5 text-sm font-semibold text-[#241C14]">
                      {active.avgTempC}
                    </p>
                    <p className="text-[11px] text-[#3B3024]/65">Temp. anual</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[#CFD55F]/70 bg-[#CFD55F]/20 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5A6024]">
                    <CloudSun className="h-4 w-4" />
                    Tipo de clima
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#241C14]">
                    {active.climate}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-[#FF9781]/60 bg-[#FF9781]/18 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B6392B]">
                      <ScrollText className="h-4 w-4" />
                      Significado del nombre
                    </span>
                    <span className="font-mono-code text-[10px] text-[#3B3024]/70">
                      {active.etymologyOrigin}
                    </span>
                  </div>
                  <p className="font-mono-code mt-1.5 text-xs font-semibold text-[#666B2B]">
                    Raíz histórica: {active.prehispanicName}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#241C14]">
                    {active.etymology}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 font-mono-code text-[11px] text-[#3B3024]/65">
                  <Compass className="h-3.5 w-3.5 text-[#939947]" />
                  <span>
                    {active.coords[0].toFixed(4)}° N,{" "}
                    {Math.abs(active.coords[1]).toFixed(4)}° O
                  </span>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MUNICIPALITIES.map((m) => (
              <SpotlightCard key={m.id} className="p-5" accent="olivo">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#241C14]">
                    {m.name}
                  </h3>
                  <span className="font-mono-code shrink-0 rounded-full bg-[#CFD55F]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#3C4115]">
                    {m.areaKm2.toFixed(1)} km²
                  </span>
                </div>
                <p className="font-mono-code mt-1 text-[11px] font-semibold text-[#E95543]">
                  {m.prehispanicName} ({m.etymologyOrigin})
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3B3024]">
                  <strong className="text-[#241C14]">Significado:</strong>{" "}
                  {m.etymology}
                </p>
                <p className="mt-2.5 border-t border-[#939947]/20 pt-2.5 text-xs leading-relaxed text-[#3B3024]/85">
                  <strong className="text-[#666B2B]">
                    Clima ({m.avgTempC}):
                  </strong>{" "}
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
