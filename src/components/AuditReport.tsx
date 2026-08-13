"use client";
import Link from "next/link";
import { motion } from "motion/react";
import ScoreRing, { colorNota, textoNota } from "./ScoreRing";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";

/* ── La radiografía completa, renderizada ─────────────────────────────
   Componente compartido: lo usa /analiza (solo radiografía) y el
   diagnóstico /test (tras el resumen conjunto). Todo lo que se afirma
   aquí llega medido del servidor.                                       */

export type Sev = "ok" | "aviso" | "fallo";
export type CatKey = "velocidad" | "visibilidad" | "presenciaIA" | "conversion" | "seguridad" | "correo";
export type Hallazgo = { cat: CatKey; sev: Sev; titulo: string; detalle: string; queSignifica: string };
export type Paso = { id: string; label: string; estado: "run" | Sev; detalle?: string };

export type Informe = {
  url: string; finalUrl: string; dominio: string; fecha: string; durMs: number;
  scores: Record<CatKey | "global", number>;
  hallazgos: Hallazgo[];
  psi: { perf: number; seo: number; a11y: number; bp: number; fcp?: string; lcp?: string; tbt?: string; cls?: string } | null;
  /** v3.48: la otra cara de Google — ordenador. (Espejo de audit.ts.) */
  psiDesktop?: { perf: number; seo: number; a11y: number; bp: number; fcp?: string; lcp?: string; tbt?: string; cls?: string } | null;
  metricas: { ttfbMs: number; pesoKb: number; recursosAprox: number; palabras: number; generator?: string };
  tls: { emisor: string; caduca: string; dias: number } | null;
  /** v3.46: cómo está construida la web (stack, JS, formularios, canales) —
      medido del HTML, nunca supuesto. (Espejo de audit.ts: si se toca, allí también.)
      v3.48: + chatbots y páginas internas miradas. */
  tecnica?: {
    stack: string[]; scripts: number; scriptsExt: number; forms: number; campos: string[];
    jsDependiente: boolean; canales: string[]; comercio: string[]; analitica: string[];
    chatbots: string[];
    sub?: {
      paginas: number; forms: number; campos: string[]; tel: boolean; wa: boolean; mail: boolean;
      chatbots: string[]; contactoEn: string[];
    };
  };
  /** v3.48: segunda mirada visual sobre la captura real (apoyo, no prueba). */
  vision?: {
    titularGrande: boolean; titularTexto: string | null; formularioVisible: boolean;
    chatVisible: boolean; negocio: string | null;
  } | null;
  /** v3.48: lo medido → cómo se te soluciona (sin precios). */
  servicios?: { de: string; a: string }[];
  correo: { mx: string[]; spf: boolean; dmarc: boolean };
  captura: string | null;
  ia: { resumen: string; secciones: { cat: CatKey; texto: string }[]; plan: string[]; conjunto?: string; whatsapp?: string } | null;
};

/* v3.22: las etiquetas del informe en los 6 idiomas. */
const CAT_LABELS: Record<Lang, Record<CatKey, string>> = {
  es: { velocidad: "Velocidad", visibilidad: "Cómo te ve Google", presenciaIA: "Cómo te ven las IA", conversion: "Fugas de clientes", seguridad: "Seguridad y confianza", correo: "Correo y spam" },
  ca: { velocidad: "Velocitat", visibilidad: "Com et veu Google", presenciaIA: "Com et veuen les IA", conversion: "Fugues de clients", seguridad: "Seguretat i confiança", correo: "Correu i spam" },
  en: { velocidad: "Speed", visibilidad: "How Google sees you", presenciaIA: "How AI sees you", conversion: "Customer leaks", seguridad: "Security and trust", correo: "Email and spam" },
  it: { velocidad: "Velocità", visibilidad: "Come ti vede Google", presenciaIA: "Come ti vedono le IA", conversion: "Fughe di clienti", seguridad: "Sicurezza e fiducia", correo: "Posta e spam" },
  de: { velocidad: "Geschwindigkeit", visibilidad: "Wie Google dich sieht", presenciaIA: "Wie KIs dich sehen", conversion: "Kundenlecks", seguridad: "Sicherheit und Vertrauen", correo: "E-Mail und Spam" },
  fr: { velocidad: "Vitesse", visibilidad: "Comment Google te voit", presenciaIA: "Comment les IA te voient", conversion: "Fuites de clients", seguridad: "Sécurité et confiance", correo: "E-mail et spam" },
};
export const CAT_LABEL: Record<CatKey, string> = CAT_LABELS.es; // compat
export const CAT_ORDEN: CatKey[] = ["velocidad", "visibilidad", "presenciaIA", "conversion", "seguridad", "correo"];

