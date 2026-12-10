import type { Metadata } from "next";
import { PricingPage } from "@/features/pricing/components/pricing-page";

export const metadata: Metadata = {
  title: {
    absolute: "Web & Shopify Development Pricing | Vikash Choudhary",
  },
  description:
    "Transparent pricing and packages for custom Shopify theme development, web application engineering, and e-commerce optimization by Vikash Choudhary.",
  alternates: {
    canonical: "https://vikash.website/pricing",
  },
  openGraph: {
    title: "Web & Shopify Development Pricing | Vikash Choudhary",
    description:
      "Transparent pricing and packages for custom Shopify theme development, web application engineering, and e-commerce optimization by Vikash Choudhary.",
    url: "https://vikash.website/pricing",
    type: "website",
  },
};

export default function Page() {
  return <PricingPage />;
}
