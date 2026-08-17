"use client";
import Link from "next/link";
import { Fill, Reveal, WordReveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, pick6 } from "@/lib/i18n";
import StoryDeck from "./StoryDeck";
import InstaPost from "./InstaPost";
import SalaMontaje from "./SalaMontaje";

const PROCESO = [
  {
    n: "01",
    t: ["La tendencia", "La tendència", "The trend", "Il trend", "Der Trend", "La tendance"],
    d: [
      "Cada semana miro qué está funcionando en redes para clínicas dentales: qué tipo de vídeo engancha, qué formato está de moda para urgencias, citas o generar confianza. Y lo adapto a tu clínica — no copio a nadie.",
      "Cada setmana miro què està funcionant a les xarxes per a clíniques dentals: quin tipus de vídeo enganxa, quin format està de moda per a urgències, cites o generar confiança. I ho adapto a la teva clínica — no copio ningú.",
      "Every week I check what's working on social media for dental clinics: which kind of video grabs attention, which format is trending for emergencies, bookings or building trust. And I adapt it to your clinic — I don't copy anyone.",
      "Ogni settimana guardo cosa funziona sui social per le cliniche dentistiche: che tipo di video cattura l'attenzione, che formato va di moda per urgenze, appuntamenti o fiducia. E lo adatto alla tua clinica — non copio nessuno.",
      "Jede Woche schaue ich, was in den sozialen Medien für Zahnarztpraxen funktioniert: welche Art von Video Aufmerksamkeit bekommt, welches Format für Notfälle, Termine oder Vertrauen gerade angesagt ist. Und ich passe es an deine Praxis an — ich kopiere niemanden.",
      "Chaque semaine, je regarde ce qui fonctionne sur les réseaux pour les cliniques dentaires : quel type de vidéo accroche, quel format est à la mode pour les urgences, les rendez-vous ou la confiance. Et je l'adapte à ta clinique — je ne copie personne.",
    ],
  },
  {
    n: "02",
    t: ["El guion", "El guió", "The script", "La sceneggiatura", "Das Skript", "Le script"],
    d: [
      "Escribo lo que se dice en el vídeo: corto, directo y con tu nombre y tu zona dentro. Nada de frases de plantilla que suenan a anuncio genérico — se habla de tu clínica y de tus pacientes.",
      "Escric el que es diu al vídeo: curt, directe i amb el teu nom i la teva zona a dins. Res de frases de plantilla que sonen a anunci genèric — es parla de la teva clínica i dels teus pacients.",
      "I write what's said in the video: short, direct, with your name and your area in it. No template lines that sound like a generic ad — it talks about your clinic and your patients.",
      "Scrivo quello che si dice nel video: breve, diretto, con il tuo nome e la tua zona dentro. Niente frasi da template che suonano come una pubblicità generica — si parla della tua clinica e dei tuoi pazienti.",
      "Ich schreibe, was im Video gesagt wird: kurz, direkt, mit deinem Namen und deiner Gegend darin. Keine Vorlagen-Sätze, die wie eine generische Anzeige klingen — es geht um deine Praxis und deine Patienten.",
      "J'écris ce qui se dit dans la vidéo : court, direct, avec ton nom et ton quartier dedans. Pas de phrases de template qui sonnent comme une pub générique — on parle de ta clinique et de tes patients.",
    ],
  },
  {
    n: "03",
    t: ["La generación", "La generació", "The generation", "La generazione", "Die Generierung", "La génération"],
    d: [
      "El vídeo se genera con IA de última generación: se ve como un anuncio de verdad, pero sin cámara, sin actores y sin un equipo de rodaje cobrándote el día.",
      "El vídeo es genera amb IA d'última generació: es veu com un anunci de veritat, però sense càmera, sense actors i sense un equip de rodatge cobrant-te el dia.",
      "The video is generated with state-of-the-art AI: it looks like a real ad, but without a camera, without actors and without a filming crew billing you for the day.",
      "Il video è generato con IA di ultima generazione: sembra una vera pubblicità, ma senza macchina da presa, senza attori e senza una troupe che ti fattura la giornata.",
      "Das Video wird mit modernster KI erzeugt: Es sieht aus wie eine echte Anzeige, aber ohne Kamera, ohne Schauspieler und ohne Filmteam, das dir den Tag berechnet.",
      "La vidéo est générée avec une IA de dernière génération : elle ressemble à une vraie pub, mais sans caméra, sans acteurs et sans équipe de tournage qui te facture la journée.",
    ],
  },
  {
    n: "04",
    t: ["El montaje", "El muntatge", "The edit", "Il montaggio", "Der Schnitt", "Le montage"],
    d: [
      "Lo monto como una pieza de estudio: tu nombre, tu marca, subtítulos y ritmo. Esa es la diferencia entre un vídeo que parece de IA y uno que parece hecho para ti.",
      "El munto com una peça d'estudi: el teu nom, la teva marca, subtítols i ritme. Aquesta és la diferència entre un vídeo que sembla d'IA i un que sembla fet per a tu.",
      "I edit it like a studio piece: your name, your brand, subtitles and rhythm. That's the difference between a video that looks AI-made and one that looks made for you.",
      "Lo monto come un pezzo da studio: il tuo nome, il tuo brand, sottotitoli e ritmo. Questa è la differenza tra un video che sembra fatto dall'IA e uno che sembra fatto per te.",
      "Ich schneide es wie ein Studiostück: dein Name, deine Marke, Untertitel und Rhythmus. Das ist der Unterschied zwischen einem Video, das nach KI aussieht, und einem, das nach dir aussieht.",
      "Je le monte comme une pièce de studio : ton nom, ta marque, sous-titres et rythme. C'est la différence entre une vidéo qui semble faite par l'IA et une qui semble faite pour toi.",
    ],
  },
  {
    n: "05",
    t: ["La entrega", "El lliurament", "The delivery", "La consegna", "Die Übergabe", "La livraison"],
    d: [
      "Te lo dejo listo para publicar. Y si quieres, lo publico yo: programado en tus redes, a la hora en que tus pacientes están mirando el móvil.",
      "Te'l deixo a punt per publicar. I si vols, el publico jo: programat a les teves xarxes, a l'hora en què els teus pacients miren el mòbil.",
      "I leave it ready to post. And if you want, I post it myself: scheduled on your socials, at the time your patients are looking at their phones.",
      "Te lo lascio pronto da pubblicare. E se vuoi, lo pubblico io: programmato sui tuoi social, all'ora in cui i tuoi pazienti guardano il telefono.",
      "Ich hinterlasse es fertig zum Posten. Und wenn du willst, poste ich es selbst: geplant auf deinen Kanälen, zu der Zeit, zu der deine Patienten aufs Handy schauen.",
      "Je te le laisse prêt à publier. Et si tu veux, je le publie moi-même : programmé sur tes réseaux, à l'heure où tes patients regardent leur téléphone.",
    ],
  },
] as const;

