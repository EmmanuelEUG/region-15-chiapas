# Región XV de Chiapas — Meseta Comiteca Tojolabal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy an agency-grade, mobile-first interactive Next.js landing page showcasing all 14 cultural, geographical, and natural topics of Región XV de Chiapas (Meseta Comiteca Tojolabal), complete with a Three.js interactive 3D hero, GSAP ScrollTrigger choreography, an interactive 7-municipality Leaflet map, a GitHub repository, permanent Vercel production deployment, and printable QR code files.

**Architecture:** A single-page Next.js App Router TypeScript application styled with Tailwind CSS, driven by a typed domain dataset (`src/data/region15.ts`) and 7 compressed WebP editorial illustrations (`public/images/`). Client-only WebGL canvases (React Three Fiber) and Leaflet map components are dynamically imported with `ssr: false` and explicit graceful fallbacks; GSAP ScrollTrigger animations are scoped via `gsap.context()` and respect `prefers-reduced-motion`.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP (`gsap` + `ScrollTrigger`), Leaflet (`leaflet`), `lucide-react`, `qrcode`, Vitest + React Testing Library, `gh` CLI, Vercel MCP (`vercel-plugin_vercel`), 21st.dev `magic` MCP.

**Spec:** `docs/superpowers/specs/2026-11-30-region-15-chiapas-design.md`

## Global Constraints

- Language: 100% Spanish (`lang="es"`) targeting parents scanning a QR code on mobile devices at an exhibition, plus desktop/projector viewing.
- Exact scope: Cover all 14 topics from the user's specification with balanced editorial weight (Guayaba holds equal weight to the other topics inside the Fruit Trees chapter; **exclude** "Formación de Empresa" — company name, logo, slogan, mission, vision).
- Exact regional facts: Región XV Meseta Comiteca Tojolabal; ~7,243.35 km² (3rd largest region in Chiapas); altitude 160–2,614 m s. n. m.; 7 official municipalities: Comitán de Domínguez, La Independencia, La Trinitaria, Las Margaritas, Las Rosas, Maravilla Tenejapa, Tzimol.
- Exact historical figures: Dr. Belisario Domínguez Palencia (1863–1913, political), Rosario Castellanos Figueroa (1925–1974, poet/writer), Esteban Alfonzo García (1888–1950, musician/composer), using public-domain archival portraits with duotone editorial filter and a typographic monogram fallback when no verified free portrait exists.
- Mobile QR performance: 7 generated editorial images compressed to WebP (`< 150 KB` target, `< 250 KB` hard ceiling per image), lazy-loaded below the fold; WebGL DPR capped at `[1, 1.5]`; honor `prefers-reduced-motion`.
- Visual palette: Hero dark emerald `#071A17` / obsidian `#050C0B`, Montebello turquoise `#14B8A6`, amber gold `#D9A441`, guava rose `#E86F68`, editorial warm ivory `#F7F3EB`; Google Fonts serif display + geometric sans + mono.
- Deployment & QR: GitHub repo `EmmanuelEUG/region-15-chiapas`; permanent production deployment via `vercel-plugin_vercel` MCP (`emmanueleug`); static printable QR (`1024×1024` PNG + SVG) generated against the final stable URL plus dynamic in-footer client QR (`window.location.origin`).

## Review Focus

1. **WebGL unavailable or disabled on older mobile browsers:** Hero 3D terrain and Guayaba 3D viewer must never throw unhandled exceptions or render blank canvases; they must detect WebGL failure and show a styled CSS/editorial fallback.
2. **Leaflet SSR hydration crash (`window is not defined`):** Map component must load exclusively client-side (`dynamic(..., { ssr: false })`) and cleanly remove its Leaflet map instance on unmount/re-render (React StrictMode double-mount).
3. **Reduced-motion accessibility (`prefers-reduced-motion: reduce`):** GSAP ScrollTrigger pinning and 3D continuous rotation must disable or downgrade gracefully without hiding content at `opacity: 0`.
4. **Recipe modal keyboard & mobile scroll trap:** Opening a recipe from any of the 4 dishes must lock background scroll cleanly, close on `Escape` or backdrop click, and restore scroll/focus on close.
5. **Broken external portrait URLs during event Wi-Fi hiccups:** Historical portraits must be stored locally in `public/images/portraits/` (or render the verified typographic monogram fallback) so zero external hotlinks can fail at runtime.

