"use client";
import { Reveal, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, pick6 } from "@/lib/i18n";

const COSTES = [
  {
    n: "01",
    t: ["La llamada perdida", "La trucada perduda", "The missed call", "La chiamata persa", "Der verpasste Anruf", "L’appel manqué"],
    pasa: ["No contestas.", "No contestes.", "You don’t answer.", "Non rispondi.", "Du gehst nicht ran.", "Tu ne réponds pas."],
    cuesta: ["Ese paciente con dolor ya estaba llamando al siguiente de Google.", "Aquell pacient amb dolor ja estava trucant al següent de Google.", "That patient in pain was already calling the next name on Google.", "Quel paziente col dolore stava già chiamando il prossimo su Google.", "Dieser Patient mit Schmerzen rief schon den Nächsten bei Google an.", "Ce patient qui souffrait appelait déjà le suivant sur Google."],
  },
  {
    n: "02",
    t: ["Las noches en el correo", "Les nits al correu", "Nights in the inbox", "Le notti sulla mail", "Nächte im Postfach", "Les nuits sur la boîte mail"],
    pasa: ["Respondes a las 23h lo que preguntaron a las 18h.", "Respons a les 23 h allò que han preguntat a les 18 h.", "At 11pm you answer what they asked at 6pm.", "Alle 23 rispondi a ciò che ti hanno chiesto alle 18.", "Um 23 Uhr beantwortest du, was um 18 Uhr gefragt wurde.", "À 23 h tu réponds à ce qu’on a demandé à 18 h."],
    cuesta: ["Tu descanso. Y el foco de mañana.", "El teu descans. I el focus de demà.", "Your rest. And tomorrow’s focus.", "Il tuo riposo. E la lucidità di domani.", "Deine Ruhe. Und dein Fokus von morgen.", "Ton repos. Et ta lucidité de demain."],
  },
  {
    n: "03",
    t: ["Invisible en Google", "Invisible a Google", "Invisible on Google", "Invisibile su Google", "Unsichtbar bei Google", "Invisible sur Google"],
    pasa: ["Te encuentran solo los que ya te conocen.", "Et troben només els qui ja et coneixen.", "Only people who already know you find you.", "Ti trova solo chi ti conosce già.", "Gefunden wirst du nur von denen, die dich schon kennen.", "Seuls ceux qui te connaissent déjà te trouvent."],
    cuesta: ["Los demás buscan dentista en Google y no te encuentran.", "La resta busca dentista a Google i no et troba.", "Everyone else searches for a dentist on Google and doesn't find you.", "Gli altri cercano dentista su Google e non ti trovano.", "Alle anderen suchen bei Google nach einem Zahnarzt und finden dich nicht.", "Les autres cherchent un dentiste sur Google et ne te trouvent pas."],
  },
] as const;

export default function Coste() {
  const lang = useLang();
  const ca = lang === "ca";
  return (
    <section id="coste" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.01 — El coste real", "n.01 — El cost real", "n.01 — The real cost", "n.01 — Il costo reale", "n.01 — Die wahren Kosten", "n.01 — Le vrai coût")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang,
          "el precio que ya pagas por no tener sistema",
          "el preu que ja pagues per no tenir sistema",
          "the price you already pay for having no system",
          "il prezzo che già paghi per non avere un sistema",
          "der Preis, den du schon zahlst, weil du kein System hast",
          "le prix que tu paies déjà faute de système")}</span>
      </div>

      <h2 className="font-sans font-medium text-h2">
        <WordReveal as="span" text={tr(lang, "El teléfono suena", "El telèfon sona", "The phone rings", "Il telefono squilla", "Das Telefon klingelt", "Le téléphone sonne")} className="block" />
        <em className="font-serif italic">
          <WordReveal as="span" text={tr(lang, "en el peor momento.", "en el pitjor moment.", "at the worst moment.", "nel momento peggiore.", "im schlechtesten Moment.", "au pire moment.")} delay={0.18} />
        </em>
      </h2>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Estás con un paciente y suena el móvil. Si lo coges, el de la butaca se siente segundo. Si no lo coges, el que llama con dolor cuelga y llama al siguiente de Google. Acabas haciendo las dos cosas a medias — y pagando las dos.",
              "Ets amb un pacient i sona el mòbil. Si l'agafes, el de la butaca se sent segon. Si no l'agafes, el que truca amb dolor penja i truca al següent de Google. Acabes fent les dues coses a mitges — i pagant-les totes dues.",
              "You’re with a patient and your phone rings. Pick it up and the one in the chair feels second-best. Don’t, and the caller in pain hangs up and phones the next name on Google. You end up doing both halfway — and paying for both.",
              "Sei con un paziente e squilla il cellulare. Se rispondi, quello sulla poltrona si sente di seconda scelta. Se non rispondi, chi chiama col dolore riattacca e chiama il prossimo su Google. Finisci per fare entrambe le cose a metà — e per pagarle tutte e due.",
              "Du bist bei einem Patienten und dein Handy klingelt. Gehst du ran, fühlt sich der im Behandlungsstuhl wie zweite Wahl. Gehst du nicht ran, legt der Anrufer mit Schmerzen auf und ruft den Nächsten bei Google an. Am Ende machst du beides nur halb — und zahlst beides.",
              "Tu es avec un patient et ton portable sonne. Si tu décroches, celui du fauteuil se sent second. Si tu ne décroches pas, l'appelant qui souffre raccroche et appelle le suivant sur Google. Tu finis par faire les deux à moitié — et à les payer toutes les deux.")}
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="font-serif italic text-2xl leading-snug text-ink md:text-3xl">
            {tr(lang,
              "«Un negocio que depende al cien por cien de tu tiempo no es un negocio. Es un autoempleo con pasos extra.»",
              "«Un negoci que depèn al cent per cent del teu temps no és un negoci. És autoocupació amb passes extres.»",
              "«A business that depends one hundred percent on your time isn’t a business. It’s self-employment with extra steps.»",
              "«Un’attività che dipende al cento per cento dal tuo tempo non è un’attività. È un autoimpiego con giri extra.»",
              "«Ein Betrieb, der zu hundert Prozent von deiner Zeit abhängt, ist kein Betrieb. Er ist Selbstständigkeit mit Umwegen.»",
              "«Une activité qui dépend à cent pour cent de ton temps n’est pas une activité. C’est de l’auto-emploi avec des étapes en plus.»")}
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-0">
        {COSTES.map((c, i) => (
          <Reveal
            key={c.n}
            delay={i * 0.08}
            className="md:border-l md:border-ink/18 md:px-8 md:first:border-l-0 md:first:pl-0"
          >
            <span className="font-serif italic text-4xl text-gold md:text-5xl">{c.n}</span>
            <h3 className="mt-5 font-sans text-xl font-medium text-ink">{pick6(lang, c.t)}</h3>
            <dl className="mt-4 space-y-2 font-mono text-[13px] leading-relaxed">
              <div>
                <dt className="lbl text-mute">{tr(lang, "lo que pasa", "què passa", "what happens", "cosa succede", "was passiert", "ce qui se passe")}</dt>
                <dd className="text-ink">{pick6(lang, c.pasa)}</dd>
              </div>
              <div>
                <dt className="lbl text-mute">{tr(lang, "lo que cuesta", "quant costa", "what it costs", "quanto costa", "was es kostet", "ce que ça coûte")}</dt>
                <dd className="text-ochre">{pick6(lang, c.cuesta)}</dd>
              </div>
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
