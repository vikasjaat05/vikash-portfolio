import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { PRINCIPLES } from "../data";

/**
 * "How I operate.": four steps in order (call, quote, build, ship), so the numbers are content
 * and appear once. A step list stays stacked on phones (design rule 5 exception).
 */
export function PrinciplesSection({ tone = "light" }: { tone?: "light" | "panel" }) {
  return (
    <Section labelledBy="about-principles-title" tone={tone}>
      <SectionHeading id="about-principles-title" title={PRINCIPLES.title} />
      <ol className="mt-[var(--v2-stack)] grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
        {PRINCIPLES.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.06} className="v2-card flex flex-col p-6 sm:p-7 min-[2200px]:p-10">
            <span className="hv2-mono flex h-9 w-9 items-center justify-center rounded-full bg-[var(--hv2-dark)] text-[11px] text-[var(--hv2-lime)] min-[2200px]:h-11 min-[2200px]:w-11 min-[2200px]:text-[13px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="v2-h3 mt-10 xl:mt-16">{item.title}</h3>
            <p className="v2-small mt-3 min-[2200px]:text-[17px]">{item.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
