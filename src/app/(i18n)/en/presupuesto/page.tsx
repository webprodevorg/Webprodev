import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/presupuesto",
  "The calculator — a ballpark quote built on frozen prices · WebProDev",
  "How much does a website cost in Barcelona and Catalonia? Work out your range in a minute with the workshop's public, frozen prices: landing from €600, website with features €1,200, custom AI from €2,500, maintenance €100/month. No sign-up, no surprises.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Presupuesto />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
