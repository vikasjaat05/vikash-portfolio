import { CardSlider } from "@/components/v2/card-slider";
import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";

export interface ValueItem {
  title: string;
  desc: string;
}

interface ValueCardsProps {
  id: string;
  title: string;
  values: readonly ValueItem[];
  tone?: "light" | "panel";
}

/** "What we believe in." block of who-we-are and careers: heading + a card per value. */
export function ValueCards({ id, title, values, tone = "light" }: ValueCardsProps) {
  return (
    <Section labelledBy={id} tone={tone}>
      <SectionHeading id={id} title={title} />
      <Reveal className="mt-10 sm:mt-14">
        <CardSlider label={title} colsMd={2} colsLg={values.length >= 4 ? 4 : 3} gap={16}>
          {values.map((value) => (
            <article key={value.title} className="v2-card flex h-full flex-col p-6 sm:p-7 min-[2200px]:p-10">
              <span
                aria-hidden="true"
                className="mb-10 block h-2.5 w-2.5 rounded-full bg-[var(--hv2-lime)] shadow-[0_0_0_4px_rgba(212,245,60,0.25)] sm:mb-16"
              />
              <h3 className="v2-h3">{value.title}</h3>
              <p className="v2-small mt-3">{value.desc}</p>
            </article>
          ))}
        </CardSlider>
      </Reveal>
    </Section>
  );
}
