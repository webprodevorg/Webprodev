import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

// /estudio/webs-clinicas-dentales-catalunya-2026 (v3.94.32 — auditoría 5.4
// y PARTE 0.8): la auditoría propia del taller, con URL propia y marcado
// Article + Dataset — para que sea citable por Google y las IA. Datos
// verificados con fuente y fecha; licencia CC BY (se puede reutilizar con
// atribución). Sin humo: la metodología es la de la radiografía pública.

export const metadata: Metadata = {
  title: "Estudio 2026: webs de clínicas dentales en Cataluña — WebProDev",
  description:
    "Auditoría técnica de webs de clínicas dentales en Cataluña: el 100% de las auditadas falla en botones táctiles de móvil; score medio 71,6/100. Datos oficiales de la Generalitat y metodología pública.",
  openGraph: {
    title: "Estudio 2026: webs de clínicas dentales en Cataluña — WebProDev",
    description:
      "Auditoría técnica de webs de clínicas dentales en Cataluña: botones táctiles, velocidad, SEO local. Datos oficiales de la Generalitat.",
    url: "https://webprodev.eu/estudio/webs-clinicas-dentales-catalunya-2026",
  },
  alternates: { canonical: "/estudio/webs-clinicas-dentales-catalunya-2026", languages: hreflangMap("/estudio/webs-clinicas-dentales-catalunya-2026") },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Estudio 2026: webs de clínicas dentales en Cataluña",
      datePublished: "2026-08-16",
      dateModified: "2026-08-16",
      inLanguage: "es",
      author: { "@type": "Person", name: "Gerard Morales" },
      publisher: { "@type": "Organization", name: "WebProDev", url: "https://webprodev.eu/" },
      mainEntityOfPage: "https://webprodev.eu/estudio/webs-clinicas-dentales-catalunya-2026",
    },
    {
      "@type": "Dataset",
      name: "Auditoría técnica de webs de clínicas dentales en Cataluña 2026",
      description:
        "Resultados de auditoría técnica (botones táctiles, velocidad, SEO local) sobre webs de clínicas dentales en Cataluña. El 100% de las auditadas falla en botones táctiles de móvil; score medio 71,6/100.",
      license: "https://creativecommons.org/licenses/by/4.0/",
      datePublished: "2026-08-16",
      creator: { "@type": "Organization", name: "WebProDev", url: "https://webprodev.eu/" },
      distribution: { "@type": "DataDownload", contentUrl: "https://webprodev.eu/estudio/webs-clinicas-dentales-catalunya-2026" },
    },
  ],
};

