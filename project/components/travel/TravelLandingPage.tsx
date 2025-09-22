import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { MissionSection } from './MissionSection';
import { TripDetailsSection } from './TripDetailsSection';
import { WhyDifferentSection } from './WhyDifferentSection';
import { TestimonialsSection } from './TestimonialsSection';
import { MomentsSection } from './MomentsSection';
import { CtaSection } from './CtaSection';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';

interface TravelLandingPageProps {
  onNavigateToPrivacy: () => void;
}

export function TravelLandingPage({ onNavigateToPrivacy }: TravelLandingPageProps) {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <TripDetailsSection />
      <WhyDifferentSection />
      <TestimonialsSection />
      <MomentsSection />
      <CtaSection />
      <FaqSection />
      <Footer onNavigateToPrivacy={onNavigateToPrivacy} />
    </div>
  );
}