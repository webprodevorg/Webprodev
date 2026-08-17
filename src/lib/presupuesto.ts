// ══ La calculadora — matemática sobre la tarifa PÚBLICA y congelada ══════
// Regla del taller (de Gerard): los precios no se tocan. Esta lib solo
// combina las cifras ya publicadas en Trato.tsx — nunca inventa una.
// v3.22: todos los textos en los 6 idiomas de la web; la lógica es idéntica.
import { LANGS, tr, type Lang } from "./i18n";

export type PasoCalc = "web" | "tipo" | "propiedad" | "videos" | "sector" | "dolor" | "canal" | "urgencia" | "presupuesto" | "email";

export type Seleccion = {
  web: "si" | "no" | "nose" | null;
  tipo: "landing" | "funcional" | "ia" | null; // "nose" de tipo → funcional
  propiedad: "unico" | "mensual" | null;
  videos: "no" | "dos" | "tres" | null;
  /* v3.67 (orden de Gerard): preguntas de valor — el plan se recomienda
     con contexto de negocio, no solo con la tarifa. */
  sector: "dental" | "salud" | "local" | "otros" | null;
  dolor: "invisible" | "fugas" | "tiempo" | "mas" | null;
  canal: "boca" | "google" | "redes" | "whatsapp" | "nolo" | null;
  urgencia: "ya" | "mes" | "prisa" | null;
  presupuesto: "menos100" | "100a300" | "300a500" | "mas500" | "claro" | null;
};

export const SELECCION_INICIAL: Seleccion = { web: null, tipo: null, propiedad: null, videos: null, sector: null, dolor: null, canal: null, urgencia: null, presupuesto: null };

export type Linea = { concepto: string; precio: string };

export type ResultadoCalc = {
  combo: string; // "A", "B", "C", "D"
  comboNombre: string;
  lineas: Linea[];
  setup: string; // texto ("1.200€" o "0€")
  mensual: string | null; // "100€/mes" o null
  notas: string[];
  waResumen: string; // lo que viaja en el WhatsApp pre-rellenado
};

/** Precios públicos (Trato.tsx) — NO MODIFICAR sin orden de Gerard. */
export const TARIFA = {
  // v3.94.28 (auditoría 4.2): planes simplificados
  a: 1200,            // A · La web de la clínica (pago único)
  bArranque: 400,     // B · arranque
  bMes: 100,          // B · mantenimiento/mes
  cMantenimiento: 100, // C · la parte de mantenimiento del B
  cVideos: 300,       // C · 3 vídeos/mes
} as const;

const eur = (n: number) => `${n.toLocaleString("es-ES")}€`;