// Datos oficiales (Generalitat, dataset 67jd-4x4g, 11-08-2026) tal como
// los cita la auditoría externa del 16-08-2026.
const CIUDADES = [
  { c: "Sabadell", n: 118 },
  { c: "Badalona", n: 92 },
  { c: "Terrassa", n: 87 },
  { c: "Mataró", n: 84 },
  { c: "Granollers", n: 55 },
  { c: "Mollet del Vallès", n: 33 },
  { c: "Cardedeu", n: 11 },
  { c: "Caldes de Montbui", n: 12 },
  { c: "Parets del Vallès", n: 10 },
  { c: "Sant Celoni", n: 10 },
  { c: "La Garriga", n: 6 },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-28 pt-32 md:px-12 md:pt-44">
        <p className="lbl text-ochre">estudio · 16 agosto 2026</p>
        <h1 className="mt-6 max-w-4xl font-sans font-medium text-h2">
          Webs de clínicas dentales en Cataluña: <em className="font-serif italic">lo que dice la auditoría técnica</em>
        </h1>

        <p className="mt-8 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          Esto es un estudio abierto, con metodología pública y datos con fuente. Cualquiera puede comprobarlo o reutilizarlo
          (licencia CC BY: se puede usar citando a WebProDev). Se actualiza cuando cambian los datos.
        </p>

        {/* hallazgo principal */}
        <div className="mt-14 grid gap-px overflow-clip border border-ink/18 bg-ink/10 md:grid-cols-2 dark:border-nink/18 dark:bg-nink/10">
          <div className="bg-paper p-8 dark:bg-night">
            <p className="lbl text-ochre">hallazgo principal</p>
            <p className="mt-4 font-serif text-6xl italic leading-none text-ink dark:text-nink">100%</p>
            <p className="mt-3 max-w-sm font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
              de las clínicas dentales auditadas falla en los botones táctiles de móvil.
            </p>
          </div>
          <div className="bg-paper p-8 dark:bg-night">
            <p className="lbl text-ochre">score medio</p>
            <p className="mt-4 font-serif text-6xl italic leading-none text-ink dark:text-nink">71,6<span className="text-3xl">/100</span></p>
            <p className="mt-3 max-w-sm font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
              Nota media de las webs auditadas con la herramienta pública de Google.
            </p>
          </div>
        </div>

        {/* en cristiano */}
        <div className="mt-12 max-w-2xl border-l-2 border-ochre pl-5">
          <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            En cristiano: la mayoría de las webs de clínicas dentales no está pensada para el móvil del paciente.
            Quien busca "dentista cerca de mí" a las 23:00 con dolor no puede pedir cita con un dedo — y acaba llamando
            o yéndose al siguiente de la lista.
          </p>
        </div>

        {/* metodología */}
        <div className="mt-16">
          <p className="lbl text-ochre">metodología</p>
          <div className="mt-6 max-w-2xl space-y-4 font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
            <p>
              1. Se auditan webs de clínicas dentales con la herramienta pública de Google (PageSpeed Insights), que mide
              velocidad en móvil, accesibilidad, buenas prácticas y SEO en una escala de 0 a 100.
            </p>
            <p>
              2. El botón táctil se comprueba sobre el render real en móvil: si el área de toque es menor de 48×48 px (o se
              solapa con otro elemento), se marca como fallo.
            </p>
            <p>
              3. Los datos de clínicas por ciudad proceden del Registre de centres sanitaris de la Generalitat
              (dataset 67jd-4x4g, actualizado 11-08-2026).
            </p>
            <p>
              4. El score medio (71,6/100) es la media de las auditorías realizadas por el taller hasta el 14-08-2026,
              con la misma herramienta pública que puede usar cualquiera.
            </p>
          </div>
        </div>

        {/* tabla por ciudad */}
        <div className="mt-16">
          <p className="lbl text-ochre">clínicas dentales autorizadas por ciudad (Cataluña)</p>
          <div className="mt-6 max-w-2xl overflow-x-auto">
            <table className="w-full border-collapse font-mono text-[13.5px]">
              <thead>
                <tr className="border-b border-ink/25 text-left text-mute dark:border-nink/25">
                  <th className="py-2 pr-6 font-medium">Ciudad</th>
                  <th className="py-2 font-medium">Clínicas autorizadas</th>
                </tr>
              </thead>
              <tbody>
                {[...CIUDADES].sort((a, b) => b.n - a.n).map((x) => (
                  <tr key={x.c} className="border-b border-ink/10 dark:border-nink/10">
                    <td className="py-2 pr-6">{x.c}</td>
                    <td className="py-2 tabular-nums">{x.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lbl mt-4 text-mute">
            Fuente: Registre de centres sanitaris de la Generalitat (dataset 67jd-4x4g, 11-08-2026) · 3.675 clínicas autorizadas en Cataluña
          </p>
        </div>

        {/* qué hacer con esto */}
        <div className="mt-16">
          <p className="lbl text-ochre">qué significa para tu clínica</p>
          <p className="mt-4 max-w-2xl font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">
            El estándar del sector es bajo: cumplir lo básico (botón de cita que se toca con un dedo, web que carga en móvil,
            ficha de Google trabajada) ya te diferencia de la mayoría. Y es medible: la misma herramienta pública de este
            estudio puntúa tu web delante de ti.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link href={"/test"} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
              Medir la web de tu clínica gratis →
            </Link>
            <Link href={"/presupuesto"} className="group lbl text-ochre transition-colors hover:text-ink">
              ver precios <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <p className="lbl mt-16 text-mute">
          Licencia: CC BY 4.0 — reutilizable con atribución a WebProDev · Última actualización: 16 agosto 2026
        </p>

        <LegalStrip className="mt-16" />
      </main>
    </>
  );
}
