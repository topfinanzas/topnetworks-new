import HomePage from "@/components/home/HomePage";
import { homeMetadata } from "@/content/seo";

export const metadata = homeMetadata("en");

export default function Home() {
  return <HomePage lang="en" />;
}
