"use client";
import { useEffect, useRef, useState } from "react";
import { Reveal, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, pickL } from "@/lib/i18n";

// v3.21: el escaparate de precios existe EXACTO en los dos idiomas.
// Cualquier cambio de precio/condición se hace en los dos a la vez.
/** Forma común de un combo — necesaria para que pickL acepte los 6 idiomas. */
type Combo = {
  idx: string;
  name: string;
  price: string;
  meta: string;
  para: string;
  lineas: readonly (readonly [string, string])[];
  entra: readonly string[];
  noentra: readonly string[];
};

const COMBOS_ES: Combo[] = [
  {
    idx: "A",
    name: "La obra, entera",
    price: "desde 600€",
    meta: "pago único por hitos · propiedad total",
    para: "Para quien quiere su web y ya. La construyo, te la entrego funcionando y es tuya para siempre.",
    lineas: [
      ["Web sencilla (landing)", "600€"],
      ["Web con funciones (reservas, blog, chatbot)", "1.200€"],
      ["IA a medida (estilo Arnamar)", "2.500€"],
    ],
    entra: ["Diseño y desarrollo", "Entrega funcionando", "Una ronda de revisiones"],
    noentra: ["Hosting", "Cambios tras la entrega", "Soporte continuo"],
  },
  {
    idx: "B",
    name: "Web viva",
    price: "400€ + 100€/mes",
    meta: "arranque rebajado · yo la cuido · 1er mes gratis",
    para: "Para quien quiere olvidarse de la web y tenerla siempre al día, sin llamar a nadie más. Pagas 400€ y no ves otra factura hasta el mes 2 — para ti es como pagar solo el arranque.",
    lineas: [["Arranque completo", "400€"], ["Primer mes de mantenimiento", "gratis"], ["Mantenimiento (desde el mes 2)", "100€/mes"]],
    entra: ["Hosting y seguridad", "Hasta 2 cambios pequeños al mes", "Soporte por WhatsApp"],
    noentra: ["Rediseños", "Funciones nuevas (se cotizan aparte)"],
  },
  {
    idx: "C",
    name: "Web + voces",
    price: "desde 250€/mes",
    meta: "el más pedido: C2",
    para: "Para el negocio que quiere que le escuchen cada semana, no solo cuando hay oferta.",
    lineas: [
      ["C1 — 2 vídeos/mes + web cuidada", "300€/mes"],
      ["C2 — 3 vídeos/mes (tendencia · tipo cliente real · podcast) + web cuidada", "400€/mes"],
      ["C4 — solo los 2 vídeos, sin web", "250€/mes"],
    ],
    entra: ["Todo lo de Web viva", "Los vídeos de tu paquete"],
    noentra: ["Vídeos fuera del paquete", "Guiones con briefing largo (se cotiza)"],
  },
  {
    idx: "D",
    name: "Un mes para probarme",
    price: "90€",
    meta: "una pieza · sin compromiso",
    para: "Para escépticos sanos. Un vídeo o una mejora concreta, entregada a tu nombre. Si no sirve, no vuelves a saber de mí.",
    lineas: [["Un vídeo o una mejora definida", "90€"]],
    entra: ["Una pieza cerrada antes de empezar", "Entregada dentro del mes"],
    noentra: ["Nada recurrente — si te convence: A, B o C"],
  },
];

const COMBOS_CA: Combo[] = [
  {
    idx: "A",
    name: "L'obra, sencera",
    price: "des de 600€",
    meta: "pagament únic per fites · propietat total",
    para: "Per a qui vol la seva web i ja. La construeixo, te la lliuro funcionant i és teva per sempre.",
    lineas: [
      ["Web senzilla (landing)", "600€"],
      ["Web amb funcions (reserves, blog, xatbot)", "1.200€"],
      ["IA a mida (estil Arnamar)", "2.500€"],
    ],
    entra: ["Disseny i desenvolupament", "Lliurament funcionant", "Una ronda de revisions"],
    noentra: ["Allotjament", "Canvis després del lliurament", "Suport continu"],
  },
  {
    idx: "B",
    name: "Web viva",
    price: "400€ + 100€/mes",
    meta: "engegada rebaixada · jo la cuido · 1r mes gratis",
    para: "Per a qui vol oblidar-se de la web i tenir-la sempre al dia, sense trucar ningú més. Pagues 400€ i no veus cap altra factura fins al mes 2 — per a tu és com pagar només l'engegada.",
    lineas: [["Engegada completa", "400€"], ["Primer mes de manteniment", "gratis"], ["Manteniment (des del mes 2)", "100€/mes"]],
    entra: ["Allotjament i seguretat", "Fins a 2 canvis petits al mes", "Suport per WhatsApp"],
    noentra: ["Redissenys", "Funcions noves (es pressuposten a part)"],
  },
  {
    idx: "C",
    name: "Web + veus",
    price: "des de 250€/mes",
    meta: "el més demanat: C2",
    para: "Per al negoci que vol que l'escoltin cada setmana, no només quan hi ha oferta.",
    lineas: [
      ["C1 — 2 vídeos/mes + web cuidada", "300€/mes"],
      ["C2 — 3 vídeos/mes (tendència · tipus client real · pòdcast) + web cuidada", "400€/mes"],
      ["C4 — només els 2 vídeos, sense web", "250€/mes"],
    ],
    entra: ["Tot allò de Web viva", "Els vídeos del teu paquet"],
    noentra: ["Vídeos fora del paquet", "Guións amb briefing llarg (es pressuposta)"],
  },
  {
    idx: "D",
    name: "Un mes per provar-me",
    price: "90€",
    meta: "una peça · sense compromís",
    para: "Per a escèptics sans. Un vídeo o una millora concreta, lliurada al teu nom. Si no serveix, no tornaràs a saber de mi.",
    lineas: [["Un vídeo o una millora definida", "90€"]],
    entra: ["Una peça tancada abans de començar", "Lliurada dins del mes"],
    noentra: ["Res recurrent — si et convenç: A, B o C"],
  },
];


