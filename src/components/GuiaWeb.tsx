"use client";

/* Guía 02 — «la web, sin tecnicismos» (v3.33, pedida por Gerard).
   Por qué una web tiene que ser segura, rápida y cómoda; qué es la IA
   sin humo; y cómo se consigue que Google te enseñe. Las únicas pruebas
   citadas son las ya medidas (la nota pública de esta web, con el
   medidor de Google enlazado para comprobarlo). */

import { GuiaHero, GuiaCap, GuiaCTA } from "./guia-ui";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, type Tup6 } from "@/lib/i18n";

const KICKER: Tup6 = [
  "guía 02 — la web, sin tecnicismos",
  "guia 02 — la web, sense tecnicismes",
  "guide 02 — websites, no jargon",
  "guida 02 — il sito, senza tecnicismi",
  "Leitfaden 02 — Websites ohne Fachchinesisch",
  "guide 02 — le site, sans jargon",
];

const TITLE: Tup6 = [
  "Una web buena no se nota. Una mala espanta.",
  "Una web bona no es nota. Una de dolenta espanta.",
  "A good website goes unnoticed. A bad one scares people off.",
  "Un sito buono non si nota. Uno cattivo spaventa.",
  "Eine gute Website fällt nicht auf. Eine schlechte verscheucht.",
  "Un bon site ne se remarque pas. Un mauvais fait fuir.",
];

const STAND: Tup6 = [
  "Por qué importa que sea segura, rápida y cómoda de usar, qué es eso de la IA (sin humo) y cómo consigues que Google te enseñe. Explicado como se lo contaría a un vecino.",
  "Per què importa que sigui segura, ràpida i còmoda de fer servir, què és això de la IA (sense fum) i com aconsegueixes que Google t'ensemi. Explicat com se li contaria a un veí.",
  "Why safe, fast and comfortable matters, what this «AI» thing actually is (no smoke) and how you get Google to show you. Explained like I'd tell a neighbour.",
  "Perché contano sicurezza, velocità e comodità, cos'è davvero questa «IA» (senza fumo) e come fai a farti mostrare da Google. Spiegato come lo racconterei a un vicino.",
  "Warum Sicherheit, Tempo und Bequemlichkeit zählen, was diese «KI» wirklich ist (ohne Nebel) und wie du Google dazu bringst, dich zu zeigen. Erklärt wie für einen Nachbarn.",
  "Pourquoi c'est important d'être sûr, rapide et confortable, ce qu'est vraiment cette « IA » (sans fumée) et comment tu fais pour que Google te montre. Expliqué comme à un voisin.",
];

const META: Tup6 = [
  "5 min de lectura · escrita por quien la construye a mano",
  "5 min de lectura · escrita per qui la construeix a mà",
  "5 min read · written by the person who builds it by hand",
  "5 min di lettura · scritta da chi lo costruisce a mano",
  "5 Min. Lektüre · geschrieben von dem, der sie von Hand baut",
  "5 min de lecture · écrite par celui qui le construit à la main",
];

