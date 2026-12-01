"use client";

import React from "react";
import {
  ScrollFrameCanvas,
  type ScrollBeat,
} from "@/components/ScrollFrameCanvas";

const CULTURE_JOURNEY_BEATS: ScrollBeat[] = [
  {
    at: 0,
    eyebrow: "Travesía artesanal · Patios de Comitán",
    title: "Textiles, barro y bugambilias al sol",
    caption:
      "Cada patio comiteco guarda telares bordados a mano, macetas de barro y el aroma cálido de la tarde.",
  },
  {
    at: 0.45,
    eyebrow: "Paso a la huerta · Solares de la Meseta",
    title: "Del patio colonial al perfume de los frutales",
    caption:
      "Cruza los arcos de piedra hacia los solares donde crecen nogales, cítricos, nísperos y guayabos.",
  },
  {
    at: 0.78,
    eyebrow: "Cosecha de la Región XV · Fruta elegida",
    title: "Guayabas maduras de pulpa rosada",
    caption:
      "Símbolo dulce de los patios comitecos y protagonista de los ates, dulces y el próximo proyecto del equipo.",
  },
];

export function CultureJourneySection() {
  return (
    <ScrollFrameCanvas
      id="viaje-huerta"
      frameDir="/frames/cultura"
      frameCount={60}
      posterSrc="/frames/cultura/frame_001.webp"
      alt="Recorrido cinematográfico por un patio tradicional de Comitán con textiles chiapanecos hacia una huerta de guayabas maduras"
      beats={CULTURE_JOURNEY_BEATS}
      heightClass="h-[230svh]"
    />
  );
}
