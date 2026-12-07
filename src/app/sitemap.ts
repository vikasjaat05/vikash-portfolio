import { MetadataRoute } from "next";
import { WORK_CATEGORIES } from "@/data/portfolio";
import { ARTICLES } from "@/data/journal";

const BASE_URL = "https://vikash.website";

// Date the page content last genuinely changed. Update this when you edit a
// page's content — do NOT use the build date, or Google learns to ignore lastmod.
const CONTENT_UPDATED = "2026-12-07";

type Entry = MetadataRoute.Sitemap[number];

const page = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly",
  lastModified: string = CONTENT_UPDATED
): Entry => ({
  url: `${BASE_URL}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  // Personal-brand pages first. Template demos (/fashion, /lgpsm, /vanguard)
  // and the noindexed /verify page are intentionally excluded.
  const core: MetadataRoute.Sitemap = [
    page("", 1.0, "weekly"),
    page("/about/vikash-choudhary", 0.95),
    page("/about", 0.9),
    page("/resume", 0.9),
    page("/work", 0.9, "weekly"),
    page("/services", 0.8),
    page("/contact", 0.8),
    page("/journal", 0.7, "weekly"),
    page("/agency", 0.6),
    page("/who-we-are", 0.6),
    page("/pricing", 0.6),
    page("/careers", 0.4),
    page("/buy-portfolio", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];

  const work: MetadataRoute.Sitemap = WORK_CATEGORIES.flatMap((cat) => [
    page(`/work/${cat.slug}`, 0.8),
    ...cat.items.map((item) => page(`/work/${cat.slug}/${item.slug}`, 0.75)),
  ]);

  const journal: MetadataRoute.Sitemap = ARTICLES.map((a) =>
    page(`/journal/${a.slug}`, 0.6, "yearly", a.date)
  );

  return [...core, ...work, ...journal];
}
