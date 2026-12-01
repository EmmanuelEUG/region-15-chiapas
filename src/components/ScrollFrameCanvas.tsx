"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/components/three/webglSupport";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollBeat {
  at: number; // 0..1 progress threshold
  eyebrow: string;
  title: string;
  caption: string;
}

interface ScrollFrameCanvasProps {
  id?: string;
  frameDir: string;
  frameCount: number;
  posterSrc: string;
  alt: string;
  beats: ScrollBeat[];
  heightClass?: string;
  overlayChildren?: React.ReactNode;
}

function getFrameUrl(frameDir: string, indexZeroBased: number): string {
  const num = String(indexZeroBased + 1).padStart(3, "0");
  return `${frameDir}/frame_${num}.webp`;
}

export function ScrollFrameCanvas({
  id,
  frameDir,
  frameCount,
  posterSrc,
  alt,
  beats,
  heightClass = "h-[260svh]",
  overlayChildren,
}: ScrollFrameCanvasProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pick exact frame if loaded, otherwise nearest loaded earlier frame
    let img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < frameCount; offset++) {
        const back = imagesRef.current[index - offset];
        if (back && back.complete && back.naturalWidth > 0) {
          img = back;
          break;
        }
        const fwd = imagesRef.current[index + offset];
        if (fwd && fwd.complete && fwd.naturalWidth > 0) {
          img = fwd;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    // Object-cover draw math
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = targetW / targetH;
    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawH = targetH;
      drawW = targetH * imgRatio;
      offsetX = (targetW - drawW) / 2;
    } else {
      drawW = targetW;
      drawH = targetW / imgRatio;
      offsetY = (targetH - drawH) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = prefersReducedMotion();
    const slots: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    imagesRef.current = slots;

    // Prioritize keyframe anchors first so scrubbing responds immediately on mobile
    const loadOrder: number[] = [];
    const step = Math.max(1, Math.floor(frameCount / 8));
    for (let i = 0; i < frameCount; i += step) loadOrder.push(i);
    for (let i = 0; i < frameCount; i++) {
      if (!loadOrder.includes(i)) loadOrder.push(i);
    }

    let cancelled = false;
    const loadIndex = (idx: number) => {
      if (cancelled) return;
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        slots[idx] = img;
        if (idx === 0) {
          setCanvasReady(true);
          drawFrame(currentFrameRef.current);
        } else if (idx === currentFrameRef.current) {
          drawFrame(idx);
        }
      };
      img.src = getFrameUrl(frameDir, idx);
    };

    // Load anchor frames right away, stagger remaining frames cleanly
    loadOrder.slice(0, 10).forEach(loadIndex);
    let cursor = 10;
    const batchTimer = window.setInterval(() => {
      if (cancelled || cursor >= loadOrder.length) {
        window.clearInterval(batchTimer);
        return;
      }
      const slice = loadOrder.slice(cursor, cursor + 8);
      slice.forEach(loadIndex);
      cursor += 8;
    }, 90);

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", onResize);

    if (reduced || !trackRef.current) {
      return () => {
        cancelled = true;
        window.clearInterval(batchTimer);
        window.removeEventListener("resize", onResize);
      };
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            frameCount - 1,
            Math.max(0, Math.round(self.progress * (frameCount - 1))),
          );
          if (nextIdx !== currentFrameRef.current) {
            currentFrameRef.current = nextIdx;
            drawFrame(nextIdx);
          }
          setProgress(self.progress);
        },
      });
    }, trackRef);

    return () => {
      cancelled = true;
      window.clearInterval(batchTimer);
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameDir, frameCount]);

  // Active narrative beat for current scroll progress
  let activeBeat = beats[0];
  for (const beat of beats) {
    if (progress >= beat.at) activeBeat = beat;
  }

  const activeFrameDisplay = Math.min(
    frameCount,
    Math.max(1, Math.round(progress * (frameCount - 1)) + 1),
  );

  return (
    <section
      id={id}
      ref={trackRef}
      className={`relative w-full bg-[#241C14] ${heightClass}`}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden">
        {/* Instant crisp poster beneath canvas for zero blank frame on mobile QR load */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={posterSrc}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            canvasReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Scroll-driven Frame-by-Frame Canvas */}
        <canvas
          ref={canvasRef}
          data-testid={`scroll-frame-canvas-${id ?? "scene"}`}
          aria-label={alt}
          className="absolute inset-0 h-full w-full"
        />

        {/* Warm sunlight & earthy vignette gradients so heritage typography pops */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#241C14]/70 via-[#241C14]/20 to-[#241C14]/88"
        />

        {/* Custom Top/Center Overlay (for Hero) or Cinematic Story Beat Overlay */}
        {overlayChildren ? (
          <div className="relative z-10 flex h-full w-full flex-col justify-between">
            {overlayChildren}
          </div>
        ) : (
          <div className="relative z-10 mx-auto mt-auto mb-16 w-full max-w-5xl px-5 sm:px-8">
            <div className="max-w-2xl rounded-3xl border border-[#FFF994]/25 bg-[#241C14]/72 p-6 backdrop-blur-md sm:p-8">
              <span className="font-mono-code inline-block rounded-full bg-[#FFE04A]/20 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#FFF994]">
                {activeBeat.eyebrow}
              </span>
              <h3 className="font-display mt-3 text-3xl font-semibold text-[#FCF8EE] sm:text-5xl">
                {activeBeat.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FCF8EE]/85 sm:text-base">
                {activeBeat.caption}
              </p>
            </div>
          </div>
        )}

        {/* Warm Heritage Travel Scrubber Bar */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl px-5 pb-4 sm:px-8">
          <div className="flex items-center justify-between gap-4 rounded-full border border-[#FFF994]/20 bg-[#241C14]/70 px-4 py-2 backdrop-blur-md">
            <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#FFF994]">
              {activeBeat.eyebrow}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FCF8EE]/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#939947] via-[#FFE04A] to-[#E95543]"
                style={{ width: `${Math.max(4, progress * 100)}%` }}
              />
            </div>
            <span className="font-mono-code text-[10px] text-[#FCF8EE]/75">
              {String(activeFrameDisplay).padStart(2, "0")}/{frameCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
