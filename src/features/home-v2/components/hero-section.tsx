import type { CSSProperties } from "react";
import { HERO, HERO_CAROUSEL } from "../data";
import { HeroCarousel } from "./hero-carousel";
import { LimeCta } from "@/components/v2/lime-cta";
import { TextLink } from "@/components/v2/text-link";
import { TypewriterWord } from "./typewriter-word";
import { BrandMarquee } from "./brand-marquee";
import { HeroBackdrop } from "./hero-backdrop";

/** Delay before the first word swap, so the visitor reads the heading after it lands. */
const TYPE_START_DELAY = 900;

const lineStyle = (index: number) => ({ "--w": index }) as CSSProperties;

/**
 * Server-side guess of the line-two recentring offset (half the width the first word leaves free
 * in the reserved box), so the line starts centred before JS measures the exact value.
 */
const longestWord = Math.max(...HERO.rotatingWords.map((w) => w.length));
const typeShiftEstimate = `${(((longestWord - (HERO.rotatingWords[0]?.length ?? 0)) * 0.52 + 0.2) / 2).toFixed(2)}em`;

/**
 * Hero load sequence (CSS only, runs without JS):
 * heading lines slide up out of their masks, the lime highlight sweeps under the typed word,
 * the card stack rises and then fans out (hero-carousel), then the lead, the CTAs and the brands.
 * On desktop an ambient video (hero-backdrop) fades in behind everything after that sequence.
 */
export function HeroSection() {
  return (
    <section aria-labelledby="hv2-hero-title" className="hv2-hero relative isolate overflow-hidden pb-16">
      <HeroBackdrop />
      <div className="hv2-container text-center">
        <h1 id="hv2-hero-title" className="hv2-hero-title mx-auto">
          <span className="sr-only">
            {HERO.lineOne} {HERO.lineTwoPrefix} {HERO.rotatingWords.join(", ")}
          </span>
          <span aria-hidden="true" className="hv2-hero-line">
            <span style={lineStyle(0)}>{HERO.lineOne}</span>
          </span>
          <span aria-hidden="true" className="hv2-hero-line">
            <span style={lineStyle(1)}>
              <span
                data-type-line=""
                className="hv2-hero-typeline whitespace-nowrap"
                style={{ "--hv2-type-shift": typeShiftEstimate } as CSSProperties}
              >
                {HERO.lineTwoPrefix}{" "}
                <TypewriterWord
                  words={HERO.rotatingWords}
                  startDelay={TYPE_START_DELAY}
                  reserve
                  className="hv2-type--hero"
                />
              </span>
            </span>
          </span>
        </h1>
      </div>

      <div className="hv2-hero-stack-in mt-8 sm:mt-10">
        <HeroCarousel images={HERO_CAROUSEL} />
      </div>

      <div className="hv2-container text-center">
        <p
          className="hv2-hero-in hv2-hero-lead mx-auto mt-8 text-[var(--hv2-ink-soft)] sm:mt-10"
          style={{ "--hv2-delay": "0.85s" } as CSSProperties}
        >
          {HERO.text}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <span className="hv2-hero-in inline-flex" style={{ "--hv2-delay": "0.97s" } as CSSProperties}>
            <LimeCta href={HERO.primaryCta.href} label={HERO.primaryCta.label} className="hv2-cta--hero" />
          </span>
          <span className="hv2-hero-in inline-flex" style={{ "--hv2-delay": "1.07s" } as CSSProperties}>
            <TextLink href={HERO.secondaryCta.href} label={HERO.secondaryCta.label} />
          </span>
        </div>
      </div>

      <div className="hv2-hero-in hv2-hero-in--plain" style={{ "--hv2-delay": "1.2s" } as CSSProperties}>
        <BrandMarquee />
      </div>
    </section>
  );
}
