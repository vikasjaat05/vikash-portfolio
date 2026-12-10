import type { Metadata } from "next";
import { WhoWeArePage } from "@/features/who-we-are/components/who-we-are-page";

export const metadata: Metadata = {
  title: {
    absolute: "Who We Are & Philosophy | Vikash Choudhary",
  },
  description:
    "Independent web engineering and Shopify development backed by senior attention. Learn the values and approach behind Vikash Choudhary's work.",
  alternates: {
    canonical: "https://vikash.website/who-we-are",
  },
  openGraph: {
    title: "Who We Are & Philosophy | Vikash Choudhary",
    description:
      "Independent web engineering and Shopify development backed by senior attention. Learn the values and approach behind Vikash Choudhary's work.",
    url: "https://vikash.website/who-we-are",
    type: "website",
  },
};

export default function Page() {
  return <WhoWeArePage />;
}
