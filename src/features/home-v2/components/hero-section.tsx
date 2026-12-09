import type { CSSProperties } from "react";
import { HERO, HERO_CAROUSEL } from "../data";
import { HeroCarousel } from "./hero-carousel";
import { LimeCta } from "./lime-cta";
import { TextLink } from "./text-link";
import { TypewriterWord } from "./typewriter-word";
import { BrandMarquee } from "./brand-marquee";

export function HeroSection() {
  return (
    <section aria-labelledby="hv2-hero-title" className="relative overflow-hidden pb-16 pt-[112px] sm:pt-[128px] lg:pt-[150px]">
      <div className="hv2-container text-center">
        <h1
          id="hv2-hero-title"
          className="hv2-rise mx-auto text-[clamp(46px,6.4vw,150px)] leading-[0.98] tracking-[-0.05em]"
        >
          <span className="sr-only">
            {HERO.lineOne} {HERO.lineTwoPrefix} {HERO.rotatingWords.join(", ")}
          </span>
          <span aria-hidden="true" className="block">
            {HERO.lineOne}
          </span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {HERO.lineTwoPrefix} <TypewriterWord words={HERO.rotatingWords} />
          </span>
        </h1>
      </div>

      <div className="hv2-rise mt-8 sm:mt-10" style={{ "--hv2-delay": "0.15s" } as CSSProperties}>
        <HeroCarousel images={HERO_CAROUSEL} />
      </div>

      <div className="hv2-container text-center">
        <p
          className="hv2-rise mx-auto mt-8 max-w-[34rem] text-[15px] leading-relaxed text-[var(--hv2-ink-soft)] sm:mt-10 sm:text-[16px]"
          style={{ "--hv2-delay": "0.25s" } as CSSProperties}
        >
          {HERO.text}
        </p>
        <div
          className="hv2-rise mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
          style={{ "--hv2-delay": "0.32s" } as CSSProperties}
        >
          <LimeCta href={HERO.primaryCta.href} label={HERO.primaryCta.label} />
          <TextLink href={HERO.secondaryCta.href} label={HERO.secondaryCta.label} />
        </div>
      </div>

      <BrandMarquee />
    </section>
  );
}
