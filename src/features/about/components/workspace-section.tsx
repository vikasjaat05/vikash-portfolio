import { Reveal } from "@/components/v2/reveal";
import { Section } from "@/components/v2/section";
import { SectionHeading } from "@/components/v2/section-heading";
import { WORKSPACE } from "../data";

/** Hardware, accessories and AI tools (was WorkspaceGear): two panels with three rows each. */
export function WorkspaceSection({
  idPrefix = "about",
  tone = "light",
}: {
  idPrefix?: string;
  tone?: "light" | "panel";
}) {
  const titleId = `${idPrefix}-workspace-title`;
  return (
    <Section labelledBy={titleId} tone={tone}>
      <SectionHeading id={titleId} align="center" title={WORKSPACE.title} text={WORKSPACE.text} />

      <div className="mt-[var(--v2-stack)] grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {WORKSPACE.groups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.08} className="v2-card p-6 sm:p-9 min-[2200px]:p-12">
            <h3 className="flex items-center gap-3 text-[20px] tracking-[-0.02em] min-[2200px]:text-[26px]">
              <span className="v2-icon-chip !h-10 !w-10">
                <group.icon size={17} aria-hidden="true" />
              </span>
              {group.title}
            </h3>
            <ul className="mt-6 divide-y divide-[var(--hv2-line)]">
              {group.items.map((item) => (
                <li key={item.title} className="py-5 first:pt-2 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[var(--hv2-panel)] text-[var(--hv2-green-ink)]">
                        <item.icon size={17} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-[16px] font-medium tracking-[-0.02em] min-[2200px]:text-[20px]">{item.title}</h4>
                        <p className="v2-small">{item.category}</p>
                      </div>
                    </div>
                    <span className="hv2-mono shrink-0 rounded-full bg-[var(--hv2-lime)] px-2.5 py-1 text-[10px] text-[var(--hv2-ink)] min-[2200px]:text-[12px]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--hv2-ink-2)] sm:pl-12 min-[2200px]:text-[18px]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
