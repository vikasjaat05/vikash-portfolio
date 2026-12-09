export function SectionLabel({ children, tone = "light" }: { children: string; tone?: "light" | "dark" }) {
  return (
    <span className={`hv2-label ${tone === "dark" ? "!text-white/70" : ""}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" className="text-[var(--hv2-green-ink)]">
        <path
          fill={tone === "dark" ? "#d4f53c" : "currentColor"}
          d="M12 1.5 14 5l4-.8.9 4 3.6 1.9-1.9 3.6 1.9 3.6-3.6 1.9-.9 4-4-.8-2 3.5-2-3.5-4 .8-.9-4L1.5 16.6l1.9-3.6L1.5 9.4l3.6-1.9.9-4 4 .8 2-3.5Zm0 6.9a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z"
          fillRule="evenodd"
        />
      </svg>
      {children}
    </span>
  );
}