const SEV_TXTS: Record<Lang, Record<Sev, string>> = {
  es: { fallo: "FALLO", aviso: "REVISAR", ok: "BIEN" },
  ca: { fallo: "ERROR", aviso: "REVISAR", ok: "BÉ" },
  en: { fallo: "FLAW", aviso: "TO CHECK", ok: "GOOD" },
  it: { fallo: "ERRORE", aviso: "DA CONTROLLARE", ok: "OK" },
  de: { fallo: "FEHLER", aviso: "PRÜFEN", ok: "OK" },
  fr: { fallo: "DÉFAUT", aviso: "À VÉRIFIER", ok: "OK" },
};
export const SEV_TXT: Record<Sev, string> = SEV_TXTS.es; // compat
export const SEV_COLOR: Record<Sev, string> = { fallo: "#8C3A2E", aviso: "#8A6A2E", ok: "#3E715C" };

export function sevIcono(e: Paso["estado"]): string {
  if (e === "run") return "…";
  if (e === "ok") return "✓";
  if (e === "aviso") return "△";
  return "✗";
}
export function sevColor(e: Paso["estado"]): string {
  if (e === "run") return "#6F6454";
  if (e === "ok") return SEV_COLOR.ok;
  if (e === "aviso") return SEV_COLOR.aviso;
  return SEV_COLOR.fallo;
}

export function resumenSev(inf: Informe): { fallos: number; avisos: number } {
  return {
    fallos: inf.hallazgos.filter((h) => h.sev === "fallo").length,
    avisos: inf.hallazgos.filter((h) => h.sev === "aviso").length,
  };
}

