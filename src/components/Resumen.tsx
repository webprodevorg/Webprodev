"use client";
// ══ Resumen — el atajo de la portada (v3.95, orden de Gerard 29-08) ═══════
//   · La portada no estaba gorda: le faltaba un acceso rápido. 3.107 palabras
//     visibles y el precio apareciendo en la sección 5. Esto son 4 frases y los
//     anclajes, con los mismos números que el resto del sitio (mismas fuentes).
//   · Regla de la casa: nada que no esté dicho abajo con fuente y fecha. Aquí no
//     se añade ninguna promesa; se ordena la que ya existe.
import Link from "next/link";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Resumen() {
  const lang = useLang();
  const items = [
    {
      k: tr(lang, "qué hacemos", "què fem", "what we do", "cosa facciamo", "was wir tun", "ce qu'on fait"),
      v: tr(lang,
        "Una web para clínicas dentales que contesta a las 23:47, se reserva con un dedo y aparece en su ciudad.",
        "Un web per a clíniques dentals que contesta a les 23:47, es reserva amb un dit i apareix a la seva ciutat.",
        "A website for dental clinics that answers at 11:47pm, books with one finger and shows up in its own town.",
        "Un sito per cliniche dentali che risponde alle 23:47, si prenota con un dito e compare nella sua città.",
        "Eine Website für Zahnarztpraxen, die um 23:47 Uhr antwortet, mit einem Finger bucht und in der eigenen Stadt gefunden wird.",
        "Un site pour cliniques dentaires qui répond à 23 h 47, se réserve d'un doigt et apparaît dans sa ville."),
    },
    {
      k: tr(lang, "cuánto", "quant", "how much", "quanto", "preis", "le prix"),
      v: tr(lang,
        "1.200 € pago único, cerrado por escrito y tuyo para siempre. O 400 € + 100 €/mes. Programa Fundador: 790 € (3 plazas).",
        "1.200 € pagament únic, tancat per escrit i teu per sempre. O 400 € + 100 €/mes. Programa Fundador: 790 € (3 places).",
        "€1,200 one-off, fixed in writing and yours forever. Or €400 + €100/month. Founder Program: €790 (3 spots).",
        "1.200 € una tantum, chiusi per iscritto e tuoi per sempre. Oppure 400 € + 100 €/mese. Programma Fondatore: 790 € (3 posti).",
        "1.200 € einmalig, schriftlich fixiert und für immer dein. Oder 400 € + 100 €/Monat. Gründerprogramm: 790 € (3 Plätze).",
        "1 200 € en une fois, fixé par écrit et à toi pour toujours. Ou 400 € + 100 €/mois. Programme Fondateur : 790 € (3 places)."),
    },
    {
      k: tr(lang, "cuándo", "quan", "when", "quando", "termin", "le délai"),
      v: tr(lang,
        "Entrega en 7 días laborables. La garantía se mide a las tres semanas.",
        "Lliurament en 7 dies hàbils. La garantia es mesura a les tres setmanes.",
        "Delivered in 7 working days. The guarantee is measured at three weeks.",
        "Consegna in 7 giorni lavorativi. La garanzia si misura alle tre settimane.",
        "Lieferung in 7 Werktagen. Die Garantie wird nach drei Wochen gemessen.",
        "Livraison en 7 jours ouvrés. La garantie se mesure à trois semaines."),
    },
    {
      k: tr(lang, "si sale mal", "si surt malament", "if it goes wrong", "se va male", "wenn's schiefgeht", "si ça rate"),
      v: tr(lang,
        "90/100 en móvil con la herramienta pública de Google, o no la pagas.",
        "90/100 al mòbil amb l'eina pública de Google, o no la pagues.",
        "90/100 on mobile with Google's public tool, or you don't pay for it.",
        "90/100 su mobile con lo strumento pubblico di Google, o non lo paghi.",
        "90/100 mobil mit Googles öffentlichem Tool — oder du zahlst nicht.",
        "90/100 sur mobile avec l'outil public de Google, sinon tu ne paies pas."),
    },
  ];
  const links: [string, string][] = [
    [tr(lang, "los precios", "els preus", "the prices", "i prezzi", "Preise", "les prix"), "#trato"],
    [tr(lang, "Aurora, la asistente", "l'Aurora, l'assistent", "Aurora, the assistant", "Aurora, l'assistente", "Aurora, die Assistentin", "Aurora, l'assistante"), "#motor"],
    [tr(lang, "el nicho, con datos", "el nínxol, amb dades", "the niche, with data", "il settore, coi dati", "die Nische, mit Daten", "la niche, avec les données"), "#dental"],
    [tr(lang, "las 15 preguntas", "les 15 preguntes", "the 15 questions", "le 15 domande", "die 15 Fragen", "les 15 questions"), "#faq"],
    [tr(lang, "herramientas gratis", "eines gratuïtes", "free tools", "strumenti gratuiti", "kostenlose Tools", "outils gratuits"), "#herramientas"],
  ];
  return (
    <section id="resumen" className="border-t border-ink/18 px-6 py-14 md:px-12 md:py-16 dark:border-nink/15">
      <div className="mb-9 flex items-baseline justify-between gap-6">
        <span className="lbl text-ochre">
          {tr(lang, "en 20 segundos — lo esencial, por escrito", "en 20 segons — l'essencial, per escrit",
            "in 20 seconds — the essentials, in writing", "in 20 secondi — l'essenziale, per iscritto",
            "in 20 Sekunden — das Wesentliche, schwarz auf weiß", "en 20 secondes — l'essentiel, par écrit")}
        </span>
        <span className="lbl hidden text-mute md:block">
          {tr(lang, "lo que un cliente necesita antes de seguir leyendo", "el que un client necessita abans de seguir llegint",
            "what a client needs before reading on", "quello che un cliente deve sapere prima di leggere",
            "was ein Kunde wissen muss, bevor er weiterliest", "ce qu'un client doit savoir avant de lire la suite")}
        </span>
      </div>
      <dl className="grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={i}>
            <dt className="lbl text-mute">{it.k}</dt>
            <dd className="mt-2 font-sans text-[16.5px] font-medium leading-snug">{it.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-[13px] leading-relaxed text-mute">
        <span>{tr(lang, "Y debajo, con fuentes y fechas:", "I a sota, amb fonts i dates:", "And below, with sources and dates:",
          "E qui sotto, con fonti e date:", "Und darunter, mit Quellen und Datum:", "Et en dessous, avec les sources et les dates :")}</span>
        {links.map(([t, href]) => (
          <Link key={href} href={href} className="lbl text-ochre transition-colors hover:text-ink dark:hover:text-paper">
            {t} ↘
          </Link>
        ))}
      </p>
    </section>
  );
}
