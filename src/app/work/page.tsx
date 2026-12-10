import type { Metadata } from "next";
import { WorkIndexPage } from "@/features/work/components/work-index-page";

export const metadata: Metadata = {
  title: {
    absolute: "Web & Shopify Development Projects | Vikash Choudhary",
  },
  description:
    "Explore 19 live Shopify stores, WordPress and WooCommerce sites, and Next.js web applications engineered by Web & Shopify Developer Vikash Choudhary.",
  alternates: {
    canonical: "https://vikash.website/work",
  },
  openGraph: {
    title: "Web & Shopify Development Projects | Vikash Choudhary",
    description:
      "Explore 19 live Shopify stores, WordPress and WooCommerce sites, and Next.js web applications engineered by Web & Shopify Developer Vikash Choudhary.",
    url: "https://vikash.website/work",
    type: "website",
  },
};

export default function Page() {
  return <WorkIndexPage />;
}
