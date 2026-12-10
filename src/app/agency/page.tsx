import type { Metadata } from "next";
import { AgencyPage } from "@/features/agency/components/agency-page";

export const metadata: Metadata = {
  title: { absolute: "Vikash Studio | Digital Design, Shopify & Web Development" },
  description:
    "Vikash Studio is an independent digital studio led by Vikash Choudhary. We design and build distinctive websites, Shopify storefronts, and web applications.",
  alternates: { canonical: "https://vikash.website/agency" },
  openGraph: {
    title: "Vikash Studio | Digital Design, Shopify & Web Development",
    description: "An independent digital studio for ambitious brands and businesses.",
    url: "https://vikash.website/agency",
    type: "website",
  },
};

export default function Page() {
  return <AgencyPage />;
}
