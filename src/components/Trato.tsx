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
    name: "La web de la clínica",
    price: "1.200€",
    meta: "pago único · tuya para siempre · 90/100 o no la pagas",
    para: "Todo lo que necesita tu clínica para que pidan cita solos: citas online con un dedo, asistente que contesta 24/7 con tus precios y tu agenda, SEO local de tu ciudad y ficha de Google optimizada. Tres semanas, precio cerrado por escrito.",
    lineas: [
      ["Citas online + asistente 24/7", "incluido"],
      ["SEO local de tu ciudad", "incluido"],
      ["Ficha de Google + datos estructurados", "incluido"],
    ],
    entra: ["Citas online con un dedo", "Asistente 24/7 con tus precios y agenda", "SEO local de tu ciudad", "Ficha de Google optimizada", "Tuya para siempre (código y diseño)"],
    noentra: ["Hosting y mantenimiento (opcional: plan B)"],
  },
  {
    idx: "B",
    name: "La clínica, cuidada",
    price: "400€ + 100€/mes",
    meta: "todo lo del A + mantenimiento · primer mes gratis · sin permanencia",
    para: "Todo lo del plan A y yo me encargo de que siga viva: hosting, seguridad, cambios de contenido cuando los pidas y un informe mensual de cuántas citas ha traído la web.",
    lineas: [["Arranque completo", "400€"], ["Mantenimiento (hosting, seguridad, cambios, informe)", "100€/mes"], ["Primer mes de mantenimiento", "gratis"]],
    entra: ["Todo lo del plan A", "Hosting y seguridad", "Cambios de contenido", "Informe mensual de citas"],
    noentra: ["Vídeos para redes (plan C)"],
  },
  {
    idx: "C",
    name: "La clínica y sus redes",
    price: "400€/mes",
    meta: "todo lo del B + 3 vídeos al mes",
    para: "Todo lo del plan B y además 3 vídeos verticales al mes para tus redes: tu clínica hablando cada semana, con tu tono y tu barrio.",
    lineas: [["Mantenimiento completo (plan B)", "100€/mes"], ["3 vídeos verticales al mes", "300€/mes"]],
    entra: ["Todo lo del plan B", "3 vídeos al mes para redes"],
    noentra: ["Vídeos fuera del paquete"],
  },
  {
    idx: "D",
    name: "A tu manera",
    price: "a medida",
    meta: "cuéntame qué necesitas y te lo presupuesto",
    para: "¿No encajas en ningún plan? Cuéntame qué necesitas por WhatsApp y te digo qué haría y cuánto cuesta — sin compromiso y en cristiano.",
    lineas: [["Presupuesto personalizado, cerrado por escrito", "según lo que necesites"]],
    entra: ["Lo que tu clínica pida", "Precio cerrado antes de empezar"],
    noentra: ["Nada escondido — todo se habla antes"],
  },
];

const COMBOS_CA: Combo[] = [
  {
    idx: "A",
    name: "La web de la clínica",
    price: "1.200€",
    meta: "pagament únic · teva per sempre · 90/100 o no la pagues",
    para: "Tot el que necessita la teva clínica perquè demanin cita sols: cites online amb un dit, assistent que contesta 24/7 amb els teus preus i la teva agenda, SEO local de la teva ciutat i fitxa de Google optimitzada. Tres setmanes, preu tancat per escrit.",
    lineas: [
      ["Cites online + assistent 24/7", "inclòs"],
      ["SEO local de la teva ciutat", "inclòs"],
      ["Fitxa de Google + dades estructurades", "inclòs"],
    ],
    entra: ["Cites online amb un dit", "Assistent 24/7 amb els teus preus i agenda", "SEO local de la teva ciutat", "Fitxa de Google optimitzada", "Teva per sempre (codi i disseny)"],
    noentra: ["Allotjament i manteniment (opcional: pla B)"],
  },
  {
    idx: "B",
    name: "La clínica, cuidada",
    price: "400€ + 100€/mes",
    meta: "tot el de l'A + manteniment · primer mes gratis · sense permanència",
    para: "Tot el del pla A i jo m'encarrego que segueixi viva: allotjament, seguretat, canvis de contingut quan els demanis i un informe mensual de quantes cites ha portat la web.",
    lineas: [["Engegada completa", "400€"], ["Manteniment (allotjament, seguretat, canvis, informe)", "100€/mes"], ["Primer mes de manteniment", "gratis"]],
    entra: ["Tot el del pla A", "Allotjament i seguretat", "Canvis de contingut", "Informe mensual de cites"],
    noentra: ["Vídeos per a xarxes (pla C)"],
  },
  {
    idx: "C",
    name: "La clínica i les seves xarxes",
    price: "400€/mes",
    meta: "tot el del B + 3 vídeos al mes",
    para: "Tot el del pla B i a més 3 vídeos verticals al mes per a les teves xarxes: la teva clínica parlant cada setmana, amb el teu to i el teu barri.",
    lineas: [["Manteniment complet (pla B)", "100€/mes"], ["3 vídeos verticals al mes", "300€/mes"]],
    entra: ["Tot el del pla B", "3 vídeos al mes per a xarxes"],
    noentra: ["Vídeos fora del paquet"],
  },
  {
    idx: "D",
    name: "A la teva manera",
    price: "a mida",
    meta: "explica'm què necessites i te'l pressuposto",
    para: "No encaixes en cap pla? Explica'm què necessites per WhatsApp i et dic què faria i quant costa — sense compromís i en cristià.",
    lineas: [["Pressupost personalitzat, tancat per escrit", "segons el que necessitis"]],
    entra: ["El que la teva clínica demani", "Preu tancat abans de començar"],
    noentra: ["Res amagat — tot es parla abans"],
  },
];


