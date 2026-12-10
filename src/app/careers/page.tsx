import type { Metadata } from "next";
import { CareersPage } from "@/features/careers/components/careers-page";

export const metadata: Metadata = {
  title: {
    absolute: "Careers & Collaboration | Vikash Choudhary",
  },
  description: "Join and collaborate on high-impact Shopify and Next.js engineering projects with Vikash Choudhary.",
  alternates: {
    canonical: "https://vikash.website/careers",
  },
  openGraph: {
    title: "Careers & Collaboration | Vikash Choudhary",
    description: "Join and collaborate on high-impact Shopify and Next.js engineering projects with Vikash Choudhary.",
    url: "https://vikash.website/careers",
    type: "website",
  },
};

export default function Page() {
  return <CareersPage />;
}
