import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/sectores/opticas",
  "Web design for opticians — get found and bring people through the door · WebProDev",
  "Custom websites for opticians in Catalonia: local SEO so you're found in your town, an assistant that serves 24/7 in four languages, and an AI-illustrated campaign. A real, live case with measured, verifiable results. Milestone payments.");

export default function Page() {
  return <OpticasPage lang="en" />;
}