const COMBOS_EN: Combo[] = [
  {
    idx: "A",
    name: "The clinic's website",
    price: "€1,200",
    meta: "one-off · yours forever · 90/100 or you don't pay",
    para: "Everything your clinic needs so patients book on their own: one-tap online booking, an assistant that answers 24/7 with your real prices and schedule, local SEO for your city and an optimised Google profile. Three weeks, fixed price in writing.",
    lineas: [
      ["Online booking + 24/7 assistant", "included"],
      ["Local SEO for your city", "included"],
      ["Google profile + structured data", "included"],
    ],
    entra: ["One-tap online booking", "24/7 assistant with your prices and schedule", "Local SEO for your city", "Optimised Google profile", "Yours forever (code and design)"],
    noentra: ["Hosting and maintenance (optional: plan B)"],
  },
  {
    idx: "B",
    name: "The cared-for clinic",
    price: "€400 + €100/month",
    meta: "everything in A + care · first month free · no lock-in",
    para: "Everything in plan A and I keep it alive: hosting, security, content changes when you ask and a monthly report of how many bookings the website brought in.",
    lineas: [["Full setup", "€400"], ["Care (hosting, security, changes, report)", "€100/month"], ["First care month", "free"]],
    entra: ["Everything in plan A", "Hosting and security", "Content changes", "Monthly bookings report"],
    noentra: ["Social videos (plan C)"],
  },
  {
    idx: "C",
    name: "The clinic and its socials",
    price: "€400/month",
    meta: "everything in B + 3 videos a month",
    para: "Everything in plan B plus 3 vertical videos a month for your socials: your clinic talking every week, with your tone and your neighbourhood.",
    lineas: [["Full care (plan B)", "€100/month"], ["3 vertical videos a month", "€300/month"]],
    entra: ["Everything in plan B", "3 social videos a month"],
    noentra: ["Videos outside the package"],
  },
  {
    idx: "D",
    name: "Your way",
    price: "custom",
    meta: "tell me what you need and I'll quote it",
    para: "Don't fit any plan? Tell me what you need on WhatsApp and I'll tell you what I'd do and what it costs — no strings, in plain words.",
    lineas: [["Custom quote, closed in writing", "depends on what you need"]],
    entra: ["Whatever your clinic needs", "Fixed price before we start"],
    noentra: ["Nothing hidden — everything is discussed first"],
  },
];

const COMBOS_IT: Combo[] = [
  {
    idx: "A",
    name: "Il sito della clinica",
    price: "1.200 €",
    meta: "pagamento unico · tuo per sempre · 90/100 o non lo paghi",
    para: "Tutto ciò di cui la tua clinica ha bisogno perché prenotino da soli: prenotazioni online con un dito, assistente che risponde 24/7 con i tuoi prezzi e la tua agenda, SEO locale della tua città e scheda Google ottimizzata. Tre settimane, prezzo chiuso per iscritto.",
    lineas: [
      ["Prenotazioni online + assistente 24/7", "incluso"],
      ["SEO locale della tua città", "incluso"],
      ["Scheda Google + dati strutturati", "incluso"],
    ],
    entra: ["Prenotazioni online con un dito", "Assistente 24/7 con prezzi e agenda reali", "SEO locale della tua città", "Scheda Google ottimizzata", "Tuo per sempre (codice e design)"],
    noentra: ["Hosting e manutenzione (opzionale: piano B)"],
  },
  {
    idx: "B",
    name: "La clinica, curata",
    price: "400 € + 100 €/mese",
    meta: "tutto il piano A + manutenzione · primo mese gratis · senza vincoli",
    para: "Tutto il piano A e io mi occupo che resti viva: hosting, sicurezza, modifiche ai contenuti quando le chiedi e un report mensile di quante prenotazioni ha portato il sito.",
    lineas: [["Avvio completo", "400 €"], ["Manutenzione (hosting, sicurezza, modifiche, report)", "100 €/mese"], ["Primo mese di manutenzione", "gratis"]],
    entra: ["Tutto il piano A", "Hosting e sicurezza", "Modifiche ai contenuti", "Report mensile delle prenotazioni"],
    noentra: ["Video per i social (piano C)"],
  },
  {
    idx: "C",
    name: "La clinica e i suoi social",
    price: "400 €/mese",
    meta: "tutto il piano B + 3 video al mese",
    para: "Tutto il piano B più 3 video verticali al mese per i tuoi social: la tua clinica che parla ogni settimana, con il tuo tono e il tuo quartiere.",
    lineas: [["Manutenzione completa (piano B)", "100 €/mese"], ["3 video verticali al mese", "300 €/mese"]],
    entra: ["Tutto il piano B", "3 video al mese per i social"],
    noentra: ["Video fuori dal pacchetto"],
  },
  {
    idx: "D",
    name: "A modo tuo",
    price: "su misura",
    meta: "dimmi cosa ti serve e te lo preventivo",
    para: "Non rientri in nessun piano? Raccontami cosa ti serve su WhatsApp e ti dico cosa farei e quanto costa — senza impegno e in parole semplici.",
    lineas: [["Preventivo personalizzato, chiuso per iscritto", "in base alle tue esigenze"]],
    entra: ["Quello che serve alla tua clinica", "Prezzo chiuso prima di iniziare"],
    noentra: ["Niente di nascosto — tutto si discute prima"],
  },
];

