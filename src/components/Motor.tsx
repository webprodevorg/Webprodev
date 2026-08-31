"use client";
import Link from "next/link";
import { AuroraGL, Reveal, WordReveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, pick6, type Tup6 } from "@/lib/i18n";

/* Conversación de demo (guion de muestra; Aurora real habla con TUS clientes) — v3.21: bilingüe */
const CONVO: { de: "cliente" | "aurora"; texto: Tup6; hora: string }[] = [
  { de: "cliente", texto: ["¿Tenéis hueco mañana para una urgencia?", "Obriu demà a la tarda?", "Are you open tomorrow afternoon?", "Siete aperti domani pomeriggio?", "Habt ihr morgen Nachmittag geöffnet?", "Vous êtes ouverts demain après-midi ?"], hora: "23:46" },
  { de: "aurora", texto: ["Sí, de 16:30 a 20:00. ¿Te reservo hueco para una revisión?", "Sí, de 16:30 a 20:00. Et reservo forat per a una revisió?", "Yes, 4:30pm to 8pm. Shall I book you a slot for an eye test?", "Sì, dalle 16:30 alle 20:00. Ti prenoto un posto per un controllo?", "Ja, von 16:30 bis 20:00 Uhr. Soll ich dir einen Platz für eine Kontrolle reservieren?", "Oui, de 16 h 30 à 20 h. Je te réserve un créneau pour un contrôle ?"], hora: "23:46" },
  { de: "cliente", texto: ["Sí, sobre las 6 mejor.", "Sí, cap a les 6 millor.", "Yes, around 6 if possible.", "Sì, verso le 6 meglio.", "Ja, am liebsten gegen 6.", "Oui, vers 18 h plutôt."], hora: "23:47" },
  { de: "aurora", texto: ["Hecho: mañana a las 18:00. Te llega recordatorio por WhatsApp.", "Fet: demà a les 18:00. T'arriba un recordatori per WhatsApp.", "Done: tomorrow at 6pm. You'll get a WhatsApp reminder.", "Fatto: domani alle 18:00. Ti arriva un promemoria su WhatsApp.", "Erledigt: morgen um 18:00. Du bekommst eine WhatsApp-Erinnerung.", "C'est fait : demain à 18 h. Tu recevras un rappel par WhatsApp."], hora: "23:47" },
];

