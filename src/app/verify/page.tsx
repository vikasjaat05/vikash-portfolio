import type { Metadata } from "next";
import { VerifyPage } from "@/features/verify/components/verify-page";
import { getOrderByLicenseKey } from "@/lib/orders";

export const metadata: Metadata = {
  title: "Official Commercial License Verification | Vikash Choudhary",
  description:
    "Verify cryptographic authenticity, commercial deployment rights, and source code provenance for Vikash Choudhary digital portfolio themes.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VerifyLicensePage({
  searchParams,
}: {
  searchParams: Promise<{ lic?: string; buyer?: string }>;
}) {
  const { lic = "", buyer = "" } = await searchParams;
  const cleanLic = lic.trim();

  // Authoritative server-side lookup
  const order = cleanLic ? getOrderByLicenseKey(cleanLic) : undefined;

  return <VerifyPage cleanLic={cleanLic} buyer={buyer} order={order} />;
}
