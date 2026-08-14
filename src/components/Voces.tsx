"use client";
import Link from "next/link";
import { Fill, Reveal, WordReveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, pick6 } from "@/lib/i18n";
import StoryDeck from "./StoryDeck";
import InstaPost from "./InstaPost";
import SalaMontaje from "./SalaMontaje";

const PROCESO = [
  { n: "01", t: ["La tendencia", "La tendència", "The trend", "Il trend", "Der Trend", "La tendance"], d: ["Cada semana miro qué sonidos y formatos están tirando para clínicas dentales: urgencias, citas, confianza…", "Cada setmana miro quins sons i formats estan tirant al teu nínxol: clíniques dentals, òptiques, comerç…", "Every week I check which sounds and formats are pulling in your niche: dental clinics, opticians, retail…", "Ogni settimana guardo quali suoni e formati tirano nella tua nicchia: cliniche dentistiche, ottici, commercio…", "Jede Woche schaue ich, welche Sounds und Formate in deiner Nische ziehen: Zahnarztpraxen, Optiker, Handel…", "Chaque semaine je regarde quels sons et formats marchent dans ta niche : cliniques dentaires, opticiens, commerces…"] },
  { n: "02", t: ["El guion", "El guió", "The script", "La sceneggiatura", "Das Skript", "Le script"], d: ["Corto, con tu voz y tu barrio dentro. Nada de plantillas de internauta.", "Curt, amb la teva veu i el teu barri dins. Res de plantilles d'internauta.", "Short, with your voice and your neighbourhood in it. No internet templates.", "Breve, con la tua voce e il tuo quartiere dentro. Niente template da internauta.", "Kurz, mit deiner Stimme und deinem Viertel darin. Keine Internet-Templates.", "Court, avec ta voix et ton quartier dedans. Pas de templates d'internaute."] },
  { n: "03", t: ["La generación", "La generació", "The generation", "La generazione", "Die Generierung", "La génération"], d: ["IA de última generación. Calidad de rodaje — sin rodaje.", "IA d'última generació. Qualitat de rodatge — sense rodatge.", "Latest-generation AI. Shoot quality — without the shoot.", "IA di ultima generazione. Qualità da riprese — senza riprese.", "KI der neuesten Generation. Drehqualität — ohne Dreh.", "IA de dernière génération. Qualité de tournage — sans tournage."] },
  { n: "04", t: ["El montaje", "El muntatge", "The edit", "Il montaggio", "Der Schnitt", "Le montage"], d: ["Texto, marca, subtítulos, ritmo: la capa que separa «un vídeo de IA» de una pieza con tu nombre.", "Text, marca, subtítols, ritme: la capa que separa «un vídeo d'IA» d'una peça amb el teu nom.", "Text, branding, subtitles, rhythm: the layer that separates «an AI video» from a piece with your name on it.", "Testo, marca, sottotitoli, ritmo: lo strato che separa «un video di IA» da un pezzo con il tuo nome.", "Text, Marke, Untertitel, Rhythmus: die Schicht, die «ein KI-Video» von einem Stück mit deinem Namen trennt.", "Texte, marque, sous-titres, rythme : la couche qui sépare « une vidéo IA » d'une pièce à ton nom."] },
  { n: "05", t: ["La entrega", "El lliurament", "The delivery", "La consegna", "Die Übergabe", "La livraison"], d: ["Listo para publicar. O publicado, si llevo yo la cuenta.", "A punt per publicar. O publicat, si porto jo el compte.", "Ready to post. Or posted, if I run the account.", "Pronto da pubblicare. O pubblicato, se gestisco io l'account.", "Fertig zum Posten. Oder gepostet, wenn ich den Account führe.", "Prêt à publier. Ou publié, si je gère le compte."] },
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
          <span className="lbl text-atlantic">{tr(lang, "n.03 — Las voces", "n.03 — Les veus", "n.03 — The voices", "n.03 — Le voci", "n.03 — Die Stimmen", "n.03 — Les voix")}</span>
          <span className="lbl hidden text-ash md:block">{tr(lang, "vídeo para tus redes, cada semana", "vídeo per a les teves xarxes, cada setmana", "video for your socials, every week", "video per i tuoi social, ogni settimana", "Video für deine Kanäle, jede Woche", "vidéo pour tes réseaux, chaque semaine")}</span>
          <span className="lbl hidden text-ash md:block">{tr(lang, "contenido · comunidad · sin cámara de cine", "contingut · comunitat · sense càmera de cinema", "content · community · no cinema camera", "contenuti · community · senza cinepresa", "Content · Community · ohne Kinokamera", "contenu · communauté · sans caméra de cinéma")}</span>
        </div>

        <h2 className="font-sans font-medium text-h2">
          <WordReveal as="span" text={tr(lang, "Tu negocio,", "El teu negoci,", "Your business,", "La tua attività,", "Dein Betrieb,", "Ton commerce,")} className="block" />
          <em className="font-serif italic">
            <WordReveal as="span" text={tr(lang, "hablando cada semana.", "parlant cada setmana.", "talking every week.", "che parla ogni settimana.", "der jede Woche spricht.", "qui parle chaque semaine.")} delay={0.18} />
          </em>
        </h2>

        <Reveal className="mt-10">
          <p className="max-w-xl font-mono text-[13.5px] leading-relaxed text-ash">
            {tr(lang,
              "Miro qué formatos están funcionando para las clínicas dentales y los traigo a tu casa: tu marca, tu tono, tu mensaje. Vídeo generado con IA de última generación y montado como pieza de estudio — sin cámara de cine ni un equipo de seis personas cobrándote el día.",
              "Miro quins formats estan funcionant per a les clíniques dentals i els porto a casa teva: la teva marca, el teu to, el teu missatge. Vídeo generat amb IA d'última generació i muntat com a peça d'estudi — sense càmera de cinema ni un equip de sis persones cobrant-te el dia.",
              "I watch which formats are working for dental clinics and I bring them home: your brand, your tone, your message. Video generated with latest-generation AI and cut like a studio piece — no cinema camera, no six-person crew billing you by the day.",
              "Guardo quali formati funzionano per le cliniche dentistiche e li porto a casa tua: il tuo brand, il tuo tono, il tuo messaggio. Video generato con IA di ultima generazione e montato come un pezzo da studio — senza cinepresa né una troupe di sei persone che ti fattura la giornata.",
              "Ich schaue, welche Formate für Zahnarztpraxen funktionieren, und hole sie zu dir: deine Marke, dein Ton, deine Botschaft. Video, mit KI der neuesten Generation erzeugt und geschnitten wie ein Studiostück — ohne Kinokamera und ohne Sechs-Personen-Team, das dir den Tag berechnet.",
              "Je regarde quels formats fonctionnent pour les cliniques dentaires et je les ramène chez toi : ta marque, ton ton, ton message. Vidéo générée avec une IA de dernière génération et montée comme une pièce de studio — sans caméra de cinéma ni équipe de six personnes qui te facture la journée.")}
          </p>
        </Reveal>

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
              "ninguna visita está garantizada. La consistencia es la estrategia; el viral es un accidente que s'aprofita, no un plan.",
              "cap visita no està garantida. La constància és l'estratègia; el viral és un accident que s'aprofita, no un pla.",
              "no views are guaranteed. Consistency is the strategy; going viral is an accident you take advantage of, not a plan.",
              "nessuna visita è garantita. La costanza è la strategia; il virale è un incidente da sfruttare, non un piano.",
              "keine Aufrufe sind garantiert. Konstanz ist die Strategie; viral zu gehen ist ein Zufall, den man nutzt, kein Plan.",
              "aucune vue n'est garantie. La constance est la stratégie ; le viral est un accident dont on profite, pas un plan.")}
            </p>
            {/* v3.33 (Gerard): la guía vive FUERA de la landing; desde aquí,
                un solo enlace sutil. */}
            <p className="mt-6">
              <Link href={L("/por-que-redes")} className="group lbl text-atlantic transition-colors hover:text-nink">
                {tr(lang,
                  "por qué la constancia le gana a la prisa — la guía, sin humo",
                  "per què la constància guanya la pressa — la guia, sense fum",
                  "why consistency beats hurry — the guide, no smoke",
                  "perché la costanza batte la fretta — la guida, senza fumo",
                  "warum Konstanz die Eile schlägt — der Leitfaden, ohne Nebel",
                  "pourquoi la constance bat la hâte — le guide, sans fumée")}{" "}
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
                "Esta pieza salió del taller esta semana: es IA y lo pone — dentro de la propia publicación — porque la confianza no se pide, se demuestra. Cuando la pieza sea la tuya, saldrá tu marca, tu tono y tu barrio. Nunca una marca ajena.",
                "Aquesta peça va sortir del taller aquesta setmana: és IA i ho posa — dins de la mateixa publicació — perquè la confiança no es demana, es demostra. Quan la peça sigui la teva, hi sortirà la teva marca, el teu to i el teu barri. Mai una marca aliena.",
                "This piece left the studio this week: it's AI and it says so — inside the post itself — because trust is not requested, it's shown. When the piece is yours, it will carry your brand, your tone and your neighbourhood. Never someone else's brand.",
                "Questo pezzo è uscito dallo studio questa settimana: è IA e lo dice — dentro il post stesso — perché la fiducia non si chiede, si dimostra. Quando il pezzo sarà il tuo, ci saranno il tuo brand, il tuo tono e il tuo quartiere. Mai il marchio di un altro.",
                "Dieses Stück ist diese Woche aus dem Studio gekommen: es ist KI und sagt es auch — direkt im Beitrag — weil man Vertrauen nicht erbittet, sondern beweist. Wenn das Stück deins ist, trägt es deine Marke, deinen Ton und dein Viertel. Nie eine fremde Marke.",
                "Cette pièce est sortie de l'atelier cette semaine : c'est de l'IA et c'est écrit — dans la publication même — parce que la confiance ne se demande pas, elle se prouve. Quand la pièce sera la tienne, elle portera ta marque, ton ton et ton quartier. Jamais celle d'un autre.")}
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
            "El objetivo no son vistas. Es una comunidad que convierte: gente que te reconoce, vuelve, y cuando necesita lo tuyo no busca en Google — te escribe.",
            "L'objectiu no són visites. És una comunitat que converteix: gent que et reconeix, torna, i quan necessita allò teu no busca a Google — t'escriu.",
            "The goal isn't views. It's a community that converts: people who recognise you, come back, and when they need what you do they don't search Google — they write to you.",
            "L'obiettivo non sono le visite. È una community che converte: gente che ti riconosce, torna, e quando ha bisogno di ciò che fai non cerca su Google — ti scrive.",
            "Das Ziel sind nicht Aufrufe. Es ist eine Community, die konvertiert: Leute, die dich erkennen, wiederkommen und dir schreiben, wenn sie das brauchen, was du anbietest, statt bei Google zu suchen.",
            "L'objectif, ce ne sont pas les vues. C'est une communauté qui convertit : des gens qui te reconnaissent, reviennent, et quand ils ont besoin de ce que tu fais, ils ne cherchent pas sur Google — ils t'écrivent.")}
          className="mx-auto mt-28 max-w-4xl text-center font-sans font-medium text-h2 md:mt-40"
        />
      </div>
    </section>
  );
}
