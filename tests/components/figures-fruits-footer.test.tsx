import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/three/webglSupport", () => ({
  hasWebGLSupport: () => false,
  prefersReducedMotion: () => true,
  useWebGLSupported: () => false,
  usePrefersReducedMotion: () => true,
}));

vi.mock("qrcode", () => ({
  default: {
    toDataURL: vi.fn().mockResolvedValue("data:image/png;base64,MOCKQR"),
  },
}));

import { FiguresSection } from "@/components/sections/FiguresSection";
import { FruitsSection } from "@/components/sections/FruitsSection";
import { FooterSection } from "@/components/FooterSection";

describe("Chapters 6, 7 & Footer", () => {
  it("renders all 3 historical figures with biographies and monogram fallback for Esteban Alfonzo García", () => {
    render(<FiguresSection />);
    expect(screen.getByText(/Dr\. Belisario Domínguez Palencia/i)).toBeInTheDocument();
    expect(screen.getByText(/Rosario Castellanos Figueroa/i)).toBeInTheDocument();
    expect(screen.getByText(/Esteban Alfonzo García/i)).toBeInTheDocument();
    expect(screen.getByTestId("portrait-monogram-esteban-alfonzo")).toBeInTheDocument();
  });

  it("renders regional fruit trees and balanced Guayaba showcase with WebGL fallback", () => {
    render(<FruitsSection />);
    expect(screen.getByText(/Aguacate Criollo/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Psidium guajava/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByTestId("guava-3d-fallback")).toBeInTheDocument();
  });

  it("opens the dynamic QR modal in FooterSection", async () => {
    render(<FooterSection />);
    fireEvent.click(screen.getByRole("button", { name: /Mostrar código QR/i }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByAltText(/Código QR de esta página/i)).toHaveAttribute(
        "src",
        "data:image/png;base64,MOCKQR",
      );
    });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
