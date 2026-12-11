import type { Metadata } from "next";
import LegalPage from "@/components/home/LegalPage";

export const metadata: Metadata = {
  description: "Política de privacidad y tratamiento de datos personales de Top Networks Inc.",
};

export default function PrivacyPage() {
  return <LegalPage doc="privacy" />;
}