const COMBOS_EN: Combo[] = [
  {
    idx: "A",
    name: "The thing, whole",
    price: "from €600",
    meta: "one-off payment by milestones · full ownership",
    para: "For those who want their website and that's it. I build it, deliver it working, and it's yours forever.",
    lineas: [
      ["Simple website (landing)", "€600"],
      ["Website with features (bookings, blog, chatbot)", "€1,200"],
      ["Custom AI (Arnamar style)", "€2,500"],
    ],
    entra: ["Design and development", "Delivered working", "One round of revisions"],
    noentra: ["Hosting", "Changes after delivery", "Ongoing support"],
  },
  {
    idx: "B",
    name: "Living website",
    price: "€400 + €100/month",
    meta: "reduced setup · I take care of it · 1st month free",
    para: "For those who want to forget about the website and always have it up to date, without calling anyone else. You pay €400 and don't see another invoice until month 2 — for you it's like paying only the setup.",
    lineas: [["Full setup", "€400"], ["First maintenance month", "free"], ["Maintenance (from month 2)", "€100/month"]],
    entra: ["Hosting and security", "Up to 2 small changes a month", "WhatsApp support"],
    noentra: ["Redesigns", "New features (quoted separately)"],
  },
  {
    idx: "C",
    name: "Website + voices",
    price: "from €250/month",
    meta: "most requested: C2",
    para: "For the business that wants to be heard every week, not just when there's a sale.",
    lineas: [
      ["C1 — 2 videos/month + cared-for website", "€300/month"],
      ["C2 — 3 videos/month (trend · real-customer style · podcast) + cared-for website", "€400/month"],
      ["C4 — just the 2 videos, no website", "€250/month"],
    ],
    entra: ["Everything in Living website", "Your package's videos"],
    noentra: ["Videos outside the package", "Scripts with a long briefing (quoted)"],
  },
  {
    idx: "D",
    name: "One month to try me",
    price: "€90",
    meta: "one piece · no strings",
    para: "For healthy sceptics. One video or one specific improvement, delivered under your name. If it's no good, you'll never hear from me again.",
    lineas: [["One video or one defined improvement", "€90"]],
    entra: ["One piece closed before we start", "Delivered within the month"],
    noentra: ["Nothing recurring — if it convinces you: A, B or C"],
  },
];

const COMBOS_IT: Combo[] = [
  {
    idx: "A",
    name: "L'opera, intera",
    price: "da 600 €",
    meta: "pagamento unico a traguardi · proprietà totale",
    para: "Per chi vuole il suo sito e basta. Lo costruisco, te lo consegno funzionante ed è tuo per sempre.",
    lineas: [
      ["Sito semplice (landing)", "600 €"],
      ["Sito con funzioni (prenotazioni, blog, chatbot)", "1.200 €"],
      ["IA su misura (stile Arnamar)", "2.500 €"],
    ],
    entra: ["Design e sviluppo", "Consegna funzionante", "Un giro di revisioni"],
    noentra: ["Hosting", "Modifiche dopo la consegna", "Supporto continuativo"],
  },
  {
    idx: "B",
    name: "Sito vivo",
    price: "400 € + 100 €/mese",
    meta: "avvio scontato · lo curo io · 1º mese gratis",
    para: "Per chi vuole dimenticarsi del sito e averlo sempre aggiornato, senza chiamare nessun altro. Paghi 400 € e non vedi un'altra fattura fino al mese 2 — per te è come pagare solo l'avvio.",
    lineas: [["Avvio completo", "400 €"], ["Primo mese di manutenzione", "gratis"], ["Manutenzione (dal mese 2)", "100 €/mese"]],
    entra: ["Hosting e sicurezza", "Fino a 2 piccole modifiche al mese", "Supporto via WhatsApp"],
    noentra: ["Restyling", "Nuove funzioni (preventivabili a parte)"],
  },
  {
    idx: "C",
    name: "Sito + voci",
    price: "da 250 €/mese",
    meta: "il più richiesto: C2",
    para: "Per l'attività che vuole farsi sentire ogni settimana, non solo quando c'è l'offerta.",
    lineas: [
      ["C1 — 2 video/mese + sito curato", "300 €/mese"],
      ["C2 — 3 video/mese (trend · stile cliente reale · podcast) + sito curato", "400 €/mese"],
      ["C4 — solo i 2 video, senza sito", "250 €/mese"],
    ],
    entra: ["Tutto ciò di Sito vivo", "I video del tuo pacchetto"],
    noentra: ["Video fuori dal pacchetto", "Script con briefing lungo (preventivabile)"],
  },
  {
    idx: "D",
    name: "Un mese per provarmi",
    price: "90 €",
    meta: "un pezzo · nessun vincolo",
    para: "Per scettici sani. Un video o un miglioramento concreto, consegnato a tuo nome. Se non serve, non risentirai più parlare di me.",
    lineas: [["Un video o un miglioramento definito", "90 €"]],
    entra: ["Un pezzo chiuso prima di iniziare", "Consegnato entro il mese"],
    noentra: ["Niente di ricorrente — se ti convince: A, B o C"],
  },
];

const COMBOS_DE: Combo[] = [
  {
    idx: "A",
    name: "Das Werk, ganz",
    price: "ab 600 €",
    meta: "Einmalzahlung in Meilensteinen · volles Eigentum",
    para: "Für alle, die ihre Website wollen, fertig. Ich baue sie, liefere sie funktionierend, und sie gehört für immer dir.",
    lineas: [
      ["Einfache Website (Landing)", "600 €"],
      ["Website mit Funktionen (Buchungen, Blog, Chatbot)", "1.200 €"],
      ["KI nach Maß (Arnamar-Stil)", "2.500 €"],
    ],
    entra: ["Design und Entwicklung", "Funktionierende Übergabe", "Eine Korrekturrunde"],
    noentra: ["Hosting", "Änderungen nach der Übergabe", "Dauersupport"],
  },
  {
    idx: "B",
    name: "Lebende Website",
    price: "400 € + 100 €/Monat",
    meta: "vergünstigter Start · ich kümmere mich · 1. Monat gratis",
    para: "Für alle, die die Website vergessen wollen und sie trotzdem immer aktuell haben, ohne noch jemanden anzurufen. Du zahlst 400 € und siehst bis Monat 2 keine weitere Rechnung — für dich ist es, als zahltest du nur den Start.",
    lineas: [["Kompletter Start", "400 €"], ["Erster Pflegemonat", "gratis"], ["Pflege (ab Monat 2)", "100 €/Monat"]],
    entra: ["Hosting und Sicherheit", "Bis zu 2 kleine Änderungen im Monat", "WhatsApp-Support"],
    noentra: ["Redesigns", "Neue Funktionen (separat kalkuliert)"],
  },
  {
    idx: "C",
    name: "Website + Stimmen",
    price: "ab 250 €/Monat",
    meta: "am häufigsten gewählt: C2",
    para: "Für den Betrieb, der jede Woche gehört werden will, nicht nur beim Angebot.",
    lineas: [
      ["C1 — 2 Videos/Monat + gepflegte Website", "300 €/Monat"],
      ["C2 — 3 Videos/Monat (Trend · echter-Kunden-Stil · Podcast) + gepflegte Website", "400 €/Monat"],
      ["C4 — nur die 2 Videos, ohne Website", "250 €/Monat"],
    ],
    entra: ["Alles aus Lebende Website", "Die Videos deines Pakets"],
    noentra: ["Videos außerhalb des Pakets", "Skripte mit langem Briefing (kalkulierbar)"],
  },
  {
    idx: "D",
    name: "Ein Monat zum Ausprobieren",
    price: "90 €",
    meta: "ein Stück · unverbindlich",
    para: "Für gesunde Skeptiker:innen. Ein Video oder eine konkrete Verbesserung, geliefert auf deinen Namen. Wenn es nichts bringt, hörst du nie wieder von mir.",
    lineas: [["Ein Video oder eine definierte Verbesserung", "90 €"]],
    entra: ["Ein Stück, vor Beginn festgelegt", "Innerhalb des Monats geliefert"],
    noentra: ["Nichts Wiederkehrendes — wenn es überzeugt: A, B oder C"],
  },
];

