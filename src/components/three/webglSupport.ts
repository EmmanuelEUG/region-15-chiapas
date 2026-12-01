"use client";

import { useSyncExternalStore } from "react";

export function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const emptySubscribe = () => () => {};

export function useWebGLSupported(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => hasWebGLSupport(),
    () => false,
  );
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => prefersReducedMotion(),
    () => false,
  );
}
