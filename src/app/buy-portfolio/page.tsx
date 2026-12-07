import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BuyPortfolioStoreClient from "@/components/BuyPortfolioStoreClient";

export const metadata: Metadata = {
  title: {
    absolute: "Portfolio Themes & Web Templates | Vikash Choudhary",
  },
  description:
    "Buy production-ready Next.js portfolio themes, Shopify templates and Figma kits by Vikash Choudhary, with full source code and commercial rights.",
  alternates: {
    canonical: "https://vikash.website/buy-portfolio",
  },
  openGraph: {
    title: "Buy Portfolio Themes, Figma Designs & Web Templates | Vikash Choudhary",
    description:
      "Next.js portfolio themes, Shopify templates and Figma kits by Vikash Choudhary, with full source code, commercial rights and setup support.",
    url: "https://vikash.website/buy-portfolio",
    type: "website",
  },
};

export default function BuyPortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="relative bg-[#faf8f5] min-h-screen">
        <BuyPortfolioStoreClient />
      </main>
      <Footer />
    </>
  );
}
