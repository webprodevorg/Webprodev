"use client";

/* Guía 01 — «las redes, explicadas sin humo» (v3.33, pedida por Gerard).
   Por qué el sistema de constancia le gana a la prisa: qué premia el
   algoritmo, qué hace la media y por qué se estanca, y qué pasa aquí.
   CERO promesas de viralidad.
   v3.45 (pedido de Gerard): FUERA el «perfil de prueba con 141.700 vistas»
   — era un número inventado, cero humo también aquí. La única prueba que
   se cita es la real: los dos clientes de /casos, con la óptica medida en
   el medidor público de Google y la medición enlazada para comprobarla. */

import { GuiaHero, GuiaCap, GuiaMedia, GuiaCTA } from "./guia-ui";
import { useLang, useLocalized } from "@/lib/useLang";
import { withLang, type Tup6 } from "@/lib/i18n";

const KICKER: Tup6 = [
  "guía 01 — las redes, sin humo",
  "guia 01 — les xarxes, sense fum",
  "guide 01 — social media, no smoke",
  "guida 01 — i social, senza fumo",
  "Leitfaden 01 — Social Media, ohne Nebel",
  "guide 01 — les réseaux, sans fumée",
];

const TITLE: Tup6 = [
  "El algoritmo no te odia. Es un portero ocupado.",
  "L'algoritme no t'odia. És un porter ocupat.",
  "The algorithm doesn't hate you. It's a busy doorman.",
  "L'algoritmo non ti odia. È un portiere impegnato.",
  "Der Algorithmus hasst dich nicht. Er ist ein beschäftigter Türsteher.",
  "L'algorithme ne te déteste pas. C'est un portier occupé.",
];

const STAND: Tup6 = [
  "Qué premia de verdad, qué hace la mayoría (y por qué no le funciona) y qué hacemos aquí distinto. Sin prometer virales: prometiendo oficio.",
  "Què premia de veritat, què fa la majoria (i per què no li funciona) i què hi fem aquí de diferent. Sense prometre virals: promovent ofici.",
  "What's actually rewarded, what most people do (and why it doesn't work for them) and what we do differently here. No viral promises: just craft.",
  "Cosa viene premiata davvero, cosa fa la maggior parte (e perché non funziona) e cosa facciamo di diverso qui. Senza promesse di viralità: solo mestiere.",
  "Was wirklich belohnt wird, was die meisten tun (und warum es bei ihnen nicht klappt) und was wir hier anders machen. Keine Viral-Versprechen: nur Handwerk.",
  "Ce qui est vraiment récompensé, ce que fait la majorité (et pourquoi ça ne marche pas) et ce qu'on fait de différent ici. Sans promesse de buzz : juste du métier.",
];

const META: Tup6 = [
  "4 min de lectura · escrita por quien graba y edita tus vídeos",
  "4 min de lectura · escrita per qui grava i edita els teus vídeos",
  "4 min read · written by the person who shoots and edits your videos",
  "4 min di lettura · scritta da chi gira e monta i tuoi video",
  "4 Min. Lektüre · geschrieben von dem, der deine Videos dreht und schneidet",
  "4 min de lecture · écrite par celle qui tourne et monte tes vidéos",
];

