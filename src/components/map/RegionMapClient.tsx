"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { MUNICIPALITIES, type Municipality } from "@/data/region15";

interface RegionMapClientProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const REGION_BOUNDS: L.LatLngBoundsExpression = [
  [16.02, -92.46],
  [16.43, -91.18],
];

// Approximate polygon hull encompassing the 7 municipalities of Región XV
const REGION_HULL: L.LatLngExpression[] = [
  [16.3631, -92.3694],
  [16.39, -92.02],
  [16.34, -91.55],
  [16.18, -91.22],
  [16.06, -91.32],
  [16.06, -92.08],
  [16.15, -92.24],
];

export default function RegionMapClient({
  selectedId,
  onSelect,
}: RegionMapClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const onSelectRef = useRef(onSelect);
  const prevSelectedIdRef = useRef<string | null>(null);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [16.22, -91.95],
      zoom: 9,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    mapRef.current = map;

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
        subdomains: "abcd",
        maxZoom: 16,
      },
    ).addTo(map);

    // Highlighted footprint of Región XV in Chiapas
    L.polygon(REGION_HULL, {
      color: "#14B8A6",
      weight: 2,
      dashArray: "6 6",
      fillColor: "#14B8A6",
      fillOpacity: 0.14,
    }).addTo(map);

    const markerMap = new Map<string, L.CircleMarker>();
    MUNICIPALITIES.forEach((m: Municipality) => {
      const marker = L.circleMarker(m.coords, {
        radius: m.isRegionalCapital ? 10 : 8,
        color: "#F7F3EB",
        weight: 2,
        fillColor: m.isRegionalCapital ? "#D9A441" : "#14B8A6",
        fillOpacity: 0.92,
      })
        .addTo(map)
        .bindTooltip(m.name, {
          direction: "top",
          offset: [0, -8],
        });

      marker.on("click", () => {
        onSelectRef.current(m.id);
      });

      markerMap.set(m.id, marker);
    });

    markersRef.current = markerMap;
    map.fitBounds(REGION_BOUNDS, { padding: [26, 26] });

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const active = MUNICIPALITIES.find((m) => m.id === selectedId);
    markersRef.current.forEach((marker, id) => {
      const isSelected = id === selectedId;
      const isCapital = id === "comitan";
      marker.setStyle({
        radius: isSelected ? 12 : isCapital ? 9 : 7,
        fillColor: isSelected ? "#E86F68" : isCapital ? "#D9A441" : "#14B8A6",
        color: "#F7F3EB",
        weight: isSelected ? 3 : 2,
        fillOpacity: 0.95,
      });
      if (isSelected) {
        marker.bringToFront();
      }
    });

    if (active && prevSelectedIdRef.current !== null && prevSelectedIdRef.current !== selectedId) {
      map.flyTo(active.coords, 10, { duration: 0.85 });
    }
    prevSelectedIdRef.current = selectedId;
  }, [selectedId]);

  const handleResetBounds = () => {
    mapRef.current?.fitBounds(REGION_BOUNDS, { padding: [26, 26] });
  };

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-[#14B8A6]/30 sm:h-[430px]">
      <div ref={containerRef} className="h-full w-full" />
      <div className="absolute top-3 right-3 z-[400] flex flex-col items-end gap-1.5">
        <div className="pointer-events-none rounded-xl border border-white/15 bg-[#050C0B]/85 px-3 py-2 text-right backdrop-blur-md">
          <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
            Chiapas · Sureste de México
          </p>
          <p className="text-xs font-medium text-[#F7F3EB]">
            Región XV · 7 Municipios
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetBounds}
          className="rounded-full border border-[#14B8A6]/45 bg-[#050C0B]/85 px-3 py-1 font-mono-code text-[10px] text-[#5EEAD4] backdrop-blur-md transition hover:bg-[#14B8A6] hover:text-[#050C0B]"
        >
          Ver toda la región
        </button>
      </div>
    </div>
  );
}
