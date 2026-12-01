import { FloatingNav } from "@/components/FloatingNav";
import { HeroSection } from "@/components/HeroSection";
import { TerritorySection } from "@/components/sections/TerritorySection";
import { MunicipalitiesSection } from "@/components/sections/MunicipalitiesSection";
import { BiodiversitySection } from "@/components/sections/BiodiversitySection";
import { CultureCostumesSection } from "@/components/sections/CultureCostumesSection";
import { GastronomySection } from "@/components/sections/GastronomySection";
import { FiguresSection } from "@/components/sections/FiguresSection";
import { CultureJourneySection } from "@/components/sections/CultureJourneySection";
import { FruitsSection } from "@/components/sections/FruitsSection";
import { FooterSection } from "@/components/FooterSection";
import { TextileDivider } from "@/components/ui/TextileDivider";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FCF8EE] text-[#241C14]">
      <FloatingNav />
      <main>
        <HeroSection />
        <TextileDivider variant="light" />
        <TerritorySection />
        <TextileDivider variant="warm" />
        <MunicipalitiesSection />
        <TextileDivider variant="light" />
        <BiodiversitySection />
        <TextileDivider variant="warm" />
        <CultureCostumesSection />
        <TextileDivider variant="light" />
        <GastronomySection />
        <TextileDivider variant="dark" />
        <FiguresSection />
        <CultureJourneySection />
        <TextileDivider variant="light" />
        <FruitsSection />
      </main>
      <FooterSection />
    </div>
  );
}
