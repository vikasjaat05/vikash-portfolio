import type { Metadata } from "next";
import { getFounders } from "@/lib/team-data";
import { AboutPage } from "@/features/about/components/about-page";

export const metadata: Metadata = {
  title: {
    absolute: "About Vikash Choudhary | Web & Shopify Developer",
  },
  description:
    "Learn about Vikash Choudhary, a Web & Shopify Developer specializing in high-converting luxury e-commerce storefronts, bespoke Liquid themes, and modern Next.js engineering.",
  alternates: {
    canonical: "https://vikash.website/about",
  },
  openGraph: {
    title: "About Vikash Choudhary | Web & Shopify Developer",
    description:
      "Learn about Vikash Choudhary, a Web & Shopify Developer specializing in high-converting luxury e-commerce storefronts, bespoke Liquid themes, and modern Next.js engineering.",
    url: "https://vikash.website/about",
    type: "profile",
  },
};

export default async function Page() {
  const founders = await getFounders();
  const vikash =
    founders.find((f) => f.slug === "vikash-choudhary" || f.name.toLowerCase().includes("vikash")) ?? founders[0];

  return <AboutPage founder={vikash} />;
}
