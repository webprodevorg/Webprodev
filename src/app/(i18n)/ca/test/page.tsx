import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/test",
  "El test — la teva web et porta clients o te'ls treu? · WebProDev",
  "Diagnòstic web gratuït per a negocis de Barcelona i Catalunya: test adaptat al teu sector + radiografia mesurada de la teva web (velocitat Google, SEO, GEO per a ChatGPT, fuites de clients i seguretat pública). Sense registre, res no es desa, resultat en minuts.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Test />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
