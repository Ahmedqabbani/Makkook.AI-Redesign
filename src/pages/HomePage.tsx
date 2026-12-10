import { HeroSection } from '../components/HeroSection';
import { ProblemCardsShowcase } from '../components/ProblemCardsShowcase';
import { DiosArchitectureSection } from '../components/DiosArchitectureSection';
import { IndustrySuitesSection } from '../components/IndustrySuitesSection';
import { CaseStudiesShowcase } from '../components/CaseStudiesShowcase';
import { CredibilityBand } from '../components/DiosPlatformSection';
import { FaqSection } from '../components/FaqSection';
import { ConversionSection } from '../components/ConversionSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} />
      <ProblemCardsShowcase />
      <DiosArchitectureSection onNavigate={onNavigate} />
      <IndustrySuitesSection onNavigate={onNavigate} />
      <CaseStudiesShowcase onNavigate={onNavigate} />
      <CredibilityBand />
      <FaqSection />
      <ConversionSection eyebrow="07 · Executive Discovery" />
    </>
  );
}