const CAPS: { n: string; t: Tup6; paras: Tup6[]; vinetas?: Tup6[] }[] = [
  {
    n: "01",
    t: [
      "Primero: qué es «el algoritmo»",
      "Primer: què és «l'algorisme»",
      "First things first: what «the algorithm» is",
      "Prima cosa: cos'è «l'algoritmo»",
      "Zuerst: was «der Algorithmus» ist",
      "D'abord : c'est quoi, « l'algorithme »",
    ],
    paras: [
      [
        "No es un enemigo ni un examinador: es un portero con prisa. Su trabajo es enseñar a cada persona lo que probablemente quiere ver, para que no se vaya de la aplicación.",
        "No és un enemic ni un examinador: és un porter amb pressa. La seva feina és ensenyar a cada persona el que probablement vol veure, perquè no marxi de l'aplicació.",
        "It's not an enemy or an examiner: it's a doorman in a hurry. Its job is to show each person what they probably want to see, so they don't leave the app.",
        "Non è un nemico né un esaminatore: è un portiere di fretta. Il suo lavoro è mostrare a ogni persona ciò che probabilmente vuole vedere, perché non lasci l'app.",
        "Er ist kein Feind und kein Prüfer: Er ist ein Türsteher in Eile. Seine Aufgabe ist es, jeder Person das zu zeigen, was sie wahrscheinlich sehen will, damit sie die App nicht verlässt.",
        "Ce n'est ni un ennemi ni un examinateur : c'est un portier pressé. Son boulot, c'est de montrer à chacun ce qu'il a probablement envie de voir, pour qu'il reste dans l'appli.",
      ],
      [
        "Si tu contenido entretiene o ayuda a la gente correcta, el portero te abre. Si no, te deja en la acera — sin maldad: tiene mil puertas que atender.",
        "Si el teu contingut diverteix o ajuda la gent correcta, el porter t'obre. Si no, et deixa a la vorera — sense maldat: té mil portes per atendre.",
        "If your content entertains or helps the right people, the doorman lets you in. If not, you're left on the sidewalk — no malice: he has a thousand doors to mind.",
        "Se i tuoi contenuti divertono o aiutano le persone giuste, il portiere ti apre. Se no, ti lascia sul marciapiede — senza cattiveria: ha mille porte da sorvegliare.",
        "Wenn dein Content die richtigen Leute unterhält oder ihnen hilft, lässt der Türsteher dich rein. Wenn nicht, bleibst du draußen — ohne Böswilligkeit: Er hat tausend Türen zu hüten.",
        "Si ton contenu amuse ou aide les bonnes personnes, le portier te laisse entrer. Sinon, tu restes sur le trottoir — sans méchanceté : il a mille portes à garder.",
      ],
    ],
  },
  {
    n: "02",
    t: [
      "Lo que premia (y es gratis)",
      "El que premia (i és de franc)",
      "What it rewards (and it's free)",
      "Cosa premia (ed è gratis)",
      "Was er belohnt (und kostenlos ist)",
      "Ce qu'il récompense (et c'est gratuit)",
    ],
    paras: [
      [
        "Nada de trucos ni de pagar por aparecer: el portero solo mira señales de sentido común. Estas cinco:",
        "Res de trucs ni de pagar per aparèixer: el porter només mira senyals de sentit comú. Aquestes cinc:",
        "No tricks, no paying to appear: the doorman only reads common-sense signals. These five:",
        "Niente trucchi né pagamenti per apparire: il portiere legge solo segnali di buon senso. Questi cinque:",
        "Keine Tricks, kein Bezahlen fürs Sichtbarwerden: Der Türsteher liest nur gesunde Menschenverstand-Signale. Diese fünf:",
        "Pas de trucs ni de pub payante : le portier ne lit que des signaux de bon sens. Ces cinq-là :",
      ],
    ],
    vinetas: [
      [
        "La constancia: una buena publicación a la semana, todas las semanas, le gana a siete en un día y un mes de silencio. El portero confía en las casas que abren cada día.",
        "La constància: una bona publicació a la setmana, totes les setmanes, guanya set en un dia i un mes de silenci. El porter confia en les cases que obren cada dia.",
        "Consistency: one good post a week, every week, beats seven in a day and a month of silence. The doorman trusts houses that open daily.",
        "La costanza: un buon post a settimana, ogni settimana, batte sette in un giorno e un mese di silenzio. Il portiere si fida dei locali che aprono ogni giorno.",
        "Konstanz: Ein guter Beitrag pro Woche, jede Woche, schlägt sieben an einem Tag und einen Monat Funkstille. Der Türsteher vertraut Häusern, die täglich öffnen.",
        "La constance : une bonne publication par semaine, chaque semaine, bat sept en un jour et un mois de silence. Le portier fait confiance aux maisons qui ouvrent tous les jours.",
      ],
      [
        "El vídeo pensado para el móvil: vertical, corto y con subtítulos — muchas personas miran sin sonido, en el metro o en la cama.",
        "El vídeo pensat per al mòbil: vertical, curt i amb subtítols — molta gent mira sense so, al metro o al llit.",
        "Video made for phones: vertical, short and subtitled — lots of people watch without sound, on the subway or in bed.",
        "Il video pensato per il telefono: verticale, corto e con i sottotitoli — tante persone guardano senza audio, in metro o a letto.",
        "Video, das fürs Handy gemacht ist: hochkant, kurz und mit Untertiteln — viele schauen ohne Ton, in der Bahn oder im Bett.",
        "La vidéo faite pour le téléphone : verticale, courte et sous-titrée — beaucoup regardent sans le son, dans le métro ou au lit.",
      ],
      [
        "Los sonidos y formatos de moda, usados con cabeza: son alcance prestado, porque el portero ya sabe que la gente se queda a verlos.",
        "Els sons i formats de moda, fet servir amb cap: són abast prestat, perquè el porter ja sap que la gent s'hi queda mirant.",
        "Trending sounds and formats, used wisely: it's borrowed reach, because the doorman already knows people stop to watch them.",
        "Suoni e formati del momento, usati con criterio: sono visibilità in prestito, perché il portiere sa già che la gente si ferma a guardarli.",
        "Gerade beliebte Sounds und Formate, mit Verstand eingesetzt: geliehene Reichweite, denn der Türsteher weiß längst, dass die Leute dabei hängen bleiben.",
        "Les sons et formats du moment, utilisés avec bon sens : c'est de la portée empruntée — le portier sait déjà que les gens s'arrêtent pour les regarder.",
      ],
      [
        "La conversación: contestar comentarios y mensajes le dice al portero que la casa está viva. Los que publican y desaparecen bajan en la lista.",
        "La conversa: contestar comentaris i missatges li diu al porter que la casa és viva. Els que publiquen i desapareixen baixen a la llista.",
        "Conversation: answering comments and messages tells the doorman the house is alive. Those who post and vanish slide down the list.",
        "La conversazione: rispondere a commenti e messaggi dice al portiere che il locale è vivo. Chi pubblica e sparisce scivola giù in classifica.",
        "Unterhaltung: Kommentare und Nachrichten zu beantworten zeigt dem Türsteher, dass im Haus Leben ist. Wer postet und verschwindet, rutscht auf der Liste nach unten.",
        "La conversation : répondre aux commentaires et aux messages dit au portier que la maison est vivante. Ceux qui publient et disparaissent descendent dans la liste.",
      ],
      [
        "Que te vean entero: mejor quince segundos que se acaban que dos minutos que se abandonan.",
        "Que et mirin sencer: millor quinze segons que s'acaben que dos minuts que s'abandonen.",
        "Being watched to the end: fifteen seconds that get finished beat two minutes that get abandoned.",
        "Essere guardati fino alla fine: meglio quindici secondi finiti che due minuti abbandonati.",
        "Bis zum Ende geschaut werden: fünfzehn Sekunden, die man zu Ende sieht, schlagen zwei Minuten, die man abbricht.",
        "Être regardé jusqu'au bout : quinze secondes terminées valent mieux que deux minutes abandonnées.",
      ],
    ],
  },
  {
    n: "03",
    t: [
      "Lo que pasa aquí, cada mes",
      "El que passa aquí, cada mes",
      "What happens here, every month",
      "Cosa succede qui, ogni mese",
      "Was hier passiert, jeden Monat",
      "Ce qui se passe ici, chaque mois",
    ],
    paras: [
      [
        "Una tarde al mes en tu local: grabamos lo que ya haces bien, sin guiones de película. De ahí salen cuatro vídeos con subtítulos, tu logo y tu tono — publicados en calendario, nunca «cuando haya hueco».",
        "Una tarda al mes al teu local: gravem el que ja fas bé, sense guions de pel·lícula. D'aquí surten quatre vídeos amb subtítols, el teu logo i el teu to — publicats en calendari, mai «quan hi hagi forat».",
        "One afternoon a month at your place: we film what you already do well, no movie scripts. That becomes four videos with subtitles, your logo and your tone — published on a calendar, never «when there's time».",
        "Un pomeriggio al mese nel tuo locale: riprendiamo quello che già fai bene, senza copioni da film. Ne escono quattro video con sottotitoli, il tuo logo e il tuo tono — pubblicati a calendario, mai «quando c'è un buco».",
        "Ein Nachmittag im Monat in deinem Laden: Wir filmen, was du ohnehin gut machst, ohne Filmdrehbuch. Daraus werden vier Videos mit Untertiteln, deinem Logo und deinem Ton — veröffentlicht nach Kalender, nie «wenn mal Zeit ist».",
        "Un après-midi par mois dans ton local : on filme ce que tu fais déjà bien, sans script de cinéma. Il en sort quatre vidéos sous-titrées, avec ton logo et ton ton — publiées selon un calendrier, jamais « quand il y a un trou ».",
      ],
      [
        "Las tendencias solo si le sientan bien a tu casa (una clínica no baila; una peluquería, quizá sí). Tú revisas todo antes de que salga: nada se publica sin tu visto bueno.",
        "Les tendències només si li van bé a la teva casa (una clínica no balla; una perruqueria, potser sí). Tu ho revises tot abans que surti: res no es publica sense el teu vistiplau.",
        "Trends only if they suit your house (a clinic doesn't dance; a hair salon just might). You review everything before it goes out: nothing is published without your okay.",
        "Le tendenze solo se stanno bene alla tua casa (una clinica non balla; un parrucchiere forse sì). Tu rivedi tutto prima che esca: niente si pubblica senza il tuo via libera.",
        "Trends nur, wenn sie zu deinem Haus passen (eine Praxis tanzt nicht; ein Friseur vielleicht schon). Du prüfst alles, bevor es rausgeht: Nichts wird ohne dein Okay veröffentlicht.",
        "Les tendances seulement si elles vont à ta maison (une clinique ne danse pas ; un salon de coiffure, peut-être). Tu relis tout avant publication : rien ne sort sans ton feu vert.",
      ],
      [
        "Y mientras tanto, la empleada digital contesta al momento a quien escribe — aunque sea domingo por la noche.",
        "I mentrestant, l'empleada digital contesta a l'instant qui escriu — encara que sigui diumenge a la nit.",
        "Meanwhile, the digital employee answers anyone who writes right away — even on a Sunday night.",
        "E nel frattempo, la dipendente digitale risponde subito a chi scrive — anche la domenica sera.",
        "Und unterdessen antwortet die digitale Angestellte sofort allen, die schreiben — selbst am Sonntagabend.",
        "Et pendant ce temps, l'employée numérique répond tout de suite à ceux qui écrivent — même un dimanche soir.",
      ],
    ],
  },
  {
    n: "04",
    t: [
      "Lo que no te vamos a prometer",
      "El que no et prometrem",
      "What we won't promise you",
      "Cosa non ti promettiamo",
      "Was wir dir nicht versprechen",
      "Ce qu'on ne te promettra pas",
    ],
    paras: [
      [
        "Un viral no es un plan: es un accidente bonito. Nadie honesto puede garantizarte cifras — quien lo hace, te está vendiendo humo.",
        "Un viral no és un pla: és un accident bonic. Ningú honest no et pot garantir xifres — qui ho fa, t'està venent fum.",
        "Going viral isn't a plan: it's a happy accident. No honest person can guarantee you numbers — anyone who does is selling you smoke.",
        "La viralità non è un piano: è una bella coincidenza. Nessuna persona onesta può garantirti cifre — chi lo fa, ti sta vendendo fumo.",
        "Viral zu gehen ist kein Plan: Es ist ein hübscher Unfall. Kein ehrlicher Mensch kann dir Zahlen garantieren — wer es tut, verkauft dir Nebel.",
        "Le buzz n'est pas un plan : c'est un bel accident. Aucune personne honnête ne peut te garantir des chiffres — qui le fait te vend de la fumée.",
      ],
      [
        "Lo que sí podemos prometerte es de lo que se puede medir: presencia cada semana, una imagen cuidada que da confianza y un canal que siempre contesta.",
        "El que sí que et podem prometre és del que es pot mesurar: presència cada setmana, una imatge cuidada que dona confiança i un canal que sempre contesta.",
        "What we can promise is the measurable kind: a presence every week, a cared-for image that builds trust and a channel that always answers.",
        "Quello che possiamo prometterti è il genere misurabile: presenza ogni settimana, un'immagine curata che ispira fiducia e un canale che risponde sempre.",
        "Was wir dir versprechen können, ist die messbare Sorte: Präsenz jede Woche, ein gepflegtes Bild, das Vertrauen schafft, und ein Kanal, der immer antwortet.",
        "Ce qu'on peut te promettre, c'est le genre mesurable : une présence chaque semaine, une image soignée qui inspire confiance et un canal qui répond toujours.",
      ],
      [
        "Y para que no te lo creas por fe: en /casos tienes dos clientes reales — la web de la óptica, medida con la herramienta pública de Google, con la medición enlazada para comprobarla tú mismo.",
        "I perquè no t'ho creguis per fe: a /casos tens dos clients reals — la web de l'òptica, mesurada amb l'eina pública de Google, amb la mesura enllaçada per comprovar-la tu mateix.",
        "And so you don't have to take it on faith: /casos shows two real clients — the optician's website, measured with Google's public tool, with the measurement linked for you to check yourself.",
        "E perché tu non debba crederci sulla fiducia: in /casos trovi due clienti reali — il sito dell'ottica, misurato con lo strumento pubblico di Google, con la misura linkata per verificarla da solo.",
        "Und damit du es nicht aus Glauben übernimmst: Unter /casos stehen zwei echte Kunden — die Website des Optikers, mit Googles öffentlichem Werkzeug gemessen, mit verlinkter Messung zum selbst Prüfen.",
        "Et pour que tu n'aies pas à nous croire sur parole : /casos présente deux clients réels — le site de l'opticien, mesuré avec l'outil public de Google, avec la mesure liée pour que tu la vérifies toi-même.",
      ],
    ],
  },
];