const COMBOS_DE: Combo[] = [
  {
    idx: "A",
    name: "Die Website der Praxis",
    price: "1.200 €",
    meta: "Einmalzahlung · gehört für immer dir · 90/100 oder du zahlst nicht",
    para: "Alles, was deine Praxis braucht, damit Patienten von selbst buchen: Online-Termine mit einem Finger, Assistent, der rund um die Uhr mit deinen Preisen und deinem Kalender antwortet, lokales SEO für deine Stadt und optimiertes Google-Profil. Drei Wochen, Festpreis schriftlich.",
    lineas: [
      ["Online-Termine + 24/7-Assistent", "inklusive"],
      ["Lokales SEO für deine Stadt", "inklusive"],
      ["Google-Profil + strukturierte Daten", "inklusive"],
    ],
    entra: ["Online-Termine mit einem Finger", "24/7-Assistent mit echten Preisen und Kalender", "Lokales SEO für deine Stadt", "Optimiertes Google-Profil", "Gehört für immer dir (Code und Design)"],
    noentra: ["Hosting und Pflege (optional: Plan B)"],
  },
  {
    idx: "B",
    name: "Die gepflegte Praxis",
    price: "400 € + 100 €/Monat",
    meta: "alles aus A + Pflege · erster Monat gratis · keine Bindung",
    para: "Alles aus Plan A, und ich sorge dafür, dass sie am Leben bleibt: Hosting, Sicherheit, Inhaltsänderungen, wenn du sie brauchst, und ein Monatsbericht darüber, wie viele Termine die Website gebracht hat.",
    lineas: [["Kompletter Start", "400 €"], ["Pflege (Hosting, Sicherheit, Änderungen, Bericht)", "100 €/Monat"], ["Erster Pflegemonat", "gratis"]],
    entra: ["Alles aus Plan A", "Hosting und Sicherheit", "Inhaltsänderungen", "Monatlicher Terminbericht"],
    noentra: ["Social-Videos (Plan C)"],
  },
  {
    idx: "C",
    name: "Die Praxis und ihre Kanäle",
    price: "400 €/Monat",
    meta: "alles aus B + 3 Videos im Monat",
    para: "Alles aus Plan B plus 3 vertikale Videos im Monat für deine Kanäle: deine Praxis spricht jede Woche, mit deinem Ton und deinem Viertel.",
    lineas: [["Komplette Pflege (Plan B)", "100 €/Monat"], ["3 vertikale Videos im Monat", "300 €/Monat"]],
    entra: ["Alles aus Plan B", "3 Social-Videos im Monat"],
    noentra: ["Videos außerhalb des Pakets"],
  },
  {
    idx: "D",
    name: "Ganz nach dir",
    price: "nach Maß",
    meta: "sag mir, was du brauchst, und ich kalkuliere es",
    para: "Passt kein Plan? Erzähl mir auf WhatsApp, was du brauchst, und ich sage dir, was ich tun würde und was es kostet — unverbindlich und in klaren Worten.",
    lineas: [["Individuelles Angebot, schriftlich festgelegt", "je nachdem, was du brauchst"]],
    entra: ["Was deine Praxis braucht", "Festpreis vor Beginn"],
    noentra: ["Nichts versteckt — alles wird vorher besprochen"],
  },
];

