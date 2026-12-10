import type { Metadata } from "next";
import { ServicesPage } from "@/features/services/components/services-page";

export const metadata: Metadata = {
  title: {
    absolute: "Web & Shopify Development Services | Vikash Choudhary",
  },
  description:
    "Bespoke Shopify store development, custom Liquid theme engineering, fullstack Next.js web applications, and sub-1s Core Web Vitals speed optimization by Vikash Choudhary.",
  alternates: {
    canonical: "https://vikash.website/services",
  },
  openGraph: {
    title: "Web & Shopify Development Services | Vikash Choudhary",
    description:
      "Bespoke Shopify store development, custom Liquid theme engineering, fullstack Next.js web applications, and sub-1s Core Web Vitals speed optimization by Vikash Choudhary.",
    url: "https://vikash.website/services",
    type: "website",
  },
};

export default function Page() {
  return <ServicesPage />;
}
