import { describe, expect, it } from "vitest";
import {
  FEATURED_FRUIT,
  FAUNA_SPECIES,
  FRUIT_TREES,
  HISTORICAL_FIGURES,
  MUNICIPALITIES,
  NAV_CHAPTERS,
  REGION_OVERVIEW,
  REGIONAL_COSTUMES,
  TERRITORY_FRAMES,
  TOJOLABAL_INFO,
  TRADITIONAL_DRINKS_SWEETS,
  TRADITIONAL_RECIPES,
  VEGETATION_BIOMES,
} from "@/data/region15";

describe("Región XV domain dataset", () => {
  it("contains all 7 official municipalities with valid Chiapas coordinates and area sum ~7243.35 km²", () => {
    expect(MUNICIPALITIES).toHaveLength(7);
    const names = MUNICIPALITIES.map((m) => m.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "Comitán de Domínguez",
        "La Independencia",
        "La Trinitaria",
        "Las Margaritas",
        "Las Rosas",
        "Maravilla Tenejapa",
        "Tzimol",
      ]),
    );
    const totalArea = MUNICIPALITIES.reduce((acc, m) => acc + m.areaKm2, 0);
    expect(totalArea).toBeGreaterThan(7200);
    expect(totalArea).toBeLessThan(7500);
    for (const m of MUNICIPALITIES) {
      expect(m.coords[0]).toBeGreaterThan(15.5);
      expect(m.coords[0]).toBeLessThan(17.0);
      expect(m.coords[1]).toBeGreaterThan(-93.0);
      expect(m.coords[1]).toBeLessThan(-91.0);
      expect(m.climate.length).toBeGreaterThan(5);
      expect(m.etymology.length).toBeGreaterThan(5);
    }
  });

  it("covers all required chapters including recipes, historical figures, costumes, and Guayaba", () => {
    expect(REGION_OVERVIEW.officialAreaKm2).toBeCloseTo(7243.35, 1);
    expect(NAV_CHAPTERS).toHaveLength(7);
    expect(TERRITORY_FRAMES).toHaveLength(3);
    expect(VEGETATION_BIOMES.length).toBeGreaterThanOrEqual(3);
    expect(FAUNA_SPECIES.length).toBeGreaterThanOrEqual(6);
    expect(TOJOLABAL_INFO.meaning.length).toBeGreaterThan(5);
    expect(REGIONAL_COSTUMES.femenino.garments.length).toBeGreaterThanOrEqual(3);
    expect(REGIONAL_COSTUMES.masculino.garments.length).toBeGreaterThanOrEqual(3);
    expect(TRADITIONAL_RECIPES).toHaveLength(4);
    expect(TRADITIONAL_DRINKS_SWEETS.length).toBeGreaterThanOrEqual(3);
    for (const r of TRADITIONAL_RECIPES) {
      expect(r.ingredients.length).toBeGreaterThanOrEqual(4);
      expect(r.steps.length).toBeGreaterThanOrEqual(3);
    }
    expect(HISTORICAL_FIGURES.map((f) => f.role)).toEqual(
      expect.arrayContaining([
        "Político",
        "Poeta y Escritora",
        "Músico y Compositor",
      ]),
    );
    expect(FRUIT_TREES.length).toBeGreaterThanOrEqual(6);
    expect(FEATURED_FRUIT.name.toLowerCase()).toContain("guayaba");
    expect(FEATURED_FRUIT.scientificName).toBe("Psidium guajava");
  });
});
