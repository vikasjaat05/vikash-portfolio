import { CountUp } from "./count-up";

interface StatCardProps {
  value: number;
  suffix: string;
  label: string;
}

/** Big number with its label (was the red-bordered stat of the old pages). */
export function StatCard({ value, suffix, label }: StatCardProps) {
  return (
    <div className="v2-card flex h-full flex-col justify-between gap-10 p-6 sm:p-8 min-[2200px]:p-11">
      <p className="text-[clamp(56px,5.6vw,140px)] font-medium leading-[0.9] tracking-[-0.05em] text-[var(--hv2-ink)]">
        <CountUp to={value} suffix={suffix} />
      </p>
      <p className="flex items-center gap-2 text-[14px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[17px]">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--hv2-lime)] shadow-[0_0_0_3px_rgba(212,245,60,0.25)]" />
        {label}
      </p>
    </div>
  );
}
