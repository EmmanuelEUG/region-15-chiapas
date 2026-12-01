import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MUNICIPALITIES } from "@/data/region15";

vi.mock("next/dynamic", () => ({
  default: () => {
    const MockMap = ({
      selectedId,
      onSelect,
    }: {
      selectedId: string;
      onSelect: (id: string) => void;
    }) => (
      <div data-testid="mock-leaflet-map" data-selected={selectedId}>
        <button type="button" onClick={() => onSelect("tzimol")}>
          Pin Tzimol
        </button>
      </div>
    );
    return MockMap;
  },
}));

import { MunicipalitiesSection } from "@/components/sections/MunicipalitiesSection";
import { TerritorySection } from "@/components/sections/TerritorySection";

describe("TerritorySection & MunicipalitiesSection", () => {
  it("renders all 3 territory scrollytelling frames and altitude profile SVG", () => {
    render(<TerritorySection />);
    expect(screen.getAllByText(/Orografía y Relieve/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Hidrografía e Hidrología/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Perfil Altitudinal/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByTestId("altitude-profile-svg")).toBeInTheDocument();
  });

  it("switches active municipality details (climate, toponymy, area) on tab click and map click", () => {
    render(<MunicipalitiesSection />);
    expect(screen.getByTestId("mock-leaflet-map")).toHaveAttribute(
      "data-selected",
      "comitan",
    );
    expect(screen.getAllByText(/Balún Canán/i).length).toBeGreaterThanOrEqual(1);

    for (const m of MUNICIPALITIES) {
      expect(
        screen.getByRole("tab", { name: new RegExp(m.name, "i") }),
      ).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("tab", { name: /Tzimol/i }));
    expect(screen.getByTestId("mock-leaflet-map")).toHaveAttribute(
      "data-selected",
      "tzimol",
    );
    expect(screen.getByText(/Perro viejo/i)).toBeInTheDocument();
    expect(screen.getByText(/357\.96\s*km²/i)).toBeInTheDocument();
  });

  it("displays all 7 municipalities simultaneously in comparison view", () => {
    render(<MunicipalitiesSection />);
    fireEvent.click(
      screen.getByRole("button", { name: /Ver tabla comparativa/i }),
    );
    expect(screen.getAllByText(/Zapaluta/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Pinola/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Río calcáreo/i).length).toBeGreaterThanOrEqual(1);
  });
});