export default function AuditReport({ inf, nombre }: { inf: Informe; nombre?: string }) {
  const lang = useLang();
  const L = useLocalized();
  const CAT = CAT_LABELS[lang];
  const SEV = SEV_TXTS[lang];
  const nota = inf.scores.global;
  const tituloWeb = nombre
    ? tr(lang, `${nombre}, tu web está`, `${nombre}, el teu web està`, `${nombre}, your website is`, `${nombre}, il tuo sito è`, `${nombre}, deine Website ist`, `${nombre}, ton site est`)
    : tr(lang, "Tu web está", "El teu web està", "Your website is", "Il tuo sito è", "Deine Website ist", "Ton site est");
  /* v3.48: la fila de Google llega por duplicado — móvil Y ordenador. */
  const metricasRapidas: [string, string][] = [
    [tr(lang, "Respuesta del servidor", "Resposta del servidor", "Server response", "Risposta del server", "Serverantwort", "Réponse du serveur"), `${inf.metricas.ttfbMs} ms`],
    [tr(lang, "Peso de la portada", "Pes de la portada", "Homepage weight", "Peso della home", "Gewicht der Startseite", "Poids de l'accueil"), `${inf.metricas.pesoKb} KB`],
    [tr(lang, "Texto útil en portada", "Text útil a la portada", "Useful copy on the homepage", "Testo utile in home", "Nützlicher Text auf der Startseite", "Texte utile en accueil"), `~${inf.metricas.palabras} ${tr(lang, "palabras", "paraules", "words", "parole", "Wörter", "mots")}`],
    inf.psi
      ? [tr(lang, "Google PageSpeed (móvil)", "Google PageSpeed (mòbil)", "Google PageSpeed (mobile)", "Google PageSpeed (mobile)", "Google PageSpeed (Mobilgerät)", "Google PageSpeed (mobile)"), `${inf.psi.perf}/100`]
      : ["Google PageSpeed", tr(lang, "cuota diaria agotada", "quota diària esgotada", "daily quota exhausted", "quota giornaliera esaurita", "Tageskontingent erschöpft", "quota quotidien épuisé")],
  ];
  if (inf.psiDesktop) {
    metricasRapidas.push([tr(lang, "Google PageSpeed (ordenador)", "Google PageSpeed (ordinador)", "Google PageSpeed (desktop)", "Google PageSpeed (computer)", "Google PageSpeed (Computer)", "Google PageSpeed (ordinateur)"), `${inf.psiDesktop.perf}/100`]);
  }
  metricasRapidas.push(
    inf.tls
      ? [tr(lang, "Certificado hasta", "Certificat fins", "Certificate valid until", "Certificato fino al", "Zertifikat gültig bis", "Certificat valable jusqu'au"), inf.tls.caduca]
      : [tr(lang, "Certificado", "Certificat", "Certificate", "Certificato", "Zertifikat", "Certificat"), "HTTPS"],
    inf.metricas.generator
      ? [tr(lang, "Construida con", "Construïda amb", "Built with", "Costruito con", "Erstellt mit", "Construit avec"), inf.metricas.generator]
      : [tr(lang, "Correo", "Correu", "Email", "Posta", "E-Mail", "E-mail"), inf.correo.spf && inf.correo.dmarc
          ? tr(lang, "bien blindado", "ben blindat", "well shielded", "ben blindata", "gut abgesichert", "bien blindé")
          : tr(lang, "a revisar", "a revisar", "to review", "da rivedere", "zu prüfen", "à revoir")],
  );
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
      {/* cabecera + nota global */}
      <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:gap-16">
        <ScoreRing value={nota} size={200} label={tr(lang, "estado de la web", "estat del web", "website condition", "stato del sito", "Zustand der Website", "état du site")} />
        <div className="max-w-xl">
          <p className="lbl text-ochre">{tr(lang,
            `radiografía de ${inf.dominio} · medido hoy · en ${Math.round(inf.durMs / 1000)} s`,
            `radiografia de ${inf.dominio} · mesurat avui · en ${Math.round(inf.durMs / 1000)} s`,
            `scan of ${inf.dominio} · measured today · in ${Math.round(inf.durMs / 1000)} s`,
            `radiografia di ${inf.dominio} · misurata oggi · in ${Math.round(inf.durMs / 1000)} s`,
            `Scan von ${inf.dominio} · heute gemessen · in ${Math.round(inf.durMs / 1000)} s`,
            `radiographie de ${inf.dominio} · mesurée aujourd'hui · en ${Math.round(inf.durMs / 1000)} s`)}</p>
          <h2 className="mt-4 font-sans text-3xl font-medium leading-tight md:text-4xl">
            {tituloWeb}{" "}
            <em className="font-serif italic" style={{ color: colorNota(nota) }}>{textoNota(nota, lang)}.</em>
          </h2>
          <p className="mt-5 font-mono text-[13.5px] leading-relaxed text-mute">{inf.ia?.resumen}</p>
        </div>
      </div>

      {/* captura + métricas rápidas */}
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {inf.captura && (
          <figure className="border border-ink/18">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={inf.captura} alt={tr(lang, `Captura real de ${inf.dominio} durante el análisis`, `Captura real de ${inf.dominio} durant l'anàlisi`, `Real screenshot of ${inf.dominio} taken during the analysis`, `Schermata reale di ${inf.dominio} durante l'analisi`, `Echter Screenshot von ${inf.dominio} während der Analyse`, `Capture réelle de ${inf.dominio} pendant l'analyse`)} className="w-full" />
            <figcaption className="border-t border-ink/18 px-4 py-3 font-mono text-[12.5px] text-mute">
              {tr(lang,
                "Captura real hecha durante el análisis por la herramienta de Google (así se ve tu web al abrir en móvil).",
                "Captura real feta durant l'anàlisi per l'eina de Google (així es veu el teu web en obrir al mòbil).",
                "Real screenshot taken during the analysis by Google's tool (this is how your site looks when opened on a phone).",
                "Schermata reale fatta durante l'analisi dallo strumento di Google (così si vede il tuo sito all'apertura su mobile).",
                "Echter Screenshot aus der Analyse mit Googles Werkzeug (so sieht deine Website beim Öffnen auf dem Handy aus).",
                "Capture réelle prise pendant l'analyse par l'outil de Google (voilà à quoi ressemble ton site à l'ouverture sur mobile).")}
              {/* v3.48: la segunda mirada — lo que la visión por IA vio en la
                  captura (apoyo honesto: se declara falible). */}
              {inf.vision && (
                <span className="mt-2 block border-t border-ink/10 pt-2 text-[12px]">
                  {tr(lang, "Segunda mirada (visión por IA, puede equivocarse): ", "Segona mirada (visió per IA, pot equivocar-se): ", "Second look (AI vision, may err): ", "Secondo sguardo (visione IA, può sbagliare): ", "Zweiter Blick (KI-Vision, kann sich irren): ", "Second regard (vision IA, peut se tromper) : ")}
                  {inf.vision.titularGrande && inf.vision.titularTexto
                    ? tr(lang, `se ve un titular grande «${inf.vision.titularTexto}»`, `es veu un titular gran «${inf.vision.titularTexto}»`, `a big headline is visible: “${inf.vision.titularTexto}”`, `si vede un grande titolo «${inf.vision.titularTexto}»`, `eine große Überschrift ist sichtbar: „${inf.vision.titularTexto}“`, `un grand titre est visible «${inf.vision.titularTexto}»`)
                    : tr(lang, "no se ve un titular grande claro", "no es veu un titular gran clar", "no clear big headline is visible", "non si vede un titolo grande chiaro", "keine klare große Überschrift sichtbar", "aucun grand titre clair visible")}
                  {inf.vision.formularioVisible ? tr(lang, " · formulario a la vista", " · formulari a la vista", " · form in view", " · modulo a vista", " · Formular sichtbar", " · formulaire visible") : ""}
                  {inf.vision.chatVisible ? tr(lang, " · chat flotante", " · xat flotant", " · floating chat", " · chat flottante", " · schwebender Chat", " · chat flottant") : ""}.
                </span>
              )}
            </figcaption>
          </figure>
        )}
        <dl className="grid content-start gap-x-6 gap-y-5 sm:grid-cols-2">
          {metricasRapidas.map(([k, v], i) => (
            <div key={i} className="border-t border-ink/18 pt-3">
              <dt className="lbl text-mute">{k}</dt>
              <dd className="mt-1 font-sans text-xl font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* v3.46 (Gerard): la radiografía ahora entiende cómo está hecha la
          web — stack, dependencia de JS, formularios y canales reales.
          Todo medido del HTML; si no hay señal, no se muestra. */}
      {inf.tecnica && (
        <section className="mt-14 border border-ink/18 bg-paper p-6 md:p-8">
          <h3 className="font-sans text-2xl font-medium md:text-3xl">
            {tr(lang, "Cómo está construida tu web,", "Com està construïda el teu web,", "How your website is built,", "Com'è costruito il tuo sito,", "Wie deine Website gebaut ist,", "Comment ton site est construit,")}{" "}
            <em className="font-serif italic">{tr(lang, "medido, no adivinado.", "mesurat, no endevinat.", "measured, not guessed.", "misurato, non indovinato.", "gemessen, nicht geraten.", "mesuré, pas deviné.")}</em>
          </h3>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {inf.tecnica.stack.length > 0 && (
              <span className="border border-ink/18 px-3.5 py-2 font-mono text-[12.5px] text-ink">
                {tr(lang, "con", "amb", "built with", "con", "mit", "avec")} {inf.tecnica.stack.join(" + ")}
              </span>
            )}
            <span className={`border px-3.5 py-2 font-mono text-[12.5px] ${inf.tecnica.jsDependiente ? "border-[#8A6A2E]/40 text-[#8A6A2E]" : "border-ink/18 text-ink"}`}>
              {inf.tecnica.jsDependiente
                ? tr(lang, "sin JS no se ve nada (la página llega vacía)", "sense JS no es veu res (la pàgina arriba buida)", "nothing shows without JS (the page arrives empty)", "senza JS non si vede nulla (la pagina arriva vuota)", "ohne JS nichts sichtbar (Seite kommt leer an)", "rien ne s'affiche sans JS (la page arrive vide)")
                : tr(lang, "contenido visible sin JS (lo bueno: llega entera)", "contingut visible sense JS (allò bo: arriba sencera)", "content visible without JS (the good part: it arrives whole)", "contenuto visibile senza JS (il bello: arriva intera)", "Inhalt ohne JS sichtbar (das Gute: sie kommt ganz an)", "contenu visible sans JS (le bon point : elle arrive entière)")}
            </span>
            {inf.tecnica.forms > 0 && (
              <span className="border border-ink/18 px-3.5 py-2 font-mono text-[12.5px] text-ink">
                {inf.tecnica.forms} {tr(lang, "formulario(s)", "formulari(s)", "form(s)", "modulo/i", "Formular(e)", "formulaire(s)")}{inf.tecnica.campos.length ? ` · ${inf.tecnica.campos.join(", ")}` : ""}
              </span>
            )}
            {inf.tecnica.canales.length > 0 && (
              <span className="border border-[#3E715C]/40 bg-[#3E715C]/[0.06] px-3.5 py-2 font-mono text-[12.5px] text-[#3E715C]">
                {tr(lang, "canales", "canals", "channels", "canali", "Kanäle", "canaux")}: {inf.tecnica.canales.join(" · ")}
              </span>
            )}
            {inf.tecnica.comercio.length > 0 && (
              <span className="border border-ink/18 px-3.5 py-2 font-mono text-[12.5px] text-ink">
                {inf.tecnica.comercio.join(" · ")}
              </span>
            )}
            {/* v3.48: chatbots e IA a medida — antes invisibles para la radiografía */}
            {inf.tecnica.chatbots.length > 0 && (
              <span className="border border-[#3E715C]/40 bg-[#3E715C]/[0.06] px-3.5 py-2 font-mono text-[12.5px] text-[#3E715C]">
                {tr(lang, "chat/IA", "xat/IA", "chat/AI", "chat/IA", "Chat/KI", "chat/IA")}: {inf.tecnica.chatbots.join(" · ")}
              </span>
            )}
            {/* v3.48: la radiografía ya no mira solo la portada */}
            {inf.tecnica.sub && inf.tecnica.sub.paginas > 0 && (
              <span className="border border-ink/18 px-3.5 py-2 font-mono text-[12.5px] text-mute">
                {tr(lang, "además miradas", "a més mirades", "also checked", "controllate inoltre", "außerdem geprüft", "vérifiées aussi")}{" "}
                {inf.tecnica.sub.paginas}{" "}
                {tr(lang, "páginas internas", "pàgines internes", "inner pages", "pagine interne", "Unterseiten", "sous-pages")}
                {inf.tecnica.sub.contactoEn.length > 0 && ` · ${inf.tecnica.sub.contactoEn.slice(0, 3).join(" ")}`}
              </span>
            )}
            {inf.tecnica.analitica.length > 0 && (
              <span className="border border-ink/18 px-3.5 py-2 font-mono text-[12.5px] text-mute">
                {inf.tecnica.analitica.join(" · ")}
              </span>
            )}
          </div>
          <p className="mt-5 max-w-2xl font-mono text-[12.5px] leading-relaxed text-mute">
            {inf.tecnica.forms === 0 && (inf.tecnica.sub?.forms ?? 0) > 0
              ? tr(lang,
                `Matiz honesto: en la portada no hay formulario, pero sí en ${inf.tecnica.sub!.contactoEn.join(" ") || "las páginas internas"} — la puerta existe, aunque el cliente tenga que conocer el camino.`,
                `Matís honest: a la portada no hi ha formulari, però sí a ${inf.tecnica.sub!.contactoEn.join(" ") || "les pàgines internes"} — la porta existeix, encara que el client hagi de conèixer el camí.`,
                `Honest nuance: there's no form on the homepage, but there is one on ${inf.tecnica.sub!.contactoEn.join(" ") || "inner pages"} — the door exists, even if the customer has to know the way.`,
                `Nota onesta: in home non c'è un modulo, ma c'è in ${inf.tecnica.sub!.contactoEn.join(" ") || "le pagine interne"} — la porta esiste, anche se il cliente deve conoscere la strada.`,
                `Ehrliche Nuance: auf der Startseite gibt es kein Formular, aber auf ${inf.tecnica.sub!.contactoEn.join(" ") || "Unterseiten"} — die Tür existiert, auch wenn Kunden den Weg kennen müssen.`,
                `Nuance honnête : pas de formulaire en accueil, mais il y en a un sur ${inf.tecnica.sub!.contactoEn.join(" ") || "les sous-pages"} — la porte existe, même si le client doit connaître le chemin.`)
            : inf.tecnica.forms === 0 && (inf.tecnica.sub?.paginas ?? 0) > 0
              ? tr(lang,
                `Ojo: ni en la portada ni en las ${inf.tecnica.sub!.paginas} páginas internas miradas hay formulario — para un cliente que quiere pedir cita o presupuesto, eso es una puerta menos.`,
                `Ull: ni a la portada ni a les ${inf.tecnica.sub!.paginas} pàgines internes mirades no hi ha formulari — per a un client que vol demanar cita o pressupost, això és una porta menys.`,
                `Heads-up: neither the homepage nor the ${inf.tecnica.sub!.paginas} inner pages checked have a form — for a customer wanting to book or ask for a quote, that's one door fewer.`,
                `Occhio: né in home né nelle ${inf.tecnica.sub!.paginas} pagine interne controllate c'è un modulo — per un cliente che vuole prenotare o chiedere un preventivo è una porta in meno.`,
                `Achtung: weder auf der Startseite noch auf den ${inf.tecnica.sub!.paginas} geprüften Unterseiten gibt es ein Formular — für Kunden, die einen Termin oder ein Angebot wollen, eine Tür weniger.`,
                `Attention : ni l'accueil ni les ${inf.tecnica.sub!.paginas} sous-pages vérifiées n'ont de formulaire — pour un client qui veut réserver ou demander un devis, c'est une porte de moins.`)
            : inf.tecnica.forms === 0
              ? tr(lang,
                "Ojo: no hay ningún formulario en la portada — para un cliente que quiere pedir cita o presupuesto, eso es una puerta menos.",
                "Ull: no hi ha cap formulari a la portada — per a un client que vol demanar cita o pressupost, això és una porta menys.",
                "Heads-up: no form on the homepage — for a customer wanting to book or ask for a quote, that's one door fewer.",
                "Occhio: nessun modulo in home — per un cliente che vuole prenotare o chiedere un preventivo, è una porta in meno.",
                "Achtung: kein Formular auf der Startseite — für Kunden, die einen Termin oder ein Angebot wollen, eine Tür weniger.",
                "Attention : aucun formulaire en accueil — pour un client qui veut réserver ou demander un devis, c'est une porte de moins.")
              : tr(lang,
                "Los canales marcados son los que ya abren puerta al cliente hoy; el informe los tiene en cuenta en el plan.",
                "Els canals marcats són els que ja obren porta al client avui; l'informe en té compte en el pla.",
                "The channels flagged above are the ones already opening doors today; the report weighs them in the plan.",
                "I canali segnalati sono quelli che oggi aprono già la porta al cliente; il rapporto li tiene conto nel piano.",
                "Die markierten Kanäle öffnen heute schon Türen für Kunden; der Bericht berücksichtigt sie im Plan.",
                "Les canaux signalés ouvrent déjà des portes aux clients aujourd'hui ; le rapport en tient compte dans le plan.")}
          </p>
        </section>
      )}

      {/* categorías */}
      <div className="mt-16">
        <h3 className="font-sans text-2xl font-medium md:text-3xl">
          {tr(lang, "Las seis miradas,", "Les sis mirades,", "The six perspectives,", "I sei sguardi,", "Die sechs Blicke,", "Les six regards,")}{" "}
          <em className="font-serif italic">{tr(lang, "una a una.", "una a una.", "one by one.", "uno a uno.", "einer nach dem anderen.", "un à un.")}</em>
        </h3>
        <div className="mt-8 grid gap-px border border-ink/18 bg-ink/10 md:grid-cols-2 xl:grid-cols-3">
          {CAT_ORDEN.map((c) => {
            const nota = inf.scores[c];
            const seccion = inf.ia?.secciones.find((s) => s.cat === c);
            return (
              <div key={c} className="bg-paper p-6">
                <div className="flex items-baseline justify-between">
                  <span className="lbl text-ink/88">{CAT[c]}</span>
                  <span className="font-sans text-2xl font-medium tabular-nums" style={{ color: colorNota(nota) }}>{nota}</span>
                </div>
                <div className="mt-3 h-[3px] w-full bg-ink/10">
                  <motion.div
                    initial={{ width: 0 }} whileInView={{ width: `${nota}%` }} viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full" style={{ backgroundColor: colorNota(nota) }}
                  />
                </div>
                <p className="mt-4 font-mono text-[13px] leading-relaxed text-mute">{seccion?.texto}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* hallazgos */}
      <div className="mt-16">
        <h3 className="font-sans text-2xl font-medium md:text-3xl">
          {tr(lang, "Todo lo encontrado,", "Tot el que hem trobat,", "Everything we found,", "Tutto ciò che abbiamo trovato,", "Alles, was wir gefunden haben,", "Tout ce que nous avons trouvé,")}{" "}
          <em className="font-serif italic">{tr(lang, "explicado en plata.", "explicat en plata.", "explained in plain words.", "spiegato in parole semplici.", "in klaren Worten erklärt.", "expliqué en langage clair.")}</em>
        </h3>
        <div className="mt-8 border-t border-ink/18">
          {inf.hallazgos.map((h, i) => (
            <div key={i} className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-ink/18 py-5">
              <span className="lbl col-span-3 mt-0.5 md:col-span-2" style={{ color: SEV_COLOR[h.sev] }}>
                {h.sev === "fallo" ? "✗" : h.sev === "aviso" ? "△" : "✓"} {SEV[h.sev]}
              </span>
              <div className="col-span-9 md:col-span-10">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <p className="font-sans text-base font-medium text-ink md:text-lg">{h.titulo}</p>
                  <span className="lbl text-mute/85">{CAT[h.cat]}</span>
                </div>
                <p className="mt-1.5 max-w-2xl font-mono text-[13px] leading-relaxed text-mute">
                  <span className="text-ink/82">{tr(lang, "Qué significa para ti: ", "Què significa per a tu: ", "What it means for you: ", "Cosa significa per te: ", "Was das für dich bedeutet: ", "Ce que ça signifie pour toi : ")}</span>{h.queSignifica}
                </p>
                {h.detalle && <p className="mt-1 font-mono text-[12.5px] text-mute/88">{h.detalle}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* plan */}
      {inf.ia && inf.ia.plan.length > 0 && (
        <div className="night-fallback mt-16 p-8 text-nink md:p-12">
          <p className="lbl text-atlantic">{tr(lang, "si solo haces tres cosas", "si només en fas tres", "if you only do three things", "se fai solo tre cose", "wenn du nur drei Dinge tust", "si tu ne fais que trois choses")}</p>
          <h3 className="mt-4 font-sans text-2xl font-medium md:text-3xl">
            {tr(lang, "El plan,", "El pla,", "The plan,", "Il piano,", "Der Plan,", "Le plan,")}{" "}
            <em className="font-serif italic">{tr(lang, "en orden.", "en ordre.", "in order.", "in ordine.", "der Reihe nach.", "dans l'ordre.")}</em>
          </h3>
          <ol className="mt-8 space-y-5">
            {inf.ia.plan.map((p, i) => (
              <li key={i} className="grid grid-cols-12 gap-x-4 border-t border-nink/18 pt-5">
                <span className="lbl col-span-2 text-ash md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-10 max-w-2xl font-mono text-[13.5px] leading-relaxed text-nink/95 md:col-span-11">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* v3.48 (Gerard): el informe no acaba en las averías — dice qué se
          le puede solucionar (sin precios) y cierra con los dos caminos
          reales: la calculadora para números, el WhatsApp para hablarlo.
          La lista sale determinista de lo medido, no la inventa la IA. */}
      {inf.servicios && inf.servicios.length > 0 && (
        <section className="mt-16">
          <p className="lbl text-ochre">{tr(lang, "sin humo y sin precios aquí", "sense fum i sense preus aquí", "no smoke, no prices here", "niente fumo e niente prezzi qui", "kein Rauch, keine Preise hier", "pas de fumée, pas de prix ici")}</p>
          <h3 className="mt-4 font-sans text-2xl font-medium md:text-3xl">
            {tr(lang, "Qué podemos hacer por esta web,", "Què podem fer per aquest web,", "What we can do for this website,", "Cosa possiamo fare per questo sito,", "Was wir für diese Website tun können,", "Ce que nous pouvons faire pour ce site,")}{" "}
            <em className="font-serif italic">{tr(lang, "punto por punto.", "punt per punt.", "point by point.", "punto per punto.", "Punkt für Punkt.", "point par point.")}</em>
          </h3>
          <div className="mt-8 border-t border-ink/18">
            {inf.servicios.map((s, i) => (
              <div key={i} className="grid grid-cols-12 gap-x-4 gap-y-1.5 border-b border-ink/18 py-5">
                <p className="col-span-12 font-mono text-[13px] leading-relaxed text-mute md:col-span-5">
                  <span style={{ color: SEV_COLOR.fallo }}>✗</span> {s.de}
                </p>
                <p className="col-span-12 font-mono text-[13px] leading-relaxed text-ink md:col-span-7">
                  <span className="text-ochre">→</span> {s.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={L("/presupuesto")}
              className="inline-flex items-center justify-center gap-2 border border-ochre bg-ochre px-6 py-3.5 font-mono text-[13px] tracking-wide text-paper transition-opacity hover:opacity-90"
            >
              {tr(lang, "cuánto costaría: la calculadora ↗", "quant costaria: la calculadora ↗", "what it would cost: the calculator ↗", "quanto costerebbe: la calcolatrice ↗", "was es kosten würde: der Rechner ↗", "combien ça coûterait : la calculette ↗")}
            </Link>
            <a
              href={`https://wa.me/34674979752?text=${encodeURIComponent(
                inf.ia?.whatsapp ??
                tr(lang,
                  `Hola Gerard, acabo de pasar el diagnóstico de webprodev.eu con ${inf.dominio} y quiero mirar qué me solucionas. ¿Hablamos?`,
                  `Hola Gerard, acabo de passar el diagnòstic de webprodev.eu amb ${inf.dominio} i vull mirar què em soluciones. Parlem?`,
                  `Hi Gerard, I just ran the webprodev.eu scan on ${inf.dominio} and I'd like to see what you can fix for me. Shall we talk?`,
                  `Ciao Gerard, ho appena fatto la diagnosi di webprodev.eu su ${inf.dominio} e vorrei vedere cosa mi puoi sistemare. Parliamone?`,
                  `Hallo Gerard, ich habe gerade den webprodev.eu-Scan für ${inf.dominio} gemacht und möchte wissen, was du mir reparieren kannst. Reden wir?`,
                  `Bonjour Gerard, je viens de passer le diagnostic webprodev.eu sur ${inf.dominio} et je veux voir ce que tu peux me réparer. On en parle ?`))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-ink/25 px-6 py-3.5 font-mono text-[13px] tracking-wide text-ink transition-colors hover:border-ink"
            >
              {tr(lang, "o hablarlo por WhatsApp ↗", "o parlar-ne per WhatsApp ↗", "or talk it over on WhatsApp ↗", "o parlarne su WhatsApp ↗", "oder auf WhatsApp besprechen ↗", "ou en parler sur WhatsApp ↗")}
            </a>
          </div>
        </section>
      )}

      <p className="mt-8 max-w-2xl font-mono text-[12.5px] leading-relaxed text-mute">
        {tr(lang,
          "Nota de honestidad del taller: este informe solo contiene cosas medidas hoy sobre la web pública (código, cabeceras, DNS, correo, herramienta oficial de Google) o declaradas como no verificables. Las comprobaciones de seguridad son pasivas (lo público, estilo OWASP): no se ataca ni se escanea nada en profundidad.",
          "Nota d'honestedat del taller: aquest informe només conté coses mesurades avui sobre el web públic (codi, capçaleres, DNS, correu, eina oficial de Google) o declarades com a no verificables. Les comprovacions de seguretat són passives (allò públic, estil OWASP): no s'ataca ni s'escaneja res en profunditat.",
          "Workshop honesty note: this report only contains things measured today on the public website (code, headers, DNS, email, Google's official tool) or declared as not verifiable. The security checks are passive (public information only, OWASP style): nothing is attacked or deeply scanned.",
          "Nota di onestà del laboratorio: questo report contiene solo cose misurate oggi sul sito pubblico (codice, header, DNS, posta, strumento ufficiale di Google) o dichiarate come non verificabili. I controlli di sicurezza sono passivi (solo informazioni pubbliche, stile OWASP): niente attacchi né scansioni profonde.",
          "Ehrlichkeitsnotiz der Werkstatt: Dieser Bericht enthält nur Dinge, die heute an der öffentlichen Website gemessen wurden (Code, Header, DNS, E-Mail, Googles offizielles Werkzeug), oder solche, die als nicht verifizierbar deklariert sind. Die Sicherheitsprüfungen sind passiv (nur Öffentliches, OWASP-Stil): Es wird nichts angegriffen oder tief gescannt.",
          "Note d'honnêteté de l'atelier : ce rapport ne contient que des éléments mesurés aujourd'hui sur le site public (code, en-têtes, DNS, e-mail, outil officiel de Google) ou déclarés comme non vérifiables. Les contrôles de sécurité sont passifs (informations publiques uniquement, style OWASP) : rien n'est attaqué ni analysé en profondeur.")}
      </p>
    </motion.div>
  );
}
