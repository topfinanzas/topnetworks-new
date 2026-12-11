import type { Metadata } from "next";
import LegalPage from "@/components/home/LegalPage";

export const metadata: Metadata = {
  description: "Términos y condiciones de uso del sitio y de los servicios de Top Networks Inc.",
};

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
