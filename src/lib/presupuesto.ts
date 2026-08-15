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
  combo: string; // "A", "B", "C1", "C2", "C4", "D"
  comboNombre: string;
  lineas: Linea[];
  setup: string; // texto ("1.200€" o "0€")
  mensual: string | null; // "100€/mes" o null
  notas: string[];
  waResumen: string; // lo que viaja en el WhatsApp pre-rellenado
};

/** Precios públicos (Trato.tsx) — NO MODIFICAR sin orden de Gerard. */
export const TARIFA = {
  landing: 600,
  funcional: 1200,
  ia: 2500,
  bArranque: 400,
  bMes: 100,
  c1: 300, c2: 400, c4: 250,
  c1PrimerMes: 150, // v3.12: 50% dto. sobre 300€ (antes 200€) — orden de Gerard
} as const;

const eur = (n: number) => `${n.toLocaleString("es-ES")}€`;

export function calcular(s: Seleccion, lang: Lang = "es"): ResultadoCalc | null {
  if (s.web === null) return null;

  // ── Sin web: el mundo de los vídeos y «a tu manera» ──
  if (s.web === "no") {
    if (s.videos === null) return null;
    if (s.videos === "no") {
      // v3.93.5 (Gerard): sin web y sin vídeos → no hay plan cerrado que
      // ofrecer; el combo D es «A tu manera»: presupuesto a medida.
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
    if (s.videos === "dos") {
      return {
        combo: "C4",
        comboNombre: tr(lang, "Solo voces (sin web)", "Només veus (sense web)", "Voices only (no website)", "Solo voci (senza sito)", "Nur Stimmen (ohne Website)", "Voix seulement (sans site)"),
        lineas: [{ concepto: tr(lang, "2 vídeos al mes para redes (tendencia · tipo cliente real · podcast)", "2 vídeos al mes per a xarxes (tendència · tipus client real · pòdcast)", "2 videos a month for social media (trend · real-customer style · podcast)", "2 video al mese per i social (tendenza · stile cliente reale · podcast)", "2 Videos pro Monat für Social Media (Trend · echter-Kunden-Stil · Podcast)", "2 vidéos par mois pour les réseaux (tendance · style client réel · podcast)"), precio: `${eur(TARIFA.c4)}/mes` }],
        setup: "0€",
        mensual: tr(lang, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/month`, `${eur(TARIFA.c4)}/mese`, `${eur(TARIFA.c4)}/Monat`, `${eur(TARIFA.c4)}/mois`),
        notas: [
          tr(lang, "Sin web de por medio: solo las piezas, cada mes.", "Sense web de per mig: només les peces, cada mes.", "No website involved: just the pieces, every month.", "Niente sito di mezzo: solo i pezzi, ogni mese.", "Ohne Website drumherum: nur die Stücke, jeden Monat.", "Pas de site entre les deux : juste les pièces, chaque mois."),
          tr(lang, "Contenido generado con IA y etiquetado como tal — y a tu nombre.", "Contingut generat amb IA i etiquetat com a tal — i al teu nom.", "AI-generated content, labelled as such — and in your name.", "Contenuto generato con IA ed etichettato come tale — e a tuo nome.", "KI-generierte Inhalte, als solche gekennzeichnet — und auf deinen Namen.", "Contenu généré par IA et étiqueté comme tel — et à ton nom."),
        ],
        waResumen: tr(lang, `Me interesa el combo C4: 2 vídeos al mes por ${eur(TARIFA.c4)}/mes, sin web`, `M'interessa el combo C4: 2 vídeos al mes per ${eur(TARIFA.c4)}/mes, sense web`, `I'm interested in combo C4: 2 videos a month for ${eur(TARIFA.c4)}/month, no website`, `Mi interessa il combo C4: 2 video al mese per ${eur(TARIFA.c4)}/mese, senza sito`, `Mich interessiert Combo C4: 2 Videos pro Monat für ${eur(TARIFA.c4)}/Monat, ohne Website`, `Le combo C4 m'intéresse : 2 vidéos par mois pour ${eur(TARIFA.c4)}/mois, sans site`),
      };
    }
    return {
      combo: "C4",
      comboNombre: tr(lang, "Solo voces (sin web)", "Només veus (sense web)", "Voices only (no website)", "Solo voci (senza sito)", "Nur Stimmen (ohne Website)", "Voix seulement (sans site)"),
      lineas: [
        { concepto: tr(lang, "2 vídeos al mes (como C4)", "2 vídeos al mes (com C4)", "2 videos a month (like C4)", "2 video al mese (come C4)", "2 Videos pro Monat (wie C4)", "2 vidéos par mois (comme C4)"), precio: tr(lang, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/month`, `${eur(TARIFA.c4)}/mese`, `${eur(TARIFA.c4)}/Monat`, `${eur(TARIFA.c4)}/mois`) },
        { concepto: tr(lang, "Tercer vídeo mensual", "Tercer vídeo mensual", "Third monthly video", "Terzo video mensile", "Drittes monatliches Video", "Troisième vidéo mensuelle"), precio: tr(lang, "a añadir hablándolo", "a afegir parlant-ne", "to be added after talking", "da aggiungere parlandone", "wird besprochen", "à ajouter en en parlant") },
      ],
      setup: "0€",
      mensual: tr(lang, `${eur(TARIFA.c4)}/mes + tercero`, `${eur(TARIFA.c4)}/mes + tercer`, `${eur(TARIFA.c4)}/month + third`, `${eur(TARIFA.c4)}/mese + terzo`, `${eur(TARIFA.c4)}/Monat + drittes`, `${eur(TARIFA.c4)}/mois + troisième`),
      notas: [
        tr(lang, "La tarifa pública tiene 2 vídeos sin web (C4). Para 3, lo honesto es decírtelo: se habla y se cierra por escrito — o te llevas el C2, que por 400€/mes también te construye y cuida la web.",
                "La tarifa pública té 2 vídeos sense web (C4). Per a 3, allò honest és dir-t'ho: es parla i es tanca per escrit — o et quedes el C2, que per 400€/mes també et construeix i cuida la web.",
                "The public rate has 2 videos without a website (C4). For 3, the honest thing is to tell you: we talk and close it in writing — or you take C2, which for €400/month also builds and cares for your site.",
                "La tariffa pubblica prevede 2 video senza sito (C4). Per 3, la cosa onesta è dirtelo: si parla e si chiude per iscritto — oppure prendi il C2, che per 400€/mese ti costruisce e cura anche il sito.",
                "Der öffentliche Tarif hat 2 Videos ohne Website (C4). Für 3 ist das Ehrliche, es dir zu sagen: Wir reden und halten es schriftlich fest — oder du nimmst C2, das für 400€/Monat auch deine Website baut und pflegt.",
                "Le tarif public prévoit 2 vidéos sans site (C4). Pour 3, l'honnêteté est de te le dire : on en parle et on le couche par écrit — ou tu prends le C2, qui pour 400€/mois construit et entretient aussi ton site."),
      ],
      waResumen: tr(lang, `Quiero 3 vídeos al mes sin web (C4 son 2 por ${eur(TARIFA.c4)}; ¿cómo quedamos?)`, `Vull 3 vídeos al mes sense web (C4 són 2 per ${eur(TARIFA.c4)}; com quedem?)`, `I want 3 videos a month without a website (C4 is 2 for ${eur(TARIFA.c4)}; how do we settle this?)`, `Voglio 3 video al mese senza sito (C4 sono 2 per ${eur(TARIFA.c4)}; come ci accordiamo?)`, `Ich möchte 3 Videos pro Monat ohne Website (C4 sind 2 für ${eur(TARIFA.c4)}; wie machen wir das?)`, `Je veux 3 vidéos par mois sans site (le C4 c'est 2 pour ${eur(TARIFA.c4)} ; comment on s'arrange ?)`),
    };
  }

  // ── Con web (o por decidir): el tipo marca la base ──
  if (s.tipo === null) return null;
  const base = s.tipo === "landing" ? TARIFA.landing : s.tipo === "ia" ? TARIFA.ia : TARIFA.funcional;
  const baseTxt = s.tipo === "landing"
    ? "landing"
    : s.tipo === "ia"
      ? tr(lang, "proyecto con IA a medida", "projecte amb IA a mida", "custom AI project", "progetto con IA su misura", "Individuelles KI-Projekt", "projet IA sur mesure")
      : tr(lang, "web con funciones", "web amb funcions", "website with features", "sito con funzioni", "Website mit Funktionen", "site avec fonctions");

  if (s.tipo === "ia") {
    // La IA a medida solo existe como pago único (la API se asume aparte)
    return {
      combo: "A-IA",
      comboNombre: tr(lang, "La obra, entera — con IA a medida", "L'obra, sencera — amb IA a mida", "The work, whole — with custom AI", "L'opera, intera — con IA su misura", "Das Werk, ganz — mit maßgeschneiderter KI", "L'œuvre, entière — avec IA sur mesure"),
      lineas: [
        { concepto: tr(lang, "Proyecto con IA a medida (diseño, desarrollo e integración)", "Projecte amb IA a mida (disseny, desenvolupament i integració)", "Custom AI project (design, development and integration)", "Progetto con IA su misura (design, sviluppo e integrazione)", "Individuelles KI-Projekt (Design, Entwicklung und Integration)", "Projet IA sur mesure (design, développement et intégration)"), precio: tr(lang, `desde ${eur(TARIFA.ia)}`, `des de ${eur(TARIFA.ia)}`, `from ${eur(TARIFA.ia)}`, `da ${eur(TARIFA.ia)}`, `ab ${eur(TARIFA.ia)}`, `à partir de ${eur(TARIFA.ia)}`) },
      ],
      setup: tr(lang, `desde ${eur(TARIFA.ia)}`, `des de ${eur(TARIFA.ia)}`, `from ${eur(TARIFA.ia)}`, `da ${eur(TARIFA.ia)}`, `ab ${eur(TARIFA.ia)}`, `à partir de ${eur(TARIFA.ia)}`),
      mensual: null,
      notas: [
        tr(lang, "Precio cerrado por escrito antes de empezar; 50% al arrancar, 50% al entregar.", "Preu tancat per escrit abans de començar; 50% en arrencar, 50% en lliurar.", "Fixed price in writing before starting; 50% at kick-off, 50% on delivery.", "Prezzo chiuso per iscritto prima di iniziare; 50% all'avvio, 50% alla consegna.", "Festpreis schriftlich vor Beginn; 50% beim Start, 50% bei Übergabe.", "Prix ferme par écrit avant de commencer ; 50% au démarrage, 50% à la livraison."),
        tr(lang, "La API de IA no entra en el pago único: la asumes tú (va a tu nombre) o lo vemos como Combo B hablado.", "L'API d'IA no entra en el pagament únic: l'assumeixes tu (va al teu nom) o ho veiem com a Combo B parlat.", "The AI API is not included in the one-off payment: you assume it (in your name) or we treat it as a discussed Combo B.", "L'API di IA non è inclusa nel pagamento unico: la assumi tu (a tuo nome) o la vediamo come Combo B discusso.", "Die KI-API ist nicht im Einmalpreis enthalten: Du übernimmst sie (auf deinen Namen) oder wir besprechen sie als Combo B.", "L'API d'IA n'entre pas dans le paiement unique : tu l'assumes (à ton nom) ou on la voit comme un Combo B discuté."),
        tr(lang, "Tu código, tu diseño, tu propiedad: para siempre.", "El teu codi, el teu disseny, la teva propietat: per sempre.", "Your code, your design, your property: forever.", "Il tuo codice, il tuo design, la tua proprietà: per sempre.", "Dein Code, dein Design, dein Eigentum: für immer.", "Ton code, ton design, ta propriété : pour toujours."),
      ],
      waResumen: tr(lang, `Me interesa un proyecto con IA a medida (desde ${eur(TARIFA.ia)})`, `M'interessa un projecte amb IA a mida (des de ${eur(TARIFA.ia)})`, `I'm interested in a custom AI project (from ${eur(TARIFA.ia)})`, `Mi interessa un progetto con IA su misura (da ${eur(TARIFA.ia)})`, `Mich interessiert ein individuelles KI-Projekt (ab ${eur(TARIFA.ia)})`, `Un projet IA sur mesure m'intéresse (à partir de ${eur(TARIFA.ia)})`),
    };
  }

  if (s.propiedad === null) return null;

  if (s.propiedad === "unico") {
    const lineas: Linea[] = [{ concepto: tr(lang, `Web (${baseTxt}), hecha y entregada`, `Web (${baseTxt}), feta i lliurada`, `Website (${baseTxt}), built and delivered`, `Sito (${baseTxt}), fatto e consegnato`, `Website (${baseTxt}), gebaut und übergeben`, `Site (${baseTxt}), fait et livré`), precio: eur(base) }];
    if (s.videos === "dos") lineas.push({ concepto: tr(lang, "2 vídeos al mes (combo C4, aparte)", "2 vídeos al mes (combo C4, a part)", "2 videos a month (combo C4, separate)", "2 video al mese (combo C4, a parte)", "2 Videos pro Monat (Combo C4, separat)", "2 vidéos par mois (combo C4, à part)"), precio: tr(lang, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/month`, `${eur(TARIFA.c4)}/mese`, `${eur(TARIFA.c4)}/Monat`, `${eur(TARIFA.c4)}/mois`) });
    if (s.videos === "tres") lineas.push({ concepto: tr(lang, "3 vídeos al mes (2 en tarifa + tercero a hablar)", "3 vídeos al mes (2 en tarifa + tercer a parlar)", "3 videos a month (2 in the rate + third to discuss)", "3 video al mese (2 in tariffa + terzo da discutere)", "3 Videos pro Monat (2 im Tarif + drittes zu besprechen)", "3 vidéos par mois (2 au tarif + la 3e à discuter)"), precio: tr(lang, `${eur(TARIFA.c4)}/mes + tercero`, `${eur(TARIFA.c4)}/mes + tercer`, `${eur(TARIFA.c4)}/month + third`, `${eur(TARIFA.c4)}/mese + terzo`, `${eur(TARIFA.c4)}/Monat + drittes`, `${eur(TARIFA.c4)}/mois + troisième`) });
    return {
      combo: "A",
      comboNombre: tr(lang, "La obra, entera", "L'obra, sencera", "The work, whole", "L'opera, intera", "Das Werk, ganz", "L'œuvre, entière"),
      lineas,
      setup: eur(base),
      mensual: s.videos === "no" ? null : tr(lang, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/mes`, `${eur(TARIFA.c4)}/month`, `${eur(TARIFA.c4)}/mese`, `${eur(TARIFA.c4)}/Monat`, `${eur(TARIFA.c4)}/mois`),
      notas: [
        tr(lang, "Pago único, propiedad total: el código y el diseño son tuyos para siempre.", "Pagament únic, propietat total: el codi i el disseny són teus per sempre.", "One-off payment, full ownership: the code and the design are yours forever.", "Pagamento unico, proprietà totale: codice e design sono tuoi per sempre.", "Einmalzahlung, volles Eigentum: Code und Design gehören dir für immer.", "Paiement unique, propriété totale : le code et le design sont à toi pour toujours."),
        tr(lang, "50% al arrancar, 50% al entregar. Una ronda de revisiones incluida.", "50% en arrencar, 50% en lliurar. Una ronda de revisions inclosa.", "50% at kick-off, 50% on delivery. One round of revisions included.", "50% all'avvio, 50% alla consegna. Un giro di revisioni incluso.", "50% beim Start, 50% bei Übergabe. Eine Revisionsrunde inklusive.", "50% au démarrage, 50% à la livraison. Une série de retours incluse."),
        tr(lang, "Hosting y mantenimiento no entran: si un día quieres que la cuide, se suma el Combo B.", "Hosting i manteniment no hi entren: si un dia vols que la cuidi, s'hi suma el Combo B.", "Hosting and maintenance not included: if one day you want it looked after, Combo B is added.", "Hosting e manutenzione non inclusi: se un giorno vorrai che lo curi, si aggiunge il Combo B.", "Hosting und Wartung nicht enthalten: Wenn du sie eines Tages gepflegt haben willst, kommt Combo B dazu.", "Hébergement et maintenance non inclus : si un jour tu veux que je m'en occupe, le Combo B s'ajoute."),
      ],
      waResumen:
        tr(lang, `Me interesa: ${baseTxt} a pago único (${eur(base)})`, `M'interessa: ${baseTxt} a pagament únic (${eur(base)})`, `I'm interested in: ${baseTxt}, one-off payment (${eur(base)})`, `Mi interessa: ${baseTxt} a pagamento unico (${eur(base)})`, `Mich interessiert: ${baseTxt} als Einmalzahlung (${eur(base)})`, `Ça m'intéresse : ${baseTxt} en paiement unique (${eur(base)})`) +
        (s.videos !== "no" ? tr(lang, ` + ${s.videos === "dos" ? "2" : "3"} vídeos/mes aparte`, ` + ${s.videos === "dos" ? "2" : "3"} vídeos/mes a part`, ` + ${s.videos === "dos" ? "2" : "3"} videos/month separate`, ` + ${s.videos === "dos" ? "2" : "3"} video/mese a parte`, ` + ${s.videos === "dos" ? "2" : "3"} Videos/Monat separat`, ` + ${s.videos === "dos" ? "2" : "3"} vidéos/mois à part`) : ""),
    };
  }

  // mensualidad → Web viva (B) o voces (C1/C2)
  const mens = s.videos === "no" ? TARIFA.bMes : s.videos === "dos" ? TARIFA.c1 : TARIFA.c2;
  const combo = s.videos === "no" ? "B" : s.videos === "dos" ? "C1" : "C2";
  const comboNombre = s.videos === "no"
    ? tr(lang, "Web viva", "Web viva", "Living website", "Sito vivo", "Lebendige Website", "Site vivant")
    : tr(lang, "Web + voces", "Web + veus", "Website + voices", "Sito + voci", "Website + Stimmen", "Site + voix");
  const lineas: Linea[] = [
    { concepto: tr(lang, `Arranque completo (${baseTxt})`, `Arrencada completa (${baseTxt})`, `Full kick-off (${baseTxt})`, `Avvio completo (${baseTxt})`, `Kompletter Start (${baseTxt})`, `Démarrage complet (${baseTxt})`), precio: eur(TARIFA.bArranque) },
    { concepto: tr(lang, "Web cuidada: hosting, seguridad, soporte por WhatsApp, 2 cambios pequeños/mes", "Web cuidada: hosting, seguretat, suport per WhatsApp, 2 canvis petits/mes", "Cared-for website: hosting, security, WhatsApp support, 2 small changes/month", "Sito curato: hosting, sicurezza, supporto via WhatsApp, 2 piccole modifiche/mese", "Gepflegte Website: Hosting, Sicherheit, WhatsApp-Support, 2 kleine Änderungen/Monat", "Site entretenu : hébergement, sécurité, support WhatsApp, 2 petites modifs/mois"), precio: tr(lang, `${eur(TARIFA.bMes)}/mes`, `${eur(TARIFA.bMes)}/mes`, `${eur(TARIFA.bMes)}/month`, `${eur(TARIFA.bMes)}/mese`, `${eur(TARIFA.bMes)}/Monat`, `${eur(TARIFA.bMes)}/mois`) },
  ];
  if (s.videos !== "no") {
    lineas.push({
      concepto: tr(lang, `${s.videos === "dos" ? "2" : "3"} vídeos al mes para redes (tendencia · tipo cliente real · podcast)`, `${s.videos === "dos" ? "2" : "3"} vídeos al mes per a xarxes (tendència · tipus client real · pòdcast)`, `${s.videos === "dos" ? "2" : "3"} videos a month for social media (trend · real-customer style · podcast)`, `${s.videos === "dos" ? "2" : "3"} video al mese per i social (tendenza · stile cliente reale · podcast)`, `${s.videos === "dos" ? "2" : "3"} Videos pro Monat für Social Media (Trend · echter-Kunden-Stil · Podcast)`, `${s.videos === "dos" ? "2" : "3"} vidéos par mois pour les réseaux (tendance · style client réel · podcast)`),
      precio: s.videos === "dos" ? tr(lang, `+${eur(TARIFA.c1 - TARIFA.bMes)}/mes`, `+${eur(TARIFA.c1 - TARIFA.bMes)}/mes`, `+${eur(TARIFA.c1 - TARIFA.bMes)}/month`, `+${eur(TARIFA.c1 - TARIFA.bMes)}/mese`, `+${eur(TARIFA.c1 - TARIFA.bMes)}/Monat`, `+${eur(TARIFA.c1 - TARIFA.bMes)}/mois`) : tr(lang, `+${eur(TARIFA.c2 - TARIFA.bMes)}/mes`, `+${eur(TARIFA.c2 - TARIFA.bMes)}/mes`, `+${eur(TARIFA.c2 - TARIFA.bMes)}/month`, `+${eur(TARIFA.c2 - TARIFA.bMes)}/mese`, `+${eur(TARIFA.c2 - TARIFA.bMes)}/Monat`, `+${eur(TARIFA.c2 - TARIFA.bMes)}/mois`),
    });
  }
  const notas = [
    tr(lang, "El arranque es rebajado porque mientras el plan está activo custodio yo el código — y si te vas con todo: rescate de 2–3 mensualidades, y código, diseño y accesos son tuyos en 7 días laborables.",
            "L'engegada és rebaixada perquè mentre el pla estigui actiu custodio jo el codi — i si te'n vas amb tot: rescat de 2–3 mensualitats, i codi, disseny i accessos són teus en 7 dies hàbils.",
            "The setup is discounted because I custody the code while the plan is active — and if you leave with everything: a buy-out of 2–3 monthly fees, and code, design and access are yours within 7 working days.",
            "L'avvio è scontato perché custodisco io il codice finché il piano è attivo — e se te ne vai con tutto: riscatto di 2-3 mensilità, e codice, design e accessi sono tuoi in 7 giorni lavorativi.",
            "Der Start ist vergünstigt, weil ich den Code verwahre, solange der Plan läuft — und wenn du mit allem gehst: Ablöse von 2–3 Monatsraten, und Code, Design und Zugänge gehören dir in 7 Werktagen.",
            "Le démarrage est réduit parce que je garde le code tant que le forfait est actif — et si tu pars avec tout : rachat de 2-3 mensualités, et code, design et accès sont à toi en 7 jours ouvrés."),
    s.videos !== "no"
      ? tr(lang, `Total mensual real: ${eur(mens)}/mes — ya incluye la web cuidada y los vídeos.`, `Total mensual real: ${eur(mens)}/mes — ja inclou la web cuidada i els vídeos.`, `Real monthly total: ${eur(mens)}/month — it already includes the cared-for website and the videos.`, `Totale mensile reale: ${eur(mens)}/mese — include già il sito curato e i video.`, `Echte monatliche Summe: ${eur(mens)}/Monat — enthält bereits die gepflegte Website und die Videos.`, `Total mensuel réel : ${eur(mens)}/mois — inclut déjà le site entretenu et les vidéos.`)
      : tr(lang, "Total mensual real: 100€/mes, y la web deja de ser una preocupación tuya.", "Total mensual real: 100€/mes, i la web deixa de ser una preocupació teva.", "Real monthly total: €100/month, and the website stops being your worry.", "Totale mensile reale: 100€/mese, e il sito smette di essere un tuo pensiero.", "Echte monatliche Summe: 100€/Monat — und die Website hört auf, deine Sorge zu sein.", "Total mensuel réel : 100€/mois, et le site cesse d'être ton souci."),
  ];
  if (combo === "B") notas.push(tr(lang, `El primer mes de mantenimiento es gratis: pagas el arranque (${eur(TARIFA.bArranque)}) y no ves otra factura hasta el mes 2.`, `El primer mes de manteniment és gratis: pagues l'arrencada (${eur(TARIFA.bArranque)}) i no veus cap altra factura fins al mes 2.`, `The first month of maintenance is free: you pay the kick-off (${eur(TARIFA.bArranque)}) and see no other invoice until month 2.`, `Il primo mese di manutenzione è gratis: paghi l'avvio (${eur(TARIFA.bArranque)}) e non vedi altre fatture fino al mese 2.`, `Der erste Wartungsmonat ist gratis: Du zahlst den Start (${eur(TARIFA.bArranque)}) und siehst bis Monat 2 keine weitere Rechnung.`, `Le premier mois de maintenance est offert : tu paies le démarrage (${eur(TARIFA.bArranque)}) et tu ne vois aucune autre facture avant le mois 2.`));
  if (combo === "C1") notas.push(tr(lang, `Y el primer mes de C1 sale a ${eur(TARIFA.c1PrimerMes)} (50% dto. sobre ${eur(TARIFA.c1)}; desde el mes 2, su precio real).`, `I el primer mes de C1 surt a ${eur(TARIFA.c1PrimerMes)} (50% dte. sobre ${eur(TARIFA.c1)}; des del mes 2, el seu preu real).`, `And the first month of C1 comes out at ${eur(TARIFA.c1PrimerMes)} (50% off ${eur(TARIFA.c1)}; from month 2, its real price).`, `E il primo mese di C1 viene ${eur(TARIFA.c1PrimerMes)} (sconto 50% su ${eur(TARIFA.c1)}; dal mese 2, il suo prezzo reale).`, `Und der erste C1-Monat kostet ${eur(TARIFA.c1PrimerMes)} (50% Rabatt auf ${eur(TARIFA.c1)}; ab Monat 2 der echte Preis).`, `Et le premier mois de C1 revient à ${eur(TARIFA.c1PrimerMes)} (-50% sur ${eur(TARIFA.c1)} ; à partir du mois 2, son vrai prix).`));
  return {
    combo, comboNombre, lineas,
    setup: eur(TARIFA.bArranque),
    mensual: tr(lang, `${eur(mens)}/mes`, `${eur(mens)}/mes`, `${eur(mens)}/month`, `${eur(mens)}/mese`, `${eur(mens)}/Monat`, `${eur(mens)}/mois`),
    notas,
    waResumen:
      tr(lang, `Me interesa el combo ${combo}: arranque ${eur(TARIFA.bArranque)} + ${eur(mens)}/mes (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} vídeos/mes` : ""})`,
              `M'interessa el combo ${combo}: arrencada ${eur(TARIFA.bArranque)} + ${eur(mens)}/mes (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} vídeos/mes` : ""})`,
              `I'm interested in combo ${combo}: kick-off ${eur(TARIFA.bArranque)} + ${eur(mens)}/month (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} videos/month` : ""})`,
              `Mi interessa il combo ${combo}: avvio ${eur(TARIFA.bArranque)} + ${eur(mens)}/mese (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} video/mese` : ""})`,
              `Mich interessiert Combo ${combo}: Start ${eur(TARIFA.bArranque)} + ${eur(mens)}/Monat (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} Videos/Monat` : ""})`,
              `Le combo ${combo} m'intéresse : démarrage ${eur(TARIFA.bArranque)} + ${eur(mens)}/mois (${baseTxt}${s.videos !== "no" ? ` + ${s.videos === "dos" ? 2 : 3} vidéos/mois` : ""})`),
  };
}

/** Texto de WhatsApp final, con las marcas del camino. */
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
