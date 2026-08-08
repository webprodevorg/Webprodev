import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/comparativa",
  "What a website really costs: an honest comparison with real prices · WebProDev",
  "An objective, model-by-model comparison —DIY (Wix, IONOS, Arsys), freelance marketplaces (Fiverr, Upwork), an agency with published rates (PROWEB), agencies without rates, and the workshop— with the prices published on their own pages, linked and dated (8-08-2026). No smoke: every model has its moment.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Comparativa />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