const COMBOS_FR: Combo[] = [
  {
    idx: "A",
    name: "L'œuvre, entière",
    price: "à partir de 600 €",
    meta: "paiement unique par jalons · propriété totale",
    para: "Pour ceux qui veulent leur site, point. Je le construis, je te le livre fonctionnel, et il est à toi pour toujours.",
    lineas: [
      ["Site simple (landing)", "600 €"],
      ["Site avec fonctions (réservations, blog, chatbot)", "1 200 €"],
      ["IA sur mesure (style Arnamar)", "2 500 €"],
    ],
    entra: ["Design et développement", "Livraison fonctionnelle", "Une série de révisions"],
    noentra: ["Hébergement", "Modifications après la livraison", "Support continu"],
  },
  {
    idx: "B",
    name: "Site vivant",
    price: "400 € + 100 €/mois",
    meta: "démarrage réduit · je m'en occupe · 1er mois offert",
    para: "Pour ceux qui veulent oublier leur site tout en l'ayant toujours à jour, sans appeler personne d'autre. Tu paies 400 € et tu ne vois pas d'autre facture avant le mois 2 — pour toi, c'est comme ne payer que le démarrage.",
    lineas: [["Démarrage complet", "400 €"], ["Premier mois de maintenance", "offert"], ["Maintenance (à partir du mois 2)", "100 €/mois"]],
    entra: ["Hébergement et sécurité", "Jusqu'à 2 petites modifications par mois", "Support par WhatsApp"],
    noentra: ["Refontes", "Nouvelles fonctions (devis à part)"],
  },
  {
    idx: "C",
    name: "Site + voix",
    price: "à partir de 250 €/mois",
    meta: "le plus demandé : C2",
    para: "Pour le commerce qui veut être entendu chaque semaine, pas seulement quand il y a une promo.",
    lineas: [
      ["C1 — 2 vidéos/mois + site entretenu", "300 €/mois"],
      ["C2 — 3 vidéos/mois (tendance · style client réel · podcast) + site entretenu", "400 €/mois"],
      ["C4 — seulement les 2 vidéos, sans site", "250 €/mois"],
    ],
    entra: ["Tout ce qui est dans Site vivant", "Les vidéos de ton forfait"],
    noentra: ["Vidéos hors forfait", "Scripts avec briefing long (sur devis)"],
  },
  {
    idx: "D",
    name: "Un mois pour m'essayer",
    price: "90 €",
    meta: "une pièce · sans engagement",
    para: "Pour les sceptiques sains. Une vidéo ou une amélioration concrète, livrée à ton nom. Si ça ne sert pas, tu n'entendras plus parler de moi.",
    lineas: [["Une vidéo ou une amélioration définie", "90 €"]],
    entra: ["Une pièce fermée avant de commencer", "Livrée dans le mois"],
    noentra: ["Rien de récurrent — si ça te convainc : A, B ou C"],
  },
];

// v3.27 (pedido de Gerard): la propiedad del código tenía que ser COHERENTE
// en toda la casa — «no puedes decir que el código es suyo si en muchos
// combos no es del todo cierto». La regla real, escrita clara:
//   · pago único (A) → código y diseño tuyos para siempre;
//   · mensualidad (B/C) → el código lo custodio yo mientras el plan esté
//     activo (si no, una sola mensualidad se llevaría la obra entera), y
//     jamás de rehén: rescate fijo y todo tuyo en 7 días laborables;
//   · el pago único compra lo que se compra una vez: código y diseño.
//     Nada recurrente entra — hosting, dominio y la API de IA si la hay.
const CONDICIONES_ES: string[] = [
  "La regla de oro: el código es de quien lo paga.",
  "Combo A (pago único): código y diseño, tuyos para siempre con el pago final. Se cobra por hitos: 50% al empezar, 50% al entregar.",
  "El pago único compra lo que se compra una vez: código y diseño. Nada recurrente entra — hosting, dominio y, si la web usa IA, la API: van a tu nombre, o dentro del plan mensual y los llevo yo.",
  "Combos B y C (mensualidad): mientras el plan está activo yo alojo, mantengo y custodio el código. Por eso el arranque cuesta 400€ y no 1.200€.",
  "Tu web jamás es rehén: rescate de 2–3 mensualidades y código, diseño y accesos son tuyos en 7 días laborables.",
  "Combo B: el primer mes de mantenimiento es gratis; la primera factura llega en el mes 2.",
  "Combo C1: sin setup aparte (300€/mes), y el primer mes a 150€ (50% dto.); desde el mes 2, su precio real.",
  "Treinta días sin pago → el servicio se pausa. Sin drama ni letra pequeña.",
  "Combo D con web: la web y tu primer vídeo se entregan juntos — tu mes de prueba empieza cuando lo tienes en la mano, no cuando firmamos.",
  "¿Dudas con algún punto? Pregunta antes de firmar: te lo explico con ejemplos de tu negocio, en cristiano.",
];

