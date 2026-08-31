"use client";
import { Reveal, WordReveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, pick6 } from "@/lib/i18n";

/* Las herramientas gratuitas del taller. Regla: gratis de verdad,
   sin registro, y útiles aunque nunca llegues a contratar nada. */
const TOOLS = [
  {
    href: "/test",
    idx: "01",
    nombre: ["El diagnóstico", "El diagnòstic", "The diagnosis", "La diagnosi", "Die Diagnose", "Le diagnostic"],
    em: ["diagnóstico", "diagnòstic", "diagnosis", "diagnosi", "Diagnose", "diagnostic"],
    claim: [
      "Test y radiografía juntos: respondes 7-9 preguntas sobre tu negocio y, si pones tu web, la mido delante de ti — velocidad con Google, SEO, IA, fugas de clientes y seguridad pública. Termina con un resumen que une las dos cosas.",
      "Test i radiografia junts: respons 7-9 preguntes sobre el teu negoci i, si hi poses la teva web, la mesuro davant teu — velocitat amb Google, SEO, IA, fuites de clients i seguretat pública. Acaba amb un resum que uneix les dues coses.",
      "Test and X-ray together: you answer 7-9 questions about your business and, if you enter your website, I measure it in front of you — speed with Google, SEO, AI, customer leaks and public security. It ends with a summary that ties both together.",
      "Test e radiografia insieme: rispondi a 7-9 domande sulla tua attività e, se inserisci il tuo sito, lo misuro davanti a te — velocità con Google, SEO, IA, fughe di clienti e sicurezza pubblica. Finisce con un riepilogo che unisce le due cose.",
      "Test und Röntgenbild zusammen: Du beantwortest 7-9 Fragen zu deinem Betrieb und, wenn du deine Website angibst, messe ich sie vor deinen Augen — Geschwindigkeit mit Google, SEO, KI, Kundenverluste und öffentliche Sicherheit. Es endet mit einer Zusammenfassung, die beides verbindet.",
      "Test et radiographie ensemble : tu réponds à 7-9 questions sur ton commerce et, si tu indiques ton site, je le mesure sous tes yeux — vitesse avec Google, SEO, IA, fuites de clients et sécurité publique. Ça se termine par un résumé qui relie les deux.",
    ],
    meta: ["gratis · sin registro · ~3 minutos", "gratis · sense registre · ~3 minuts", "free · no signup · ~3 minutes", "gratis · senza registrazione · ~3 minuti", "kostenlos · ohne Anmeldung · ~3 Minuten", "gratuit · sans inscription · ~3 minutes"],
  },
  {
    href: "/presupuesto",
    idx: "02",
    nombre: ["La calculadora", "La calculadora", "The calculator", "La calcolatrice", "Der Rechner", "La calculette"],
    em: ["calculadora", "calculadora", "calculator", "calcolatrice", "Rechner", "calculette"],
    claim: [
      "Una horquilla honesta de lo que costaría tu proyecto, calculada con mis precios públicos — los mismos de la sección «El trato». Ni un euro inventado.",
      "Una forquilla honesta del que costaria el teu projecte, calculada amb els meus preus públics — els mateixos de la secció «El tracte». Ni un euro inventat.",
      "An honest range of what your project would cost, computed with my public prices — the same ones from «The deal». Not one euro invented.",
      "Una forchetta onesta di quanto costerebbe il tuo progetto, calcolata con i miei prezzi pubblici — gli stessi della sezione «Il patto». Nemmeno un euro inventato.",
      "Eine ehrliche Spanne dessen, was dein Projekt kosten würde, berechnet mit meinen öffentlichen Preisen — dieselben wie in «Der Deal». Kein einziger Euro erfunden.",
      "Une fourchette honnête de ce que coûterait ton projet, calculée avec mes prix publics — les mêmes que dans « Le pacte ». Pas un euro inventé.",
    ],
    meta: ["gratis · sin registro · 1 minuto", "gratis · sense registre · 1 minut", "free · no signup · 1 minute", "gratis · senza registrazione · 1 minuto", "kostenlos · ohne Anmeldung · 1 Minute", "gratuit · sans inscription · 1 minute"],
  },
  {
    href: "/comparativa",
    idx: "03",
    nombre: ["La comparativa", "La comparativa", "The comparison", "Il confronto", "Der Vergleich", "Le comparatif"],
    em: ["comparativa", "comparativa", "comparison", "confronto", "Vergleich", "comparatif"],
    claim: [
      "Cuánto cobra cada modelo por una web —constructores (Wix, IONOS, Arsys), marketplaces freelance (Fiverr, Upwork), una agencia real de la zona con tarifa publicada y yo— con los precios sacados de sus propias páginas, enlazados y fechados. Te dice hasta cuándo NO elegirme.",
      "Quant cobra cada model per una web —constructors (Wix, IONOS, Arsys), mercats freelance (Fiverr, Upwork), una agència real de la zona amb tarifa publicada i jo— amb els preus tret de les seves pròpies pàgines, enllaçats i datats. Et diu fins quan NO triar-me.",
      "What every model charges for a website —builders (Wix, IONOS, Arsys), freelance marketplaces (Fiverr, Upwork), a real local agency with public rates, and me— with prices taken from their own pages, linked and dated. It even tells you when NOT to pick me.",
      "Quanto chiede ogni modello per un sito —costruttori (Wix, IONOS, Arsys), marketplace freelance (Fiverr, Upwork), un'agenzia reale della zona con tariffario pubblico e io— con i prezzi presi dalle loro stesse pagine, linkati e datati. Ti dice persino quando NON scegliere me.",
      "Was jedes Modell für eine Website verlangt —Baukästen (Wix, IONOS, Arsys), Freelancer-Marktplätze (Fiverr, Upwork), eine echte Agentur aus der Gegend mit öffentlichen Preisen, und ich— mit Preisen von deren eigenen Seiten, verlinkt und datiert. Es sagt dir sogar, wann du mich NICHT wählen solltest.",
      "Ce que chaque modèle facture pour un site —constructeurs (Wix, IONOS, Arsys), places de marché freelance (Fiverr, Upwork), une vraie agence du coin au tarif public, et moi— avec les prix pris sur leurs propres pages, liés et datés. Ça te dit même quand NE PAS me choisir.",
    ],
    meta: ["gratis · sin registro · 7 min de lectura", "gratis · sense registre · 7 min de lectura", "free · no signup · 7 min read", "gratis · senza registrazione · 7 min di lettura", "kostenlos · ohne Anmeldung · 7 Min. Lektüre", "gratuit · sans inscription · 7 min de lecture"],
  },
] as const;

