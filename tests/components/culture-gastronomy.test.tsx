import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BiodiversitySection } from "@/components/sections/BiodiversitySection";
import { CultureCostumesSection } from "@/components/sections/CultureCostumesSection";
import { GastronomySection } from "@/components/sections/GastronomySection";

describe("Chapters 3, 4 & 5: Biodiversity, Culture/Costumes, and Gastronomy", () => {
  it("filters fauna species by habitat in BiodiversitySection", () => {
    render(<BiodiversitySection />);
    expect(screen.getByText(/Quetzal Mesoamericano/i)).toBeInTheDocument();
    expect(screen.getByText(/Ocelote y Tigrillo/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^Agua$/i }));
    expect(screen.getByText(/Ranas Arborícolas/i)).toBeInTheDocument();
    expect(screen.queryByText(/Ocelote y Tigrillo/i)).not.toBeInTheDocument();
  });

  it("toggles between Female and Male regional costume tabs in CultureCostumesSection", () => {
    render(<CultureCostumesSection />);
    expect(
      screen.getByRole("heading", { name: /Pueblo Maya Tojolabal/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Blusa de satín o popelina/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Traje Masculino/i }));
    expect(screen.getByText(/Pañuelo rojo \(Mococha\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/Blusa de satín o popelina/i)).not.toBeInTheDocument();
  });

  it("opens RecipeModal on dish click, shows ingredients and steps, and closes on Escape", () => {
    render(<GastronomySection />);
    fireEvent.click(
      screen.getByRole("button", { name: /Ver receta.*Pan Compuesto/i }),
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/^Ingredientes$/i)).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Preparación paso a paso/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