const CAPS: { n: string; t: Tup6; paras: Tup6[]; vinetas?: Tup6[] }[] = [
  {
    n: "01",
    t: [
      "Tu local, aunque duermas",
      "El teu local, encara que dormisquis",
      "Your shop, even while you sleep",
      "Il tuo negozio, anche mentre dormi",
      "Dein Laden, auch während du schläfst",
      "Ta boutique, même quand tu dors",
    ],
    paras: [
      [
        "Tu web decide por ti cuando tú no estás: a las once y media de la noche, desde un sofá, alguien con dolor de muelas o con ganas de cambiar de gafas te está juzgando en silencio.",
        "La teva web decideix per tu quan tu no hi ets: a les onze i mitja de la nit, des d'un sofà, algú amb mal de queixals o amb ganes de canviar d'ulleres t'està jutjant en silenci.",
        "Your website decides for you when you're not there: at 11:30 pm, from a sofa, someone with a toothache or fancying new glasses is silently judging you.",
        "Il tuo sito decide per te quando tu non ci sei: alle 23:30, dal divano, qualcuno col mal di denti o con voglia di occhiali nuovi ti sta giudicando in silenzio.",
        "Deine Website entscheidet für dich, wenn du nicht da bist: um 23:30 Uhr beurteilt dich lautlos jemand vom Sofa aus — mit Zahnschmerzen oder Lust auf eine neue Brille.",
        "Ton site décide pour toi quand tu n'es pas là : à 23 h 30, depuis un canapé, quelqu'un avec un mal de dents ou l'envie de changer de lunettes te juge en silence.",
      ],
      [
        "No hace falta que sea espectacular. Hace falta que dé confianza y no estorbe.",
        "No cal que sigui espectacular. Cal que doni confiança i no estorbi.",
        "It doesn't need to be spectacular. It needs to inspire trust and stay out of the way.",
        "Non serve che sia spettacolare. Serve che ispiri fiducia e non sia d'intralcio.",
        "Sie muss nicht spektakulär sein. Sie muss Vertrauen schaffen und nicht im Weg stehen.",
        "Il n'a pas besoin d'être spectaculaire. Il doit inspirer confiance et ne pas gêner.",
      ],
    ],
  },
  {
    n: "02",
    t: [
      "Segura: la confianza no se declara, se nota",
      "Segura: la confiança no es declara, es nota",
      "Safe: trust isn't declared, it's felt",
      "Sicuro: la fiducia non si dichiara, si sente",
      "Sicher: Vertrauen behauptet man nicht, man spürt es",
      "Sûr : la confiance ne se déclare pas, elle se sent",
    ],
    paras: [
      [
        "El candado junto a tu dirección significa que lo que tu gente escribe viaja protegido. Si falta, el navegador avisa de «sitio no seguro» — y una parte de tus visitas se va sin decirte por qué.",
        "El cadenat al costat de la teva adreça vol dir que el que la teva gent escriu viatja protegit. Si hi falta, el navegador avisa de «lloc no segur» — i una part de les teves visites marxa sense dir-te per què.",
        "The little lock next to your address means whatever your people type travels protected. If it's missing, the browser warns «not secure» — and part of your visitors leave without telling you why.",
        "Il lucchetto accanto al tuo indirizzo significa che ciò che i tuoi clienti scrivono viaggia protetto. Se manca, il browser avvisa «sito non sicuro» — e una parte delle tue visite se ne va senza dirti perché.",
        "Das Schloss neben deiner Adresse bedeutet, dass alles, was deine Leute eintippen, geschützt unterwegs ist. Wenn es fehlt, warnt der Browser vor einer «unsicheren Seite» — und ein Teil deiner Besucher geht, ohne dir zu sagen warum.",
        "Le petit cadenas à côté de ton adresse veut dire que ce que tes gens écrivent voyage protégé. S'il manque, le navigateur affiche « site non sécurisé » — et une partie de tes visiteurs part sans te dire pourquoi.",
      ],
      [
        "Aquí las webs salen con el candado puesto, los avisos legales honestos y los datos de tu gente tratados como si fueran nuestros. Porque para tu clientela, son suyos.",
        "Aquí les webs surten amb el cadenat posat, els avisos legals honestos i les dades de la teva gent tractades com si fossin nostres. Perquè per a la teva clientela, són seves.",
        "Here, websites ship with the lock in place, honest legal notices and your people's data treated like our own. Because to your customers, it's theirs.",
        "Qui i siti escono col lucchetto al suo posto, avvisi legali onesti e i dati della tua gente trattati come fossero nostri. Perché per la tua clientela, sono suoi.",
        "Hier gehen Websites mit Schloss, ehrlichen Rechtshinweisen und Daten, die wir behandeln wie unsere eigenen, online. Denn für deine Kundschaft gehören sie ihr.",
        "Ici, les sites sortent avec le cadenas en place, des mentions légales honnêtes, et les données de tes gens traitées comme si c'étaient les nôtres. Parce que pour ta clientèle, elles sont à elle.",
      ],
    ],
  },
  {
    n: "03",
    t: [
      "Rápida: nadie espera",
      "Ràpida: ningú espera",
      "Fast: nobody waits",
      "Veloce: nessuno aspetta",
      "Schnell: niemand wartet",
      "Rapide : personne n'attend",
    ],
    paras: [
      [
        "A la gente no le gusta esperar aunque no lo diga: unos segundos mirando una pantalla en blanco y muchas visitas vuelven atrás, a elegir al siguiente de la lista.",
        "A la gent no li agrada esperar encara que no ho digui: uns segons mirant una pantalla en blanc i moltes visites tornen enrere, a triar el següent de la llista.",
        "People don't like waiting even if they never say it: a few seconds staring at a blank screen and many visitors go back and pick the next one on the list.",
        "Alla gente non piace aspettare anche se non lo dice: qualche secondo davanti a una schermata bianca e molte visite tornano indietro, a scegliere il prossimo della lista.",
        "Niemand wartet gern, auch wenn es keiner sagt: ein paar Sekunden vor einem leeren Bildschirm, und viele Besucher gehen zurück und wählen den Nächsten auf der Liste.",
        "Personne n'aime attendre, même si personne ne le dit : quelques secondes devant un écran blanc, et beaucoup de visiteurs reviennent en arrière pour choisir le suivant sur la liste.",
      ],
      [
        "Google pone nota pública a las webs con una herramienta gratuita que cualquiera puede usar. Esta que estás leyendo saca la nota máxima en velocidad. Y no tienes que creerme: ábrela, pega ahí la dirección y mídela tú — tarda un minuto.",
        "Google puntua les webs amb una eina pública i gratuïta que qualsevol pot fer servir. Aquesta que estàs llegint treu la nota màxima en velocitat. I no m'ho has de creure: obre-la, enganxa-hi l'adreça i mesura-la tu — triga un minut.",
        "Google publicly scores websites with a free tool anyone can use. The one you're reading scores top marks for speed. And you don't have to believe me: open it, paste the address in and measure it yourself — it takes a minute.",
        "Google valuta pubblicamente i siti con uno strumento gratuito che chiunque può usare. Quello che stai leggendo prende il massimo in velocità. E non devi credermi: aprilo, incolla l'indirizzo e misuralo tu — ci vuole un minuto.",
        "Google bewertet Websites öffentlich mit einem Gratis-Werkzeug, das jeder benutzen kann. Die, die du gerade liest, bekommt die Bestnote fürs Tempo. Und du musst mir nicht glauben: öffne es, Adresse reinkopieren, selbst messen — dauert eine Minute.",
        "Google note publiquement les sites avec un outil gratuit que tout le monde peut utiliser. Celui que tu lis obtient la note maximale en vitesse. Et tu n'es pas obligé de me croire : ouvre-le, colle l'adresse et mesure toi-même — ça prend une minute.",
      ],
    ],
  },
  {
    n: "04",
    t: [
      "Sin fricción: no hagas trabajar a tu clientela",
      "Sense fricció: no facis treballar la teva clientela",
      "No friction: don't make your customers work",
      "Senza attriti: non far lavorare la tua clientela",
      "Ohne Reibung: Lass deine Kundschaft nicht arbeiten",
      "Sans friction : ne fais pas travailler ta clientèle",
    ],
    paras: [
      [
        "Cada paso extra cuesta gente. Si pedir cita exige registrarse, bajar una aplicación o rellenar doce campos, una parte de tu clientela decide que «ya lo hará luego» — y luego es nunca.",
        "Cada pas extra costa gent. Si demanar cita exigeix registrar-se, baixar una aplicació o omplir dotze camps, una part de la teva clientela decideix que «ja ho farà després» — i després és mai.",
        "Every extra step costs people. If booking an appointment means signing up, downloading an app or filling in twelve fields, part of your customers decide they'll «do it later» — and later becomes never.",
        "Ogni passaggio in più costa gente. Se per prenotare bisogna registrarsi, scaricare un'app o compilare dodici campi, una parte della tua clientela decide che «lo farà dopo» — e dopo diventa mai.",
        "Jeder zusätzliche Schritt kostet Leute. Wenn ein Termin Anmeldung, App-Download oder zwölf Formularfelder braucht, beschließt ein Teil deiner Kundschaft, es «später zu machen» — und später heißt nie.",
        "Chaque étape en plus coûte des gens. Si prendre rendez-vous demande une inscription, une appli à télécharger ou douze champs à remplir, une partie de ta clientèle se dit « je le ferai plus tard » — et plus tard devient jamais.",
      ],
      [
        "Por eso en esta web pedir presupuesto son tres clics y terminas en mi WhatsApp, y las webs del taller llevan el teléfono a la vista y formularios cortos. La mejor web es la que no da trabajo.",
        "Per això en aquesta web demanar pressupost són tres clics i acabes al meu WhatsApp, i les webs del taller porten el telèfon a la vista i formularis curts. La millor web és la que no fa treballar.",
        "That's why on this site asking for a quote takes three clicks and lands you in my WhatsApp, and the studio's websites keep the phone number in sight and the forms short. The best website is the one that gives no work.",
        "Per questo su questo sito chiedere un preventivo sono tre clic e finisci nel mio WhatsApp, e i siti del laboratorio tengono il telefono in vista e i moduli corti. Il sito migliore è quello che non dà lavoro.",
        "Deshalb kostet ein Angebot auf dieser Seite drei Klicks und landet in meinem WhatsApp, und die Websites der Werkstatt zeigen die Nummer offen und halten die Formulare kurz. Die beste Website ist die, die keine Arbeit macht.",
        "C'est pour ça que sur ce site, demander un devis prend trois clics et te dépose dans mon WhatsApp, et que les sites de l'atelier gardent le téléphone visible et les formulaires courts. Le meilleur site, c'est celui qui ne donne pas de travail.",
      ],
    ],
  },
  {
    n: "05",
    t: [
      "La IA, sin humo",
      "La IA, sense fum",
      "AI, without the smoke",
      "L'IA, senza fumo",
      "KI, ohne Nebel",
      "L'IA, sans la fumée",
    ],
    paras: [
      [
        "Se habla de la IA como si fuera magia o un robot que manda. Ni lo uno ni lo otro: es una herramienta — como lo fueron la impresora o la agenda electrónica — que aquí usamos para tres cosas concretas.",
        "Es parla de la IA com si fos màgia o un robot que mana. Ni una cosa ni l'altra: és una eina — com ho van ser la impressora o l'agenda electrònica — que aquí fem servir per a tres coses concretes.",
        "People talk about AI as if it were magic or a robot in charge. It's neither: it's a tool — like the printer or the digital diary once were — and here we use it for three concrete things.",
        "Si parla dell'IA come se fosse magia o un robot che comanda. Non è né l'una né l'altro: è uno strumento — come lo furono la stampante o l'agenda elettronica — che qui usiamo per tre cose concrete.",
        "Über KI redet man, als wäre sie Magie oder ein Roboter, der das Sagen hat. Weder noch: Sie ist ein Werkzeug — wie einst der Drucker oder der elektronische Kalender — und wir benutzen sie hier für drei konkrete Dinge.",
        "On parle de l'IA comme si c'était de la magie ou un robot qui commande. Ni l'un ni l'autre : c'est un outil — comme l'imprimante ou l'agenda électronique en leur temps — qu'on utilise ici pour trois choses précises.",
      ],
    ],
    vinetas: [
      [
        "Preparar borradores y vídeos que tú siempre revisas: nada sale sin tu visto bueno.",
        "Preparar esborranys i vídeos que tu sempre revises: res no surt sense el teu vistiplau.",
        "Drafting texts and videos that you always review: nothing goes out without your okay.",
        "Preparare bozze e video che tu controlli sempre: niente esce senza il tuo via libera.",
        "Entwürfe und Videos vorbereiten, die du immer prüfst: Nichts geht ohne dein Okay raus.",
        "Préparer des brouillons et des vidéos que tu relis toujours : rien ne sort sans ton feu vert.",
      ],
      [
        "Resolver tareas repetidas, para que el presupuesto llegue más lejos.",
        "Resoldre tasques repetides, perquè el pressupost arribi més lluny.",
        "Clearing repetitive tasks, so your budget goes further.",
        "Sbrigare i compiti ripetitivi, così il preventivo arriva più lontano.",
        "Wiederholaufgaben erledigen, damit dein Budget weiter reicht.",
        "Dégager les tâches répétitives, pour que ton budget aille plus loin.",
      ],
      [
        "Dejar una empleada digital contestando preguntas a cualquier hora, también el domingo por la noche.",
        "Deixar una empleada digital contestant preguntes a qualsevol hora, també el diumenge a la nit.",
        "Leaving a digital employee answering questions at any hour, Sunday night included.",
        "Lasciare una dipendente digitale a rispondere a qualsiasi ora, domenica sera inclusa.",
        "Eine digitale Angestellte, die zu jeder Stunde Fragen beantwortet — auch am Sonntagabend.",
        "Laisser une employée numérique répondre aux questions à toute heure, dimanche soir compris.",
      ],
    ],
  },
  {
    n: "06",
    t: [
      "Que Google te encuentre",
      "Que Google et trobi",
      "Getting found on Google",
      "Farsi trovare su Google",
      "Damit Google dich findet",
      "Pour que Google te trouve",
    ],
    paras: [
      [
        "Quien busca «psicóloga en Gràcia» o «reforma de baños en Girona» hace clic arriba. Para estar ahí no hay trucos eternos: hay una web rápida (capítulo 03), segura (02) y clara sobre lo que ofreces y dónde — tu oficio y tu zona, bien escritos.",
        "Qui cerca «psicòloga a Gràcia» o «reforma de banys a Girona» fa clic a dalt. Per ser-hi no hi ha trucs eterns: hi ha una web ràpida (capítol 03), segura (02) i clara sobre el que ofereixes i on — el teu ofici i la teva zona, ben escrits.",
        "Anyone searching «psychologist in Gràcia» or «bathroom renovation in Girona» clicks at the top. There's no everlasting trick to be there: it's a fast site (chapter 03), safe (02) and clear about what you offer and where — your trade and your area, well written.",
        "Chi cerca «psicologa a Gràcia» o «ristrutturazione bagno a Girona» clicca in alto. Per essere lì non esistono trucchi eterni: serve un sito veloce (capitolo 03), sicuro (02) e chiaro su cosa offri e dove — il tuo mestiere e la tua zona, scritti bene.",
        "Wer «Psychologin in Gràcia» oder «Badsanierung in Girona» sucht, klickt oben. Um dort zu stehen, gibt es keinen ewigen Trick: Es braucht eine schnelle Website (Kapitel 03), eine sichere (02) und eine klare Ansage, was du anbietest und wo — dein Handwerk und deine Gegend, sauber geschrieben.",
        "Celui qui cherche « psychologue à Gràcia » ou « rénovation de salle de bain à Gérone » clique en haut. Pour y être, il n'y a pas de truc éternel : il faut un site rapide (chapitre 03), sûr (02) et clair sur ce que tu proposes et où — ton métier et ta zone, bien écrits.",
      ],
      [
        "Y hay reseñas cuidadas. Es un trabajo de meses, no de minutos — y funciona precisamente porque nadie lo puede falsear en un día.",
        "I hi ha ressenyes cuidades. És una feina de mesos, no de minuts — i funciona precisament perquè ningú no la pot falsejar en un dia.",
        "And well-tended reviews. It's months of work, not minutes — and it works precisely because nobody can fake it in a day.",
        "E recensioni curate. È un lavoro di mesi, non di minuti — e funziona proprio perché nessuno può falsificarlo in un giorno.",
        "Und gepflegte Bewertungen. Das ist Arbeit von Monaten, nicht von Minuten — und sie funktioniert gerade deshalb, weil sie niemand an einem Tag vortäuschen kann.",
        "Et des avis soignés. C'est un travail de mois, pas de minutes — et ça marche justement parce que personne ne peut le simuler en un jour.",
      ],
    ],
  },
];