const TIPOS = [
  { n: "01", t: ["Tendencia", "Tendència", "Trend", "Trend", "Trend", "Tendance"], d: ["El formato que funciona ESTA semana, con tu negocio dentro antes de que muera.", "El format que funciona AQUESTA setmana, amb el teu negoci dins abans que s'esgoti.", "The format that works THIS week, with your business inside before it dies.", "Il formato che funziona QUESTA settimana, con la tua attività dentro prima che muoia.", "Das Format, das DIESE Woche funktioniert, mit deinem Betrieb darin, bevor es stirbt.", "Le format qui marche CETTE semaine, avec ton commerce dedans avant qu'il ne meure."] },
  { n: "02", t: ["Cliente real", "Client real", "Real customer", "Cliente reale", "Echter Kunde", "Client réel"], d: ["Pinta de cliente real contándolo. Es lo que más convierte, con diferencia.", "Pinta de client real explicant-ho. És allò que més converteix, amb diferència.", "It looks like a real customer telling it. It is what converts most, by far.", "Sembra un cliente vero che lo racconta. È ciò che converte di più, di gran lunga.", "Sieht aus wie ein echter Kunde, der es erzählt. Konvertiert am stärksten, mit Abstand.", "Ça ressemble à un vrai client qui le raconte. C'est ce qui convertit le plus, et de loin."] },
  { n: "03", t: ["Podcast / dual", "Podcast / dual", "Podcast / dual", "Podcast / dual", "Podcast / dual", "Podcast / dual"], d: ["Una conversación con tu nombre. Autoridad sin estudio.", "Una conversa amb el teu nom. Autoritat sense estudi.", "A conversation with your name on it. Authority without a recording studio.", "Una conversazione con il tuo nome. Autorità senza studio.", "Ein Gespräch mit deinem Namen. Autorität ohne Tonstudio.", "Une conversation à ton nom. De l'autorité sans studio."] },
] as const;

