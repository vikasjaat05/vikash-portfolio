import type { Metadata } from "next";
import LGPSMPage from "@/components/lgpsm/LGPSMPage";

export const metadata: Metadata = {
  // Template demo sold via /buy-portfolio — not part of Vikash's personal profile, so keep it out of Google.
  title: { absolute: "LGPSM — Fashion Portfolio Template Demo" },
  description: "Live demo of the LGPSM minimal fashion portfolio template.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://vikash.website/fashion" },
};

export default function Page() {
  return <LGPSMPage />;
}