const MEDIA_TITLE: Tup6 = [
  "Con cariño, pero así se estanca una cuenta",
  "Amb estima, però així s'encalla un compte",
  "With love, but this is how an account stalls",
  "Con affetto, ma è così che un account si arena",
  "Ganz lieb gesagt, aber so steht ein Konto still",
  "Avec affection, mais voilà comment un compte cale",
];

const MEDIA_ITEMS: Tup6[] = [
  [
    "Una foto del escaparate cuando alguien se acuerda — y semanas sin saber nada más.",
    "Una foto de l'aparador quan algú se n'acorda — i setmanes sense saber-ne res més.",
    "A photo of the shop window whenever someone remembers — then weeks of nothing.",
    "Una foto della vetrina quando qualcuno se ne ricorda — e poi settimane di nulla.",
    "Ein Schaufensterfoto, wann immer jemand daran denkt — und dann wochenlang nichts.",
    "Une photo de la vitrine quand quelqu'un y pense — puis des semaines de silence.",
  ],
  [
    "Una story que caduca a las 24 horas y no queda en ningún sitio: trabajo que se evapora.",
    "Una story que caduca a les 24 hores i no queda enlloc: feina que s'evapora.",
    "A story that expires after 24 hours and lives nowhere: work that evaporates.",
    "Una storia che scade dopo 24 ore e non resta da nessuna parte: lavoro che evapora.",
    "Eine Story, die nach 24 Stunden abläuft und nirgends bleibt: Arbeit, die verdunstet.",
    "Une story qui expire au bout de 24 heures et ne reste nulle part : du travail qui s'évapore.",
  ],
  [
    "El vídeo de la tele del local, grabado en horizontal y con el eco de fondo.",
    "El vídeo de la tele del local, gravat en horitzontal i amb l'eco de fons.",
    "The video of the shop's TV, filmed sideways, echo and all.",
    "Il video della TV del locale, girato in orizzontale e con l'eco di sottofondo.",
    "Das Video vom Ladenfernseher, quer gefilmt, mit Echo im Hintergrund.",
    "La vidéo de la télé du local, filmée à l'horizontale avec l'écho derrière.",
  ],
  [
    "Un «impulsar publicación» de 20 € cuando llega el susto de fin de mes — sin base, es regalar el dinero.",
    "Un «impulsa la publicació» de 20 € quan arriba l'espant de final de mes — sense base, és regalar els diners.",
    "A 20 € «boost post» at the scary end of the month — with no base underneath, that's giving money away.",
    "Un «metti in evidenza» da 20 € quando arriva la paura di fine mese — senza base, è regalare soldi.",
    "Ein 20-€-«Beitrag bewerben» beim Monatsendschreck — ohne Basis ist das Geld verschenken.",
    "Un « booster la publication » à 20 € quand arrive la panique de fin de mois — sans base, c'est offrir son argent.",
  ],
  [
    "Y a las tres semanas: «esto de las redes no funciona». Funciona — lo que no funciona es pedirle a la prisa el resultado de la constancia.",
    "I a les tres setmanes: «això de les xarxes no funciona». Funciona — el que no funciona és demanar-li a la pressa el resultat de la constància.",
    "And after three weeks: «this social media thing doesn't work». It works — what doesn't work is asking hurry for the results of consistency.",
    "E dopo tre settimane: «questa cosa dei social non funziona». Funziona — quello che non funziona è chiedere alla fretta i risultati della costanza.",
    "Und nach drei Wochen: «Dieses Social-Media-Ding funktioniert nicht». Es funktioniert — was nicht funktioniert, ist, von der Eile die Ergebnisse der Konstanz zu erwarten.",
    "Et au bout de trois semaines : « les réseaux, ça ne marche pas ». Si, ça marche — ce qui ne marche pas, c'est de demander à la hâte les résultats de la constance.",
  ],
];

