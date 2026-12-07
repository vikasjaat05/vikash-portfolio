import VanguardHero from "@/components/vanguard/VanguardHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // Template demo with fictional brand copy — not part of Vikash's personal profile, so keep it out of Google.
  title: { absolute: "VANGUARD — Agency Template Demo" },
  description: "Live demo of the VANGUARD agency website template. All brand copy and figures on this page are placeholder content.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://vikash.website/vanguard" },
};

export default function VanguardPage() {
  return (
    <main className="w-full min-h-screen bg-black overflow-hidden">
      <VanguardHero />
    </main>
  );
}