export function calcular(s: Seleccion, lang: Lang = "es"): ResultadoCalc | null {
  if (s.web === null) return null;

  // Sin web → D (a tu manera): no hay plan cerrado que ofrecer
  if (s.web === "no") {
    return {
      combo: "D",
      comboNombre: tr(lang, "A tu manera", "A la teva manera", "Your way", "A modo tuo", "Ganz nach dir", "À ta façon"),
      lineas: [{ concepto: tr(lang, "Presupuesto personalizado, cerrado por escrito", "Pressupost personalitzat, tancat per escrit", "Custom quote, closed in writing", "Preventivo personalizzato, chiuso per iscritto", "Individuelles Angebot, schriftlich festgelegt", "Devis personnalisé, ferme par écrit"), precio: tr(lang, "según lo que necesites", "segons el que necessitis", "depends on what you need", "in base alle tue esigenze", "je nachdem, was du brauchst", "selon tes besoins") }],
      setup: tr(lang, "a medida", "a mida", "custom", "su misura", "nach Maß", "sur mesure"), mensual: null,
      notas: [
        tr(lang, "¿No encajas en ningún plan? Cuéntame qué necesitas por WhatsApp y te lo presupuesto en 24 h, sin compromiso.", "No encaixes en cap pla? Explica'm què necessites per WhatsApp i te'l pressuposto en 24 h, sense compromís.", "Don't fit any plan? Tell me what you need on WhatsApp and I'll quote it within 24 h, no strings.", "Non rientri in nessun piano? Raccontami cosa ti serve su WhatsApp e te lo preventivo entro 24 ore, senza impegno.", "Passt kein Plan? Erzähl mir auf WhatsApp, was du brauchst, und ich kalkuliere es innerhalb von 24 Stunden, unverbindlich.", "Aucun forfait ne te va ? Raconte-moi ce qu'il te faut sur WhatsApp et je te le devis sous 24 h, sans engagement."),
      ],
      waResumen: tr(lang, `Hola Gerard, vengo de webprodev.eu y quería contarte lo que necesito para que me hagas un presupuesto a medida. ¿Cuándo te viene bien?`, `Hola Gerard, vinc de webprodev.eu i volia explicar-te què necessito perquè em facis un pressupost a mida. Quan et va bé?`, `Hi Gerard, I'm writing from webprodev.eu and I wanted to tell you what I need so you can give me a custom quote. When works for you?`, `Ciao Gerard, scrivo da webprodev.eu e volevo raccontarti cosa mi serve perché tu mi faccia un preventivo su misura. Quando ti va bene?`, `Hallo Gerard, ich schreibe von webprodev.eu und wollte dir erzählen, was ich brauche, damit du mir ein Angebot nach Maß machst. Wann passt es dir?`, `Bonjour Gerard, j'écris depuis webprodev.eu et je voulais te raconter ce qu'il me faut pour que tu me fasses un devis sur mesure. Quand est-ce que ça te va ?`),
    };
  }

  // Con web
  if (s.propiedad === null) return null;

  // Pago único → A (1.200€)
  if (s.propiedad === "unico") {
    const notas = [
      tr(lang, "90/100 o no la pagas: si a las tres semanas tu web no saca 90+ en la herramienta pública de Google, no pagas el proyecto.", "90/100 o no la pagues: si a les tres setmanes el teu web no treu 90+ a l'eina pública de Google, no pagues el projecte.", "90/100 or you don't pay: if after three weeks your website doesn't score 90+ on Google's public tool, you don't pay for the project.", "90/100 o non lo paghi: se dopo tre settimane il tuo sito non prende 90+ sullo strumento pubblico di Google, non paghi il progetto.", "90/100 oder du zahlst nicht: Wenn deine Website nach drei Wochen nicht 90+ in Googles öffentlichem Tool erreicht, zahlst du das Projekt nicht.", "90/100 ou tu ne paies pas : si après trois semaines ton site n'obtient pas 90+ à l'outil public de Google, tu ne paies pas le projet."),
      tr(lang, "Tuya para siempre: código, diseño y accesos, con el pago.", "Teva per sempre: codi, disseny i accessos, amb el pagament.", "Yours forever: code, design and accesses, on payment.", "Tuo per sempre: codice, design e accessi, al pagamento.", "Gehört für immer dir: Code, Design und Zugänge, mit der Zahlung.", "À toi pour toujours : code, design et accès, au paiement."),
    ];
    return {
      combo: "A",
      comboNombre: tr(lang, "La web de la clínica", "La web de la clínica", "The clinic's website", "Il sito della clinica", "Die Website der Praxis", "Le site de la clinique"),
      lineas: [
        { concepto: tr(lang, "Citas online + asistente 24/7 con tus precios y agenda", "Cites online + assistent 24/7 amb els teus preus i agenda", "Online booking + 24/7 assistant with your prices and schedule", "Prenotazioni online + assistente 24/7 con prezzi e agenda reali", "Online-Termine + 24/7-Assistent mit echten Preisen und Kalender", "Réservation en ligne + assistant 24 h/24 avec prix et agenda réels"), precio: tr(lang, "incluido", "inclòs", "included", "incluso", "inklusive", "inclus") },
        { concepto: tr(lang, "SEO local de tu ciudad + ficha de Google", "SEO local de la teva ciutat + fitxa de Google", "Local SEO for your city + Google profile", "SEO locale della tua città + scheda Google", "Lokales SEO für deine Stadt + Google-Profil", "SEO local de ta ville + fiche Google"), precio: tr(lang, "incluido", "inclòs", "included", "incluso", "inklusive", "inclus") },
      ],
      setup: eur(TARIFA.a), mensual: null,
      notas,
      waResumen: tr(lang, `Hola Gerard, me interesa el plan A: la web de la clínica por ${eur(TARIFA.a)}. ¿Cuándo te viene bien?`, `Hola Gerard, m'interessa el pla A: la web de la clínica per ${eur(TARIFA.a)}. Quan et va bé?`, `Hi Gerard, I'm interested in plan A: the clinic's website for ${eur(TARIFA.a)}. When works for you?`, `Ciao Gerard, mi interessa il piano A: il sito della clinica per ${eur(TARIFA.a)}. Quando ti va bene?`, `Hallo Gerard, ich interessiere mich für Plan A: die Praxis-Website für ${eur(TARIFA.a)}. Wann passt es dir?`, `Bonjour Gerard, le plan A m'intéresse : le site de la clinique pour ${eur(TARIFA.a)}. Quand est-ce que ça te va ?`),
    };
  }

  // Mensual: sin vídeos → B (400 + 100/mes) · con vídeos → C (400/mes)
  const conVideos = s.videos !== "no";
  if (!conVideos) {
    const notas = [
      tr(lang, "Primer mes de mantenimiento gratis; la primera factura llega en el mes 2.", "Primer mes de manteniment gratis; la primera factura arriba al mes 2.", "First care month free; the first invoice arrives in month 2.", "Primo mese di manutenzione gratis; la prima fattura arriva al mese 2.", "Erster Pflegemonat gratis; die erste Rechnung kommt in Monat 2.", "Premier mois de maintenance offert ; la première facture arrive au mois 2."),
      tr(lang, "Incluye informe mensual de cuántas citas ha traído la web.", "Inclou informe mensual de quantes cites ha portat el web.", "Includes a monthly report of how many bookings the website brought in.", "Include un report mensile di quante prenotazioni ha portato il sito.", "Enthält einen Monatsbericht darüber, wie viele Termine die Website gebracht hat.", "Inclut un rapport mensuel du nombre de rendez-vous apportés par le site."),
    ];
    return {
      combo: "B",
      comboNombre: tr(lang, "La clínica, cuidada", "La clínica, cuidada", "The cared-for clinic", "La clinica, curata", "Die gepflegte Praxis", "La clinique, entretenue"),
      lineas: [
        { concepto: tr(lang, "Arranque completo (todo el plan A)", "Engegada completa (tot el pla A)", "Full setup (everything in plan A)", "Avvio completo (tutto il piano A)", "Kompletter Start (alles aus Plan A)", "Démarrage complet (tout le plan A)"), precio: eur(TARIFA.bArranque) },
        { concepto: tr(lang, "Mantenimiento (hosting, seguridad, cambios, informe)", "Manteniment (allotjament, seguretat, canvis, informe)", "Care (hosting, security, changes, report)", "Manutenzione (hosting, sicurezza, modifiche, report)", "Pflege (Hosting, Sicherheit, Änderungen, Bericht)", "Maintenance (hébergement, sécurité, modifications, rapport)"), precio: `${eur(TARIFA.bMes)}/mes` },
        { concepto: tr(lang, "Primer mes de mantenimiento", "Primer mes de manteniment", "First care month", "Primo mese di manutenzione", "Erster Pflegemonat", "Premier mois de maintenance"), precio: tr(lang, "gratis", "gratis", "free", "gratis", "gratis", "offert") },
      ],
      setup: eur(TARIFA.bArranque), mensual: `${eur(TARIFA.bMes)}/mes`,
      notas,
      waResumen: tr(lang, `Hola Gerard, me interesa el plan B: la clínica cuidada por ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/mes. ¿Cuándo te viene bien?`, `Hola Gerard, m'interessa el pla B: la clínica cuidada per ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/mes. Quan et va bé?`, `Hi Gerard, I'm interested in plan B: the cared-for clinic for ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/month. When works for you?`, `Ciao Gerard, mi interessa il piano B: la clinica curata per ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/mese. Quando ti va bene?`, `Hallo Gerard, ich interessiere mich für Plan B: die gepflegte Praxis für ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/Monat. Wann passt es dir?`, `Bonjour Gerard, le plan B m'intéresse : la clinique entretenue pour ${eur(TARIFA.bArranque)} + ${eur(TARIFA.bMes)}/mois. Quand est-ce que ça te va ?`),
    };
  }

  // Con vídeos → C (400/mes)
  const notas = [
    tr(lang, "Incluye todo el plan B (mantenimiento completo + informe) más 3 vídeos verticales al mes.", "Inclou tot el pla B (manteniment complet + informe) més 3 vídeos verticals al mes.", "Includes everything in plan B (full care + report) plus 3 vertical videos a month.", "Include tutto il piano B (manutenzione completa + report) più 3 video verticali al mese.", "Enthält alles aus Plan B (komplette Pflege + Bericht) plus 3 vertikale Videos im Monat.", "Inclut tout le plan B (maintenance complète + rapport) plus 3 vidéos verticales par mois."),
  ];
  return {
    combo: "C",
    comboNombre: tr(lang, "La clínica y sus redes", "La clínica i les seves xarxes", "The clinic and its socials", "La clinica e i suoi social", "Die Praxis und ihre Kanäle", "La clinique et ses réseaux"),
    lineas: [
      { concepto: tr(lang, "Mantenimiento completo (plan B)", "Manteniment complet (pla B)", "Full care (plan B)", "Manutenzione completa (piano B)", "Komplette Pflege (Plan B)", "Maintenance complète (plan B)"), precio: `${eur(TARIFA.cMantenimiento)}/mes` },
      { concepto: tr(lang, "3 vídeos verticales al mes", "3 vídeos verticals al mes", "3 vertical videos a month", "3 video verticali al mese", "3 vertikale Videos im Monat", "3 vidéos verticales par mois"), precio: `${eur(TARIFA.cVideos)}/mes` },
    ],
    setup: "0€", mensual: `${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/mes`,
    notas,
    waResumen: tr(lang, `Hola Gerard, me interesa el plan C: la clínica y sus redes por ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/mes. ¿Cuándo te viene bien?`, `Hola Gerard, m'interessa el pla C: la clínica i les seves xarxes per ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/mes. Quan et va bé?`, `Hi Gerard, I'm interested in plan C: the clinic and its socials for ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/month. When works for you?`, `Ciao Gerard, mi interessa il piano C: la clinica e i suoi social per ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/mese. Quando ti va bene?`, `Hallo Gerard, ich interessiere mich für Plan C: die Praxis und ihre Kanäle für ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/Monat. Wann passt es dir?`, `Bonjour Gerard, le plan C m'intéresse : la clinique et ses réseaux pour ${eur(TARIFA.cMantenimiento + TARIFA.cVideos)}/mois. Quand est-ce que ça te va ?`),
  };
}

