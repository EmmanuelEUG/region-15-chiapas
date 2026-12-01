import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NAV_CHAPTERS } from "@/data/region15";

vi.mock("@/components/three/webglSupport", () => ({
  hasWebGLSupport: () => false,
  prefersReducedMotion: () => true,
  useWebGLSupported: () => false,
  usePrefersReducedMotion: () => true,
}));

import { FloatingNav } from "@/components/FloatingNav";
import { HeroSection } from "@/components/HeroSection";

describe("HeroSection and FloatingNav", () => {
  it("renders monumental title, coordinates, and graceful fallback when WebGL is unavailable", () => {
    render(<HeroSection />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Meseta Comiteca\s*Tojolabal/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/16°15′N · 92°08′O/i)).toBeInTheDocument();
    expect(screen.getByTestId("hero-3d-fallback")).toBeInTheDocument();
  });

  it("renders navigation anchors for all 7 chapters", () => {
    render(<FloatingNav />);
    for (const ch of NAV_CHAPTERS) {
      const links = screen.getAllByRole("link", { name: new RegExp(ch.label, "i") });
      expect(links.length).toBeGreaterThanOrEqual(1);
      expect(links[0]).toHaveAttribute("href", `#${ch.id}`);
    }
  });
});
