"use client";

/* StackTaller — «con qué se construye aquí» (v3.49, Gerard) ─────────────
   La sección que las agencias tapan con un muro de logos de clientes
   INVENTADOS («empresas que confían en nosotros» — humo, además ilegal:
   práctica engañosa por omisión, LCD art. 7). Aquí va la versión honesta:
   las herramientas REALES del taller, nombradas en texto (uso referencial
   lícito — nombrar para describir la realidad sí es legal; sus logos
   oficiales solo con permiso, por eso NO van) y con la frase que ninguna
   agencia se atreve a firmar: no son clientes, son herramientas por las
   que PAGAMOS y que dominamos.
   REGLA DE ORO DE ESTA LISTA: solo entra lo que el taller usa de verdad
   (verificado: Vercel aloja la web, NIM mueve Aurora+radiografía+visión,
   Google Cloud sirve la medición PSI, Firecrawl y Jina leen webs reales).
   Si mañana se añade algo que no se usa, la frase deja de ser cierta —
   y entonces esto sería el mismo humo que tachamos en v3.45.          */

import { Reveal, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, pick6, type Tup6 } from "@/lib/i18n";

type Herramienta = { nombre: string; nota: Tup6 };

// Solo lo usado de verdad (v3.49). Cuando Gerard confirme más (Hetzner,
// Seedance… lo que use), se añade con su nota honesta — nunca por «sonar a».
const STACK: Herramienta[] = [
  {
    nombre: "Vercel",
    nota: [
      "el hosting que sirve esta web y las de los clientes",
      "l'allotjament que serveix aquest web i el dels clients",
      "the hosting serving this site and the clients' sites",
      "l'hosting che serve questo sito e quelli dei clienti",
      "das Hosting für diese Website und die der Kunden",
      "l'hébergement qui sert ce site et ceux des clients",
    ],
  },
  {
    nombre: "NVIDIA NIM",
    nota: [
      "el motor de Aurora, del diagnóstico y de la visión por IA",
      "el motor de l'Aurora, del diagnòstic i de la visió per IA",
      "the engine behind Aurora, the diagnosis and the AI vision",
      "il motore di Aurora, della diagnosi e della visione IA",
      "der Motor hinter Aurora, der Diagnose und der KI-Vision",
      "le moteur d'Aurora, du diagnostic et de la vision IA",
    ],
  },
  {
    nombre: "Google Cloud",
    nota: [
      "la medición oficial de velocidad (PageSpeed Insights)",
      "la mesura oficial de velocitat (PageSpeed Insights)",
      "the official speed measurement (PageSpeed Insights)",
      "la misurazione ufficiale della velocità (PageSpeed Insights)",
      "die offizielle Geschwindigkeitsmessung (PageSpeed Insights)",
      "la mesure officielle de vitesse (PageSpeed Insights)",
    ],
  },
  {
    nombre: "Firecrawl",
    nota: [
      "lee webs reales para la radiografía y la captura",
      "llegeix webs reals per a la radiografia i la captura",
      "reads real websites for the X-ray and the screenshot",
      "legge siti reali per la radiografia e la cattura",
      "liest echte Websites für das Röntgenbild und den Screenshot",
      "lit de vrais sites pour la radiographie et la capture",
    ],
  },
  {
    nombre: "Jina Reader",
    nota: [
      "lectura limpia de páginas para analizar contenido",
      "lectura neta de pàgines per analitzar contingut",
      "clean page reading for content analysis",
      "lettura pulita delle pagine per analizzare i contenuti",
      "sauberes Seitenlesen zur Inhaltsanalyse",
      "lecture propre des pages pour analyser le contenu",
    ],
  },
];

export default function StackTaller() {
  const lang = useLang();
  return (
    <section className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
          <span className="lbl text-ochre">{tr(lang, "transparencia de taller", "transparència de taller", "workshop transparency", "trasparenza di laboratorio", "Werkstatt-Transparenz", "transparence d'atelier")}</span>
          <span className="lbl hidden text-mute md:block">{tr(lang, "nombres de verdad · cero logos de adorno", "noms de veritat · zero logotips d'ornament", "real names · zero decorative logos", "nomi veri · zero loghi di decorazione", "echte Namen · keine Deko-Logos", "noms réels · zéro logo décoratif")}</span>
        </div>
        <h2 className="font-sans font-medium text-h2">
          <WordReveal as="span" text={tr(lang, "Con qué se construye aquí,", "Amb què es construeix aquí,", "What things get built with here,", "Con cosa si costruisce qui,", "Womit hier gebaut wird,", "Avec quoi on construit ici,")} className="block" />
          <em className="font-serif italic">
            <WordReveal as="span" text={tr(lang, "herramienta a herramienta.", "eina a eina.", "tool by tool.", "strumento per strumento.", "Werkzeug für Werkzeug.", "outil par outil.")} delay={0.18} />
          </em>
        </h2>
        <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "Las máquinas del taller, a la vista. Lo que usamos para construir y medir tu web es lo mismo que sostiene esta.",
            "Les màquines del taller, a la vista. El que fem servir per construir i mesurar el teu web és el mateix que sosté aquest.",
            "The workshop's machines, in plain sight. What we use to build and measure your website is the same that runs this one.",
            "Le macchine del laboratorio, a vista. Ciò che usiamo per costruire e misurare il tuo sito è ciò che regge questo.",
            "Die Maschinen der Werkstatt, offen sichtbar. Was wir nutzen, um deine Website zu bauen und zu messen, trägt auch diese.",
            "Les machines de l'atelier, bien en vue. Ce qu'on utilise pour construire et mesurer ton site est ce qui fait tourner celui-ci.")}
        </p>

        <Reveal className="mt-12 border-t border-ink/18" delay={0.05}>
          {STACK.map((h) => (
            <div key={h.nombre} className="grid grid-cols-12 gap-x-4 gap-y-1.5 border-b border-ink/18 py-5">
              <p className="col-span-12 font-sans text-lg font-medium text-ink md:col-span-4 md:text-xl">{h.nombre}</p>
              <p className="col-span-12 font-mono text-[13px] leading-relaxed text-mute md:col-span-8 md:pt-1">{pick6(lang, h.nota)}</p>
            </div>
          ))}
        </Reveal>

        {/* LA FRASE — la que ninguna agencia se atreve a firmar */}
        <Reveal delay={0.1} className="mt-10 max-w-3xl border border-ochre/40 bg-ochre/[0.05] px-6 py-5">
          <p className="font-mono text-[13px] leading-relaxed text-ink">
            <span className="text-ochre">✳</span>{" "}
            {tr(lang,
              "No son nuestros clientes: son las herramientas por las que pagamos y que dominamos para construir la tuya.",
              "No són els nostres clients: són les eines per les quals paguem i que dominem per construir la teva.",
              "These are not our clients: they're the tools we pay for and master, used to build yours.",
              "Non sono nostri clienti: sono gli strumenti per cui paghiamo e che padroneggiamo, usati per costruire il tuo.",
              "Das sind nicht unsere Kunden: Es sind die Werkzeuge, für die wir bezahlen und die wir beherrschen — damit bauen wir deine.",
              "Ce ne sont pas nos clients : ce sont les outils pour lesquels nous payons et que nous maîtrisons, pour construire le tien.")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