export function waUrlCalc(r: ResultadoCalc, lang: Lang = "es"): string {
  const t = tr(lang,
    `Hola Gerard, he usado la calculadora de presupuestos de webprodev.eu. ${r.waResumen}. ¿Cuándo te va bien hablarlo?`,
    `Hola Gerard, he fet servir la calculadora de pressupostos de webprodev.eu. ${r.waResumen}. Quan et va bé parlar-ne?`,
    `Hi Gerard, I used the quote calculator on webprodev.eu. ${r.waResumen}. When is a good time to talk about it?`,
    `Ciao Gerard, ho usato la calcolatrice di preventivi di webprodev.eu. ${r.waResumen}. Quando ti va bene parlarne?`,
    `Hallo Gerard, ich habe den Angebotsrechner auf webprodev.eu benutzt. ${r.waResumen}. Wann passt es dir, darüber zu sprechen?`,
    `Salut Gerard, j'ai utilisé la calculette de devis de webprodev.eu. ${r.waResumen}. Quand est-ce que ça t'arrange d'en parler ?`);
  return `https://wa.me/34674979752?text=${encodeURIComponent(t)}`;
}

/* ── v3.67: notas de contexto según las respuestas de valor ─────────────
   El plan se cuenta con el porqué de sus respuestas, sin inventar nada. */
