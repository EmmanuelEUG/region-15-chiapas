"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { REGION_OVERVIEW } from "@/data/region15";
import {
  hasWebGLSupport,
  prefersReducedMotion,
} from "@/components/three/webglSupport";
import { MesetaTerrainFallback } from "@/components/three/MesetaTerrainCanvas";

const MesetaTerrainCanvas = dynamic(
  () => import("@/components/three/MesetaTerrainCanvas"),
  {
    ssr: false,
    loading: () => <MesetaTerrainFallback />,
  },
);

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const canWebGL = hasWebGLSupport();
    const isReduced = prefersReducedMotion();
    setWebglReady(canWebGL);
    setReducedMotion(isReduced);

    if (isReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050C0B] pt-24 pb-10"
    >
      {/* Interactive 3D Meseta & Montebello WebGL Scene */}
      {webglReady ? (
        <MesetaTerrainCanvas
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      ) : (
        <MesetaTerrainFallback />
      )}

      {/* Editorial vignette overlays for effortless text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050C0B]/80 via-[#050C0B]/25 to-[#050C0B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050C0B] via-[#050C0B]/80 to-transparent"
      />

      {/* Top Metadata Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/35 bg-[#071A17]/75 px-3.5 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" />
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#F7F3EB]">
            Exhibición Cultural · {REGION_OVERVIEW.state}
          </span>
        </div>

        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/35 px-3.5 py-1.5 backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#14B8A6]" />
          <span className="font-mono-code text-[11px] tracking-widest text-white/80">
            {REGION_OVERVIEW.coordinates}
          </span>
        </div>
      </div>

      {/* Center Monumental Typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-center px-5 py-10 text-center sm:px-8">
        <p className="hero-stagger font-mono-code mb-4 text-xs uppercase tracking-[0.35em] text-[#5EEAD4]">
          {REGION_OVERVIEW.code} de Chiapas · 7 Municipios
        </p>

        <h1 className="hero-stagger font-display text-5xl leading-[0.95] font-semibold tracking-tight text-[#F7F3EB] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
          Meseta Comiteca
          <span className="mt-1 block bg-gradient-to-r from-[#5EEAD4] via-[#F7F3EB] to-[#D9A441] bg-clip-text italic text-transparent">
            Tojolabal
          </span>
        </h1>

        <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[#F7F3EB]/80 sm:text-lg">
          {REGION_OVERVIEW.summary}
        </p>

        <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#territorio"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#14B8A6] px-6 py-3.5 text-sm font-semibold text-[#050C0B] shadow-[0_0_35px_rgba(20,184,166,0.4)] transition hover:bg-[#2DD4BF]"
          >
            Iniciar recorrido
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#mapa"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#F7F3EB] backdrop-blur-md transition hover:border-[#D9A441]/60 hover:bg-white/10"
          >
            Explorar los 7 municipios
          </a>
        </div>
      </div>

      {/* Bottom Interactive Telemetry Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="hero-stagger grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-[#071A17]/70 p-4 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-5">
          {REGION_OVERVIEW.stats.map((stat) => (
            <div key={stat.label} className="text-left">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                  {stat.value}
                </span>
                <span className="font-mono-code text-[11px] text-[#5EEAD4]">
                  {stat.unit}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
