import { FloatingNav } from "@/components/FloatingNav";
import { HeroSection } from "@/components/HeroSection";
import { TerritorySection } from "@/components/sections/TerritorySection";
import { MunicipalitiesSection } from "@/components/sections/MunicipalitiesSection";
import { BiodiversitySection } from "@/components/sections/BiodiversitySection";
import { CultureCostumesSection } from "@/components/sections/CultureCostumesSection";
import { GastronomySection } from "@/components/sections/GastronomySection";
import { FiguresSection } from "@/components/sections/FiguresSection";
import { FruitsSection } from "@/components/sections/FruitsSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050C0B]">
      <FloatingNav />
      <main>
        <HeroSection />
        <TerritorySection />
        <MunicipalitiesSection />
        <BiodiversitySection />
        <CultureCostumesSection />
        <GastronomySection />
        <FiguresSection />
        <FruitsSection />
      </main>
      <FooterSection />
    </div>
  );
}
