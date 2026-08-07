import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/por-que-web",
  'Websites, no jargon — safe, fast and frictionless · WebProDev',
  "Why your website has to be safe (the little lock), fast (top marks on Google's public meter — check it yourself) and easy to use; what AI really is, no smoke, and how to get Google to show you to your customers.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <GuiaWeb />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