export function notasContexto(s: Seleccion, lang: Lang = "es"): string[] {
  const out: string[] = [];
  if (s.sector === "dental") {
    out.push(tr(lang,
      "Para clínicas dentales: el asistente con IA puede proponer citas 24/7 con tus horarios reales — el 19% de las búsquedas de dentista son urgencias que llaman fuera de horario (y el 40% de los pacientes busca antes en Google).",
      "Per a clíniques dentals: l'assistent amb IA pot proposar cites 24/7 amb els teus horaris reals — el 19% de les cerques de dentista són urgències que truquen fora d'horari (i el 40% dels pacients busca abans a Google).",
      "For dental clinics: the AI assistant can propose appointments 24/7 with your real opening hours — 19% of dentist searches are emergencies calling out of hours (and 40% of patients search Google first).",
      "Per le cliniche dentistiche: l'assistente IA può proporre appuntamenti 24/7 con i tuoi orari reali — il 19% delle ricerche di dentista sono urgenze che chiamano fuori orario (e il 40% dei pazienti cerca prima su Google).",
      "Für Zahnarztpraxen: Der KI-Assistent kann Termine rund um die Uhr mit deinen echten Öffnungszeiten vorschlagen — 19 % der Zahnarzt-Suchen sind Notfälle, die außerhalb der Zeiten anrufen (und 40 % der Patienten suchen vorher bei Google).",
      "Pour les cliniques dentaires : l'assistant IA peut proposer des rendez-vous 24 h/24 avec tes vrais horaires — 19 % des recherches de dentiste sont des urgences qui appellent hors horaires (et 40 % des patients cherchent d'abord sur Google)."));
  }
  if (s.dolor === "invisible") {
    out.push(tr(lang,
      "Tu dolor es que no te encuentran: entra en el plan el SEO local y los datos estructurados para que Google y las IA sepan qué eres y dónde estás.",
      "El teu dolor és que no et troben: entra al pla el SEO local i les dades estructurades perquè Google i les IA sàpiguen què ets i on ets.",
      "Your pain is being invisible: local SEO and structured data are included so Google and the AIs know what you are and where you are.",
      "Il tuo dolore è non farti trovare: nel piano c'è la SEO locale e i dati strutturati perché Google e le IA sappiano cosa sei e dove sei.",
      "Dein Schmerz ist, nicht gefunden zu werden: Im Plan sind lokales SEO und strukturierte Daten enthalten, damit Google und die KIs wissen, was du bist und wo du bist.",
      "Ta douleur, c'est de ne pas être trouvé : le plan inclut le SEO local et les données structurées pour que Google et les IA sachent qui tu es et où tu es."));
  }
  if (s.dolor === "fugas") {
    out.push(tr(lang,
      "Tu dolor es que la web no convierte: el plan incluye teléfono clicable, WhatsApp y un botón de cita a la vista — cada visita sin puerta es un cliente que se va.",
      "El teu dolor és que la web no converteix: el pla inclou telèfon clicable, WhatsApp i un botó de cita a la vista — cada visita sense porta és un client que se'n va.",
      "Your pain is a site that doesn't convert: the plan includes a tappable phone number, WhatsApp and a visible booking button — every visit with no door is a customer who leaves.",
      "Il tuo dolore è un sito che non converte: il piano include telefono cliccabile, WhatsApp e un pulsante appuntamenti ben visibile — ogni visita senza porta è un cliente che se ne va.",
      "Dein Schmerz ist eine Website, die nicht konvertiert: Der Plan umfasst antippbare Telefonnummer, WhatsApp und einen sichtbaren Termin-Button — jeder Besuch ohne Tür ist ein Kunde, der geht.",
      "Ta douleur, c'est un site qui ne convertit pas : le plan inclut un téléphone cliquable, WhatsApp et un bouton de rendez-vous visible — chaque visite sans porte est un client qui s'en va."));
  }
  if (s.urgencia === "ya") {
    out.push(tr(lang,
      "Con urgencia: Gerard coge máximo 2 proyectos al mes; si lo necesitas ya, escribe por WhatsApp y te dice cuándo hay hueco de verdad.",
      "Amb urgència: Gerard agafa com a màxim 2 projectes al mes; si ho necessites ja, escriu per WhatsApp i et diu quan hi ha forat de veritat.",
      "Urgent: Gerard takes at most 2 projects a month; if you need it now, write on WhatsApp and he'll tell you when there's real availability.",
      "Con urgenza: Gerard prende al massimo 2 progetti al mese; se ti serve subito, scrivi su WhatsApp e ti dirà quando c'è davvero posto.",
      "Dringend: Gerard nimmt höchstens 2 Projekte im Monat an; wenn du es sofort brauchst, schreib per WhatsApp und er sagt dir, wann wirklich Platz ist.",
      "Urgent : Gerard prend au maximum 2 projets par mois ; si tu en as besoin tout de suite, écris sur WhatsApp et il te dira quand il a vraiment de la place."));
  }
  return out;
}

