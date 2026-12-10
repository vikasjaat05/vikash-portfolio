import { SOCIALS } from "@/lib/constants/site";
import { ABOUT } from "../data";
import { AboutLine } from "./about-line";
import { IdBadge } from "./id-badge";
import { SocialIcon } from "@/components/v2/icons";
import { LimeCta } from "@/components/v2/lime-cta";
import { Reveal } from "@/components/v2/reveal";
import { TextLink } from "@/components/v2/text-link";
import { ToolsMarquee } from "./tools-marquee";
import { TypewriterWord } from "./typewriter-word";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="hv2-about-title" className="relative pb-20 sm:pb-28">
      <AboutLine>
        <IdBadge />
      </AboutLine>

      <div className="hv2-container relative pt-[640px] lg:pt-[300px]">
        <div className="max-w-[44rem] lg:min-h-[560px] min-[2200px]:max-w-[62rem]">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-[12px] text-[var(--hv2-ink-soft)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5bbf3a] opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3f9b2a]" />
              </span>
              {ABOUT.status}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="hv2-about-title" className="mt-5 text-[clamp(30px,4.2vw,96px)] leading-[1.04]">
              <span className="sr-only">
                {ABOUT.hello} {ABOUT.prefix} {ABOUT.rotating[0]}
              </span>
              <span aria-hidden="true" className="block">
                {ABOUT.hello}
              </span>
              <span aria-hidden="true" className="block whitespace-nowrap">
                {ABOUT.prefix} <TypewriterWord words={ABOUT.rotating} hold={2600} />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-[clamp(19px,1.6vw,24px)] font-medium tracking-[-0.02em] text-[var(--hv2-ink-2)]">
              {ABOUT.role}
            </p>
            <p className="mt-4 max-w-[30rem] text-[16px] leading-relaxed text-[var(--hv2-ink-soft)]">{ABOUT.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <LimeCta href={ABOUT.primaryCta.href} label={ABOUT.primaryCta.label} />
              <TextLink href={ABOUT.secondaryCta.href} label={ABOUT.secondaryCta.label} />
            </div>
            <ul className="mt-8 flex flex-wrap gap-1.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--hv2-ink-2)] transition-colors hover:bg-[var(--hv2-ink)] hover:text-white"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <ToolsMarquee />
    </section>
  );
}
