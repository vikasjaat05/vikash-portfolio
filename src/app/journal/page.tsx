import type { Metadata } from "next";
import { JournalPage } from "@/features/journal/components/journal-page";

export const metadata: Metadata = {
  title: {
    absolute: "Web & E-Commerce Engineering Journal | Vikash Choudhary",
  },
  description:
    "Actionable technical insights on web performance, Shopify theme engineering, SEO strategies, and modern frontend architecture by Vikash Choudhary.",
  alternates: {
    canonical: "https://vikash.website/journal",
  },
  openGraph: {
    title: "Web & E-Commerce Engineering Journal | Vikash Choudhary",
    description:
      "Actionable technical insights on web performance, Shopify theme engineering, SEO strategies, and modern frontend architecture by Vikash Choudhary.",
    url: "https://vikash.website/journal",
    type: "website",
  },
};

export default function Page() {
  return <JournalPage />;
}