---

### Task 1: Project Scaffold, Design System, Typography & Domain Data Layer

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `vitest.setup.ts`
- Create: `src/app/layout.tsx`, `src/app/globals.css`
- Create: `src/data/region15.ts`
- Test: `tests/data/region15.test.ts`

**Interfaces:**
- Consumes: None (foundation task).
- Produces:
  - `src/data/region15.ts` exports:
    - `REGION_OVERVIEW` (`{ code, name, officialAreaKm2, rankInChiapas, minAltitudeM, maxAltitudeM, coordinates, summary, stats }`)
    - `TERRITORY_FRAMES: TerritoryFrame[]` (3 items: `orografia`, `hidrografia`, `altitud`)
    - `MUNICIPALITIES: Municipality[]` (7 items with `id`, `name`, `prehispanicName`, `etymology`, `etymologyOrigin`, `areaKm2`, `climate`, `avgTempC`, `altitudeM`, `coords: [number, number]`, `highlight`, `isRegionalCapital`)
    - `VEGETATION_BIOMES: Biome[]` (3 items) & `FAUNA_SPECIES: FaunaItem[]` (`habitat: "bosque" | "selva" | "agua"`)
    - `TOJOLABAL_INFO` & `REGIONAL_COSTUMES: Record<"femenino" | "masculino", CostumeSpec>`
    - `TRADITIONAL_RECIPES: Recipe[]` (4 full recipes with `ingredients: string[]`, `steps: string[]`) & `TRADITIONAL_DRINKS_SWEETS`
    - `HISTORICAL_FIGURES: HistoricalFigure[]` (3 figures: Belisario Domínguez, Rosario Castellanos, Esteban Alfonzo García)
    - `FRUIT_TREES: FruitTree[]` & `FEATURED_FRUIT` (Guayaba / *Psidium guajava*)
    - `NAV_CHAPTERS: NavChapter[]` (7 chapter anchors)

- [ ] **Step 1: Initialize Next.js App Router project and install dependencies**

Run in `/home/emma/Proyectos/Region15Chiapas` (preserving `docs/`):
```bash
npx create-next-app@latest temp-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-turbopack --yes
```
Move scaffold files into project root, remove `temp-app`, and install runtime + test deps:
```bash
npm install three @types/three @react-three/fiber @react-three/drei gsap leaflet @types/leaflet lucide-react qrcode @types/qrcode
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom sharp
```
Configure `next.config.ts` with `images: { unoptimized: false }` and `vitest.config.ts` with jsdom + `@/` path alias + `vitest.setup.ts`.

- [ ] **Step 2: Configure fonts, metadata, and theme tokens**

In `src/app/layout.tsx`: load `Cormorant_Garamond`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` via `next/font/google`, apply CSS variables to `<html lang="es">`, and set Spanish SEO/OpenGraph metadata for *Región XV de Chiapas — Meseta Comiteca Tojolabal*.
In `src/app/globals.css`: define palette CSS variables (`#071A17`, `#050C0B`, `#14B8A6`, `#D9A441`, `#E86F68`, `#F7F3EB`), Leaflet container overrides, smooth scroll, and `@media (prefers-reduced-motion: reduce)` rules.

- [ ] **Step 3: Write the failing data integrity test (`tests/data/region15.test.ts`)**

