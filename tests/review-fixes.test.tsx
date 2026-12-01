import fs from "fs";
import path from "path";
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import QRCode from "qrcode";

// Spy mocks for Leaflet & QRCode
const {
  fitBoundsMock,
  flyToMock,
  removeMock,
  setStyleMock,
  bringToFrontMock,
  tileLayerAddToMock,
  tileLayerRemoveMock,
  tileLayerMock,
} = vi.hoisted(() => {
  const tileLayerAddToMock = vi.fn();
  const tileLayerRemoveMock = vi.fn();
  const tileLayerMock = vi.fn(() => ({
    addTo: tileLayerAddToMock,
    remove: tileLayerRemoveMock,
  }));
  return {
    fitBoundsMock: vi.fn(),
    flyToMock: vi.fn(),
    removeMock: vi.fn(),
    setStyleMock: vi.fn(),
    bringToFrontMock: vi.fn(),
    tileLayerAddToMock,
    tileLayerRemoveMock,
    tileLayerMock,
  };
});

vi.mock("leaflet", () => {
  const circleMarker = vi.fn(() => ({
    addTo: vi.fn().mockReturnThis(),
    bindTooltip: vi.fn().mockReturnThis(),
    on: vi.fn().mockReturnThis(),
    setStyle: setStyleMock,
    bringToFront: bringToFrontMock,
  }));
  return {
    default: {
      map: vi.fn(() => ({
        fitBounds: fitBoundsMock,
        flyTo: flyToMock,
        remove: removeMock,
      })),
      tileLayer: tileLayerMock,
      polygon: vi.fn(() => ({ addTo: vi.fn() })),
      circleMarker,
    },
  };
});

vi.mock("qrcode", () => ({
  default: {
    toDataURL: vi.fn(),
  },
}));

import { TerritorySection } from "@/components/sections/TerritorySection";
import { GastronomySection } from "@/components/sections/GastronomySection";
import { FooterSection } from "@/components/FooterSection";
import RegionMapClient from "@/components/map/RegionMapClient";
import * as webglSupport from "@/components/three/webglSupport";

describe("Final Review Fix Regression Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.style.overflow = "";
  });

  it("Fix #1: separates 3D fallback components from Three.js/R3F modules so initial bundle stays lean", () => {
    const heroSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/HeroSection.tsx"),
      "utf8",
    );
    const fruitsSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/sections/FruitsSection.tsx"),
      "utf8",
    );
    expect(heroSrc).not.toMatch(
      /import\s*\{[^}]*MesetaTerrainFallback[^}]*\}\s*from\s*["']@\/components\/three\/MesetaTerrainCanvas["']/,
    );
    expect(fruitsSrc).not.toMatch(
      /import\s*\{[^}]*GuavaViewerFallback[^}]*\}\s*from\s*["']@\/components\/three\/GuavaViewer3D["']/,
    );
  });

  it("Fix #2: AltitudeProfileSvg frame is not clipped inside rigid aspect-[16/10] overflow-hidden", () => {
    render(<TerritorySection />);
    fireEvent.click(
      screen.getByRole("button", { name: /03\.\s*Perfil Altitudinal/i }),
    );
    const viewport = screen.getByTestId("territory-stage-viewport");
    expect(viewport.className).not.toContain("aspect-[16/10]");
    expect(screen.getByTestId("altitude-profile-svg")).toBeInTheDocument();
  });

  it("Fix #3: caches WebGL capability probe and releases temporary context", () => {
    const loseContextMock = vi.fn();
    const fakeGl = {
      getExtension: vi.fn(() => ({ loseContext: loseContextMock })),
    };
    const origCreate = document.createElement.bind(document);
    let canvasCount = 0;
    const createSpy = vi
      .spyOn(document, "createElement")
      .mockImplementation(((tagName: string) => {
        if (tagName === "canvas") {
          canvasCount++;
          return { getContext: () => fakeGl } as unknown as HTMLCanvasElement;
        }
        return origCreate(tagName);
      }) as typeof document.createElement);

    if ("resetWebGLCacheForTests" in webglSupport) {
      (webglSupport as { resetWebGLCacheForTests: () => void }).resetWebGLCacheForTests();
    }
    expect(webglSupport.hasWebGLSupport()).toBe(true);
    expect(webglSupport.hasWebGLSupport()).toBe(true);
    expect(canvasCount).toBe(1);
    expect(loseContextMock).toHaveBeenCalledTimes(1);
    createSpy.mockRestore();
  });

  it("Fix #4: Footer QR modal locks scroll, shows error on QR failure, and RecipeModal restores focus on close", async () => {
    vi.mocked(QRCode.toDataURL).mockRejectedValueOnce(new Error("QR failed"));
    render(<FooterSection />);
    const qrTrigger = screen.getByRole("button", { name: /Mostrar código QR/i });
    qrTrigger.focus();
    fireEvent.click(qrTrigger);

    expect(document.body.style.overflow).toBe("hidden");
    await waitFor(() => {
      expect(screen.getByText(/No se pudo generar el código QR/i)).toBeInTheDocument();
    });

    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(qrTrigger);

    render(<GastronomySection />);
    const recipeTrigger = screen.getByRole("button", {
      name: /Ver receta.*Pan Compuesto/i,
    });
    recipeTrigger.focus();
    fireEvent.click(recipeTrigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.activeElement).toBe(recipeTrigger);
  });

  it("Fix #5: RegionMapClient preserves initial fitBounds on mount, uses keyless satellite/topo tiles, and switches layers", () => {
    const mapSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/map/RegionMapClient.tsx"),
      "utf8",
    );
    expect(mapSrc).not.toContain("cartocdn.com");

    const { rerender, unmount } = render(
      <RegionMapClient selectedId="comitan" onSelect={vi.fn()} />,
    );
    expect(fitBoundsMock).toHaveBeenCalledTimes(1);
    expect(flyToMock).not.toHaveBeenCalled();

    // Verify satellite imagery + reference labels are loaded without API keys
    expect(tileLayerMock).toHaveBeenCalledWith(
      expect.stringContaining("World_Imagery"),
      expect.any(Object),
    );
    expect(tileLayerAddToMock).toHaveBeenCalled();

    // Switch to Topographic Relief layer and verify previous layers are removed
    fireEvent.click(screen.getByRole("button", { name: /^Relieve$/i }));
    expect(tileLayerRemoveMock).toHaveBeenCalled();
    expect(tileLayerMock).toHaveBeenCalledWith(
      expect.stringContaining("World_Topo_Map"),
      expect.any(Object),
    );

    rerender(<RegionMapClient selectedId="tzimol" onSelect={vi.fn()} />);
    expect(flyToMock).toHaveBeenCalledTimes(1);

    unmount();
    expect(removeMock).toHaveBeenCalledTimes(1);
  });
});
