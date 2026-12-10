import { LegalPage } from "@/features/legal/components/legal-page";
import { TERMS } from "@/features/legal/data";

export default function TermsPage() {
  return <LegalPage doc={TERMS} />;
}