export default function Herramientas() {
  const lang = useLang();
  const L = useLocalized();
  const ca = lang === "ca";
  return (
    <section id="herramientas" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.06 — Herramientas del taller", "n.06 — Eines del taller", "n.06 — Studio tools", "n.06 — Strumenti dello studio", "n.06 — Studio-Werkzeuge", "n.06 — Outils de l'atelier")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "útiles las contrates o no", "útils les contractis o no", "useful whether you hire or not", "utili che assuma o no", "nützlich, ob du buchst oder nicht", "utiles que tu embauches ou non")}</span>
      </div>

      <h2 className="font-sans font-medium text-h2">
        <WordReveal plain as="span" text={tr(lang, "Antes de hablar de dinero,", "Abans de parlar de diners,", "Before talking money,", "Prima di parlare di soldi,", "Bevor wir über Geld reden,", "Avant de parler d'argent,")} className="block" />
        <em className="font-serif italic">
          <WordReveal plain as="span" text={tr(lang, "hablemos de tu web.", "parlem de la teva web.", "let's talk about your website.", "parliamo del tuo sito.", "reden wir über deine Website.", "parlons de ton site.")} delay={0.18} />
        </em>
      </h2>

      <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
        {tr(lang,
          "Tres cosas que he construido para que sepas dónde pisas antes de invertir un euro. Las usas gratis, sin dejar tu correo, y el resultado es tuyo aunque nunca volvamos a hablar.",
          "Tres coses que he construït perquè sàpigues on trepitges abans d'invertir un euro. Les fas servir gratis, sense deixar el teu correu, i el resultat és teu encara que mai més tornem a parlar.",
          "Three things I built so you know where you stand before investing a single euro. You use them free, without leaving your email, and the result is yours even if we never speak again.",
          "Tre cose che ho costruito perché tu sappia dove metti i piedi prima di investire un euro. Le usi gratis, senza lasciare la tua mail, e il risultato è tuo anche se non ci sentiamo mai più.",
          "Drei Dinge, die ich gebaut habe, damit du weißt, wo du stehst, bevor du einen Euro investierst. Du nutzt sie kostenlos, ohne deine E-Mail zu hinterlassen, und das Ergebnis gehört dir, selbst wenn wir nie wieder sprechen.",
          "Trois choses que j'ai construites pour que tu saches où tu mets les pieds avant d'investir un euro. Tu les utilises gratuitement, sans laisser ton e-mail, et le résultat t'appartient même si on ne se reparle jamais.")}
      </p>

      <div className="mt-16 md:mt-20">
        {TOOLS.map((t) => {
          const nombre = pick6(lang, t.nombre);
          const em = pick6(lang, t.em);
          return (
            <Reveal key={t.href}>
              <a
                href={L(t.href)}
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-t border-ink/18 py-10 last:border-b md:py-12"
              >
                <span className="lbl col-span-2 text-mute md:col-span-1">{t.idx}</span>
                <h3 className="col-span-10 font-sans text-3xl font-medium text-ink transition-transform duration-500 ease-firma group-hover:translate-x-2 md:col-span-4 md:text-4xl">
                  {nombre.split(em)[0]}
                  <em className="font-serif italic">{em}</em>
                  {nombre.split(em)[1] ?? ""}
                </h3>
                <p className="col-span-10 col-start-3 max-w-xl font-mono text-[13px] leading-relaxed text-mute md:col-span-5 md:col-start-6">
                  {pick6(lang, t.claim)}
                </p>
                <div className="col-span-10 col-start-3 flex items-center gap-4 md:col-span-2 md:col-start-11 md:flex-col md:items-end md:gap-2">
                  <span className="lbl text-ochre">{pick6(lang, t.meta)}</span>
                  <span className="lbl inline-block text-ink transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-10 font-mono text-[12.5px] leading-relaxed text-mute">
        {tr(lang,
          "Transparencia del taller: la radiografía usa comprobaciones reales (la herramienta pública de Google, cabeceras, datos públicos del dominio, exposición pública de seguridad) y una IA que redacta en tu idioma lo que esos datos significan. Las respuestas del test no salen de tu navegador; el nombre y la web se usan solo para generar tu informe y no se almacenan.",
          "Transparència del taller: la radiografia fa servir comprovacions reals (l'eina pública de Google, capçaleres, dades públiques del domini, exposició pública de seguretat) i una IA que redacta en el teu idioma què signifiquen aquestes dades. Les respostes del test no surten del teu navegador; el nom i la web es fan servir només per generar el teu informe i no s'emmagatzemen.",
          "Studio transparency: the X-ray uses real checks (Google's public tool, headers, public domain data, public security exposure) and an AI that writes in your language what that data means. Test answers never leave your browser; the name and website are used only to generate your report and are not stored.",
          "Trasparenza dello studio: la radiografia usa controlli reali (lo strumento pubblico di Google, header, dati pubblici del dominio, esposizione pubblica della sicurezza) e una IA che scrive nella tua lingua cosa significano quei dati. Le risposte del test non escono dal tuo browser; il nome e il sito servono solo a generare il tuo report e non vengono memorizzati.",
          "Studio-Transparenz: Das Röntgenbild nutzt echte Prüfungen (Googles öffentliches Werkzeug, Header, öffentliche Domaindaten, öffentliche Sicherheits-Exposition) und eine KI, die in deiner Sprache aufschreibt, was diese Daten bedeuten. Die Antworten des Tests verlassen deinen Browser nicht; Name und Website werden nur zur Erstellung deines Berichts genutzt und nicht gespeichert.",
          "Transparence de l'atelier : la radiographie utilise de vraies vérifications (l'outil public de Google, en-têtes, données publiques du domaine, exposition publique de la sécurité) et une IA qui rédige dans ta langue ce que ces données signifient. Les réponses du test ne quittent pas ton navigateur ; le nom et le site servent uniquement à générer ton rapport et ne sont pas stockés.")}
      </p>
    </section>
  );
}