const COMBOS_FR: Combo[] = [
  {
    idx: "A",
    name: "Le site de la clinique",
    price: "1 200 €",
    meta: "paiement unique · à toi pour toujours · 90/100 ou tu ne paies pas",
    para: "Tout ce dont ta clinique a besoin pour que les patients prennent rendez-vous seuls : réservation en ligne d'un doigt, assistant qui répond 24 h/24 avec tes vrais prix et ton agenda, SEO local de ta ville et fiche Google optimisée. Trois semaines, prix ferme par écrit.",
    lineas: [
      ["Réservation en ligne + assistant 24 h/24", "inclus"],
      ["SEO local de ta ville", "inclus"],
      ["Fiche Google + données structurées", "inclus"],
    ],
    entra: ["Réservation en ligne d'un doigt", "Assistant 24 h/24 avec prix et agenda réels", "SEO local de ta ville", "Fiche Google optimisée", "À toi pour toujours (code et design)"],
    noentra: ["Hébergement et maintenance (option : plan B)"],
  },
  {
    idx: "B",
    name: "La clinique, entretenue",
    price: "400 € + 100 €/mois",
    meta: "tout le plan A + maintenance · premier mois offert · sans engagement",
    para: "Tout le plan A et je m'occupe de la garder vivante : hébergement, sécurité, modifications de contenu quand tu les demandes et un rapport mensuel du nombre de rendez-vous apportés par le site.",
    lineas: [["Démarrage complet", "400 €"], ["Maintenance (hébergement, sécurité, modifications, rapport)", "100 €/mois"], ["Premier mois de maintenance", "offert"]],
    entra: ["Tout le plan A", "Hébergement et sécurité", "Modifications de contenu", "Rapport mensuel des rendez-vous"],
    noentra: ["Vidéos pour les réseaux (plan C)"],
  },
  {
    idx: "C",
    name: "La clinique et ses réseaux",
    price: "400 €/mois",
    meta: "tout le plan B + 3 vidéos par mois",
    para: "Tout le plan B plus 3 vidéos verticales par mois pour tes réseaux : ta clinique qui parle chaque semaine, avec ton ton et ton quartier.",
    lineas: [["Maintenance complète (plan B)", "100 €/mois"], ["3 vidéos verticales par mois", "300 €/mois"]],
    entra: ["Tout le plan B", "3 vidéos par mois pour les réseaux"],
    noentra: ["Vidéos hors forfait"],
  },
  {
    idx: "D",
    name: "À ta façon",
    price: "sur mesure",
    meta: "dis-moi ce qu'il te faut et je te le devis",
    para: "Aucun plan ne te va ? Raconte-moi ce qu'il te faut sur WhatsApp et je te dis ce que je ferais et combien ça coûte — sans engagement et en mots simples.",
    lineas: [["Devis personnalisé, ferme par écrit", "selon tes besoins"]],
    entra: ["Ce que ta clinique demande", "Prix ferme avant de commencer"],
    noentra: ["Rien de caché — tout se discute avant"],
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
  "Combo A (1.200€, pago único): la web de la clínica completa — citas online, asistente 24/7, SEO local y ficha de Google — y código y diseño tuyos para siempre.",
  "El pago único compra lo que se compra una vez: código y diseño. Nada recurrente entra — hosting, dominio y, si la web usa IA, la API: van a tu nombre, o dentro del plan mensual y los llevo yo.",
  "Combos B y C (mensualidad): mientras el plan está activo yo alojo, mantengo y custodio el código.",
  "Si algún día quieres llevarte la web y cuidarla tú: pagas una única vez el equivalente a 2–3 mensualidades y en 7 días laborables te doy código, diseño y accesos.",
  "Combo B: el primer mes de mantenimiento es gratis; la primera factura llega en el mes 2.",
  "Combo C (400€/mes): incluye el mantenimiento completo del B (100€/mes) más 3 vídeos al mes (300€/mes).",
  "Treinta días sin pago → el servicio se pausa. Sin drama ni letra pequeña.",
  "Asistente con límite fijo: 300 mensajes/mes incluidos. Si te los pasas, se cotiza aparte — y te aviso antes, no después.",
  "¿No sabes qué necesitas? Cuéntamelo por WhatsApp: te lo presupuesto en 24 h, sin compromiso.",
  "¿Dudas con algún punto? Pregunta antes de firmar: te lo explico con ejemplos de tu negocio, en cristiano.",
];

const CONDICIONES_CA: string[] = [
  "La regla d'or: el codi és de qui el paga.",
  "Combo A (1.200€, pagament únic): la web de la clínica completa — cites online, assistent 24/7, SEO local i fitxa de Google — i codi i disseny teus per sempre.",
  "El pagament únic compra el que es compra una vegada: codi i disseny. Res de recurrent hi entra — allotjament, domini i, si la web fa servir IA, l'API: van al teu nom, o dins del pla mensual i els porto jo.",
  "Combos B i C (mensualitat): mentre el pla estigui actiu jo allotjo, mantinc i custodio el codi.",
  "Si algun dia vols endur-te la web i cuidar-la tu: pagues una única vegada l'equivalent a 2–3 mensualitats i en 7 dies hàbils et dono codi, disseny i accessos.",
  "Combo B: el primer mes de manteniment és gratis; la primera factura arriba al mes 2.",
  "Combo C (400€/mes): inclou el manteniment complet del B (100€/mes) més 3 vídeos al mes (300€/mes).",
  "Trenta dies sense pagament → el servei es pausa. Sense drama ni lletra petita.",
  "Assistent amb límit fix: 300 missatges/mes inclosos. Si te'ls passes, es pressuposta a part — i t'aviso abans, no després.",
  "No saps què necessites? Explica-m'ho per WhatsApp: te'l pressuposto en 24 h, sense compromís.",
  "Dubtes amb algun punt? Pregunta abans de signar: t'ho explico amb exemples del teu negoci, en cristià.",
];

const CONDICIONES_EN: string[] = [
  "The golden rule: the code belongs to whoever pays for it.",
  "Combo A (€1,200, one-off): the complete clinic website — online booking, 24/7 assistant, local SEO and Google profile — with code and design yours forever.",
  "The one-off payment buys what you buy once: code and design. Nothing recurring is included — hosting, domain and, if the site uses AI, the API: those go under your name, or inside the monthly plan where I handle them.",
  "Combos B and C (monthly): while the plan is active I host, maintain and custody the code.",
  "If one day you want to take the website and look after it yourself: you pay once, the equivalent of 2–3 monthly fees, and within 7 working days you get the code, the design and the accesses.",
  "Combo B: the first maintenance month is free; the first invoice arrives in month 2.",
  "Combo C (€400/month): includes the full care of B (€100/month) plus 3 videos a month (€300/month).",
  "Thirty days without payment → the service pauses. No drama, no fine print.",
  "Assistant with a fixed cap: 300 messages/month included. If you go over, it's quoted separately — and I tell you first, not after.",
  "Not sure what you need? Tell me on WhatsApp: I'll quote it within 24 h, no strings.",
  "Unsure about any point? Ask before signing: I'll explain it with examples from your business, in plain words.",
];

const CONDICIONES_IT: string[] = [
  "La regola d'oro: il codice è di chi lo paga.",
  "Combo A (1.200 €, pagamento unico): il sito completo della clinica — prenotazioni online, assistente 24/7, SEO locale e scheda Google — con codice e design tuoi per sempre.",
  "Il pagamento unico compra ciò che si compra una volta: codice e design. Nulla di ricorrente è incluso — hosting, dominio e, se il sito usa IA, l'API: vanno a tuo nome, o dentro il piano mensile dove li gestisco io.",
  "Combo B e C (mensilità): finché il piano è attivo ospito, mantengo e custodisco io il codice.",
  "Se un giorno vuoi portarti via il sito e gestirlo tu: paghi una sola volta l'equivalente di 2–3 mensilità e in 7 giorni lavorativi ti do codice, design e accessi.",
  "Combo B: il primo mese di manutenzione è gratis; la prima fattura arriva al mese 2.",
  "Combo C (400 €/mese): include la manutenzione completa del B (100 €/mese) più 3 video al mese (300 €/mese).",
  "Trenta giorni senza pagamento → il servizio si mette in pausa. Niente drammi né clausole nascoste.",
  "Assistente con limite fisso: 300 messaggi/mese inclusi. Se li superi, si preventiva a parte — e te lo dico prima, non dopo.",
  "Non sai cosa ti serve? Raccontamelo su WhatsApp: te lo preventivo entro 24 ore, senza impegno.",
  "Dubbi su qualche punto? Chiedi prima di firmare: te lo spiego con esempi della tua attività, in parole semplici.",
];

const CONDICIONES_DE: string[] = [
  "Die goldene Regel: Der Code gehört dem, der ihn bezahlt.",
  "Combo A (1.200 €, einmalig): die komplette Praxis-Website — Online-Termine, 24/7-Assistent, lokales SEO und Google-Profil — mit Code und Design für immer dir.",
  "Die Einmalzahlung kauft, was man einmal kauft: Code und Design. Nichts Laufendes ist enthalten — Hosting, Domain und, falls die Website KI nutzt, die API: Die laufen auf deinen Namen oder im Monatsplan, den ich für dich schultere.",
  "Combos B und C (monatlich): Solange der Plan aktiv ist, hoste, pflege und verwahre ich den Code.",
  "Wenn du die Website eines Tages mitnehmen und selbst pflegen willst: Du zahlst einmalig das Äquivalent von 2–3 Monatsraten und bekommst Code, Design und Zugänge in 7 Werktagen.",
  "Combo B: Der erste Pflegemonat ist gratis; die erste Rechnung kommt in Monat 2.",
  "Combo C (400 €/Monat): enthält die komplette Pflege von B (100 €/Monat) plus 3 Videos im Monat (300 €/Monat).",
  "Dreißig Tage ohne Zahlung → der Service pausiert. Kein Drama, kein Kleingedrucktes.",
  "Assistent mit festem Limit: 300 Nachrichten/Monat inklusive. Wenn du drüberliegst, wird es separat kalkuliert — und ich sage es dir vorher, nicht hinterher.",
  "Du weißt nicht, was du brauchst? Schreib mir auf WhatsApp: Ich kalkuliere es innerhalb von 24 Stunden, unverbindlich.",
  "Unsicher bei einem Punkt? Frag vor dem Unterschreiben: Ich erkläre es dir an Beispielen aus deinem Betrieb, in klaren Worten.",
];

const CONDICIONES_FR: string[] = [
  "La règle d'or : le code appartient à qui le paie.",
  "Combo A (1 200 €, paiement unique) : le site complet de la clinique — réservation en ligne, assistant 24 h/24, SEO local et fiche Google — avec code et design à toi pour toujours.",
  "Le paiement unique achète ce qui s'achète une fois : code et design. Rien de récurrent n'est inclus — hébergement, domaine et, si le site utilise l'IA, l'API : ils sont à ton nom, ou dans le forfait mensuel où je les gère pour toi.",
  "Combos B et C (mensualité) : tant que le forfait est actif, j'héberge, j'entretiens et je garde le code.",
  "Si un jour tu veux emporter le site et t'en occuper toi-même : tu paies une seule fois l'équivalent de 2-3 mensualités et sous 7 jours ouvrés je te donne code, design et accès.",
  "Combo B : le premier mois de maintenance est offert ; la première facture arrive au mois 2.",
  "Combo C (400 €/mois) : inclut la maintenance complète du B (100 €/mois) plus 3 vidéos par mois (300 €/mois).",
  "Trente jours sans paiement → le service se met en pause. Pas de drame ni de clauses cachées.",
  "Assistant avec un plafond fixe : 300 messages/mois inclus. Si tu dépasses, c'est devisé à part — et je te le dis avant, pas après.",
  "Tu ne sais pas ce qu'il te faut ? Écris-moi sur WhatsApp : je te le devis sous 24 h, sans engagement.",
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
  // combo D (a medida): mensaje abierto, sin precios — se cuenta lo que se necesita
  if (c.idx === "D") {
    const cuerpoE = tr(lang,
      `Hola Gerard, vengo de webprodev.eu y quería contarte lo que necesito para que me hagas un presupuesto a medida. ¿Cuándo te viene bien?`,
      `Hola Gerard, vinc de webprodev.eu i volia explicar-te què necessito perquè em facis un pressupost a mida. Quan et va bé?`,
      `Hi Gerard, I'm writing from webprodev.eu and I wanted to tell you what I need so you can give me a custom quote. When works for you?`,
      `Ciao Gerard, scrivo da webprodev.eu e volevo raccontarti cosa mi serve perché tu mi faccia un preventivo su misura. Quando ti va bene?`,
      `Hallo Gerard, ich schreibe von webprodev.eu und wollte dir erzählen, was ich brauche, damit du mir ein Angebot nach Maß machst. Wann passt es dir?`,
      `Bonjour Gerard, j'écris depuis webprodev.eu et je voulais te raconter ce qu'il me faut pour que tu me fasses un devis sur mesure. Quand est-ce que ça te va ?`);
    return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(cuerpoE)}`;
  }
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

/** v3.93 (Gerard): cada línea de precio de los combos A y C lleva su propio
    enlace — sin ambigüedad sobre qué opción se está preguntando. */
function waMensajeLinea(lang: Parameters<typeof tr>[0], c: Combo, linea: readonly [string, string]): string {
  const cuerpo = tr(lang,
    `Hola Gerard, vengo de webprodev.eu y me interesa «${linea[0]}» (${linea[1]}) del combo ${c.idx}. ¿Cuándo te viene bien?`,
    `Hola Gerard, vinc de webprodev.eu i m'interessa «${linea[0]}» (${linea[1]}) del combo ${c.idx}. Quan et va bé?`,
    `Hi Gerard, I'm writing from webprodev.eu and I'm interested in "${linea[0]}" (${linea[1]}) from combo ${c.idx}. When works for you?`,
    `Ciao Gerard, scrivo da webprodev.eu e mi interessa «${linea[0]}» (${linea[1]}) del combo ${c.idx}. Quando ti va bene?`,
    `Hallo Gerard, ich schreibe von webprodev.eu und interessiere mich für „${linea[0]}" (${linea[1]}) aus Combo ${c.idx}. Wann passt es dir?`,
    `Bonjour Gerard, j'écris depuis webprodev.eu et le « ${linea[0]} » (${linea[1]}) du combo ${c.idx} m'intéresse. Quand est-ce que ça te va ?`);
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
          "Precio cerrado por escrito antes de empezar. Sin letra pequeña, sin sorpresas. Y la propiedad, sin trampa: pago único → el código es tuyo para siempre; mensualidad → lo custodio yo mientras el plan esté activo, y te lo llevas cuando quieras. Jamás de rehén.",
          "Preu tancat per escrit abans de començar. Sense lletra petita, sense ensurts. I la propietat, sense trampa: pagament únic → el codi és teu per sempre; mensualitat → el custodio jo mentre el pla estigui actiu, i te l'emportes quan vulguis. Mai ostatge.",
          "Fixed price in writing before we start. No fine print, no surprises. And ownership, no tricks: one-off payment → the code is yours forever; monthly → I take care of it while the plan is active, and you take it with you whenever you want. Never a hostage.",
          "Prezzo chiuso per iscritto prima di iniziare. Niente lettere piccole, niente sorprese. E la proprietà, senza trucchi: pagamento unico → il codice è tuo per sempre; mensilità → lo custodisco io finché il piano è attivo, e te lo porti via quando vuoi. Mai ostaggio.",
          "Festpreis schriftlich vor Beginn. Kein Kleingedrucktes, keine Überraschungen. Und das Eigentum, ohne Tricks: Einmalzahlung → der Code gehört für immer dir; monatlich → ich verwahre ihn, solange der Plan läuft, und du nimmst ihn jederzeit mit. Niemals eine Geisel.",
          "Prix ferme par écrit avant de commencer. Pas de petites lignes, pas de surprises. Et la propriété, sans piège : paiement unique → le code est à toi pour toujours ; mensualité → je le garde tant que le forfait est actif, et tu repars avec quand tu veux. Jamais en otage.")}
      </p>

      {/* v3.88 (auditoría): de un vistazo — la oferta en 4 líneas antes del
          detalle completo. Toda la transparencia sigue abajo. */}
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            k: tr(lang, "La web de la clínica", "La web de la clínica", "The clinic's website", "Il sito della clinica", "Die Website der Praxis", "Le site de la clinique"),
            v: tr(lang, "1.200€, pago único, tuya para siempre", "1.200€, pagament únic, teva per sempre", "€1,200 one-off, yours forever", "1.200 €, pagamento unico, tuo per sempre", "1.200 €, einmalig, gehört für immer dir", "1 200 €, paiement unique, à toi pour toujours"),
          },
          {
            k: tr(lang, "La clínica, cuidada", "La clínica, cuidada", "The cared-for clinic", "La clinica, curata", "Die gepflegte Praxis", "La clinique, entretenue"),
            v: tr(lang, "400€ + 100€/mes, primer mes gratis", "400€ + 100€/mes, primer mes gratis", "€400 + €100/month, first month free", "400 € + 100 €/mese, primo mese gratis", "400 € + 100 €/Monat, erster Monat gratis", "400 € + 100 €/mois, premier mois offert"),
          },
          {
            k: tr(lang, "La clínica y sus redes", "La clínica i les seves xarxes", "The clinic and its socials", "La clinica e i suoi social", "Die Praxis und ihre Kanäle", "La clinique et ses réseaux"),
            v: tr(lang, "400€/mes con 3 vídeos", "400€/mes amb 3 vídeos", "€400/month with 3 videos", "400 €/mese con 3 video", "400 €/Monat mit 3 Videos", "400 €/mois avec 3 vidéos"),
          },
          {
            k: tr(lang, "A tu manera", "A la teva manera", "Your way", "A modo tuo", "Ganz nach dir", "À ta façon"),
            v: tr(lang, "a medida — cuéntame qué necesitas", "a mida — explica'm què necessites", "custom — tell me what you need", "su misura — dimmi cosa ti serve", "nach Maß — sag mir, was du brauchst", "sur mesure — dis-moi ce qu'il te faut"),
          },
        ].map((r) => (
          <div key={r.k} className="border border-ink/18 bg-paper px-5 py-4 dark:border-nink/18 dark:bg-night">
            <p className="lbl text-ochre">{r.k}</p>
            <p className="mt-1.5 font-sans text-lg font-medium leading-snug">{r.v}</p>
          </div>
        ))}
      </div>
      <p className="lbl mt-4 text-mute">
        {tr(lang, "detalle completo y condiciones abajo ↓", "detall complet i condicions a sota ↓", "full breakdown and terms below ↓", "dettaglio completo e condizioni sotto ↓", "vollständige Aufschlüsselung und Bedingungen unten ↓", "détail complet et conditions ci-dessous ↓")}
      </p>

      <div className="mt-16 md:mt-20">
        {combos.map((c) => (
          <Reveal key={c.idx}
            data-nota={
              c.idx === "B"
                ? tr(lang,
                    "400€ de arranque y 100€/mes desde el mes 2 (primer mes gratis). Mientras pagas, la web es tuya y yo la cuido; si quieres llevártela y cuidarla tú, se paga una vez el equivalente a 2–3 meses y te la llevas entera",
                    "400€ d'engegada i 100€/mes des del mes 2 (primer mes gratis). Mentre pagues, la web és teva i jo la cuido; si te la vols endur i cuidar-la tu, es paga una vegada l'equivalent a 2–3 mesos i te l'emportes sencera",
                    "€400 setup and €100/month from month 2 (first month free). While you pay, the website is yours and I take care of it; if you want to take it and look after it yourself, you pay once the equivalent of 2–3 months and it's all yours",
                    "400 € di avvio e 100 €/mese dal mese 2 (primo mese gratis). Mentre paghi, il sito è tuo e lo curo io; se vuoi portartelo via e gestirlo tu, paghi una volta l'equivalente di 2–3 mesi e te lo porti intero",
                    "400 € Start und 100 €/Monat ab Monat 2 (erster Monat gratis). Solange du zahlst, gehört dir die Website und ich pflege sie; wenn du sie mitnehmen und selbst pflegen willst, zahlst du einmal das Äquivalent von 2–3 Monaten und sie gehört dir komplett",
                    "400 € de démarrage puis 100 €/mois dès le mois 2 (premier mois offert). Tant que tu paies, le site est à toi et je m'en occupe ; si tu veux l'emporter et t'en occuper toi-même, tu paies une fois l'équivalent de 2-3 mois et il est entièrement à toi")
                : c.idx === "C"
                  ? tr(lang,
                      "Mensualidad según el plan, sin permanencia. Mientras pagas, la web es tuya y yo la cuido; si quieres llevártela y cuidarla tú, se paga una vez el equivalente a 2–3 meses y te la llevas entera",
                      "Mensualitat segons el pla, sense permanència. Mentre pagues, la web és teva i jo la cuido; si te la vols endur i cuidar-la tu, es paga una vegada l'equivalent a 2–3 mesos i te l'emportes sencera",
                      "Monthly fee per plan, no lock-in. While you pay, the website is yours and I take care of it; if you want to take it and look after it yourself, you pay once the equivalent of 2–3 months and it's all yours",
                      "Mensilità secondo il piano, senza vincoli. Mentre paghi, il sito è tuo e lo curo io; se vuoi portartelo via e gestirlo tu, paghi una volta l'equivalente di 2–3 mesi e te lo porti intero",
                      "Monatsbeitrag je nach Plan, keine Mindestlaufzeit. Solange du zahlst, gehört dir die Website und ich pflege sie; wenn du sie mitnehmen und selbst pflegen willst, zahlst du einmal das Äquivalent von 2–3 Monaten und sie gehört dir komplett",
                      "Mensualité selon le forfait, sans engagement. Tant que tu paies, le site est à toi et je m'en occupe ; si tu veux l'emporter et t'en occuper toi-même, tu paies une fois l'équivalent de 2-3 mois et il est entièrement à toi")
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
                        "condiciones a la vista: 400€ de arranque y 100€/mes desde el mes 2 (el primer mes entra gratis). Mientras pagas, la web es tuya y yo la cuido; si quieres llevártela y cuidarla tú, se paga una vez el equivalente a 2–3 meses. Jamás de rehén.",
                        "condicions a la vista: 400€ d'engegada i 100€/mes des del mes 2 (el primer mes hi entra gratis). Mentre pagues, la web és teva i jo la cuido; si te la vols endur i cuidar-la tu, es paga una vegada l'equivalent a 2–3 mesos. Mai ostatge.",
                        "terms in plain sight: €400 setup and €100/month from month 2 (the first month is on us). While you pay, the website is yours and I take care of it; if you want to take it and look after it yourself, you pay once the equivalent of 2–3 months. Never a hostage.",
                        "condizioni in chiaro: 400 € di avvio e 100 €/mese dal mese 2 (il primo mese è incluso). Mentre paghi, il sito è tuo e lo curo io; se vuoi portartelo via e gestirlo tu, paghi una volta l'equivalente di 2–3 mesi. Mai ostaggio.",
                        "Bedingungen offen: 400 € Start und 100 €/Monat ab Monat 2 (der erste Monat ist inklusive). Solange du zahlst, gehört dir die Website und ich pflege sie; wenn du sie mitnehmen und selbst pflegen willst, zahlst du einmal das Äquivalent von 2–3 Monaten. Nie eine Geisel.",
                        "conditions en clair : 400 € de démarrage puis 100 €/mois dès le mois 2 (le premier mois est offert). Tant que tu paies, le site est à toi et je m'en occupe ; si tu veux l'emporter et t'en occuper toi-même, tu paies une fois l'équivalent de 2-3 mois. Jamais en otage.")
                    : tr(lang,
                        "condiciones a la vista: mensualidad según el plan, sin permanencia. Mientras pagas, la web es tuya y yo la cuido; si quieres llevártela y cuidarla tú, se paga una vez el equivalente a 2–3 meses.",
                        "condicions a la vista: mensualitat segons el pla, sense permanència. Mentre pagues, la web és teva i jo la cuido; si te la vols endur i cuidar-la tu, es paga una vegada l'equivalent a 2–3 mesos.",
                        "terms in plain sight: monthly fee per plan, no lock-in. While you pay, the website is yours and I take care of it; if you want to take it and look after it yourself, you pay once the equivalent of 2–3 months.",
                        "condizioni in chiaro: mensilità secondo il piano, senza vincoli. Mentre paghi, il sito è tuo e lo curo io; se vuoi portartelo via e gestirlo tu, paghi una volta l'equivalente di 2–3 mesi.",
                        "Bedingungen offen: Monatsbeitrag je nach Plan, keine Bindung. Solange du zahlst, gehört dir die Website und ich pflege sie; wenn du sie mitnehmen und selbst pflegen willst, zahlst du einmal das Äquivalent von 2–3 Monaten.",
                        "conditions en clair : mensualité selon le forfait, sans engagement. Tant que tu paies, le site est à toi et je m'en occupe ; si tu veux l'emporter et t'en occuper toi-même, tu paies une fois l'équivalent de 2-3 mois.")}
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
              <p className="mt-2 max-w-[240px] font-mono text-[11.5px] leading-snug text-mute">
                {tr(lang, "hablemos primero — sin compromiso", "parlem primer — sense compromís", "let's talk first — no strings", "parliamone prima — senza impegno", "erst reden — unverbindlich", "parlons d'abord — sans engagement")}
              </p>
            </div>

            <div className="col-span-12 md:col-span-5">
              <p className="font-mono text-[13.5px] leading-relaxed text-mute">{c.para}</p>
              <dl className="mt-6 space-y-2.5">
                {c.lineas.map((l, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2.5">
                    <dt className="font-mono text-[13px] leading-relaxed text-ink">{l[0]}</dt>
                    <dd className="flex items-baseline gap-3 whitespace-nowrap">
                      <span className="font-sans font-medium text-ink">{l[1]}</span>
                      {(c.idx === "A" || c.idx === "C") && (
                        <a href={waMensajeLinea(lang, c, l)} target="_blank" rel="noopener noreferrer"
                          className="lbl text-ochre transition-colors hover:text-ink">
                          {tr(lang, "preguntar ↗", "preguntar ↗", "ask ↗", "chiedere ↗", "fragen ↗", "demander ↗")}
                        </a>
                      )}
                    </dd>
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

      {/* v3.94.28 — PROGRAMA FUNDADOR (auditoría 4.3): las 3 primeras
          clínicas a 790€ a cambio de caso público + medición + reseña.
          Compra la prueba social que falta para cobrar el precio completo. */}
      <div className="mt-16 rounded-2xl border-2 border-gold/60 bg-paper p-6 md:p-10 dark:border-brassl/40 dark:bg-night">
        <p className="lbl text-ochre">{tr(lang, "programa fundador · solo 3 plazas", "programa fundador · només 3 places", "founder program · only 3 spots", "programma fondatore · solo 3 posti", "Gründerprogramm · nur 3 Plätze", "programme fondateur · 3 places seulement")}</p>
        <h3 className="mt-4 font-sans text-2xl font-medium leading-snug md:text-3xl">
          {tr(lang,
            "Las 3 primeras clínicas, a 790€ en vez de 1.200€.",
            "Les 3 primeres clíniques, a 790€ en lloc de 1.200€.",
            "The first 3 clinics, at €790 instead of €1,200.",
            "Le prime 3 cliniche, a 790 € invece di 1.200 €.",
            "Die ersten 3 Praxen: 790 € statt 1.200 €.",
            "Les 3 premières cliniques, à 790 € au lieu de 1 200 €.")}
        </h3>
        <p className="mt-4 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "A cambio de tres cosas: tu nombre, tu foto y el de la clínica en esta web; publicar la medición antes/después y las citas del primer trimestre; y una reseña en Google cuando la web esté en marcha. No es un descuento: es un intercambio. Yo gano lo que no tengo (una prueba dental con cifras), y tú ganas la web al precio fundador. Quedan 2 de 3.",
            "A canvi de tres coses: el teu nom, la teva foto i el de la clínica en aquest web; publicar el mesurament abans/després i les cites del primer trimestre; i una ressenya a Google quan el web estigui en marxa. No és un descompte: és un intercanvi. Jo guanyo el que no tinc (una prova dental amb xifres), i tu guanyes el web al preu fundador. En queden 2 de 3.",
            "In exchange for three things: your name, your photo and the clinic's on this website; publishing the before/after measurement and the first quarter's bookings; and a Google review once the website is live. It's not a discount: it's a trade. I gain what I lack (a dental case with numbers), and you get the website at the founder price. 2 of 3 left.",
            "In cambio di tre cose: il tuo nome, la tua foto e quello della clinica su questo sito; pubblicare la misurazione prima/dopo e le prenotazioni del primo trimestre; e una recensione su Google quando il sito sarà attivo. Non è uno sconto: è uno scambio. Io guadagno ciò che mi manca (un caso dentale con numeri), e tu il sito al prezzo fondatore. Restano 2 posti su 3.",
            "Im Austausch für drei Dinge: deinen Namen, dein Foto und das der Praxis auf dieser Website; die Veröffentlichung der Vorher/Nachher-Messung und der Termine des ersten Quartals; und eine Google-Bewertung, sobald die Website läuft. Kein Rabatt, sondern ein Tausch: Ich bekomme, was mir fehlt (einen Zahnarzt-Fall mit Zahlen), und du die Website zum Gründerpreis. Noch 2 von 3 Plätzen.",
            "En échange de trois choses : ton nom, ta photo et celui de la clinique sur ce site ; publier la mesure avant/après et les rendez-vous du premier trimestre ; et un avis Google une fois le site en ligne. Ce n'est pas une remise, c'est un échange. Je gagne ce qui me manque (un cas dentaire avec des chiffres), et toi le site au prix fondateur. Il reste 2 places sur 3.")}
        </p>
        <a
          href={"https://wa.me/34674979752?text=" + encodeURIComponent(tr(lang,
            `Hola Gerard, quiero la plaza del Programa Fundador para mi clínica (790€). ¿Me cuentas cómo va?`,
            `Hola Gerard, vull la plaça del Programa Fundador per a la meva clínica (790€). M'expliques com va?`,
            `Hi Gerard, I want the Founder Program spot for my clinic (€790). Can you tell me how it works?`,
            `Ciao Gerard, voglio il posto del Programma Fondatore per la mia clinica (790 €). Mi spieghi come funziona?`,
            `Hallo Gerard, ich möchte den Gründerprogramm-Platz für meine Praxis (790 €). Erklärst du mir, wie es läuft?`,
            `Bonjour Gerard, je veux la place du Programme Fondateur pour ma clinique (790 €). Tu m'expliques comment ça marche ?`))}
          target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-mono text-[13px] text-paper transition-opacity hover:opacity-85 dark:bg-nink dark:text-night"
        >
          {tr(lang, "Quiero mi plaza ↗", "Vull la meva plaça ↗", "I want my spot ↗", "Voglio il mio posto ↗", "Ich will meinen Platz ↗", "Je veux ma place ↗")}
        </a>
      </div>

      {/* nota de la casa: las condiciones de B y C se leen tan grande como
          la promesa — pedido literal de Gerard (v3.28) */}
      <p className="mt-14 max-w-2xl border-l-2 border-ochre pl-5 font-mono text-[13.5px] leading-relaxed text-ink">
        {tr(lang,
          "Las condiciones de B y C van escritas dentro, no escondidas — sin letra pequeña. Si una condición importa, se ve igual de grande que la promesa.",
          "Les condicions de B i C van escrites dins, no amagades — sense lletra petita. Si una condició importa, es veu igual de gran que la promesa.",
          "The terms of B and C are written inside, not hidden — no fine print. If a condition matters, it's printed as large as the promise.",
          "Le condizioni di B e C sono scritte dentro, non nascoste — niente caratteri piccoli. Se una condizione conta, si vede grande quanto la promessa.",
          "Die Bedingungen von B und C stehen offen im Text, nicht versteckt — kein Kleingedrucktes. Wenn eine Bedingung zählt, steht sie so groß da wie das Versprechen.",
          "Les conditions de B et C sont écrites dans le texte, pas cachées — pas de petites lignes. Si une condition compte, elle s'affiche aussi gros que la promesse.")}
      </p>

      {/* la letra no-pequeña */}
      <div className="mt-20 max-w-2xl">
        <div>
          <span className="lbl text-ochre">{tr(lang, "la letra no-pequeña", "la lletra no-petita", "the not-so-small print", "le clausole non-piccole", "das nicht-kleine Kleingedruckte", "les clauses pas-si-petites")}</span>
          <ul className="mt-6 space-y-3">
            {condiciones.map((t, i) => (
              <li key={i} className="font-mono text-[13px] leading-relaxed text-mute">— {t}</li>
            ))}
          </ul>
        </div>
      </div>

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
              className="mt-2 w-full rounded-lg border border-ink/30 bg-transparent px-4 py-3 font-sans text-base text-ink placeholder:text-mute/90 focus:border-ink/60 focus:outline-none"
            />
            <p className="mt-2 font-mono text-[11.5px] leading-snug text-mute/88">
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
