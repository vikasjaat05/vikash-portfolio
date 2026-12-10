import "../home-v2.css";
import { AboutSection } from "./about-section";
import { CtaSection } from "./cta-section";
import { FaqSection } from "./faq-section";
import { HeroSection } from "./hero-section";
import { ProcessSection } from "./process-section";
import { ProjectStrip } from "./project-strip";
import { ServicesSection } from "./services-section";
import { StudioWordmark } from "./studio-wordmark";
import { SupportSection } from "./support-section";
import { TestimonialsSection } from "./testimonials-section";
import { WorkSection } from "./work-section";

/**
 * Redesigned homepage (pill navbar, lime accents, deep green process section).
 * Navbar, footer, floating chat and fonts come from the v2 site chrome
 * (src/components/v2/chrome/v2-shell.tsx); this renders the sections only.
 */
export function HomePage() {
  return (
    <div data-home-v2="" className="w-full">
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <SupportSection />
      <FaqSection />
      <StudioWordmark />
      <CtaSection />
      <ProjectStrip />
    </div>
  );
}