/** Resumen en texto de las respuestas de valor (para el correo IA y el lead). */
export function resumenRespuestas(s: Seleccion, lang: Lang = "es"): string[] {
  const out: string[] = [];
  const P = (es: string, ca: string, en: string, it: string, de: string, fr: string) => {
    const i = LANGS.indexOf(lang);
    return [es, ca, en, it, de, fr][i] ?? es;
  };
  if (s.sector) {
    const S: Record<string, [string, string, string, string, string, string]> = {
      dental: ["clínica dental", "clínica dental", "dental clinic", "clinica dentale", "Zahnarztpraxis", "clinique dentaire"],
      salud: ["salud / estética", "salut / estètica", "health / aesthetics", "salute / estetica", "Gesundheit / Ästhetik", "santé / esthétique"],
      local: ["negocio local", "negoci local", "local business", "attività locale", "lokales Geschäft", "commerce local"],
      otros: ["otro sector", "altre sector", "other sector", "altro settore", "anderer Bereich", "autre secteur"],
    };
    out.push(S[s.sector][LANGS.indexOf(lang)]);
  }
  if (s.dolor) {
    const D: Record<string, [string, string, string, string, string, string]> = {
      invisible: ["no me encuentran en Google", "no em troben a Google", "people can't find me on Google", "non mi trovano su Google", "man findet mich nicht bei Google", "personne ne me trouve sur Google"],
      fugas: ["la web no convierte (llaman poco)", "la web no converteix (truquen poc)", "the site doesn't convert (few calls)", "il sito non converte (poche chiamate)", "die Website konvertiert nicht (wenig Anrufe)", "le site ne convertit pas (peu d'appels)"],
      tiempo: ["no tengo tiempo para la web y las redes", "no tinc temps per a la web i les xarxes", "I have no time for the site and socials", "non ho tempo per sito e social", "ich habe keine Zeit für Website und Social", "je n'ai pas le temps pour le site et les réseaux"],
      mas: ["voy bien, pero quiero más", "vaig bé, però vull més", "I'm doing fine, but I want more", "vado bene, ma voglio di più", "ich bin gut aufgestellt, will aber mehr", "ça va bien, mais je veux plus"],
    };
    out.push(D[s.dolor][LANGS.indexOf(lang)]);
  }
  if (s.canal) {
    const C: Record<string, [string, string, string, string, string, string]> = {
      boca: ["boca a boca", "boca-orella", "word of mouth", "passaparola", "Mundpropaganda", "bouche-à-oreille"],
      google: ["buscando en Google", "cercant a Google", "searching on Google", "cercando su Google", "über Google-Suche", "en cherchant sur Google"],
      redes: ["redes sociales", "xarxes socials", "social media", "social media", "Social Media", "réseaux sociaux"],
      whatsapp: ["WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp"],
      nolo: ["no lo sé", "no ho sé", "I don't know", "non lo so", "ich weiß nicht", "je ne sais pas"],
    };
    out.push(P("llegan por: ", "hi arriben per: ", "they come through: ", "arrivano tramite: ", "sie kommen über: ", "ils arrivent via : ") + C[s.canal][LANGS.indexOf(lang)]);
  }
  if (s.urgencia === "ya") out.push(P("lo quiere ya", "ho vol ja", "wants it now", "lo vuole subito", "braucht es sofort", "le veut maintenant"));
  else if (s.urgencia === "mes") out.push(P("lo quiere este mes", "ho vol aquest mes", "wants it this month", "lo vuole questo mese", "möchte es diesen Monat", "le veut ce mois-ci"));
  if (s.presupuesto && s.presupuesto !== "claro") {
    const B: Record<string, [string, string, string, string, string, string]> = {
      menos100: ["presupuesto mensual: menos de 100€", "pressupost mensual: menys de 100€", "monthly budget: under €100", "budget mensile: meno di 100€", "Monatsbudget: unter 100€", "budget mensuel : moins de 100€"],
      "100a300": ["presupuesto mensual: 100-300€", "pressupost mensual: 100-300€", "monthly budget: €100-300", "budget mensile: 100-300€", "Monatsbudget: 100-300€", "budget mensuel : 100-300€"],
      "300a500": ["presupuesto mensual: 300-500€", "pressupost mensual: 300-500€", "monthly budget: €300-500", "budget mensile: 300-500€", "Monatsbudget: 300-500€", "budget mensuel : 300-500€"],
      mas500: ["presupuesto mensual: más de 500€", "pressupost mensual: més de 500€", "monthly budget: over €500", "budget mensile: oltre 500€", "Monatsbudget: über 500€", "budget mensuel : plus de 500€"],
    };
    out.push(B[s.presupuesto][LANGS.indexOf(lang)]);
  }
  return out;
}