const CONDICIONES_CA: string[] = [
  "La regla d'or: el codi és de qui el paga.",
  "Combo A (pagament únic): codi i disseny, teus per sempre amb el pagament final. Es cobra per fites: 50% en començar, 50% en lliurar.",
  "El pagament únic compra el que es compra una vegada: codi i disseny. Res de recurrent hi entra — allotjament, domini i, si la web fa servir IA, l'API: van al teu nom, o dins del pla mensual i els porto jo.",
  "Combos B i C (mensualitat): mentre el pla estigui actiu jo allotjo, mantinc i custodio el codi. Per això l'engegada costa 400€ i no 1.200€.",
  "La teva web mai és ostatge: rescat de 2–3 mensualitats i codi, disseny i accessos són teus en 7 dies hàbils.",
  "Combo B: el primer mes de manteniment és gratis; la primera factura arriba al mes 2.",
  "Combo C1: sense setup a part (300€/mes), i el primer mes a 150€ (50% dte.); des del mes 2, el seu preu real.",
  "Trenta dies sense pagament → el servei es pausa. Sense drama ni lletra petita.",
  "Combo D amb web: la web i el teu primer vídeo es lliuren junts — el teu mes de prova comença quan ho tens a la mà, no quan signem.",
  "Dubtes amb algun punt? Pregunta abans de signar: t'ho explico amb exemples del teu negoci, en cristià.",
];

const CONDICIONES_EN: string[] = [
  "The golden rule: the code belongs to whoever pays for it.",
  "Combo A (one-off payment): code and design are yours forever on final payment. Billed by milestones: 50% on kickoff, 50% on delivery.",
  "The one-off payment buys what you buy once: code and design. Nothing recurring is included — hosting, domain and, if the site uses AI, the API: those go under your name, or inside the monthly plan where I handle them.",
  "Combos B and C (monthly): while the plan is active I host, maintain and custody the code. That's why the setup costs €400 instead of €1,200.",
  "Your website is never a hostage: a buyout of 2–3 monthly fees and code, design and accesses are yours within 7 working days.",
  "Combo B: the first maintenance month is free; the first invoice arrives in month 2.",
  "Combo C1: no separate setup (€300/month), and the first month at €150 (50% off); from month 2, its real price.",
  "Thirty days without payment → the service pauses. No drama, no fine print.",
  "Combo D with website: the website and your first video are delivered together — your trial month starts when you have it in hand, not when we sign.",
  "Unsure about any point? Ask before signing: I'll explain it with examples from your business, in plain words.",
];

const CONDICIONES_IT: string[] = [
  "La regola d'oro: il codice è di chi lo paga.",
  "Combo A (pagamento unico): codice e design tuoi per sempre al pagamento finale. Si fattura a traguardi: 50% all'inizio, 50% alla consegna.",
  "Il pagamento unico compra ciò che si compra una volta: codice e design. Nulla di ricorrente è incluso — hosting, dominio e, se il sito usa IA, l'API: vanno a tuo nome, o dentro il piano mensile dove li gestisco io.",
  "Combo B e C (mensilità): finché il piano è attivo ospito, mantengo e custodisco io il codice. Per questo l'avvio costa 400 € e non 1.200 €.",
  "Il tuo sito non è mai un ostaggio: riscatto di 2–3 mensilità e codice, design e accessi sono tuoi in 7 giorni lavorativi.",
  "Combo B: il primo mese di manutenzione è gratis; la prima fattura arriva al mese 2.",
  "Combo C1: senza setup a parte (300 €/mese), e il primo mese a 150 € (50% sconto); dal mese 2, il suo prezzo reale.",
  "Trenta giorni senza pagamento → il servizio si mette in pausa. Niente drammi né clausole nascoste.",
  "Combo D con sito: il sito e il tuo primo video si consegnano insieme — il tuo mese di prova inizia quando ce l'hai in mano, non quando firmiamo.",
  "Dubbi su qualche punto? Chiedi prima di firmare: te lo spiego con esempi della tua attività, in parole semplici.",
];

const CONDICIONES_DE: string[] = [
  "Die goldene Regel: Der Code gehört dem, der ihn bezahlt.",
  "Combo A (Einmalzahlung): Code und Design gehören mit der Schlusszahlung für immer dir. Abgerechnet wird in Meilensteinen: 50 % bei Start, 50 % bei Übergabe.",
  "Die Einmalzahlung kauft, was man einmal kauft: Code und Design. Nichts Laufendes ist enthalten — Hosting, Domain und, falls die Website KI nutzt, die API: Die laufen auf deinen Namen oder im Monatsplan, den ich für dich schultere.",
  "Combos B und C (monatlich): Solange der Plan aktiv ist, hoste, pflege und verwahre ich den Code. Darum kostet der Start 400 € statt 1.200 €.",
  "Deine Website ist nie eine Geisel: Ablöse von 2–3 Monatsraten und Code, Design und Zugänge gehören dir in 7 Werktagen.",
  "Combo B: Der erste Pflegemonat ist gratis; die erste Rechnung kommt in Monat 2.",
  "Combo C1: Ohne separates Setup (300 €/Monat), und der erste Monat für 150 € (50 % Rabatt); ab Monat 2 der echte Preis.",
  "Dreißig Tage ohne Zahlung → der Service pausiert. Kein Drama, kein Kleingedrucktes.",
  "Combo D mit Website: Website und dein erstes Video werden zusammen geliefert — dein Probemonat beginnt, wenn du es in der Hand hast, nicht wenn wir unterschreiben.",
  "Unsicher bei einem Punkt? Frag vor dem Unterschreiben: Ich erkläre es dir an Beispielen aus deinem Betrieb, in klaren Worten.",
];

const CONDICIONES_FR: string[] = [
  "La règle d'or : le code appartient à qui le paie.",
  "Combo A (paiement unique) : code et design à toi pour toujours au paiement final. Facturé par jalons : 50 % au démarrage, 50 % à la livraison.",
  "Le paiement unique achète ce qui s'achète une fois : code et design. Rien de récurrent n'est inclus — hébergement, domaine et, si le site utilise l'IA, l'API : ils sont à ton nom, ou dans le forfait mensuel où je les gère pour toi.",
  "Combos B et C (mensualité) : tant que le forfait est actif, j'héberge, j'entretiens et je garde le code. C'est pour ça que le démarrage coûte 400 € et pas 1 200 €.",
  "Ton site n'est jamais un otage : rachat de 2-3 mensualités et code, design et accès sont à toi sous 7 jours ouvrés.",
  "Combo B : le premier mois de maintenance est offert ; la première facture arrive au mois 2.",
  "Combo C1 : sans setup à part (300 €/mois), et le premier mois à 150 € (-50 %) ; à partir du mois 2, son vrai prix.",
  "Trente jours sans paiement → le service se met en pause. Pas de drame ni de clauses cachées.",
  "Combo D avec site : le site et ta première vidéo sont livrés ensemble — ton mois d'essai commence quand tu l'as en main, pas quand on signe.",
  "Un doute sur un point ? Demande avant de signer : je te l'explique avec des exemples de ton commerce, en mots simples.",
];

