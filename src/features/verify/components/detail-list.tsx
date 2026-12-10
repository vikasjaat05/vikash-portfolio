import type { ReactNode } from "react";

export interface DetailRow {
  label: string;
  value: ReactNode;
}

/** Label / value rows of a license or order record. */
export function DetailList({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="v2-card w-full divide-y divide-[var(--hv2-line)] px-5 py-2 text-left sm:px-7">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <dt className="hv2-mono shrink-0 pt-0.5 text-[10px] text-[var(--hv2-ink-soft)] min-[2200px]:text-[12px]">{row.label}</dt>
          <dd className="min-w-0 break-words text-[14px] font-medium text-[var(--hv2-ink)] sm:text-right min-[2200px]:text-[16px]">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
