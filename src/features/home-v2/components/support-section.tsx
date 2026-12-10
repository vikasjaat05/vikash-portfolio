import { SUPPORT } from "../data";
import { CareCard } from "./care-card";
import { GrowthCard } from "./growth-card";
import { Reveal } from "@/components/v2/reveal";
import { ScrollWords } from "./scroll-words";

export function SupportSection() {
  return (
    <section aria-labelledby="hv2-support-title" className="py-24 sm:py-36">
      <div className="hv2-container">
        <h2 id="hv2-support-title" className="sr-only">
          Support after launch
        </h2>
        <ScrollWords
          text={SUPPORT.statement}
          className="mx-auto max-w-[56rem] min-[2200px]:max-w-[80rem] text-center text-[clamp(28px,3.3vw,76px)] font-medium leading-[1.14] tracking-[-0.04em] [text-wrap:balance]"
        />

        <div className="mt-16 grid gap-6 sm:mt-24 md:grid-cols-[1.15fr_1fr] lg:gap-8">
          <Reveal className="h-full">
            <CareCard />
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <GrowthCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
