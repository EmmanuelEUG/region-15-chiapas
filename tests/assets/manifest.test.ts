import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  FEATURED_FRUIT,
  GASTRONOMY_HERO_IMAGE,
  HISTORICAL_FIGURES,
  REGIONAL_COSTUMES,
  TERRITORY_FRAMES,
} from "@/data/region15";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const MAX_BYTES = 250 * 1024;

describe("Editorial & archival image asset manifest", () => {
  const referencedImages = [
    ...TERRITORY_FRAMES.map((f) => f.image).filter((x): x is string => Boolean(x)),
    "/images/biodiversidad-bosque.webp",
    REGIONAL_COSTUMES.femenino.image,
    REGIONAL_COSTUMES.masculino.image,
    GASTRONOMY_HERO_IMAGE,
    FEATURED_FRUIT.image,
    ...HISTORICAL_FIGURES.map((f) => f.portraitUrl).filter(
      (x): x is string => Boolean(x),
    ),
  ];

  it("has every referenced image stored locally as an optimized .webp under 250 KB", () => {
    expect(referencedImages.length).toBeGreaterThanOrEqual(9);
    for (const relPath of referencedImages) {
      expect(relPath.startsWith("/images/")).toBe(true);
      expect(relPath.endsWith(".webp")).toBe(true);
      const absPath = path.join(PUBLIC_DIR, relPath);
      expect(fs.existsSync(absPath), `Missing image: ${relPath}`).toBe(true);
      const stat = fs.statSync(absPath);
      expect(stat.size, `Empty image: ${relPath}`).toBeGreaterThan(2048);
      expect(
        stat.size,
        `Image too heavy for mobile QR (${stat.size} bytes): ${relPath}`,
      ).toBeLessThan(MAX_BYTES);
    }
  });

  it("has 60 scroll-scrubbable WebP frames for both Hero and Culture journeys", () => {
    for (const dir of ["frames/hero", "frames/cultura"]) {
      const absDir = path.join(PUBLIC_DIR, dir);
      expect(fs.existsSync(absDir), `Missing frame dir: ${dir}`).toBe(true);
      const files = fs
        .readdirSync(absDir)
        .filter((f) => /^frame_\d{3}\.webp$/.test(f));
      expect(files).toHaveLength(60);
    }
  });
});