/* ── v3.28 — CTA de WhatsApp en cada combo ─────────────────────────
   Gerard: «no se compra nada desde la web; se habla primero por WhatsApp
   y después ya te digo el proceso de pago. Cuando le den a WhatsApp,
   pregúntales su nombre para que el mensaje sea más personalizado, y deja
   claro que el botón no es para pagar.»
   Así que cada combo lleva su botón que NO cobra nada: abre una tarjeta
   amable que explica esto, pide el nombre (opcional — se queda en el
   móvil del visitante, no toca ningún servidor) y compone el mensaje. */
const WA_NUM = "34674979752";

function waMensaje(lang: Parameters<typeof tr>[0], c: Combo, nombre: string): string {
  const n = nombre.trim().replace(/\s+/g, " ").slice(0, 60);
  const cuerpo = n
    ? tr(lang,
        `Hola Gerard, me llamo ${n}. Vengo de webprodev.eu y me interesa el combo ${c.idx} — ${c.name} (${c.price}). Me gustaría hablarlo contigo antes de decidir nada. ¿Cuándo te viene bien?`,
        `Hola Gerard, em dic ${n}. Vinc de webprodev.eu i m'interessa el combo ${c.idx} — ${c.name} (${c.price}). M'agradaria parlar-lo amb tu abans de decidir res. Quan et va bé?`,
        `Hi Gerard, my name is ${n}. I'm writing from webprodev.eu and I'm interested in combo ${c.idx} — ${c.name} (${c.price}). I'd like to talk it through with you before deciding anything. When works for you?`,
        `Ciao Gerard, mi chiamo ${n}. Scrivo da webprodev.eu e mi interessa il combo ${c.idx} — ${c.name} (${c.price}). Mi piacerebbe parlarne con te prima di decidere. Quando ti va bene?`,
        `Hallo Gerard, mein Name ist ${n}. Ich schreibe von webprodev.eu und interessiere mich für Combo ${c.idx} — ${c.name} (${c.price}). Ich würde gerne mit dir darüber sprechen, bevor ich mich entscheide. Wann passt es dir?`,
        `Bonjour Gerard, je m'appelle ${n}. Je viens de webprodev.eu et le combo ${c.idx} — ${c.name} (${c.price}) m'intéresse. J'aimerais en parler avec toi avant de me décider. Quand est-ce que ça te va ?`)
    : tr(lang,
        `Hola Gerard, vengo de webprodev.eu y me interesa el combo ${c.idx} — ${c.name} (${c.price}). Me gustaría hablarlo contigo antes de decidir nada. ¿Cuándo te viene bien?`,
        `Hola Gerard, vinc de webprodev.eu i m'interessa el combo ${c.idx} — ${c.name} (${c.price}). M'agradaria parlar-lo amb tu abans de decidir res. Quan et va bé?`,
        `Hi Gerard, I'm writing from webprodev.eu and I'm interested in combo ${c.idx} — ${c.name} (${c.price}). I'd like to talk it through with you before deciding anything. When works for you?`,
        `Ciao Gerard, scrivo da webprodev.eu e mi interessa il combo ${c.idx} — ${c.name} (${c.price}). Mi piacerebbe parlarne con te prima di decidere. Quando ti va bene?`,
        `Hallo Gerard, ich schreibe von webprodev.eu und interessiere mich für Combo ${c.idx} — ${c.name} (${c.price}). Ich würde gerne mit dir darüber sprechen, bevor ich mich entscheide. Wann passt es dir?`,
        `Bonjour Gerard, j'écris depuis webprodev.eu et le combo ${c.idx} — ${c.name} (${c.price}) m'intéresse. J'aimerais en parler avec toi avant de me décider. Quand est-ce que ça te va ?`);
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(cuerpo)}`;
}

export default function Trato() {
  const lang = useLang();
  const combos = pickL(lang, { es: COMBOS_ES, ca: COMBOS_CA, en: COMBOS_EN, it: COMBOS_IT, de: COMBOS_DE, fr: COMBOS_FR });
  const condiciones = pickL(lang, { es: CONDICIONES_ES, ca: CONDICIONES_CA, en: CONDICIONES_EN, it: CONDICIONES_IT, de: CONDICIONES_DE, fr: CONDICIONES_FR });

  const [cta, setCta] = useState<Combo | null>(null);
  const [nombre, setNombre] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // tarjeta WhatsApp: ESC, scroll bloqueado, foco al nombre
  useEffect(() => {
    if (!cta) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setCta(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [cta]);

  return (
    <section id="trato" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.05 — El trato", "n.05 — El tracte", "n.05 — The deal", "n.05 — Il patto", "n.05 — Der Deal", "n.05 — Le pacte")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang,
          "precios cruzados con el mercado · julio 2026",
          "preus creuats amb el mercat · juliol 2026",
          "prices cross-checked with the market · July 2026",
          "prezzi incrociati col mercato · luglio 2026",
          "Preise mit dem Markt abgeglichen · Juli 2026",
          "prix recoupés avec le marché · juillet 2026")}</span>
      </div>

      <h2 className="font-sans font-medium text-h2">
        <WordReveal as="span" text={tr(lang, "Sin sustos:", "Sense ensurts:", "No scares:", "Niente spaventi:", "Keine Schrecken:", "Pas de frayeurs :")} className="block" />
        <em className="font-serif italic">
          <WordReveal as="span" text={tr(lang, "precio cerrado antes de empezar.", "preu tancat abans de començar.", "fixed price before we start.", "prezzo chiuso prima di iniziare.", "Festpreis steht vor Beginn fest.", "prix ferme avant de commencer.")} delay={0.18} />
        </em>
      </h2>

      <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
        {tr(lang,
          "El 50% arranca el trabajo, el 50% restante al entregar. Hitos cerrados, no improvisados. Y la propiedad, sin trampa: pago único → el código es tuyo para siempre; mensualidad → lo custodio yo mientras el plan esté activo, y te lo llevas cuando quieras con un rescate fijo. Jamás de rehén.",
          "El 50% engega el treball, el 50% restant en lliurar. Fites tancades, no improvisades. I la propietat, sense trampa: pagament únic → el codi és teu per sempre; mensualitat → el custodio jo mentre el pla estigui actiu, i te l'emportes quan vulguis amb un rescat fix. Mai ostatge.",
          "50% kicks off the work, the remaining 50% on delivery. Closed milestones, not improvised. And ownership, no tricks: one-off payment → the code is yours forever; monthly → I custody it while the plan is active, and you take it with you whenever you want for a fixed buyout. Never a hostage.",
          "Il 50% avvia il lavoro, il restante 50% alla consegna. Traguardi chiusi, non improvvisati. E la proprietà, senza trucchi: pagamento unico → il codice è tuo per sempre; mensilità → lo custodisco io finché il piano è attivo, e te lo porti via quando vuoi con un riscatto fisso. Mai ostaggio.",
          "50 % starten die Arbeit, die restlichen 50 % bei Übergabe. Feste Meilensteine, nicht improvisiert. Und das Eigentum, ohne Tricks: Einmalzahlung → der Code gehört für immer dir; monatlich → ich verwahre ihn, solange der Plan läuft, und du nimmst ihn jederzeit mit — für eine feste Ablöse. Niemals eine Geisel.",
          "50 % démarrent le travail, les 50 % restants à la livraison. Jalons fermes, pas improvisés. Et la propriété, sans piège : paiement unique → le code est à toi pour toujours ; mensualité → je le garde tant que le forfait est actif, et tu repars avec quand tu veux pour un rachat fixe. Jamais en otage.")}
      </p>

      <div className="mt-16 md:mt-20">
        {combos.map((c) => (
          <Reveal key={c.idx}
            data-nota={
              c.idx === "B"
                ? tr(lang,
                    "arranque 400€ y 100€/mes desde el mes 2; primer mes de mantenimiento gratis",
                    "engegada 400€ i 100€/mes des del mes 2; primer mes de manteniment gratis",
                    "€400 setup and €100/month from month 2; first maintenance month free",
                    "avvio 400 € e 100 €/mese dal mese 2; primo mese di manutenzione gratis",
                    "400 € Start und 100 €/Monat ab Monat 2; erster Pflegemonat gratis",
                    "démarrage 400 € et 100 €/mois dès le mois 2 ; premier mois de maintenance offert")
                : c.idx === "C"
                  ? tr(lang,
                      "mensualidad según plan, sin permanencia; rescate de la web: 2–3 mensualidades",
                      "mensualitat segons pla, sense permanència; rescat de la web: 2–3 mensualitats",
                      "monthly fee per plan, no lock-in; website buyout: 2–3 monthly fees",
                      "mensilità secondo piano, senza vincoli; riscatto del sito: 2–3 mensilità",
                      "Monatsbeitrag je nach Plan, keine Mindestlaufzeit; Ablöse der Website: 2–3 Monatsraten",
                      "mensualité selon le forfait, sans engagement ; rachat du site : 2-3 mensualités")
                  : undefined
            }
            className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink/18 py-12 last:border-b md:py-16">
            <div className="col-span-12 md:col-span-3">
              <span className="font-serif italic text-5xl text-gold md:text-6xl">{c.idx}</span>
              <h3 className="mt-4 font-sans text-2xl font-medium text-ink md:text-3xl">{c.name}</h3>
              <p className="lbl mt-3 text-ochre">{c.meta}</p>
              <p className="mt-4 font-sans text-3xl font-medium tracking-tight text-ink md:text-4xl">{c.price}</p>
              {(c.idx === "B" || c.idx === "C") && (
                <p className="mt-4 max-w-[280px] font-mono text-[13px] leading-relaxed text-ink">
                  {c.idx === "B"
                    ? tr(lang,
                        "condiciones a la vista: 400€ de arranque y 100€/mes desde el mes 2 (el primer mes entra gratis).",
                        "condicions a la vista: 400€ d'engegada i 100€/mes des del mes 2 (el primer mes hi entra gratis).",
                        "terms in plain sight: €400 setup and €100/month from month 2 (the first month is on us).",
                        "condizioni in chiaro: 400 € di avvio e 100 €/mese dal mese 2 (il primo mese è incluso).",
                        "Bedingungen offen: 400 € Start und 100 €/Monat ab Monat 2 (der erste Monat ist inklusive).",
                        "conditions en clair : 400 € de démarrage puis 100 €/mois dès le mois 2 (le premier mois est offert).")
                    : tr(lang,
                        "condiciones a la vista: mensualidad según el plan, sin permanencia. La web se rescata por 2–3 mensualidades, escrito.",
                        "condicions a la vista: mensualitat segons el pla, sense permanència. La web es rescata per 2–3 mensualitats, per escrit.",
                        "terms in plain sight: monthly fee per plan, no lock-in. The website can be bought out for 2–3 monthly fees, in writing.",
                        "condizioni in chiaro: mensilità secondo il piano, senza vincoli. Il sito si riscatta con 2–3 mensilità, per iscritto.",
                        "Bedingungen offen: Monatsbeitrag je nach Plan, keine Bindung. Die Website löst du für 2–3 Monatsraten aus — schriftlich.",
                        "conditions en clair : mensualité selon le forfait, sans engagement. Le site se rachète pour 2-3 mensualités, par écrit.")}
                </p>
              )}

              {/* el botón que NO cobra: abre WhatsApp para hablarlo */}
              <button
                type="button"
                onClick={() => { setNombre(""); setCta(c); }}
                className="lbl mt-6 inline-flex items-center gap-2 rounded-full border border-ink/35 px-4 py-2.5 text-ink transition-colors hover:border-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {tr(lang, "hablar de este combo ↗", "parlar d'aquest combo ↗", "talk about this combo ↗", "parla di questo combo ↗", "über dieses Combo sprechen ↗", "parler de ce combo ↗")}
              </button>
              <p className="mt-2 max-w-[240px] font-mono text-[10px] leading-snug text-mute">
                {tr(lang, "no es un pago — se abre WhatsApp para hablarlo", "no és un pagament — s'obre WhatsApp per parlar-ne", "not a payment — it opens WhatsApp to talk it over", "non è un pagamento — apre WhatsApp per parlarne", "keine Zahlung — öffnet WhatsApp zum Reden", "pas un paiement — ouvre WhatsApp pour en parler")}
              </p>
            </div>

            <div className="col-span-12 md:col-span-5">
              <p className="font-mono text-[13.5px] leading-relaxed text-mute">{c.para}</p>
              <dl className="mt-6 space-y-2.5">
                {c.lineas.map((l, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2.5">
                    <dt className="font-mono text-[13px] leading-relaxed text-ink">{l[0]}</dt>
                    <dd className="whitespace-nowrap font-sans font-medium text-ink">{l[1]}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="col-span-12 grid gap-6 sm:grid-cols-2 md:col-span-4 md:gap-8">
              <div>
                <span className="lbl text-ochre">{tr(lang, "entra", "hi entra", "included", "incluso", "drin", "inclus")}</span>
                <ul className="mt-3 space-y-2">
                  {c.entra.map((e, i) => (
                    <li key={i} className="font-mono text-[13px] leading-relaxed text-ink">✓ {e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="lbl text-mute">{tr(lang, "no entra", "no hi entra", "not included", "non incluso", "nicht drin", "non inclus")}</span>
                <ul className="mt-3 space-y-2">
                  {c.noentra.map((e, i) => (
                    <li key={i} className="font-mono text-[13px] leading-relaxed text-mute">— {e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* nota de la casa: las condiciones de B y C se leen tan grande como
          la promesa — pedido literal de Gerard (v3.28) */}
      <p className="mt-14 max-w-2xl border-l-2 border-ochre pl-5 font-mono text-[13.5px] leading-relaxed text-ink">
        {tr(lang,
          "Las condiciones de B y C (si son mensuales: permanencia mínima o rescate) van escritas dentro, no escondidas — sin letra pequeña. Si una condición importa, se ve igual de grande que la promesa.",
          "Les condicions de B i C (si són mensualitats: permanència mínima o rescat) van escrites dins, no amagades — sense lletra petita. Si una condició importa, es veu igual de gran que la promesa.",
          "The terms of B and C (when monthly: minimum term or buyout) are written inside, not hidden — no fine print. If a condition matters, it's printed as large as the promise.",
          "Le condizioni di B e C (se in abbonamento: durata minima o riscatto) sono scritte dentro, non nascoste — niente caratteri piccoli. Se una condizione conta, si vede grande quanto la promessa.",
          "Die Bedingungen von B und C (bei Monatsplänen: Mindestlaufzeit oder Ablöse) stehen offen im Text, nicht versteckt — kein Kleingedrucktes. Wenn eine Bedingung zählt, steht sie so groß da wie das Versprechen.",
          "Les conditions de B et C (quand c'est mensuel : durée minimum ou rachat) sont écrites dans le texte, pas cachées — pas de petites lignes. Si une condition compte, elle s'affiche aussi gros que la promesse.")}
      </p>

      {/* la letra no-pequeña */}
      <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-2 md:gap-16">
        <div>
          <span className="lbl text-ochre">{tr(lang, "la letra no-pequeña", "la lletra no-petita", "the not-so-small print", "le clausole non-piccole", "das nicht-kleine Kleingedruckte", "les clauses pas-si-petites")}</span>
          <ul className="mt-6 space-y-3">
            {condiciones.map((t, i) => (
              <li key={i} className="font-mono text-[13px] leading-relaxed text-mute">— {t}</li>
            ))}
          </ul>
        </div>
        <div>
          <span className="lbl text-ochre">{tr(lang, "fuera de España", "fora d'Espanya", "outside Spain", "fuori dalla Spagna", "außerhalb Spaniens", "hors d'Espagne")}</span>
          <p className="mt-6 font-serif italic text-xl leading-snug text-ink md:text-2xl">
            {tr(lang,
              "«4 meses de web gestionada gratis → 2 meses a 10€/mes → 49€/mes para siempre.»",
              "«4 mesos de web gestionada gratis → 2 mesos a 10€/mes → 49€/mes per sempre.»",
              "«4 months of managed website free → 2 months at €10/month → €49/month forever.»",
              "«4 mesi di sito gestito gratis → 2 mesi a 10 €/mese → 49 €/mese per sempre.»",
              "«4 Monate betreute Website gratis → 2 Monate für 10 €/Monat → 49 €/Monat für immer.»",
              "« 4 mois de site géré gratuits → 2 mois à 10 €/mois → 49 €/mois pour toujours. »")}
          </p>
          <p className="mt-4 font-mono text-[13px] leading-relaxed text-mute">
            {tr(lang,
              "Para negocios con sede fuera de España. Soporte: 2 rondas de cambios al mes (máx. 6, agrupados en 2 entregas). Y el primer mes de C1, aquí o allí: 150€ (50% dto.).",
              "Per a negocis amb seu fora d'Espanya. Suport: 2 rondes de canvis al mes (màx. 6, agrupats en 2 lliuraments). I el primer mes de C1, aquí o allà: 150€ (50% dte.).",
              "For businesses based outside Spain. Support: 2 rounds of changes a month (max 6, grouped in 2 deliveries). And the first month of C1, here or there: €150 (50% off).",
              "Per attività con sede fuori dalla Spagna. Supporto: 2 giri di modifiche al mese (max 6, raggruppate in 2 consegne). E il primo mese di C1, qui o lì: 150 € (50% sconto).",
              "Für Betriebe mit Sitz außerhalb Spaniens. Support: 2 Änderungsrunden im Monat (max. 6, gebündelt in 2 Lieferungen). Und der erste Monat von C1, hier wie dort: 150 € (50 % Rabatt).",
              "Pour les commerces basés hors d'Espagne. Support : 2 séries de modifications par mois (max 6, regroupées en 2 livraisons). Et le premier mois de C1, ici ou là : 150 € (-50 %).")}
          </p>
        </div>
      </div>

      <p className="mt-16 font-mono text-[12.5px] leading-relaxed text-mute">
        {tr(lang,
          "Precios de partida verificados contra el mercado español (julio 2026): nada por encima; la IA a medida, incluso por debajo. Condiciones = práctica estándar del sector, no asesoría legal.",
          "Preus de partida verificats contra el mercat espanyol (juliol 2026): res per sobre; la IA a mida, fins i tot per sota. Condicions = pràctica estàndard del sector, no assessoria legal.",
          "Starting prices verified against the Spanish market (July 2026): nothing above; custom AI, even below. Terms = standard sector practice, not legal advice.",
          "Prezzi di partenza verificati contro il mercato spagnolo (luglio 2026): niente sopra; l'IA su misura, persino sotto. Condizioni = prassi standard del settore, non consulenza legale.",
          "Startpreise gegen den spanischen Markt geprüft (Juli 2026): nichts darüber; KI nach Maß sogar darunter. Bedingungen = übliche Branchenpraxis, keine Rechtsberatung.",
          "Prix de départ vérifiés face au marché espagnol (juillet 2026) : rien au-dessus ; l'IA sur mesure, même en dessous. Conditions = pratique standard du secteur, pas un conseil juridique.")}
      </p>

      {/* ── tarjeta WhatsApp: pide el nombre, no cobra nada ── */}
      {cta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tr(lang, `Hablar del combo ${cta.idx} por WhatsApp`, `Parlar del combo ${cta.idx} per WhatsApp`, `Talk about combo ${cta.idx} on WhatsApp`, `Parlare del combo ${cta.idx} su WhatsApp`, `Über Combo ${cta.idx} auf WhatsApp sprechen`, `Parler du combo ${cta.idx} sur WhatsApp`)}
          onClick={() => setCta(null)}
          className="fixed inset-0 z-[145] grid place-items-center bg-night/60 px-4 backdrop-blur-[6px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[min(480px,94vw)] rounded-2xl border border-ink/18 bg-paper p-6 text-ink shadow-[0_40px_90px_-30px_rgba(10,8,6,0.55)] md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="lbl text-ochre">
                {tr(lang, "whatsapp · aquí no se cobra nada", "whatsapp · aquí no es cobra res", "whatsapp · nothing gets charged here", "whatsapp · qui non si paga niente", "whatsapp · hier wird nichts abgebucht", "whatsapp · rien ne se paie ici")}
              </span>
              <button
                type="button"
                onClick={() => setCta(null)}
                aria-label={tr(lang, "Cerrar", "Tancar", "Close", "Chiudi", "Schließen", "Fermer")}
                className="lbl -mr-1 -mt-1 rounded-full border border-ink/24 px-2.5 py-1 transition-colors hover:border-ink/50"
              >✕</button>
            </div>

            <h3 className="mt-4 font-serif italic text-2xl leading-tight md:text-[28px]">
              {tr(lang, `Hablemos del combo ${cta.idx}.`, `Parlem del combo ${cta.idx}.`, `Let's talk about combo ${cta.idx}.`, `Parliamo del combo ${cta.idx}.`, `Sprechen wir über Combo ${cta.idx}.`, `Parlons du combo ${cta.idx}.`)}
            </h3>
            <p className="mt-1 font-mono text-[13px] text-mute">{cta.name} · {cta.price}</p>

            <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-mute">
              {tr(lang,
                "Desde la web no se compra nada: no hay carrito ni tarjeta. Este botón solo abre una conversación conmigo — y si cuadra, después te cuento con calma cómo se paga. Lo del nombre es para saber a quién saludo; si prefieres no decirlo, entra igual.",
                "Des del web no es compra res: no hi ha carretó ni targeta. Aquest botó només obre una conversa amb mi — i si quadra, després t'explico amb calma com es paga. Allò del nom és per saber a qui saludo; si prefereixes no dir-lo, hi entres igual.",
                "Nothing is bought from the website: no cart, no card. This button only opens a conversation with me — and if it fits, I'll calmly explain how payment works afterwards. The name is just so I know who I'm greeting; if you'd rather not say, come in anyway.",
                "Dal sito non si compra niente: niente carrello né carta. Questo pulsante apre solo una conversazione con me — e se quadra, dopo ti spiego con calma come si paga. Il nome serve solo per sapere chi saluto; se preferisci non dirlo, entra lo stesso.",
                "Auf der Website wird nichts gekauft: kein Warenkorb, keine Karte. Dieser Knopf öffnet nur ein Gespräch mit mir — und wenn es passt, erkläre ich dir danach in Ruhe, wie die Zahlung läuft. Der Name ist nur, damit ich weiß, wen ich begrüße; wenn du ihn nicht sagen willst, komm trotzdem rein.",
                "On n'achète rien depuis le site : pas de panier ni de carte. Ce bouton ouvre juste une conversation avec moi — et si ça colle, je t'explique ensuite calmement comment se passe le paiement. Le prénom sert seulement à savoir qui je salue ; si tu préfères ne pas le dire, entre quand même.")}
            </p>

            <label className="lbl mt-6 block text-mute" htmlFor="cta-nombre">
              {tr(lang, "Tu nombre (opcional)", "El teu nom (opcional)", "Your name (optional)", "Il tuo nome (facoltativo)", "Dein Name (optional)", "Ton prénom (facultatif)")}
            </label>
            <input
              ref={inputRef}
              id="cta-nombre"
              type="text"
              value={nombre}
              maxLength={60}
              onChange={(e) => setNombre(e.target.value)}
              placeholder={tr(lang, "¿Cómo te llamas?", "Com et dius?", "What's your name?", "Come ti chiami?", "Wie heißt du?", "Comment tu t'appelles ?")}
              className="mt-2 w-full rounded-lg border border-ink/30 bg-transparent px-4 py-3 font-sans text-base text-ink placeholder:text-mute/60 focus:border-ink/60 focus:outline-none"
            />
            <p className="mt-2 font-mono text-[10px] leading-snug text-mute/80">
              {tr(lang, "Se queda en tu móvil: no se guarda en ningún servidor.", "Es queda al teu mòbil: no es desa a cap servidor.", "It stays on your phone: it's not stored on any server.", "Resta sul tuo telefono: non viene salvato su nessun server.", "Bleibt auf deinem Handy: Es wird auf keinem Server gespeichert.", "Il reste sur ton téléphone : il n'est enregistré sur aucun serveur.")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={waMensaje(lang, cta, nombre)}
                target="_blank"
                rel="noopener noreferrer"
                className="lbl inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-paper transition-opacity hover:opacity-85"
              >
                {tr(lang, "abrir WhatsApp ↗", "obrir WhatsApp ↗", "open WhatsApp ↗", "apri WhatsApp ↗", "WhatsApp öffnen ↗", "ouvrir WhatsApp ↗")}
              </a>
              <a
                href={waMensaje(lang, cta, "")}
                target="_blank"
                rel="noopener noreferrer"
                className="group lbl text-mute transition-colors hover:text-ink"
              >
                {tr(lang, "prefiero entrar sin nombre", "prefereixo entrar sense nom", "I'd rather go in without a name", "preferisco entrare senza nome", "lieber ohne Namen rein", "je préfère entrer sans nom")}{" "}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