```ts
import { describe, expect, it } from "vitest";
import {
  FEATURED_FRUIT,
  FAUNA_SPECIES,
  FRUIT_TREES,
  HISTORICAL_FIGURES,
  MUNICIPALITIES,
  REGION_OVERVIEW,
  REGIONAL_COSTUMES,
  TERRITORY_FRAMES,
  TOJOLABAL_INFO,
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
    expect(TERRITORY_FRAMES).toHaveLength(3);
    expect(VEGETATION_BIOMES.length).toBeGreaterThanOrEqual(3);
    expect(FAUNA_SPECIES.length).toBeGreaterThanOrEqual(6);
    expect(TOJOLABAL_INFO.meaning.length).toBeGreaterThan(5);
    expect(REGIONAL_COSTUMES.femenino.garments.length).toBeGreaterThanOrEqual(3);
    expect(REGIONAL_COSTUMES.masculino.garments.length).toBeGreaterThanOrEqual(3);
    expect(TRADITIONAL_RECIPES).toHaveLength(4);
    for (const r of TRADITIONAL_RECIPES) {
      expect(r.ingredients.length).toBeGreaterThanOrEqual(4);
      expect(r.steps.length).toBeGreaterThanOrEqual(3);
    }
    expect(HISTORICAL_FIGURES.map((f) => f.role)).toEqual(
      expect.arrayContaining(["Político", "Poeta y Escritora", "Músico y Compositor"]),
    );
    expect(FRUIT_TREES.length).toBeGreaterThanOrEqual(6);
    expect(FEATURED_FRUIT.name.toLowerCase()).toContain("guayaba");
    expect(FEATURED_FRUIT.scientificName).toBe("Psidium guajava");
  });
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run tests/data/region15.test.ts`
Expected: FAIL because `src/data/region15.ts` does not exist yet.

- [ ] **Step 5: Implement `src/data/region15.ts`**

Populate complete, verified, engaging Spanish editorial copy for all 14 required topics (using the verified INEGI/CEIEG numbers, topónimos, climates per municipality, Tojolabal culture, 4 authentic comiteco recipes, Belisario Domínguez, Rosario Castellanos, Esteban Alfonzo García, fruit trees, and Guayaba).

- [ ] **Step 6: Run tests and commit**

Run: `npx vitest run tests/data/region15.test.ts`
Expected: PASS (2/2 tests).
Commit: `git init` (if not initialized), commit scaffold + spec + plan + data layer (`feat: scaffold Next.js app and Región XV domain dataset`).

---

### Task 2: Editorial Visual Assets Pipeline (7 WebP Illustrations + Archival Portraits)

**Files:**
- Create: `public/images/montebello-orografia.webp`
- Create: `public/images/chiflon-hidrografia.webp`
- Create: `public/images/biodiversidad-bosque.webp`
- Create: `public/images/traje-comiteco-mujer.webp`
- Create: `public/images/traje-tradicional-hombre.webp`
- Create: `public/images/gastronomia-comiteca.webp`
- Create: `public/images/frutales-guayaba.webp`
- Create: `public/images/portraits/belisario-dominguez.webp` (and `rosario-castellanos.webp`, optional `esteban-alfonzo.webp` if verified public-domain source exists)
- Test: `tests/assets/manifest.test.ts`

**Interfaces:**
- Consumes: Image paths referenced in `src/data/region15.ts`.
- Produces: Optimized local WebP assets in `public/images/` and `public/images/portraits/` (zero external image hotlinks).

- [ ] **Step 1: Generate the 7 cohesive editorial illustrations via `image-generator` subagent**

Invoke `image-generator` with a unified editorial art direction brief (cinematic golden-hour / emerald-turquoise palette, rich painterly photography/editorial magazine quality, no overlaid text) for the 7 files listed above.

- [ ] **Step 2: Fetch verified public-domain historical portraits (Wikimedia Commons)**

