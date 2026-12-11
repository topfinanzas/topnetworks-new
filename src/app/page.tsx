import HomePage from "@/components/home/HomePage";
import { homeMetadata } from "@/content/seo";

export const metadata = homeMetadata("es");

export default function Home() {
  return <HomePage lang="es" />;
}
