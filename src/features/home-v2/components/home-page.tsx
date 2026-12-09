import "../home-v2.css";
import { monoFont, sansFont, serifFont } from "../fonts";
import { AboutSection } from "./about-section";
import { CtaSection } from "./cta-section";
import { FaqSection } from "./faq-section";
import { FloatingChat } from "./floating-chat";
import { HeroSection } from "./hero-section";
import { LegacyThemeGuard } from "./legacy-theme-guard";
import { PillNavbar } from "./pill-navbar";
import { ProcessSection } from "./process-section";
import { ProjectStrip } from "./project-strip";
import { ServicesSection } from "./services-section";
import { SiteFooter } from "./site-footer";
import { StudioWordmark } from "./studio-wordmark";
import { SupportSection } from "./support-section";
import { TestimonialsSection } from "./testimonials-section";
import { WorkSection } from "./work-section";

/** Redesigned homepage (pill navbar, lime accents, deep green process section). */
export function HomePage() {
  return (
    <div data-home-v2="" id="top" className={`${sansFont.variable} ${monoFont.variable} ${serifFont.variable} w-full`}>
      <LegacyThemeGuard />
      <PillNavbar />
      <main className="relative z-10 overflow-x-clip rounded-b-[32px] bg-[var(--hv2-bg)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] md:rounded-b-[48px]">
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
      </main>
      <SiteFooter />
      <FloatingChat />
    </div>
  );
}