Search Wikimedia Commons for verified public-domain portraits of **Belisario Domínguez Palencia** and **Rosario Castellanos** (and check **Esteban Alfonzo García**). Download locally and convert all images (both the 7 generated illustrations and fetched archival portraits) via `sharp` to compressed `.webp` (max width 1400px for landscapes, 800px for portraits, quality 80) targeting `< 150 KB` each. Record Wikimedia Commons license/attribution strings in `HISTORICAL_FIGURES` in `src/data/region15.ts`. For any figure without a verified free photo, set `portraitUrl: null` so the UI renders the editorial monogram plaque.

- [ ] **Step 3: Write the asset integrity test (`tests/assets/manifest.test.ts`)**

Assert that every non-null local image path referenced across `TERRITORY_FRAMES`, `REGIONAL_COSTUMES`, `HISTORICAL_FIGURES`, `FEATURED_FRUIT`, and editorial hero/section assets exists inside `public/`, is a valid `.webp`, and is `< 250 * 1024` bytes (enforcing the mobile QR performance budget and Review Focus #5).

- [ ] **Step 4: Run test and commit**

Run: `npx vitest run tests/assets/manifest.test.ts`
Expected: PASS.
Commit: `feat: add optimized WebP editorial artwork and archival portraits`.

---

### Task 3: 3D Interactive Hero Scene (`MesetaTerrainCanvas`), Floating Navigation & GSAP Entry

**Files:**
- Create: `src/components/three/MesetaTerrainCanvas.tsx`
- Create: `src/components/three/webglSupport.ts`
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/FloatingNav.tsx`
- Test: `tests/components/hero.test.tsx`

**Interfaces:**
- Consumes: `REGION_OVERVIEW`, `NAV_CHAPTERS` from `src/data/region15.ts`.
- Produces:
  - `hasWebGLSupport(): boolean` in `src/components/three/webglSupport.ts` (reused by `GuavaViewer3D` in Task 6).
  - `HeroSection({ onExploreClick?: () => void })`
  - `FloatingNav()`

- [ ] **Step 1: Inspect 21st.dev `magic` MCP for agency-grade hero/nav/badge inspiration**

Use `call_mcp_tool` (`magic` -> `search`) to find refined floating pill nav / spotlight border / editorial badge patterns to inspire or adapt into `FloatingNav.tsx` and section cards.

- [ ] **Step 2: Write the failing Hero & WebGL fallback test (`tests/components/hero.test.tsx`)**

Test that:
1. `HeroSection` renders the monumental title `"Meseta Comiteca Tojolabal"`, `"Región XV"`, and coordinates without crashing when `hasWebGLSupport()` returns `false` (Review Focus #1).
2. When `window.matchMedia("(prefers-reduced-motion: reduce)")` matches, hero text remains visible (`opacity` not stuck at `0`) (Review Focus #3).
3. `FloatingNav` renders anchor links for all 7 chapters from `NAV_CHAPTERS`.

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/components/hero.test.tsx`
Expected: FAIL (missing modules).

- [ ] **Step 4: Implement `webglSupport.ts`, `MesetaTerrainCanvas.tsx`, `HeroSection.tsx`, and `FloatingNav.tsx`**

- `MesetaTerrainCanvas.tsx`: dynamically loaded (`ssr: false`), React Three Fiber `<Canvas dpr={[1, 1.5]}>` rendering a sculpted procedural elevation mesh (Meseta Comiteca ridges + iridescent Montebello turquoise lake plane + floating golden dust particles), pointer-reactive smooth camera parallax, and scroll-progress camera flight controlled via a ref updated by GSAP ScrollTrigger. Includes ErrorBoundary + static CSS atmospheric topographic fallback if WebGL is unavailable.
- `HeroSection.tsx`: full-bleed `100svh` dark emerald canvas with crisp editorial typography, regional stats pill (`7,243.35 km² · 7 Municipios · Chiapas`), subtle animated scroll cue, and GSAP entrance choreography wrapped in `gsap.context()`.
- `FloatingNav.tsx`: glassmorphic top/bottom-friendly responsive navigation bar with active section indicator and smooth anchor scrolling.

- [ ] **Step 5: Run tests and commit**

Run: `npx vitest run tests/components/hero.test.tsx`
Expected: PASS.
Commit: `feat: add 3D Three.js hero terrain scene and floating chapter navigation`.

---

### Task 4: Chapter 1 (Territorio Scrollytelling + SVG Altitude) & Chapter 2 (Interactive Leaflet Map, Climate & Toponymy)

**Files:**
- Create: `src/components/sections/TerritorySection.tsx`
- Create: `src/components/sections/AltitudeProfileSvg.tsx`
- Create: `src/components/map/RegionMapClient.tsx`
- Create: `src/components/sections/MunicipalitiesSection.tsx`
- Test: `tests/components/municipalities.test.tsx`

**Interfaces:**
- Consumes: `REGION_OVERVIEW`, `TERRITORY_FRAMES`, `MUNICIPALITIES` from `src/data/region15.ts`.
- Produces:
  - `TerritorySection()` (anchor `#territorio`)
  - `MunicipalitiesSection()` (anchor `#mapa`)

- [ ] **Step 1: Write the failing Municipalities & Map test (`tests/components/municipalities.test.tsx`)**

Test that:
1. `MunicipalitiesSection` renders all 7 municipality quick-selector buttons, defaults to `"Comitán de Domínguez"`, and clicking `"Tzimol"` updates the active detail card to show `"Perro viejo"`, its climate, and `"357.96 km²"`.
2. Switching to the quick-compare view displays all 7 municipalities simultaneously with their climate and toponymy.
3. Importing `MunicipalitiesSection` in jsdom/SSR mock does not crash on Leaflet (`dynamic` stub / client boundary, Review Focus #2).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/municipalities.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `AltitudeProfileSvg.tsx` and `TerritorySection.tsx`**

- `TerritorySection.tsx`: animated regional KPI strip + GSAP ScrollTrigger pinned scrollytelling container on `lg+` screens (clean stacked sequence on mobile) cross-fading between Frame 1 (`montebello-orografia.webp`), Frame 2 (`chiflon-hidrografia.webp`), and Frame 3 (`AltitudeProfileSvg.tsx` showing the 160 m → 2,614 m elevation cross-section with Cerro Campo José, Canogata, Chihuitz, and Lagunas de Montebello).

- [ ] **Step 4: Implement `RegionMapClient.tsx` and `MunicipalitiesSection.tsx`**

- `RegionMapClient.tsx`: `'use client'` component loaded via `next/dynamic(..., { ssr: false })` inside `MunicipalitiesSection.tsx`. Initializes Leaflet imperatively inside `useEffect` with CARTO Voyager/Dark tiles (no API key required), custom glowing markers for the 7 municipalities, an inset indicator pointing to Región XV in Chiapas, click handlers syncing `selectedId`, `flyTo` on selection change, and strict `map.remove()` cleanup on unmount (React StrictMode safe).
- `MunicipalitiesSection.tsx`: split layout (interactive map + live toponymy/climate/area panel) + touch-friendly horizontal pill bar for all 7 municipalities + toggleable full comparison grid so parents can scan all 7 climates and meanings effortlessly.

- [ ] **Step 5: Run tests and commit**

Run: `npx vitest run tests/components/municipalities.test.tsx`
Expected: PASS.
Commit: `feat: add Territory scrollytelling chapter and interactive 7-municipality map`.

---

### Task 5: Chapter 3 (Biodiversidad), Chapter 4 (Etnia Tojolabal & Trajes), Chapter 5 (Gastronomía & Recetario Modal)

**Files:**
- Create: `src/components/sections/BiodiversitySection.tsx`
- Create: `src/components/sections/CultureCostumesSection.tsx`
- Create: `src/components/sections/GastronomySection.tsx`
- Create: `src/components/RecipeModal.tsx`
- Test: `tests/components/culture-gastronomy.test.tsx`

**Interfaces:**
- Consumes: `VEGETATION_BIOMES`, `FAUNA_SPECIES`, `TOJOLABAL_INFO`, `REGIONAL_COSTUMES`, `TRADITIONAL_RECIPES`, `TRADITIONAL_DRINKS_SWEETS` from `src/data/region15.ts`.
- Produces:
  - `BiodiversitySection()` (anchor `#naturaleza`)
  - `CultureCostumesSection()` (anchor `#cultura`)
  - `GastronomySection()` (anchor `#gastronomia`)

- [ ] **Step 1: Write the failing interaction tests (`tests/components/culture-gastronomy.test.tsx`)**

Test that:
1. `BiodiversitySection` filters fauna cards when clicking habitat tabs (`"Todos"`, `"Bosque"`, `"Selva"`, `"Agua"`).
2. `CultureCostumesSection` toggles between `"Traje Femenino"` and `"Traje Masculino"` and updates the garment breakdown items.
3. `GastronomySection` opens `RecipeModal` when clicking `"Pan Compuesto"`, renders its ingredients and preparation steps, and closes cleanly when pressing `Escape` (Review Focus #4).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/culture-gastronomy.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `BiodiversitySection.tsx`, `CultureCostumesSection.tsx`, `RecipeModal.tsx`, and `GastronomySection.tsx`**

- `BiodiversitySection.tsx`: parallax editorial frame (`biodiversidad-bosque.webp`), 3 vegetation biome cards, interactive habitat filter pills for fauna cards.
- `CultureCostumesSection.tsx`: warm ivory editorial canvas highlighting the Maya Tojolabal people (*"hombres de nuestra lengua"*, Las Margaritas & La Independencia) + interactive Female/Male costume gallery (`traje-comiteco-mujer.webp`, `traje-tradicional-hombre.webp`) with numbered garment detail list.
- `GastronomySection.tsx` + `RecipeModal.tsx`: editorial showcase (`gastronomia-comiteca.webp`) + 4 interactive recipe cards + drinks/sweets strip (`Comiteco`, `Jocoatol`, jamoncillos, muéganos). `RecipeModal.tsx` uses `role="dialog"`, `aria-modal="true"`, `Escape` key handler, backdrop click close, and body scroll lock cleanup.

- [ ] **Step 4: Run tests and commit**

Run: `npx vitest run tests/components/culture-gastronomy.test.tsx`
Expected: PASS.
Commit: `feat: add Biodiversity, Tojolabal Culture/Costumes, and interactive Gastronomy recipes`.

---

### Task 6: Chapter 6 (Personajes Ilustres), Chapter 7 (Frutales & Guayaba 3D), Footer QR Modal & Page Assembly

**Files:**
- Create: `src/components/sections/FiguresSection.tsx`
- Create: `src/components/three/GuavaViewer3D.tsx`
- Create: `src/components/sections/FruitsSection.tsx`
- Create: `src/components/FooterSection.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/components/figures-fruits-footer.test.tsx`

**Interfaces:**
- Consumes: `HISTORICAL_FIGURES`, `FRUIT_TREES`, `FEATURED_FRUIT`, `REGION_OVERVIEW` from `src/data/region15.ts`, `hasWebGLSupport` from `src/components/three/webglSupport.ts`, and all chapter components from Tasks 3–5.
- Produces: Complete assembled landing page in `src/app/page.tsx`.

- [ ] **Step 1: Write the failing test (`tests/components/figures-fruits-footer.test.tsx`)**

Test that:
1. `FiguresSection` renders Dr. Belisario Domínguez, Rosario Castellanos, and Esteban Alfonzo García with their roles and biographies, rendering a monogram fallback if `portraitUrl` is `null` (Review Focus #5).
2. `FruitsSection` renders regional fruit trees and the balanced Guayaba (`Psidium guajava`) card without crashing when WebGL is unavailable (Review Focus #1).
3. `FooterSection` opens the dynamic client QR modal when clicking `"Mostrar código QR"`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/figures-fruits-footer.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `FiguresSection.tsx`, `GuavaViewer3D.tsx`, `FruitsSection.tsx`, `FooterSection.tsx`, and assemble `src/app/page.tsx`**

- `FiguresSection.tsx`: dark museum-gallery layout with duotone editorial framing on local archival portraits, interactive biography milestone pills, and monogram plaque fallback.
- `GuavaViewer3D.tsx`: lightweight R3F interactive 3D sculpted guava (rotatable via drag/touch, gentle float, warm green-yellow skin with subtle blush + calyx leaf, `dpr={[1, 1.5]}`) with static CSS botanical illustration fallback when WebGL is disabled.
- `FruitsSection.tsx`: regional fruit trees grid (aguacate, cítricos, níspero, nogal, manzano, guayaba) + balanced featured card for **La Guayaba** pairing `GuavaViewer3D` and `frutales-guayaba.webp`.
- `FooterSection.tsx`: exhibition summary, Wikimedia archival attributions, dynamic client-side QR modal (`qrcode.toDataURL(window.location.origin)`), and smooth back-to-top button.
- `src/app/page.tsx`: compose `FloatingNav`, `HeroSection`, `TerritorySection`, `MunicipalitiesSection`, `BiodiversitySection`, `CultureCostumesSection`, `GastronomySection`, `FiguresSection`, `FruitsSection`, and `FooterSection`.

- [ ] **Step 4: Run full test suite and production build verification**

Run:
```bash
npx vitest run
npm run build
```
Expected: All tests PASS and `next build` completes with exit code 0 and zero TypeScript/SSR errors.
Commit: `feat: add Historical Figures, Fruits/Guayaba 3D chapter, Footer QR modal, and full page assembly`.

---

### Task 7: GitHub Repo, Permanent Vercel Production Deploy, Printable QR Export & Live Verification

**Files:**
- Create: `scripts/generate-qr.mjs`
- Create: `exports/qr-region-15-chiapas.png` (1024×1024 px printable PNG)
- Create: `exports/qr-region-15-chiapas.svg` (scalable vector SVG)
- Copy QR PNG to artifact directory for user preview/download

**Interfaces:**
- Consumes: Built and verified Next.js repository in `/home/emma/Proyectos/Region15Chiapas`.
- Produces: Public GitHub repo (`EmmanuelEUG/region-15-chiapas`), live permanent Vercel production URL, and printable QR code files pointing to that URL.

- [ ] **Step 1: Create GitHub repository and push `main`**

Run:
```bash
gh repo create EmmanuelEUG/region-15-chiapas --public --source=. --remote=origin --push
```
Expected: Repository created at `https://github.com/EmmanuelEUG/region-15-chiapas` and `main` branch pushed.

- [ ] **Step 2: Create and deploy permanent Vercel project via `vercel-plugin_vercel` MCP**

Read schemas and call `create_git_project` (or `create_project` + deployment) linked to `EmmanuelEUG/region-15-chiapas` under team `team_iLsC5pR8Vv0OHkZ3jBTE5JL3`. Wait for deployment status `READY` and capture the permanent production URL (e.g., `https://region-15-chiapas.vercel.app`).

- [ ] **Step 3: Verify the live deployed URL**

Verify HTTP 200 on the production URL, inspect rendered HTML/assets, and visually verify desktop + mobile layouts (via headless check / curl + runtime logs via Vercel MCP `get_runtime_errors` if needed).

- [ ] **Step 4: Generate printable high-resolution QR code (`1024×1024` PNG + SVG)**

Write and run `scripts/generate-qr.mjs <PRODUCTION_URL>` using `qrcode` (error correction level `H`, high contrast dark emerald `#071A17` on crisp white `#FFFFFF` with quiet zone) to output `exports/qr-region-15-chiapas.png` and `exports/qr-region-15-chiapas.svg`. Verify the generated PNG exists and is valid, copy it to the artifact directory so the user can view/save it directly, commit the script + exports, and push to GitHub.