const MEDIA_NOTA: Tup6 = [
  "La diferencia no es talento ni suerte: es método. Lo de arriba cuesta esfuerzo y no enseña nada al portero; lo de aquí cuesta casi lo mismo y le enseña todo.",
  "La diferència no és talent ni sort: és mètode. El de dalt costa esforç i no ensenya res al porter; el d'aquí costa gairebé el mateix i li ensenya tot.",
  "The difference isn't talent or luck: it's method. The above costs effort and teaches the doorman nothing; our way costs about the same and teaches him everything.",
  "La differenza non è talento o fortuna: è metodo. Quello lassù costa fatica e non insegna niente al portiere; il nostro modo costa quasi uguale e gli insegna tutto.",
  "Der Unterschied ist nicht Talent oder Glück: Es ist Methode. Das oben kostet Mühe und lehrt den Türsteher nichts; unser Weg kostet fast dasselbe und lehrt ihn alles.",
  "La différence, ce n'est ni le talent ni la chance : c'est la méthode. Tout ça coûte de l'effort et n'apprend rien au portier ; notre façon coûte à peu près pareil et lui apprend tout.",
];

const CTA_TITLE: Tup6 = [
  "¿Hablamos de tus redes?",
  "Parlem de les teves xarxes?",
  "Shall we talk about your socials?",
  "Parliamo dei tuoi social?",
  "Reden wir über deine Kanäle?",
  "On parle de tes réseaux ?",
];