const CTA_TITLE: Tup6 = [
  "¿Quieres una web así?",
  "Vols una web així?",
  "Want a website like that?",
  "Vuoi un sito così?",
  "Willst du so eine Website?",
  "Tu veux un site comme ça ?",
];

const CTA_WA: Tup6 = [
  "Hola Gerard, he leído la guía de la web y quiero una que dé confianza como esa.",
  "Hola Gerard, he llegit la guia de la web i en vull una que doni confiança com aquesta.",
  "Hi Gerard, I read the website guide and I'd like one that inspires trust like that.",
  "Ciao Gerard, ho letto la guida sul sito e ne vorrei uno che ispiri fiducia come quello.",
  "Hallo Gerard, ich habe den Website-Leitfaden gelesen und möchte eine, die so Vertrauen schafft.",
  "Salut Gerard, j'ai lu le guide du site et j'en veux un qui inspire confiance comme ça.",
];

export default function GuiaWeb() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <>
      <GuiaHero kicker={KICKER} title={TITLE} stand={STAND} meta={META} />
      <GuiaCap {...CAPS[0]} />
      <GuiaCap {...CAPS[1]} />
      <GuiaCap {...CAPS[2]} />
      {/* el medidor de Google, enlazado: comprobar, no creer */}
      <p className="border-b border-ink/18 pb-14 pt-0 font-mono text-[13.5px] leading-relaxed text-mute md:pb-20 md:text-[14.5px]">
        <a
          href="https://pagespeed.web.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ochre underline underline-offset-4 transition-colors hover:text-ink"
        >
          {tr(lang,
            "Abrir el medidor público de Google ↗",
            "Obrir el mesurador públic de Google ↗",
            "Open Google's public meter ↗",
            "Apri il misuratore pubblico di Google ↗",
            "Googles öffentliches Messwerkzeug öffnen ↗",
            "Ouvrir l'outil de mesure public de Google ↗")}
        </a>
      </p>
      <GuiaCap {...CAPS[3]} />
      <GuiaCap {...CAPS[4]} />
      <GuiaCap {...CAPS[5]} />
      <GuiaCTA
        titulo={CTA_TITLE}
        wa={CTA_WA}
        otros={[
          {
            href: L("/test"),
            label: [
              "mide la tuya con el diagnóstico gratuito",
              "mesura la teva amb el diagnòstic gratuït",
              "measure yours with the free diagnosis",
              "misura il tuo con la diagnosi gratuita",
              "miss deine mit der kostenlosen Diagnose",
              "mesure le tien avec le diagnostic gratuit",
            ] as Tup6,
          },
          {
            href: L("/por-que-redes"),
            label: [
              "la otra guía: las redes, sin humo",
              "l'altra guia: les xarxes, sense fum",
              "the other guide: social media, no smoke",
              "l'altra guida: i social, senza fumo",
              "der andere Leitfaden: Social Media ohne Nebel",
              "l'autre guide : les réseaux, sans fumée",
            ] as Tup6,
          },
        ]}
      />
    </>
  );
}
