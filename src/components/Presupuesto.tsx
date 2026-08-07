"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE, OriginButton } from "./fx";
import {
  SELECCION_INICIAL, calcular, waUrlCalc,
  type Seleccion, type ResultadoCalc,
} from "@/lib/presupuesto";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* ── La calculadora — 3 pasos, cero precios inventados ─────────────────── */

type OpcionUI = { valor: string; titulo: string; detalle?: string };
type PasoUI = { id: keyof Seleccion; titulo: string; sub?: string; opciones: OpcionUI[]; aplica: (s: Seleccion) => boolean };

export default function Presupuesto() {
  const lang = useLang();
  const L = useLocalized();
  const [sel, setSel] = useState<Seleccion>(SELECCION_INICIAL);
  const [paso, setPaso] = useState(0);
  const [historial, setHistorial] = useState<Seleccion[]>([]);
  const [yaVistos, setYaVistos] = useState<Set<string>>(new Set());

  const PASOS: PasoUI[] = [
    {
      id: "web",
      titulo: tr(lang, "¿Empezamos con la web o sin ella?", "Comencem amb la web o sense?", "Shall we start with the website or without it?", "Cominciamo con il sito o senza?", "Fangen wir mit der Website an oder ohne?", "On commence avec le site ou sans ?"),
      opciones: [
        { valor: "si", titulo: tr(lang, "Necesito web (nueva o renovar la mía)", "Necessito web (nova o renovar la meva)", "I need a website (new one or revamp mine)", "Ho bisogno di un sito (nuovo o rinnovare il mio)", "Ich brauche eine Website (neu oder meine erneuern)", "J'ai besoin d'un site (nouveau ou refaire le mien)") },
        { valor: "no", titulo: tr(lang, "Sin web de por medio — otra cosa", "Sense web de per mig — una altra cosa", "No website involved — something else", "Niente sito di mezzo — qualcos'altro", "Ohne Website drumherum — etwas anderes", "Pas de site entre les deux — autre chose") },
        { valor: "nose", titulo: tr(lang, "Aún no lo sé, orientame", "Encara no ho sé, orienta'm", "I don't know yet, point me the way", "Non lo so ancora, orientami", "Ich weiß es noch nicht, gib mir eine Richtung", "Je ne sais pas encore, oriente-moi") },
      ],
      aplica: () => true,
    },
    {
      id: "tipo",
      titulo: tr(lang, "¿Qué tiene que hacer esa web?", "Què ha de fer aquesta web?", "What does that website have to do?", "Cosa deve fare quel sito?", "Was muss diese Website leisten?", "Que doit faire ce site ?"),
      sub: tr(lang, "Elige lo que más se acerque; luego lo afinamos hablando.", "Tria el que més s'hi acosti; després ho anomenem parlant.", "Pick the closest; we'll fine-tune it by talking.", "Scegli ciò che più si avvicina; poi lo aggiustiamo parlando.", "Wähl das Nächstliegende; wir feilen dann im Gespräch.", "Choisis ce qui s'en rapproche le plus ; on ajustera en en parlant."),
      opciones: [
        { valor: "landing", titulo: tr(lang, "Presentarme bien y que me llamen", "Presentar-me bé i que em truquin", "Present me well and get people to call", "Presentarmi bene e farmi chiamare", "Mich gut präsentieren und Anrufe bekommen", "Me présenter bien et me faire appeler"), detalle: tr(lang, "una página, directa — desde 600€", "una pàgina, directa — des de 600€", "one page, straight to the point — from €600", "una pagina, diretta — da 600€", "eine Seite, direkt — ab 600€", "une page, directe — à partir de 600€") },
        { valor: "funcional", titulo: tr(lang, "Que trabaje: citas, blog, chatbot…", "Que treballi: cites, blog, xatbot…", "Make it work: appointments, blog, chatbot…", "Che lavori: appuntamenti, blog, chatbot…", "Dass sie arbeitet: Termine, Blog, Chatbot…", "Qu'il travaille : rendez-vous, blog, chatbot…"), detalle: tr(lang, "reservas, contenido, idiomas — 1.200€", "reserves, contingut, idiomes — 1.200€", "bookings, content, languages — €1,200", "prenotazioni, contenuti, lingue — 1.200€", "Buchungen, Inhalte, Sprachen — 1.200€", "réservations, contenu, langues — 1.200€") },
        { valor: "ia", titulo: tr(lang, "Algo que no existe aún (IA a medida)", "Alguna cosa que encara no existeix (IA a mida)", "Something that doesn't exist yet (custom AI)", "Qualcosa che non esiste ancora (IA su misura)", "Etwas, das es noch nicht gibt (maßgeschneiderte KI)", "Quelque chose qui n'existe pas encore (IA sur mesure)"), detalle: tr(lang, "como la IA de Arnamar — desde 2.500€", "com la IA d'Arnamar — des de 2.500€", "like Arnamar's AI — from €2,500", "come l'IA di Arnamar — da 2.500€", "wie Arnamars KI — ab 2.500€", "comme l'IA d'Arnamar — à partir de 2.500€") },
      ],
      aplica: (s) => s.web !== "no",
    },
    {
      id: "propiedad",
      titulo: tr(lang, "¿Cómo prefieres pagarlo?", "Com prefereixes pagar-ho?", "How would you rather pay for it?", "Come preferisci pagarlo?", "Wie möchtest du es lieber bezahlen?", "Comment tu préfères le payer ?"),
      opciones: [
        { valor: "unico", titulo: tr(lang, "Un pago y es mía para siempre", "Un pagament i és meva per sempre", "One payment and it's mine forever", "Un pagamento ed è mio per sempre", "Eine Zahlung und sie gehört mir für immer", "Un paiement et il est à moi pour toujours"), detalle: tr(lang, "código y diseño tuyos", "codi i disseny teus", "code and design are yours", "codice e design tuoi", "Code und Design gehören dir", "code et design à toi") },
        { valor: "mensual", titulo: tr(lang, "Arranque pequeño + cuota y olvidarme", "Arrencada petita + quota i oblidar-me'n", "Small kick-off + fee and forget about it", "Avvio piccolo + quota e non pensarci più", "Kleiner Start + Rate und vergessen", "Petit démarrage + mensualité et j'oublie"), detalle: tr(lang, "la cuidas tú, Gerard", "la cuides tu, Gerard", "you look after it, Gerard", "lo curi tu, Gerard", "du pflegst sie, Gerard", "tu t'en occupes, Gerard") },
      ],
      aplica: (s) => s.web !== "no" && s.tipo !== "ia",
    },
    {
      id: "videos",
      titulo: tr(lang, "¿Y vídeos para redes, cada mes?", "I vídeos per a xarxes, cada mes?", "And videos for social media, every month?", "E video per i social, ogni mese?", "Und Videos für Social Media, jeden Monat?", "Et des vidéos pour les réseaux, chaque mois ?"),
      sub: tr(lang, "Tendencia, recomendación o podcast — generados con IA, a tu nombre y etiquetados.", "Tendència, recomanació o pòdcast — generats amb IA, al teu nom i etiquetats.", "Trend, recommendation or podcast — AI-generated, in your name and labelled.", "Tendenza, raccomandazione o podcast — generati con IA, a tuo nome ed etichettati.", "Trend, Empfehlung oder Podcast — KI-generiert, auf deinen Namen und gekennzeichnet.", "Tendance, recommandation ou podcast — générés par IA, à ton nom et étiquetés."),
      opciones: [
        { valor: "no", titulo: tr(lang, "No, solo lo anterior", "No, només allò anterior", "No, just the above", "No, solo quanto sopra", "Nein, nur das Obige", "Non, juste ce qui précède") },
        { valor: "dos", titulo: tr(lang, "2 al mes", "2 al mes", "2 a month", "2 al mese", "2 pro Monat", "2 par mois"), detalle: tr(lang, "para que me escuchen cada semana", "perquè m'escoltin cada setmana", "so they hear from me every week", "perché mi sentano ogni settimana", "damit man mich jede Woche hört", "pour qu'on m'entende chaque semaine") },
        { valor: "tres", titulo: tr(lang, "3 al mes", "3 al mes", "3 a month", "3 al mese", "3 pro Monat", "3 par mois"), detalle: tr(lang, "presencia constante", "presència constant", "constant presence", "presenza costante", "konstante Präsenz", "présence constante") },
      ],
      aplica: () => true,
    },
  ];

  const pasosActivos = PASOS.filter((p) => p.aplica(sel));
  const pasoActual = pasosActivos[paso];
  const resultado: ResultadoCalc | null = calcular(sel, lang);
  const terminado = resultado !== null && paso >= pasosActivos.length;

  function elegir(valor: string) {
    const nuevo = { ...sel, [pasoActual.id]: valor } as Seleccion;
    setHistorial((h) => [...h, sel]);
    setSel(nuevo);
    const siguientes = PASOS.filter((p) => p.aplica(nuevo));
    setYaVistos((s) => {
      const n = new Set(s).add(pasoActual.id);
      if (paso + 1 < siguientes.length) n.add(siguientes[paso + 1].id);
      return n;
    });
    setTimeout(() => setPaso((v) => (v + 1 < siguientes.length ? v + 1 : siguientes.length)), 240);
  }

  function atras() {
    const prev = historial[historial.length - 1];
    if (!prev) return;
    setHistorial((h) => h.slice(0, -1));
    setSel(prev);
    setPaso((v) => Math.max(0, v - 1));
  }

  function reiniciar() {
    setSel(SELECCION_INICIAL); setPaso(0); setHistorial([]);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="lbl text-ochre">{tr(lang, "herramienta gratuita del taller", "eina gratuïta del taller", "free workshop tool", "strumento gratuito del laboratorio", "kostenloses Werkstatt-Tool", "outil gratuit de l'atelier")}</p>
        <h1 className="mt-6 font-sans font-medium text-h2">
          {/* cada idioma compone su titular entero (adjetivo donde toca); la
              palabra serif es el sustantivo, no una posición fija */}
          {([["La ", "calculadora", " honesta"], ["La ", "calculadora", " honesta"], ["The honest ", "calculator", ""], ["La ", "calcolatrice", " onesta"], ["Der ehrliche ", "Rechner", ""], ["La ", "calculette", " honnête"]] as const)[["es","ca","en","it","de","fr"].indexOf(lang)].map((parte, i) =>
            parte === "" ? null : i === 1
              ? <em key={i} className="font-serif italic">{parte}</em>
              : <span key={i}>{parte}</span>
          )}
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "Unas preguntas y una cifra. La cifra sale de mis precios públicos y congelados — los mismo que ves en «El trato» — así que no hay sorpresa posible entre lo que calculas aquí y lo que te presupuesto después.",
            "Unes preguntes i una xifra. La xifra surt dels meus preus públics i congelats — els mateixos que veus a «El tracte» — així que no hi ha sorpresa possible entre el que calcules aquí i el que et pressuposto després.",
            "A few questions and one figure. The figure comes from my public, frozen prices — the same ones you see in \"The deal\" — so there can be no surprise between what you calculate here and what I quote you afterwards.",
            "Qualche domanda e una cifra. La cifra viene dai miei prezzi pubblici e congelati — gli stessi che vedi in «Il patto» — quindi nessuna sorpresa possibile tra ciò che calcoli qui e ciò che ti preventivo dopo.",
            "Ein paar Fragen und eine Zahl. Die Zahl kommt aus meinen öffentlichen, eingefrorenen Preisen — denselben wie in „Der Deal“ — es kann also keine Überraschung zwischen dem geben, was du hier rechnest, und dem, was ich dir später anbiete.",
            "Quelques questions et un chiffre. Le chiffre vient de mes prix publics et gelés — les mêmes que tu vois dans « Le deal » — donc aucune surprise possible entre ce que tu calcules ici et ce que je te chiffre ensuite.")}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!terminado && pasoActual ? (
          <motion.div key={pasoActual.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }} className="mt-14">
            <div className="mb-8 flex items-center gap-4">
              <p className="lbl text-ochre">
                {tr(lang, "pregunta", "pregunta", "question", "domanda", "Frage", "question")} {paso + 1} {tr(lang, "de", "de", "of", "di", "von", "sur")} {pasosActivos.length}
              </p>
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {pasosActivos.map((st, i) => (
                  <span key={st.id} className={`h-[3px] flex-1 transition-colors duration-500 ${i <= paso ? "bg-ochre" : "bg-ink/10"}`} />
                ))}
              </div>
            </div>
            <h2 className="font-sans text-3xl font-medium md:text-4xl">{pasoActual.titulo}</h2>
            {pasoActual.sub && <p className="mt-3 font-mono text-[13px] text-mute">{pasoActual.sub}</p>}
            <div className="mt-10 space-y-3">
              {pasoActual.opciones.map((o, i) => (
                <motion.button
                  key={o.valor}
                  // Las cuadriculas animan SOLO la primera vez; al volver atrás entran directas.
                  initial={yaVistos.has(pasoActual.id) ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45, ease: EASE }}
                  onClick={() => elegir(o.valor)}
                  className="group flex w-full items-center justify-between gap-4 border border-ink/24 px-6 py-4 text-left transition-colors duration-300 hover:border-ink hover:bg-ink"
                >
                  <div>
                    <p className="font-mono text-[13.5px] leading-relaxed text-ink transition-colors duration-300 group-hover:text-paper">{o.titulo}</p>
                    {o.detalle && <p className="mt-0.5 font-mono text-[12.5px] text-mute transition-colors duration-300 group-hover:text-paper/70">{o.detalle}</p>}
                  </div>
                  <span className="lbl shrink-0 text-ochre transition-colors duration-300 group-hover:text-brassl">→</span>
                </motion.button>
              ))}
            </div>
            {paso > 0 && (
              <button onClick={atras} className="lbl mt-8 text-mute transition-colors hover:text-ink">{tr(lang, "← corregir lo anterior", "← corregir l'anterior", "← correct the previous answer", "← correggi la risposta precedente", "← vorherige Antwort korrigieren", "← corriger la réponse précédente")}</button>
            )}
          </motion.div>
        ) : terminado && resultado ? (
          <motion.div key="fin" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="mt-14">
            {/* 01 — tu combinación */}
            <div className="border-t border-ink/18 pt-8">
              <p className="lbl text-ochre">01 — {tr(lang, "tu combinación, según la tarifa pública", "la teva combinació, segons la tarifa pública", "your combination, per the public rate", "la tua combinazione, secondo la tariffa pubblica", "deine Kombination, nach dem öffentlichen Tarif", "ta combinaison, selon le tarif public")}</p>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="font-serif italic text-5xl text-gold md:text-6xl">{resultado.combo.replace("-IA", "")}</span>
                <h2 className="font-sans text-2xl font-medium md:text-3xl">{resultado.comboNombre}</h2>
              </div>
            </div>

            {/* 02 — el desglose, con el total al final (como una factura) */}
            <div className="mt-12">
              <p className="lbl text-ochre">02 — {tr(lang, "el desglose", "el desglossament", "the breakdown", "il dettaglio", "die Aufschlüsselung", "le détail")}</p>
              <dl className="mt-6 space-y-3">
                {resultado.lineas.map((l, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                    <dt className="font-mono text-[13px] leading-relaxed text-ink">{l.concepto}</dt>
                    <dd className="whitespace-nowrap font-sans font-medium text-ink">{l.precio}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border border-ink/18 bg-ink/[0.03] px-6 py-5">
                <p className="lbl text-ink">{tr(lang, "el total", "el total", "the total", "il totale", "die Summe", "le total")}</p>
                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1">
                  <p className="font-sans text-4xl font-medium tracking-tight text-ink md:text-5xl">{resultado.setup}</p>
                  {resultado.mensual && (
                    <p className="font-sans text-2xl font-medium tracking-tight text-ink md:text-3xl">
                      {resultado.mensual}
                      <span className="lbl ml-2 text-mute">{tr(lang, "después", "després", "then", "poi", "danach", "ensuite")}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 03 — las condiciones, sin letra pequeña */}
            <div className="mt-12">
              <p className="lbl text-ochre">03 — {tr(lang, "las condiciones, sin letra pequeña", "les condicions, sense lletra petita", "the terms, no fine print", "le condizioni, senza clausole nascoste", "die Bedingungen, ohne Kleingedrucktes", "les conditions, sans petites lignes")}</p>
              <ul className="mt-6 space-y-2.5">
                {resultado.notas.map((n, i) => (
                  <li key={i} className="font-mono text-[13px] leading-relaxed text-mute">— {n}</li>
                ))}
              </ul>
            </div>

            <p className="mt-8 border border-ochre/30 bg-ochre/5 px-5 py-4 font-mono text-[12.5px] leading-relaxed text-ochre">
              {tr(lang,
                "Esto es una horquilla orientativa calculada con precios congelados: la cifra cerrada se firma antes de empezar, por escrito, y nunca es mayor que lo acordado. Pago 50/50.",
                "Això és una forquilla orientativa calculada amb preus congelats: la xifra tancada es signa abans de començar, per escrit, i mai és més gran que el que s'ha acordat. Pagament 50/50.",
                "This is a rough range calculated with frozen prices: the closed figure is signed before starting, in writing, and is never higher than agreed. 50/50 payment.",
                "Questa è una forbice orientativa calcolata con prezzi congelati: la cifra chiusa si firma prima di iniziare, per iscritto, e non è mai superiore a quanto concordato. Pagamento 50/50.",
                "Das ist ein grober Rahmen, gerechnet mit eingefrorenen Preisen: Die feste Zahl wird vor Beginn schriftlich festgehalten und ist nie höher als vereinbart. Zahlung 50/50.",
                "Ceci est une fourchette indicative calculée avec des prix gelés : le chiffre ferme est signé avant de commencer, par écrit, et n'est jamais supérieur à ce qui a été convenu. Paiement 50/50.")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <OriginButton href={waUrlCalc(resultado, lang)} variant="solid">
                {tr(lang, "Enviárselo a Gerard por WhatsApp", "Envia-li-ho a en Gerard per WhatsApp", "Send it to Gerard on WhatsApp", "Invialo a Gerard su WhatsApp", "Schick es Gerard per WhatsApp", "Envoie-le à Gerard sur WhatsApp")}
              </OriginButton>
              <a href={`${L("/")}#trato`} className="group lbl text-mute transition-colors hover:text-ink">
                {tr(lang, "ver la tarifa completa", "veure la tarifa completa", "see the full rate card", "vedi la tariffa completa", "den kompletten Tarif ansehen", "voir le tarif complet")}{" "}
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
              <button onClick={reiniciar} className="lbl text-ochre transition-colors hover:text-ink">{tr(lang, "↺ recalcular", "↺ recalcular", "↺ recalculate", "↺ ricalcola", "↺ neu rechnen", "↺ recalculer")}</button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