export default function Motor() {
  const lang = useLang();
  const ca = lang === "ca";
  const L = useLocalized();
  return (
    <section id="motor" className="night-fallback relative overflow-clip bg-night text-nink">
      {/* La aurora: firma WebGL propia, campo de gradiente fluido (sin partículas) */}
      <div className="absolute inset-0">
        <AuroraGL strength={0.9} />
      </div>

      <div className="relative z-10 px-6 py-28 md:px-12 md:py-44">
        <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-nink/18 pb-6 md:mb-20">
          <span className="lbl text-atlantic">{tr(lang, "n.02 — El asistente que contesta de noche", "n.02 — L'assistent que contesta de nit", "n.02 — The assistant that answers at night", "n.02 — L'assistente che risponde di notte", "n.02 — Der Assistent, der nachts antwortet", "n.02 — L'assistant qui répond la nuit")}</span>
          <span className="lbl hidden text-ash md:block">{tr(lang, "Aurora — tu empleada digital con IA · sin humo", "Aurora — la teva empleada digital amb IA · sense fum", "Aurora — your AI digital employee · no hype", "Aurora — la tua dipendente digitale con IA · senza fumo", "Aurora — deine digitale KI-Mitarbeiterin · kein Hype", "Aurora — ton employée numérique IA · sans fumée")}</span>
        </div>

        <h2 className="font-sans font-medium text-h2">
          <WordReveal plain as="span" text={tr(lang, "Aurora trabaja", "L'Aurora treballa", "Aurora works", "Aurora lavora", "Aurora arbeitet", "Aurora travaille")} className="block" />
          <em className="font-serif italic">
            <WordReveal plain as="span" text={tr(lang, "mientras duermes.", "mentre dorms.", "while you sleep.", "mentre dormi.", "während du schläfst.", "pendant que tu dors.")} delay={0.18} />
          </em>
        </h2>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-12">
          {/* columna: qué es */}
          <div>
            <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-ash">
              {tr(lang,
                "Tu web no es un folleto: es una empleada. Contesta a tus clientes, propone citas y resuelve dudas en castellano, catalán o inglés — a las 11 de la noche o un domingo. Tú duermes; ella factura.",
                "La teva web no és un fulletó: és una empleada. Contesta els teus clients, proposa cites i resol dubtes en castellà, català o anglès — a les 11 de la nit o un diumenge. Tu dorms; ella factura.",
                "Your website isn't a leaflet: it's an employee. It answers your customers, suggests appointments and solves doubts in Spanish, Catalan or English — at 11pm or on a Sunday. You sleep; it invoices.",
                "Il tuo sito non è un volantino: è una dipendente. Risponde ai tuoi clienti, propone appuntamenti e risolve dubbi in spagnolo, catalano o inglese — alle 23 o di domenica. Tu dormi; lei fattura.",
                "Deine Website ist kein Prospekt: Sie ist eine Angestellte. Sie beantwortet deine Kunden, schlägt Termine vor und löst Fragen auf Spanisch, Katalanisch oder Englisch — um 23 Uhr oder an einem Sonntag. Du schläfst; sie fakturiert.",
                "Ton site n'est pas un dépliant : c'est une employée. Elle répond à tes clients, propose des rendez-vous et résout les doutes en espagnol, catalan ou anglais — à 23 h ou un dimanche. Tu dors ; elle facture.")}
            </p>
            {/* ── Solo cifras que se pueden comprobar ──
              v3.12 (petición de Gerard): fuera el «70%» — era una cifra de
              catálogo, no medida. Lo que queda es real y verificable:
              el servidor existe de noche → 24/7; la web habla seis idiomas → 6;
              y esta misma web pasó el medidor público de Google con tres
              100 (accesibilidad, prácticas recomendadas y SEO; es lo que
              también se enseña en /test). */}
            {/* v3.33 (Gerard): fuera tecnicismos — los mismos hechos,
               dichos como se le cuentan a un vecino. */}
            <ul className="mb-10 mt-14 space-y-5 border-t border-nink/18 pt-8">
              {[
                tr(lang,
                  "Despierta siempre: domingos, festivos y madrugadas.",
                  "Desperta sempre: diumenges, festius i matinades.",
                  "Always awake: Sundays, holidays and the middle of the night.",
                  "Sempre sveglia: domeniche, festivi e nel cuore della notte.",
                  "Immer wach: sonntags, feiertags und mitten in der Nacht.",
                  "Toujours éveillée : dimanches, jours fériés et en pleine nuit."),
                tr(lang,
                  "Habla los idiomas de tu clientela: los 6 de esta web.",
                  "Parla els idiomes de la teva clientela: els 6 d'aquesta web.",
                  "Speaks your customers' languages: the 6 of this website.",
                  "Parla le lingue dei tuoi clienti: le 6 di questo sito.",
                  "Spricht die Sprachen deiner Kundschaft: die 6 dieser Website.",
                  "Parle les langues de ta clientèle : les 6 de ce site."),
              ].map((t, i) => (
                <li key={i} className="font-mono text-[13.5px] leading-relaxed text-ash md:text-[13.5px]">— {t}</li>
              ))}
              <li className="border-t border-nink/18 pt-5 font-mono text-[13.5px] leading-relaxed text-ash md:text-[13.5px]">
                — {tr(lang,
                  "Y esta misma web aprueba con la nota máxima en los tres medidores públicos de Google. No me creas: compruébalo gratis con la herramienta de Google, tarda un minuto.",
                  "I aquesta mateixa web aprova amb la nota màxima en els tres mesuradors públics de Google. No m'ho creguis: comprova-ho de franc amb l'eina de Google, triga un minut.",
                  "And this very website scores top marks on Google's three public meters. Don't take my word for it: check it free with Google's own tool, it takes a minute.",
                  "E questo stesso sito passa col voto massimo nei tre misuratori pubblici di Google. Non credere a me: verificalo gratis con lo strumento di Google, ci vuole un minuto.",
                  "Und genau diese Website hat in Googles drei öffentlichen Messungen die Bestnote. Glaub es nicht einfach: prüf es kostenlos mit Googles Werkzeug, dauert eine Minute.",
                  "Et ce site même décroche la note maximale sur les trois mesures publiques de Google. Ne me crois pas : vérifie-le gratuitement avec l'outil de Google, ça prend une minute.")}
              </li>
            </ul>
            {/* v3.33 (Gerard): la guía vive FUERA de la landing — un enlace sutil. */}
            <p className="mb-10">
              <Link href={L("/por-que-web")} className="group lbl text-atlantic transition-colors hover:text-nink">
                {tr(lang,
                  "por qué importa una web así — la guía, sin tecnicismos",
                  "per què importa una web així — la guia, sense tecnicismes",
                  "why a website like this matters — the guide, no jargon",
                  "perché conta un sito così — la guida, senza tecnicismi",
                  "warum so eine Website zählt — der Leitfaden, ohne Fachchinesisch",
                  "pourquoi un site comme ça compte — le guide, sans jargon")}{" "}
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </p>
          </div>

          {/* columna: demo de chat */}
          <Reveal className="relative">
            <div className="relative rounded-2xl border border-nink/24 bg-nink/5 p-5 backdrop-blur-sm md:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-nink/18 pb-3">
                <span className="lbl text-atlantic">{tr(lang, "Aurora · en directo", "Aurora · en directe", "Aurora · live", "Aurora · dal vivo", "Aurora · live", "Aurora · en direct")}</span>
                <span className="flex items-center gap-2 font-mono text-[12.5px] text-ash">
                  <span className="h-1.5 w-1.5 rounded-full bg-atlantic" /> demo
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {CONVO.map((m, i) => (
                  <Reveal key={i} delay={0.12 + i * 0.16} y={14}
                    className={`flex ${m.de === "cliente" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 font-mono text-[13px] leading-relaxed ${
                        m.de === "cliente"
                          ? "rounded-br-sm bg-atlantic/15 text-nink"
                          : "rounded-bl-sm bg-nink/10 text-nink"
                      }`}
                    >
                      {m.de === "aurora" && <span className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-atlantic">Aurora · {m.hora}</span>}
                      {pick6(lang, m.texto)}
                      {m.de === "cliente" && <span className="mt-1 block text-right text-[11px] text-ash">{m.hora}</span>}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <p className="mt-4 font-mono text-[12.5px] leading-relaxed text-ash">
              {tr(lang,
                "Conversación de muestra. La Aurora real habla con tus clientes, con tu tono — y sí, también a las 23:47.",
                "Conversa de mostra. L'Aurora real parla amb els teus clients, amb el teu to — i sí, també a les 23:47.",
                "Sample conversation. The real Aurora talks to your customers, in your tone — and yes, also at 23:47.",
                "Conversazione d'esempio. La vera Aurora parla con i tuoi clienti, con il tuo tono — e sì, anche alle 23:47.",
                "Beispiel-Unterhaltung. Die echte Aurora spricht mit deinen Kunden, in deinem Ton — und ja, auch um 23:47.",
                "Conversation d'exemple. La vraie Aurora parle à tes clients, avec ton ton — et oui, même à 23 h 47.")}
            </p>
          </Reveal>
        </div>

        {/* psicología de la fricción y la disponibilidad */}
        <div className="mt-24 md:mt-32">
          <div className="mb-10 flex items-baseline justify-between gap-6">
            <span className="lbl text-atlantic">{tr(lang, "n.02b — Por qué funciona", "n.02b — Per què funciona", "n.02b — Why it works", "n.02b — Perché funziona", "n.02b — Warum es funktioniert", "n.02b — Pourquoi ça marche")}</span>
          </div>
          <div className="grid grid-cols-12 items-baseline gap-x-4 border-t border-nink/18 py-7">
            <span className="lbl col-span-2 text-ash md:col-span-1">01</span>
            <h3 className="col-span-10 font-sans text-2xl font-medium md:col-span-3 md:text-3xl">{tr(lang, "Fricción", "Fricció", "Friction", "Attrito", "Reibung", "Friction")}</h3>
            <p className="col-span-10 col-start-3 mt-2 max-w-xl font-mono text-[13px] leading-relaxed text-ash md:col-span-8 md:col-start-auto md:mt-0">
              {tr(lang,
                "Cada clic de más cuesta gente. Reservar: dos toques, no cinco formularios. Preguntar: respuesta al momento. Confirmar: sin «ya te escribiré».",
                "Cada clic de més costa gent. Reservar: dos tocs, no cinc formularis. Preguntar: resposta a l'instant. Confirmar: sense «ja t'escriuré».",
                "Every extra click costs people. Booking: two taps, not five forms. Asking: instant answer. Confirming: no «I'll text you later».",
                "Ogni clic in più costa gente. Prenotare: due tocchi, non cinque moduli. Chiedere: risposta subito. Confermare: senza «ti scrivo dopo».",
                "Jeder zusätzliche Klick kostet Leute. Buchen: zwei Tipps, nicht fünf Formulare. Fragen: sofortige Antwort. Bestätigen: ohne «ich schreibe dir später».",
                "Chaque clic en plus coûte des gens. Réserver : deux appuis, pas cinq formulaires. Demander : réponse immédiate. Confirmer : sans « je t'écrirai plus tard ».")}
            </p>
          </div>
          <div className="grid grid-cols-12 items-baseline gap-x-4 border-t border-nink/18 py-7">
            <span className="lbl col-span-2 text-ash md:col-span-1">02</span>
            <h3 className="col-span-10 font-sans text-2xl font-medium md:col-span-3 md:text-3xl">{tr(lang, "Disponibilidad", "Disponibilitat", "Availability", "Disponibilità", "Verfügbarkeit", "Disponibilité")}</h3>
            <p className="col-span-10 col-start-3 mt-2 max-w-xl font-mono text-[13px] leading-relaxed text-ash md:col-span-8 md:col-start-auto md:mt-0">
              {tr(lang,
                "La gente quiere cita cuando le duele — a las 23h —, no cuando tú abres. Un sistema 24/7 convierte las ganas de esa hora en agenda del lunes.",
                "La gent vol cita quan li fa mal — a les 23 h —, no quan tu obres. Un sistema 24/7 converteix les ganes d'aquella hora en agenda del dilluns.",
                "People want an appointment when it hurts — at 11pm — not when you open. A 24/7 system turns that hour's desire into Monday's schedule.",
                "La gente vuole un appuntamento quando le fa male — alle 23 — non quando apri tu. Un sistema 24/7 converte la voglia di quell'ora nell'agenda del lunedì.",
                "Die Leute wollen einen Termin, wenn es wehtut — um 23 Uhr —, nicht wenn du öffnest. Ein 24/7-System verwandelt die Lust dieser Stunde in den Terminkalender vom Montag.",
                "Les gens veulent un rendez-vous quand ça leur démange — à 23 h —, pas quand tu ouvres. Un système 24 h/24 transforme l'envie de cette heure en agenda du lundi.")}
            </p>
          </div>
          <div className="border-t border-nink/18" />
        </div>
      </div>
    </section>
  );
}
