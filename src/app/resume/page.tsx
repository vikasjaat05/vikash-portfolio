import type { Metadata } from "next";
import { ResumePage } from "@/features/resume/components/resume-page";

export const metadata: Metadata = {
  title: "Resume - Vikash Chaudhry | Shopify Developer & Frontend Developer",
  description:
    "Official resume and career history of Vikash Chaudhry, Shopify Developer, Frontend Developer, and E-commerce Specialist with 1.5+ years of experience.",
};

export default function Page() {
  return <ResumePage />;
}