const CTA_WA: Tup6 = [
  "Hola Gerard, he leído la guía de las redes y me gustaría hablar de las mías.",
  "Hola Gerard, he llegit la guia de les xarxes i m'agradaria parlar de les meves.",
  "Hi Gerard, I read the social media guide and I'd like to talk about mine.",
  "Ciao Gerard, ho letto la guida sui social e vorrei parlare dei miei.",
  "Hallo Gerard, ich habe den Social-Media-Leitfaden gelesen und würde gern über meine Kanäle sprechen.",
  "Salut Gerard, j'ai lu le guide sur les réseaux et j'aimerais parler des miens.",
];

export default function GuiaRedes() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <>
      <GuiaHero kicker={KICKER} title={TITLE} stand={STAND} meta={META} />
      <GuiaCap {...CAPS[0]} />
      <GuiaCap {...CAPS[1]} />
      <GuiaMedia titulo={MEDIA_TITLE} items={MEDIA_ITEMS} nota={MEDIA_NOTA} />
      <GuiaCap {...CAPS[2]} />
      <GuiaCap {...CAPS[3]} />
      <GuiaCTA
        titulo={CTA_TITLE}
        wa={CTA_WA}
        otros={[
          {
            href: `${withLang(lang, "/")}#voces`,
            label: [
              "el plan de vídeos, en la portada",
              "el pla de vídeos, a la portada",
              "the video plan, on the front page",
              "il piano video, in prima pagina",
              "der Video-Plan auf der Startseite",
              "le plan vidéo, en page d'accueil",
            ] as Tup6,
          },
          {
            href: L("/por-que-web"),
            label: [
              "la otra guía: la web, sin tecnicismos",
              "l'altra guia: la web, sense tecnicismes",
              "the other guide: websites, no jargon",
              "l'altra guida: il sito, senza tecnicismi",
              "der andere Leitfaden: Websites ohne Fachchinesisch",
              "l'autre guide : le site, sans jargon",
            ] as Tup6,
          },
        ]}
      />
    </>
  );
}
