export const SITE_URL = "https://vikash.website";

/** Trim text to a search-snippet-friendly length at a word boundary (Google shows ~155 chars). */
export function clip(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]+$/, "") + "…";
}

/** schema.org BreadcrumbList matching the visible PageHeader breadcrumb. */
export function breadcrumbLd(items: { label: string; href?: string }[]) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      ...(b.href ? { item: new URL(b.href, SITE_URL).toString() } : {}),
    })),
  };
}

/** Serialize JSON-LD safely for a <script> tag. */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