export default function Voces() {
  const lang = useLang();
  const ca = lang === "ca";
  const L = useLocalized();
  return (
    <section id="voces" className="night-fallback relative overflow-clip bg-night text-nink">
      <div className="relative z-10 px-6 py-24 md:px-12 md:py-40">
        <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-nink/18 pb-6 md:mb-20">
          <span className="lbl text-atlantic">{tr(lang, "n.03 — Vídeo para tus redes, cada semana", "n.03 — Vídeo per a les teves xarxes, cada setmana", "n.03 — Video for your socials, every week", "n.03 — Video per i tuoi social, ogni settimana", "n.03 — Video für deine Kanäle, jede Woche", "n.03 — Vidéo pour tes réseaux, chaque semaine")}</span>
          <span className="lbl hidden text-ash md:block">{tr(lang, "vídeo para tus redes, cada semana", "vídeo per a les teves xarxes, cada setmana", "video for your socials, every week", "video per i tuoi social, ogni settimana", "Video für deine Kanäle, jede Woche", "vidéo pour tes réseaux, chaque semaine")}</span>
          <span className="lbl hidden text-ash md:block">{tr(lang, "contenido · comunidad · sin cámara de cine", "contingut · comunitat · sense càmera de cinema", "content · community · no cinema camera", "contenuti · community · senza cinepresa", "Content · Community · ohne Kinokamera", "contenu · communauté · sans caméra de cinéma")}</span>
        </div>

        <h2 className="font-sans font-medium text-h2">
          <WordReveal as="span" text={tr(lang, "Tu negocio,", "El teu negoci,", "Your business,", "La tua attività,", "Dein Betrieb,", "Ton commerce,")} className="block" />
          <em className="font-serif italic">
            <WordReveal as="span" text={tr(lang, "hablando cada semana.", "parlant cada setmana.", "talking every week.", "che parla ogni settimana.", "der jede Woche spricht.", "qui parle chaque semaine.")} delay={0.18} />
          </em>
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-16">
          {/* proceso */}
          <div>
            <span className="lbl text-ash">{tr(lang, "el proceso · cada semana", "el procés · cada setmana", "the process · every week", "il processo · ogni settimana", "der Prozess · jede Woche", "le processus · chaque semaine")}</span>
            <div className="mt-6">
              {PROCESO.map((p) => (
                <div key={p.n} className="grid grid-cols-12 items-baseline gap-x-4 border-t border-nink/18 py-5 last:border-b">
                  <span className="lbl col-span-2 text-atlantic md:col-span-1">{p.n}</span>
                  <h3 className="col-span-10 font-sans text-lg font-medium md:col-span-4">{pick6(lang, p.t)}</h3>
                  <p className="col-span-10 col-start-3 mt-1.5 font-mono text-[13px] leading-relaxed text-ash md:col-span-7 md:col-start-auto md:mt-0">
                    {pick6(lang, p.d)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* figura + honestidad */}
          <Reveal delay={0.1}>
            <StoryDeck />
            <p className="mt-8 border-l border-nink/24 pl-5 font-mono text-[13px] leading-relaxed text-ash">
              <span className="text-atlantic">{tr(lang, "Nota honesta:", "Nota honesta:", "Honest note:", "Nota onesta:", "Ehrliche Anmerkung:", "Note honnête :")}</span> {tr(lang,
              "ningún vídeo garantiza hacerse viral. Lo que funciona es la constancia: salir cada semana para que te reconozcan, y que cuando necesiten dentista te recuerden a ti. El viral, si llega, es un extra — no un plan.",
              "cap vídeo garanteix fer-se viral. El que funciona és la constància: sortir cada setmana perquè et reconeguin, i que quan necessitin dentista et recordin a tu. El viral, si arriba, és un extra — no un pla.",
              "no video guarantees going viral. What works is consistency: showing up every week so people recognise you, and when they need a dentist they remember you. Going viral, if it happens, is a bonus — not a plan.",
              "nessun video garantisce di diventare virale. Quello che funziona è la costanza: uscire ogni settimana perché ti riconoscano, e quando serve un dentista si ricordino di te. Il virale, se arriva, è un extra — non un piano.",
              "kein Video garantiert viral zu gehen. Was funktioniert, ist Beständigkeit: jede Woche präsent zu sein, damit man dich erkennt — und wenn jemand einen Zahnarzt braucht, an dich denkt. Viral zu gehen, wenn es passiert, ist ein Bonus — kein Plan.",
              "aucune vidéo ne garantit de devenir virale. Ce qui marche, c'est la constance : sortir chaque semaine pour qu'on te reconnaisse, et quand on a besoin d'un dentiste, qu'on pense à toi. Le viral, s'il vient, c'est un bonus — pas un plan.")}
            </p>
            {/* v3.33 (Gerard): la guía vive FUERA de la landing; desde aquí,
                un solo enlace sutil. */}
            <p className="mt-6">
              <Link href={L("/por-que-redes")} className="group lbl text-atlantic transition-colors hover:text-nink">
                {tr(lang,
                  "por qué la constancia funciona mejor que la prisa — la guía, sin humo",
                  "per què la constància funciona millor que la pressa — la guia, sense fum",
                  "why consistency works better than rushing — the guide, no smoke",
                  "perché la costanza funziona meglio della fretta — la guida, senza fumo",
                  "warum Beständigkeit besser funktioniert als Eile — der Leitfaden, ohne Nebel",
                  "pourquoi la constance fonctionne mieux que la hâte — le guide, sans fumée")}{" "}
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </p>
          </Reveal>
        </div>

        {/* tipos de pieza */}
        <div className="mt-24 md:mt-32">
          <div className="mb-10 flex items-baseline justify-between gap-6">
            <span className="lbl text-atlantic">{tr(lang, "tres tipos de pieza", "tres tipus de peça", "three types of piece", "tre tipi di pezzo", "drei Arten von Stücken", "trois types de pièces")}</span>
            <a href="#trato" className="group lbl hidden text-ash transition-colors hover:text-nink md:block">
              {tr(lang, "entra en los combos B y C", "entra als combos B i C", "see combos B and C", "vedi i combo B e C", "zu den Combos B und C", "voir les combos B et C")} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </div>
          {TIPOS.map((v) => (
            <div key={v.n} className="grid grid-cols-12 items-baseline gap-x-4 border-t border-nink/18 py-7 last:border-b">
              <span className="lbl col-span-2 text-ash md:col-span-1">{v.n}</span>
              <h3 className="col-span-10 font-sans text-2xl font-medium md:col-span-3 md:text-3xl">{pick6(lang, v.t)}</h3>
              <p className="col-span-10 col-start-3 mt-2 max-w-xl font-mono text-[13px] leading-relaxed text-ash md:col-span-8 md:col-start-auto md:mt-0">
                {pick6(lang, v.d)}
              </p>
            </div>
          ))}
        </div>

        {/* demo etiquetada — formato UGC, prueba real en vez de promesa */}
        <div className="mt-24 grid items-center gap-14 md:mt-32 md:grid-cols-2 md:gap-16">
          <Reveal>
            <span className="lbl text-atlantic">{tr(lang, "demo real · estilo cliente real", "demo real · estil client real", "real demo · real-customer style", "demo reale · stile cliente reale", "echte Demo · Echter-Kunde-Stil", "démo réelle · style client réel")}</span>
            <h3 className="mt-5 font-sans text-2xl font-medium leading-snug md:text-3xl">
              {tr(lang, "Lo ves, lo etiquetamos, lo firmamos.", "Ho veus, ho etiquetem, ho signem.", "You see it, we label it, we sign it.", "Lo vedi, lo etichettiamo, lo firmiamo.", "Du siehst es, wir kennzeichnen es, wir signieren es.", "Tu le vois, on l'étiquette, on le signe.")}
            </h3>
            <p className="mt-5 max-w-md font-mono text-[13px] leading-relaxed text-ash">
              {tr(lang,
                "Esta pieza es una muestra que hicimos para una óptica, para sus redes sociales: es IA y lo pone — dentro de la propia publicación — porque la confianza no se pide, se demuestra. Cuando la pieza sea la tuya, saldrá tu marca, tu tono y tu barrio. Nunca una marca ajena.", "Aquesta peça és una mostra que vam fer per a una òptica, per a les seves xarxes: és IA i ho posa — dins de la mateixa publicació — perquè la confiança no es demana, es demostra. Quan la peça sigui la teva, hi sortirà la teva marca, el teu to i el teu barri. Mai una marca aliena.", "This piece is a sample we made for an optician's, for their social media: it's AI and it says so — inside the post itself — because trust is not requested, it's shown. When the piece is yours, it will carry your brand, your tone and your neighbourhood. Never someone else's brand.", "Questo pezzo è una dimostrazione che abbiamo fatto per un'ottica, per i suoi social: è IA e lo dice — dentro il post stesso — perché la fiducia non si chiede, si dimostra. Quando il pezzo sarà il tuo, ci saranno il tuo brand, il tuo tono e il tuo quartiere. Mai il marchio di un altro.", "Dieses Stück ist ein Muster, das wir für einen Optiker gemacht haben, für seine sozialen Kanäle: Es ist KI und sagt es auch — direkt im Beitrag — weil man Vertrauen nicht erbittet, sondern beweist. Wenn das Stück deins ist, trägt es deine Marke, deinen Ton und dein Viertel. Nie eine fremde Marke.", "Cette pièce est un échantillon que nous avons fait pour un opticien, pour ses réseaux sociaux : c'est de l'IA et c'est écrit — dans la publication même — parce que la confiance ne se demande pas, elle se prouve. Quand la pièce sera la tienne, elle portera ta marque, ton ton et ton quartier. Jamais celle d'un autre.")}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <InstaPost />
          </Reveal>
        </div>

        {/* la sala de montaje: el lote de metraje del 31 jul (v3.16) */}
        <SalaMontaje />

        <Fill
          text={tr(lang,
            "El objetivo no son vistas. Es la fidelización: que te reconozcan, que vuelvan, y que cuando necesiten su próxima cita no busquen en Google — te escriban.", "L'objectiu no són visites. És la fidelització: que et reconeguin, que tornin, i que quan necessitin la propera cita no busquin a Google — t'escriguin.", "The goal isn't views. It's loyalty: people who recognise you, come back, and when they need their next appointment they don't search Google — they write to you.", "L'obiettivo non sono le visite. È la fidelizzazione: che ti riconoscano, tornino, e quando hanno bisogno del prossimo appuntamento non cerchino su Google — ti scrivano.", "Das Ziel sind nicht Aufrufe. Es ist Bindung: dass man dich erkennt, wiederkommt und dir schreibt, wenn der nächste Termin ansteht, statt bei Google zu suchen.", "L'objectif, ce ne sont pas les vues. C'est la fidélisation : qu'on te reconnaisse, qu'on revienne, et que pour le prochain rendez-vous on ne cherche pas sur Google — on t'écrive.")}
          className="mx-auto mt-28 max-w-4xl text-center font-sans font-medium text-h2 md:mt-40"
        />
      </div>
    </section>
  );
}
