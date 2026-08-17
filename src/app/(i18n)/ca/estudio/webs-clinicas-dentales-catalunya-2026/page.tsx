import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/estudio/webs-clinicas-dentales-catalunya-2026",
  "Estudi 2026: webs de clíniques dentals a Catalunya — WebProDev",
  "Auditoria tècnica de webs de clíniques dentals a Catalunya: el 100% de les auditades falla en botons tàctils de mòbil; puntuació mitjana 71,6/100. Dades oficials de la Generalitat i metodologia pública.");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", headline: "Estudi 2026: webs de clíniques dentals a Catalunya", datePublished: "2026-08-16", dateModified: "2026-08-16", inLanguage: "ca", author: { "@type": "Person", name: "Gerard Morales" }, publisher: { "@type": "Organization", name: "WebProDev", url: "https://webprodev.eu/" }, mainEntityOfPage: "https://webprodev.eu/ca/estudio/webs-clinicas-dentales-catalunya-2026" },
    { "@type": "Dataset", name: "Auditoria tècnica de webs de clíniques dentals a Catalunya 2026", description: "Resultats d'auditoria tècnica (botons tàctils, velocitat, SEO local) sobre webs de clíniques dentals a Catalunya. El 100% de les auditades falla en botons tàctils de mòbil; puntuació mitjana 71,6/100.", license: "https://creativecommons.org/licenses/by/4.0/", datePublished: "2026-08-16", creator: { "@type": "Organization", name: "WebProDev", url: "https://webprodev.eu/" } },
  ],
};

const CIUTATS = [
  { c: "Sabadell", n: 118 }, { c: "Badalona", n: 92 }, { c: "Terrassa", n: 87 }, { c: "Mataró", n: 84 },
  { c: "Granollers", n: 55 }, { c: "Mollet del Vallès", n: 33 }, { c: "Cardedeu", n: 11 }, { c: "Caldes de Montbui", n: 12 },
  { c: "Parets del Vallès", n: 10 }, { c: "Sant Celoni", n: 10 }, { c: "La Garriga", n: 6 },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-28 pt-32 md:px-12 md:pt-44">
        <p className="lbl text-ochre">estudi · 16 agost 2026</p>
        <h1 className="mt-6 max-w-4xl font-sans font-medium text-h2">
          Webs de clíniques dentals a Catalunya: <em className="font-serif italic">el que diu l'auditoria tècnica</em>
        </h1>
        <p className="mt-8 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          Aquest és un estudi obert, amb metodologia pública i dades amb font. Qualsevol pot comprovar-lo o reutilitzar-lo
          (llicència CC BY: es pot usar citant WebProDev). S'actualitza quan canvien les dades.
        </p>

        <div className="mt-14 grid gap-px overflow-clip border border-ink/18 bg-ink/10 md:grid-cols-2 dark:border-nink/18 dark:bg-nink/10">
          <div className="bg-paper p-8 dark:bg-night">
            <p className="lbl text-ochre">trobada principal</p>
            <p className="mt-4 font-serif text-6xl italic leading-none text-ink dark:text-nink">100%</p>
            <p className="mt-3 max-w-sm font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
              de les clíniques dentals auditades falla en els botons tàctils de mòbil.
            </p>
          </div>
          <div className="bg-paper p-8 dark:bg-night">
            <p className="lbl text-ochre">puntuació mitjana</p>
            <p className="mt-4 font-serif text-6xl italic leading-none text-ink dark:text-nink">71,6<span className="text-3xl">/100</span></p>
            <p className="mt-3 max-w-sm font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
              Nota mitjana de les webs auditades amb l'eina pública de Google.
            </p>
          </div>
        </div>

        <div className="mt-12 max-w-2xl border-l-2 border-ochre pl-5">
          <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            En cristià: la majoria de webs de clíniques dentals no està pensada per al mòbil del pacient.
            Qui busca "dentista a prop" a les 23:00 amb dolor no pot demanar cita amb un dit — i acaba trucant
            o anant-se'n al següent de la llista.
          </p>
        </div>

        <div className="mt-16">
          <p className="lbl text-ochre">metodologia</p>
          <div className="mt-6 max-w-2xl space-y-4 font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
            <p>1. S'auditen webs de clíniques dentals amb l'eina pública de Google (PageSpeed Insights), que mesura velocitat en mòbil, accessibilitat, bones pràctiques i SEO de 0 a 100.</p>
            <p>2. El botó tàctil es comprova sobre el render real en mòbil: si l'àrea de toc és menor de 48×48 px (o se superposa), es marca com a fallada.</p>
            <p>3. Les dades de clíniques per ciutat provenen del Registre de centres sanitaris de la Generalitat (dataset 67jd-4x4g, actualitzat 11-08-2026).</p>
            <p>4. La puntuació mitjana (71,6/100) és la mitjana de les auditories fetes pel taller fins al 14-08-2026, amb la mateixa eina pública que pot fer servir qualsevol.</p>
          </div>
        </div>

        <div className="mt-16">
          <p className="lbl text-ochre">clíniques dentals autoritzades per ciutat (Catalunya)</p>
          <div className="mt-6 max-w-2xl overflow-x-auto">
            <table className="w-full border-collapse font-mono text-[13.5px]">
              <thead>
                <tr className="border-b border-ink/25 text-left text-mute dark:border-nink/25">
                  <th className="py-2 pr-6 font-medium">Ciutat</th>
                  <th className="py-2 font-medium">Clíniques autoritzades</th>
                </tr>
              </thead>
              <tbody>
                {[...CIUTATS].sort((a, b) => b.n - a.n).map((x) => (
                  <tr key={x.c} className="border-b border-ink/10 dark:border-nink/10">
                    <td className="py-2 pr-6">{x.c}</td>
                    <td className="py-2 tabular-nums">{x.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lbl mt-4 text-mute">
            Font: Registre de centres sanitaris de la Generalitat (dataset 67jd-4x4g, 11-08-2026) · 3.675 clíniques autoritzades a Catalunya
          </p>
        </div>

        <div className="mt-16">
          <p className="lbl text-ochre">què significa per a la teva clínica</p>
          <p className="mt-4 max-w-2xl font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
            L'estàndard del sector és baix: complir el bàsic (botó de cita que es toca amb un dit, web que carrega en mòbil,
            fitxa de Google treballada) ja et diferencia de la majoria. I és mesurable: la mateixa eina pública d'aquest
            estudi puntua el teu web davant teu.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link href={"/ca/test"} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
              Mesurar el web de la teva clínica gratis →
            </Link>
            <Link href={"/ca/presupuesto"} className="group lbl text-ochre transition-colors hover:text-ink">
              veure preus <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <p className="lbl mt-16 text-mute">
          Llicència: CC BY 4.0 — reutilitzable amb atribució a WebProDev · Última actualització: 16 agost 2026
        </p>

        <LegalStrip className="mt-16" />
      </main>
    </>
  );
}
