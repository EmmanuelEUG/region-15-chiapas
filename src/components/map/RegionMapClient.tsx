"use client";

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { MUNICIPALITIES, type Municipality } from "@/data/region15";

interface RegionMapClientProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

type MapStyleId = "satelital" | "relieve" | "mapa";

const MAP_STYLES: { id: MapStyleId; label: string }[] = [
  { id: "satelital", label: "Satelital" },
  { id: "relieve", label: "Relieve" },
  { id: "mapa", label: "Mapa" },
];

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

function createTileLayersForStyle(style: MapStyleId): L.TileLayer[] {
  if (style === "satelital") {
    return [
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; World Imagery",
          maxZoom: 17,
        },
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Labels &copy; Esri",
          maxZoom: 17,
        },
      ),
    ];
  }

  if (style === "relieve") {
    return [
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; World Topographic Map",
          maxZoom: 17,
        },
      ),
    ];
  }

  return [
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 17,
    }),
  ];
}

export default function RegionMapClient({
  selectedId,
  onSelect,
}: RegionMapClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayersRef = useRef<L.TileLayer[]>([]);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const onSelectRef = useRef(onSelect);
  const prevSelectedIdRef = useRef<string | null>(null);
  const [mapStyle, setMapStyle] = useState<MapStyleId>("satelital");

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

    // Highlighted footprint of Región XV in Chiapas
    L.polygon(REGION_HULL, {
      color: "#FFE04A",
      weight: 2.5,
      dashArray: "7 6",
      fillColor: "#CFD55F",
      fillOpacity: 0.2,
    }).addTo(map);

    const markerMap = new Map<string, L.CircleMarker>();
    MUNICIPALITIES.forEach((m: Municipality) => {
      const marker = L.circleMarker(m.coords, {
        radius: m.isRegionalCapital ? 10 : 8,
        color: "#FCF8EE",
        weight: 2.5,
        fillColor: m.isRegionalCapital ? "#FFE04A" : "#939947",
        fillOpacity: 0.96,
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
      baseLayersRef.current.forEach((layer) => layer.remove());
      baseLayersRef.current = [];
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Swap keyless satellite / topographic relief / street layers cleanly
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    baseLayersRef.current.forEach((layer) => layer.remove());
    const nextLayers = createTileLayersForStyle(mapStyle);
    nextLayers.forEach((layer) => layer.addTo(map));
    baseLayersRef.current = nextLayers;
  }, [mapStyle]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const active = MUNICIPALITIES.find((m) => m.id === selectedId);
    markersRef.current.forEach((marker, id) => {
      const isSelected = id === selectedId;
      const isCapital = id === "comitan";
      marker.setStyle({
        radius: isSelected ? 12 : isCapital ? 9 : 7,
        fillColor: isSelected ? "#E95543" : isCapital ? "#FFE04A" : "#939947",
        color: "#FCF8EE",
        weight: isSelected ? 3 : 2,
        fillOpacity: 0.96,
      });
      if (isSelected) {
        marker.bringToFront();
      }
    });

    if (
      active &&
      prevSelectedIdRef.current !== null &&
      prevSelectedIdRef.current !== selectedId
    ) {
      map.flyTo(active.coords, 10, { duration: 0.85 });
    }
    prevSelectedIdRef.current = selectedId;
  }, [selectedId]);

  const handleResetBounds = () => {
    mapRef.current?.fitBounds(REGION_BOUNDS, { padding: [26, 26] });
  };

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border-2 border-[#939947]/40 shadow-[0_18px_45px_rgba(36,28,20,0.16)] sm:h-[430px]">
      <div ref={containerRef} className="h-full w-full" />

      {/* Top-Right Badge & Reset View */}
      <div className="absolute top-3 right-3 z-[400] flex flex-col items-end gap-1.5">
        <div className="pointer-events-none rounded-xl border border-[#FFF994]/30 bg-[#241C14]/85 px-3 py-2 text-right backdrop-blur-md">
          <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#FFE04A]">
            Chiapas · Sureste de México
          </p>
          <p className="text-xs font-medium text-[#FCF8EE]">
            Región XV · 7 Municipios
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetBounds}
          className="rounded-full border border-[#FFE04A]/55 bg-[#241C14]/88 px-3 py-1 font-mono-code text-[10px] text-[#FFF994] backdrop-blur-md transition hover:bg-[#FFE04A] hover:text-[#241C14]"
        >
          Ver toda la región
        </button>
      </div>

      {/* Bottom-Left Keyless Layer Switcher (Satelital / Relieve / Mapa) */}
      <div
        role="group"
        aria-label="Estilo del mapa"
        className="absolute bottom-6 left-3 z-[400] inline-flex rounded-full border border-[#FFF994]/25 bg-[#241C14]/88 p-1 shadow-lg backdrop-blur-md"
      >
        {MAP_STYLES.map((st) => {
          const isActive = mapStyle === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setMapStyle(st.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                isActive
                  ? "bg-[#E95543] text-[#FCF8EE]"
                  : "text-[#FCF8EE]/80 hover:text-[#FFF994]"
              }`}
            >
              {st.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
