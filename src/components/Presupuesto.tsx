"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { EASE, OriginButton } from "./fx";
import {
  SELECCION_INICIAL, calcular, waUrlCalc, notasContexto, resumenRespuestas,
  type Seleccion, type ResultadoCalc,
} from "@/lib/presupuesto";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* ── La calculadora — preguntas de valor + plan enviado por correo ──────
   v3.67 (orden de Gerard): más preguntas (sector, dolor, canal, urgencia,
   presupuesto) para que el plan ataque el problema real; al final se pide
   el correo y el plan viaja a su bandeja redactado por la IA (NVIDIA NIM),
   además de mostrarse en pantalla. Los precios siguen siendo los públicos
   y congelados de Trato.tsx: cero inventos. */

type OpcionUI = { valor: string; titulo: string; detalle?: string };
type PasoUI = {
  id: string;
  titulo: string;
  sub?: string;
  porQue?: string;
  opciones: OpcionUI[];
  aplica: (s: Seleccion) => boolean;
};

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Presupuesto() {
  const lang = useLang();
  const L = useLocalized();
  const [sel, setSel] = useState<Seleccion>(SELECCION_INICIAL);
  const [paso, setPaso] = useState(0);
  const [historial, setHistorial] = useState<Seleccion[]>([]);
  const [yaVistos, setYaVistos] = useState<Set<string>>(new Set());

  // paso de correo (v3.67)
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consent, setConsent] = useState(false);
  const [empresa, setEmpresa] = useState(""); // honeypot anti-bot
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false); // v3.70: el resultado solo va por correo
  const [envioEstado, setEnvioEstado] = useState<"ok" | "error" | null>(null);
  const [mensajeLibre, setMensajeLibre] = useState(""); // v3.72: lo que el usuario quiera contar; la IA lo tiene en cuenta
  /* v3.79: «otra cosa, te lo cuento» en cada pregunta — el usuario escribe
     con sus palabras y la IA lo tiene en cuenta al redactar el correo. */
  const [libreDe, setLibreDe] = useState<string | null>(null);
  const [textoLibre, setTextoLibre] = useState("");
  const [libres, setLibres] = useState<{ q: string; texto: string }[]>([]);
  const [emailError, setEmailError] = useState<string | null>(null);

  const PASOS: PasoUI[] = [
    {
      id: "web",
      titulo: tr(lang, "¿Empezamos con la web o sin ella?", "Comencem amb la web o sense?", "Shall we start with the website or without it?", "Cominciamo con il sito o senza?", "Fangen wir mit der Website an oder ohne?", "On commence avec le site ou sans ?"),
      opciones: [
        { valor: "si", titulo: tr(lang, "Necesito web (nueva o renovar la mía)", "Necessito web (nova o renovar la meva)", "I need a website (new one or revamp mine)", "Ho bisogno di un sito (nuovo o rinnovare il mio)", "Ich brauche eine Website (neu oder meine erneuern)", "J'ai besoin d'un site (nouveau ou refaire le mien)") },
        { valor: "no", titulo: tr(lang, "Sin web de por medio — otra cosa", "Sense web de per mig — una altra cosa", "No website involved — something else", "Niente sito di mezzo — qualcos'altro", "Ohne Website drumherum — etwas anderes", "Pas de site entre les deux — autre chose") },
        { valor: "nose", titulo: tr(lang, "Aún no lo sé, orientame", "Encara no ho sé, orienta'm", "I don't know yet, point me the way", "Non lo so ancora, orientami", "Ich weiß es noch nicht, gib mir eine Richtung", "Je ne sais pas encore, oriente-moi") },
      ],
      aplica: () => true,
    },
    {
      id: "sector",
      titulo: tr(lang, "¿A qué se dedica tu negocio?", "A què es dedica el teu negoci?", "What does your business do?", "Di cosa si occupa la tua attività?", "Womit beschäftigt sich dein Geschäft?", "À quoi s'occupe ton activité ?"),
      porQue: tr(lang, "para recomendarte el plan que encaja con tu tipo de negocio — no es lo mismo una clínica que una tienda.", "per recomanar-te el pla que encaixa amb el teu tipus de negoci — no és el mateix una clínica que una botiga.", "so I can recommend the plan that fits your kind of business — a clinic and a shop are not the same.", "per consigliarti il piano che si adatta al tuo tipo di attività — non è lo stesso una clinica e un negozio.", "damit ich dir den Plan empfehlen kann, der zu deinem Geschäft passt — eine Praxis und ein Laden sind nicht dasselbe.", "pour te recommander le plan qui correspond à ton type d'activité — une clinique et une boutique, ce n'est pas pareil."),
      opciones: [
        { valor: "dental", titulo: tr(lang, "Clínica dental", "Clínica dental", "Dental clinic", "Clinica dentale", "Zahnarztpraxis", "Clinique dentaire"), detalle: tr(lang, "citas, pacientes, 24/7", "cites, pacients, 24/7", "appointments, patients, 24/7", "appuntamenti, pazienti, 24/7", "Termine, Patienten, 24/7", "rendez-vous, patients, 24 h/24") },
        { valor: "salud", titulo: tr(lang, "Salud / estética", "Salut / estètica", "Health / aesthetics", "Salute / estetica", "Gesundheit / Ästhetik", "Santé / esthétique"), detalle: tr(lang, "fisio, clínica, centro", "fisio, clínica, centre", "physio, clinic, centre", "fisio, clinica, centro", "Physio, Klinik, Zentrum", "physio, clinique, centre") },
        { valor: "local", titulo: tr(lang, "Negocio local", "Negoci local", "Local business", "Attività locale", "Lokales Geschäft", "Commerce local"), detalle: tr(lang, "tienda, taller, restaurante", "botiga, taller, restaurant", "shop, workshop, restaurant", "negozio, officina, ristorante", "Laden, Werkstatt, Restaurant", "boutique, atelier, restaurant") },
        { valor: "otros", titulo: tr(lang, "Otro sector", "Altre sector", "Other sector", "Altro settore", "Anderer Bereich", "Autre secteur"), detalle: tr(lang, "te lo adapto", "t'ho adapto", "I'll adapt it", "te lo adatto", "ich passe es an", "je l'adapte") },
      ],
      aplica: () => true,
    },
    {
      id: "dolor",
      titulo: tr(lang, "¿Qué te duele hoy de verdad?", "Què et fa mal de veritat avui?", "What actually hurts today?", "Cosa ti fa male davvero oggi?", "Was schmerzt wirklich heute?", "Qu'est-ce qui te fait vraiment mal aujourd'hui ?"),
      porQue: tr(lang, "el plan se construye para atacar el problema que te cuesta dinero, no el que a mí me gusta vender.", "el pla es construeix per atacar el problema que et costa diners, no el que a mi m'agrada vendre.", "the plan is built to attack the problem that costs you money, not the one I like to sell.", "il piano si costruisce per attaccare il problema che ti costa soldi, non quello che piace vendere a me.", "der Plan greift das Problem an, das dich Geld kostet — nicht das, was ich gern verkaufe.", "le plan attaque le problème qui te coûte de l'argent, pas celui que j'aime vendre."),
      opciones: [
        { valor: "invisible", titulo: tr(lang, "No me encuentran en Google", "No em troben a Google", "People can't find me on Google", "Non mi trovano su Google", "Man findet mich nicht bei Google", "Personne ne me trouve sur Google") },
        { valor: "fugas", titulo: tr(lang, "Mi web no convierte (llaman poco)", "La meva web no converteix (truquen poc)", "My site doesn't convert (few calls)", "Il mio sito non converte (poche chiamate)", "Meine Website konvertiert nicht (wenig Anrufe)", "Mon site ne convertit pas (peu d'appels)") },
        { valor: "tiempo", titulo: tr(lang, "No tengo tiempo para la web y las redes", "No tinc temps per a la web i les xarxes", "I have no time for the site and socials", "Non ho tempo per sito e social", "Ich habe keine Zeit für Website und Social", "Je n'ai pas le temps pour le site et les réseaux") },
        { valor: "mas", titulo: tr(lang, "Voy bien, pero quiero más", "Vaig bé, però vull més", "I'm doing fine, but I want more", "Vado bene, ma voglio di più", "Ich bin gut aufgestellt, will aber mehr", "Ça va bien, mais je veux plus") },
      ],
      aplica: () => true,
    },
    {
      id: "canal",
      titulo: tr(lang, "¿Cómo te encuentran hoy tus clientes?", "Com et troben avui els teus clients?", "How do customers find you today?", "Come ti trovano oggi i tuoi clienti?", "Wie finden dich deine Kunden heute?", "Comment tes clients te trouvent-ils aujourd'hui ?"),
      porQue: tr(lang, "para saber qué canal hay que reforzar — la web se construye para el camino que ya funciona.", "per saber quin canal cal reforçar — la web es construeix per al camí que ja funciona.", "to know which channel to strengthen — the site is built for the path that already works.", "per sapere quale canale rafforzare — il sito si costruisce per il percorso che già funziona.", "um zu wissen, welcher Kanal gestärkt werden muss — die Website wird für den Weg gebaut, der schon funktioniert.", "pour savoir quel canal renforcer — le site se construit pour le chemin qui fonctionne déjà."),
      opciones: [
        { valor: "boca", titulo: tr(lang, "Boca a boca", "Boca-orella", "Word of mouth", "Passaparola", "Mundpropaganda", "Bouche-à-oreille") },
        { valor: "google", titulo: tr(lang, "Buscando en Google", "Cercant a Google", "Searching on Google", "Cercando su Google", "Über Google-Suche", "En cherchant sur Google") },
        { valor: "redes", titulo: tr(lang, "Redes sociales", "Xarxes socials", "Social media", "Social media", "Social Media", "Réseaux sociaux") },
        { valor: "whatsapp", titulo: tr(lang, "WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp") },
        { valor: "nolo", titulo: tr(lang, "No lo sé", "No ho sé", "I don't know", "Non lo so", "Ich weiß nicht", "Je ne sais pas") },
      ],
      aplica: () => true,
    },
    {
      id: "tipo",
      titulo: tr(lang, "¿Qué tiene que hacer esa web?", "Què ha de fer aquesta web?", "What does that website have to do?", "Cosa deve fare quel sito?", "Was muss diese Website leisten?", "Que doit faire ce site ?"),
      sub: tr(lang, "Elige lo que más se acerque; luego lo afinamos hablando.", "Tria el que més s'hi acosti; després ho anomenem parlant.", "Pick the closest; we'll fine-tune it by talking.", "Scegli ciò che più si avvicina; poi lo aggiustiamo parlando.", "Wähl das Nächstliegende; wir feilen dann im Gespräch.", "Choisis ce qui s'en rapproche le plus ; on ajustera en en parlant."),
      opciones: [
        { valor: "landing", titulo: tr(lang, "Presentarme bien y que me llamen", "Presentar-me bé i que em truquin", "Present me well and get people to call", "Presentarmi bene e farmi chiamare", "Mich gut präsentieren und Anrufe bekommen", "Me présenter bien et me faire appeler"), detalle: tr(lang, "una página, directa — desde 600€", "una pàgina, directa — des de 600€", "one page, straight to the point — from €600", "una pagina, diretta — da 600€", "eine Seite, direkt — ab 600€", "une page, directe — à partir de 600€") },
        { valor: "funcional", titulo: tr(lang, "Que trabaje: citas, blog, chatbot…", "Que treballi: cites, blog, xatbot…", "Make it work: appointments, blog, chatbot…", "Che lavori: appuntamenti, blog, chatbot…", "Dass sie arbeitet: Termine, Blog, Chatbot…", "Qu'il travaille : rendez-vous, blog, chatbot…"), detalle: tr(lang, "reservas, contenido, idiomas — 1.200€", "reserves, contingut, idiomes — 1.200€", "bookings, content, languages — €1,200", "prenotazioni, contenuti, lingue — 1.200€", "Buchungen, Inhalte, Sprachen — 1.200€", "réservations, contenu, langues — 1.200€") },
        { valor: "ia", titulo: tr(lang, "Algo que no existe aún (IA a medida)", "Alguna cosa que encara no existeix (IA a mida)", "Something that doesn't exist yet (custom AI)", "Qualcosa che non esiste ancora (IA su misura)", "Etwas, das es noch nicht gibt (maßgeschneiderte KI)", "Quelque chose qui n'existe pas encore (IA sur mesure)"), detalle: tr(lang, "como la IA de Arnamar — desde 2.500€", "com la IA d'Arnamar — des de 2.500€", "like Arnamar's AI — from €2,500", "come l'IA di Arnamar — da 2.500€", "wie Arnamars KI — ab 2.500€", "comme l'IA d'Arnamar — à partir de 2.500€") },
      ],
      aplica: (s) => s.web !== "no",
    },
    {
      id: "propiedad",
      titulo: tr(lang, "¿Cómo prefieres pagarlo?", "Com prefereixes pagar-ho?", "How would you rather pay for it?", "Come preferisci pagarlo?", "Wie möchtest du es lieber bezahlen?", "Comment tu préfères le payer ?"),
      opciones: [
        { valor: "unico", titulo: tr(lang, "Un pago y es mía para siempre", "Un pagament i és meva per sempre", "One payment and it's mine forever", "Un pagamento ed è mio per sempre", "Eine Zahlung und sie gehört mir für immer", "Un paiement et il est à moi pour toujours"), detalle: tr(lang, "código y diseño tuyos", "codi i disseny teus", "code and design are yours", "codice e design tuoi", "Code und Design gehören dir", "code et design à toi") },
        { valor: "mensual", titulo: tr(lang, "Arranque pequeño + cuota y olvidarme", "Arrencada petita + quota i oblidar-me'n", "Small kick-off + fee and forget about it", "Avvio piccolo + quota e non pensarci più", "Kleiner Start + Rate und vergessen", "Petit démarrage + mensualité et j'oublie"), detalle: tr(lang, "la cuidas tú, Gerard", "la cuides tu, Gerard", "you look after it, Gerard", "lo curi tu, Gerard", "du pflegst sie, Gerard", "tu t'en occupes, Gerard") },
      ],
      aplica: (s) => s.web !== "no" && s.tipo !== "ia",
    },
    {
      id: "videos",
      titulo: tr(lang, "¿Y vídeos para redes, cada mes?", "I vídeos per a xarxes, cada mes?", "And videos for social media, every month?", "E video per i social, ogni mese?", "Und Videos für Social Media, jeden Monat?", "Et des vidéos pour les réseaux, chaque mois ?"),
      sub: tr(lang, "Tendencia, recomendación o podcast — generados con IA, a tu nombre y etiquetados.", "Tendència, recomanació o pòdcast — generats amb IA, al teu nom i etiquetats.", "Trend, recommendation or podcast — AI-generated, in your name and labelled.", "Tendenza, raccomandazione o podcast — generati con IA, a tuo nome ed etichettati.", "Trend, Empfehlung oder Podcast — KI-generiert, auf deinen Namen und gekennzeichnet.", "Tendance, recommandation ou podcast — générés par IA, à ton nom et étiquetés."),
      opciones: [
        { valor: "no", titulo: tr(lang, "No, solo lo anterior", "No, només allò anterior", "No, just the above", "No, solo quanto sopra", "Nein, nur das Obige", "Non, juste ce qui précède") },
        { valor: "dos", titulo: tr(lang, "2 al mes", "2 al mes", "2 a month", "2 al mese", "2 pro Monat", "2 par mois"), detalle: tr(lang, "para que me escuchen cada semana", "perquè m'escoltin cada setmana", "so they hear from me every week", "perché mi sentano ogni settimana", "damit man mich jede Woche hört", "pour qu'on m'entende chaque semaine") },
        { valor: "tres", titulo: tr(lang, "3 al mes", "3 al mes", "3 a month", "3 al mese", "3 pro Monat", "3 par mois"), detalle: tr(lang, "presencia constante", "presència constant", "constant presence", "presenza costante", "konstante Präsenz", "présence constante") },
      ],
      aplica: () => true,
    },
    {
      id: "urgencia",
      titulo: tr(lang, "¿Para cuándo lo necesitas?", "Per a quan ho necessites?", "When do you need it?", "Per quando ti serve?", "Wann brauchst du es?", "Pour quand en as-tu besoin ?"),
      porQue: tr(lang, "Gerard coge máximo 2 proyectos al mes: la urgencia decide cómo se agenda, no el precio.", "En Gerard agafa com a màxim 2 projectes al mes: la urgència decideix com s'agenda, no el preu.", "Gerard takes at most 2 projects a month: urgency decides how it's scheduled, not the price.", "Gerard prende al massimo 2 progetti al mese: l'urgenza decide come si programma, non il prezzo.", "Gerard nimmt höchstens 2 Projekte im Monat an: Die Dringlichkeit entscheidet über den Zeitplan, nicht der Preis.", "Gerard prend au maximum 2 projets par mois : l'urgence décide du planning, pas du prix."),
      opciones: [
        { valor: "ya", titulo: tr(lang, "Cuanto antes", "Com més aviat millor", "As soon as possible", "Il prima possibile", "So bald wie möglich", "Dès que possible") },
        { valor: "mes", titulo: tr(lang, "Este mes", "Aquest mes", "This month", "Questo mese", "Diesen Monat", "Ce mois-ci") },
        { valor: "prisa", titulo: tr(lang, "Sin prisa, estoy mirando", "Sense pressa, estic mirant", "No rush, just looking", "Senza fretta, sto guardando", "Keine Eile, ich schaue mich um", "Pas pressé, je regarde") },
      ],
      aplica: () => true,
    },
    {
      id: "presupuesto",
      titulo: tr(lang, "¿Cuánto quieres destinar al mes?", "Quant vols destinar al mes?", "How much do you want to spend per month?", "Quanto vuoi destinare al mese?", "Wie viel willst du pro Monat ausgeben?", "Combien veux-tu y consacrer par mois ?"),
      porQue: tr(lang, "para que el plan encaje con tu caja: hay un combo que cuida tu web por 100€/mes y otros que suman vídeos — la cifra real va por escrito antes de empezar.", "perquè el pla encaixi amb la teva caixa: hi ha un combo que cuida la teva web per 100€/mes i d'altres que hi sumen vídeos — la xifra real va per escrit abans de començar.", "so the plan fits your cash flow: there's a combo that cares for your site for €100/mo and others that add videos — the real figure is written down before we start.", "perché il piano si adatti al tuo budget: c'è un combo che cura il tuo sito per 100€/mese e altri che aggiungono video — la cifra reale si mette per iscritto prima di iniziare.", "damit der Plan zu deinem Budget passt: Es gibt ein Combo, das deine Website für 100€/Monat pflegt, und andere mit Videos — die echte Zahl wird vor Beginn schriftlich festgehalten.", "pour que le plan colle à ta trésorerie : il y a un combo qui entretient ton site pour 100€/mois et d'autres qui ajoutent des vidéos — le chiffre réel est écrit avant de commencer."),
      opciones: [
        { valor: "menos100", titulo: tr(lang, "Menos de 100€", "Menys de 100€", "Under €100", "Meno di 100€", "Unter 100€", "Moins de 100€") },
        { valor: "100a300", titulo: tr(lang, "100–300€", "100–300€", "€100–300", "100–300€", "100–300€", "100–300€") },
        { valor: "300a500", titulo: tr(lang, "300–500€", "300–500€", "€300–500", "300–500€", "300–500€", "300–500€") },
        { valor: "mas500", titulo: tr(lang, "Más de 500€", "Més de 500€", "Over €500", "Oltre 500€", "Über 500€", "Plus de 500€") },
        { valor: "claro", titulo: tr(lang, "No lo tengo claro", "No ho tinc clar", "Not sure yet", "Non lo so ancora", "Noch unsicher", "Pas encore sûr") },
      ],
      aplica: () => true,
    },
  ];

  const pasosActivos = PASOS.filter((p) => p.aplica(sel));
  const pasoActual = pasosActivos[paso];
  const resultado: ResultadoCalc | null = calcular(sel, lang);
  const notasTotales = resultado ? [...resultado.notas, ...notasContexto(sel, lang)] : [];
  const terminado = resultado !== null && paso >= pasosActivos.length; // v3.70: marca el paso del correo (nunca muestra el resultado)

  function elegir(valor: string) {
    const nuevo = { ...sel, [pasoActual.id]: valor } as Seleccion;
    setHistorial((h) => [...h, sel]);
    const siguientes = PASOS.filter((p) => p.aplica(nuevo));
    const n = new Set(yaVistos).add(pasoActual.id);
    if (paso + 1 < siguientes.length) n.add(siguientes[paso + 1].id);
    setYaVistos(n);
    setSel(nuevo);
    setPaso((v) => (v + 1 < siguientes.length ? v + 1 : siguientes.length));
  }

  /* v3.79: al responder libre, la pregunta se marca con un valor neutro
     (para que el cálculo siga su curso) y el TEXTO va a la IA. */
  const LIBRE_DEFAULT: Record<string, string> = {
    web: "si", sector: "otros", dolor: "mas", canal: "nolo",
    tipo: "funcional", propiedad: "mensual", videos: "no",
    urgencia: "mes", presupuesto: "claro",
  };

  function confirmarLibre() {
    const t = textoLibre.trim();
    if (t.length < 2) return;
    const pasoId = libreDe ?? pasoActual.id;
    const clave = pasoId as keyof Seleccion;
    const nuevo = { ...sel, [clave]: (LIBRE_DEFAULT[pasoId] ?? sel[clave]) } as Seleccion;
    setLibres((l) => [...l, { q: pasoId, texto: t.slice(0, 300) }]);
    setLibreDe(null);
    setTextoLibre("");
    setHistorial((h) => [...h, sel]);
    const siguientes = PASOS.filter((p) => p.aplica(nuevo));
    const n = new Set(yaVistos).add(pasoId);
    if (paso + 1 < siguientes.length) n.add(siguientes[paso + 1].id);
    setYaVistos(n);
    setSel(nuevo);
    setPaso((v) => (v + 1 < siguientes.length ? v + 1 : siguientes.length));
  }

  function atras() {
    const prev = historial[historial.length - 1];
    if (!prev) { setPaso(0); return; }
    setHistorial((h) => h.slice(0, -1));
    setSel(prev);
    setPaso((v) => Math.max(0, v - 1));
  }

  function reiniciar() {
    setSel(SELECCION_INICIAL); setPaso(0); setHistorial([]);
    setEmail(""); setNombre(""); setTelefono(""); setConsent(false);
    setEnvioEstado(null); setEmailError(null); setMensajeLibre("");
    setLibreDe(null); setTextoLibre(""); setLibres([]);
  }

  /* ── v3.67: el correo es el último paso: validamos, mandamos el plan
     (redactado por la IA en el servidor) y mostramos el resultado. Si el
     envío falla, el plan se ve igualmente en pantalla (degradación). */
  async function enviarPlan(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    const tel = telefono.trim();
    const telOk = /^[+0-9][0-9 ()-]{5,}$/.test(tel);
    if (!RE_EMAIL.test(em) || !telOk || !consent) {
      setEmailError(tr(lang,
        "Revisa: correo válido, teléfono (mín. 6 dígitos) y marcar el consentimiento.",
        "Revisa: correu vàlid, telèfon (mín. 6 dígits) i marcar el consentiment.",
        "Check: a valid email, a phone number (min 6 digits) and the consent box.",
        "Controlla: email valida, telefono (min 6 cifre) e casella di consenso.",
        "Prüfe: gültige E-Mail, Telefonnummer (mind. 6 Ziffern) und das Kästchen für die Einwilligung.",
        "Vérifie : e-mail valide, téléphone (min 6 chiffres) et case de consentement."));
      return;
    }
    setEmailError(null);
    setEnviando(true);
    try {
      const r = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim().slice(0, 60),
          email: em,
          telefono: telefono.trim().slice(0, 30),
          consent,
          lang,
          empresa,
          sel,
          resultado: {
            combo: resultado?.combo ?? "",
            comboNombre: resultado?.comboNombre ?? "",
            setup: resultado?.setup ?? "",
            mensual: resultado?.mensual ?? null,
            lineas: resultado?.lineas ?? [],
            notas: notasTotales,
            waResumen: resultado?.waResumen ?? "",
          },
          respuestas: resumenRespuestas(sel, lang),
          mensaje_libre: mensajeLibre.trim().slice(0, 600), // v3.72: la IA lo lee y responde a ello
          respuestas_libres: libres, // v3.79: lo que escribió en cada pregunta
        }),
      });
      const j = await r.json().catch(() => ({}));
      setEnvioEstado(j?.ok && j?.enviado ? "ok" : "error");
    } catch {
      setEnvioEstado("error");
    } finally {
      setEnviando(false);
      setEnviado(true); // el plan ya está en su bandeja (o en pantalla no: solo correo)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="lbl text-ochre">{tr(lang, "herramienta gratuita del taller", "eina gratuïta del taller", "free workshop tool", "strumento gratuito del laboratorio", "kostenloses Werkstatt-Tool", "outil gratuit de l'atelier")}</p>
        <h1 className="mt-6 font-sans font-medium text-h2">
          {(([["La ", "calculadora", " honesta"], ["La ", "calculadora", " honesta"], ["The honest ", "calculator", ""], ["La ", "calcolatrice", " onesta"], ["Der ehrliche ", "Rechner", ""], ["La ", "calculette", " honnête"]]) as const)[["es", "ca", "en", "it", "de", "fr"].indexOf(lang)].map((parte, i) =>
            parte === "" ? null : i === 1
              ? <em key={i} className="font-serif italic">{parte}</em>
              : <span key={i}>{parte}</span>
          )}
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "Unas preguntas de valor y una cifra. La cifra sale de mis precios públicos y congelados — los mismos que ves en «El trato» — así que no hay sorpresa posible entre lo que calculas aquí y lo que te presupuesto después. Al final, si quieres, el plan te llega por correo redactado a tu medida.",
            "Unes preguntes de valor i una xifra. La xifra surt dels meus preus públics i congelats — els mateixos que veus a «El tracte» — així que no hi ha sorpresa possible entre el que calcules aquí i el que et pressuposto després. Al final, si vols, el pla et ve per correu redactat a la teva mida.",
            "A few value questions and one figure. The figure comes from my public, frozen prices — the same ones you see in \"The deal\" — so there can be no surprise between what you calculate here and what I quote you afterwards. At the end, if you want, the plan lands in your inbox, written to fit you.",
            "Qualche domanda di valore e una cifra. La cifra viene dai miei prezzi pubblici e congelati — gli stessi che vedi in «Il patto» — quindi nessuna sorpresa tra ciò che calcoli qui e ciò che ti preventivo dopo. Alla fine, se vuoi, il piano ti arriva via email scritto su misura per te.",
            "Ein paar wertvolle Fragen und eine Zahl. Die Zahl kommt aus meinen öffentlichen, eingefrorenen Preisen — denselben wie in „Der Deal“ — es kann also keine Überraschung geben. Am Ende bekommst du den Plan, wenn du willst, per E-Mail — auf dich zugeschnitten.",
            "Quelques questions de valeur et un chiffre. Le chiffre vient de mes prix publics et gelés — les mêmes que dans « Le deal » — donc aucune surprise possible. À la fin, si tu veux, le plan arrive dans ta boîte mail, écrit sur mesure pour toi.")}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!terminado && pasoActual ? (
          <motion.div key={pasoActual.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }} className="mt-14">
            <div className="flex items-center justify-between gap-6">
              <p className="lbl text-mute">{tr(lang, "pregunta", "pregunta", "question", "domanda", "Frage", "question")} {paso + 1} {tr(lang, "de", "de", "of", "di", "von", "sur")} {pasosActivos.length}</p>
              <div className="flex h-[3px] flex-1 gap-1">
                {pasosActivos.map((st, i) => (
                  <span key={st.id} className={`h-full flex-1 transition-colors duration-500 ${i <= paso ? "bg-ochre" : "bg-ink/10"}`} />
                ))}
              </div>
            </div>
            <h2 className="mt-6 font-sans text-3xl font-medium md:text-4xl">{pasoActual.titulo}</h2>
            {pasoActual.sub && <p className="mt-3 font-mono text-[13px] text-ink/85 dark:text-nink/90">{pasoActual.sub}</p>}
            {pasoActual.porQue && (
              <p className="mt-3 border-l-2 border-ochre/60 pl-3 font-mono text-[13px] leading-relaxed text-ink dark:text-nink">
                {pasoActual.porQue}
              </p>
            )}
            <div className="mt-8 space-y-3">
              {pasoActual.opciones.map((o, i) => (
                <motion.button
                  key={o.valor}
                  type="button"
                  onClick={() => elegir(o.valor)}
                  initial={yaVistos.has(pasoActual.id) ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
                  className="group flex w-full flex-col items-start gap-1.5 border border-ink/18 bg-paper px-5 py-4 text-left transition-colors hover:border-ink hover:bg-ink/[0.04] dark:border-nink/18 dark:bg-night dark:hover:border-nink sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-sans text-[15.5px] font-medium text-ink dark:text-nink">{o.titulo}</span>
                  {o.detalle && <span className="shrink-0 font-mono text-[12.5px] text-ink/85 dark:text-nink/90">{o.detalle}</span>}
                </motion.button>
              ))}
            </div>
            {/* v3.79: «otra cosa, te lo cuento» — el usuario escribe con sus
                palabras; la IA lo tiene en cuenta en el correo */}
            {libreDe !== pasoActual.id ? (
              <button
                type="button"
                onClick={() => { setLibreDe(pasoActual.id); setTextoLibre(""); }}
                className="group flex w-full items-center justify-between gap-4 border border-dashed border-ink/24 bg-paper px-5 py-4 text-left transition-colors hover:border-ink hover:bg-ink/[0.04] dark:border-nink/24 dark:bg-night dark:hover:border-nink"
              >
                <span className="font-sans text-[14px] font-medium text-ink dark:text-nink">
                  {libres.some((l) => l.q === pasoActual.id)
                    ? tr(lang,
                        `ya me lo contaste (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — ¿lo cambias?`,
                        `ja m'ho vas explicar (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — ho canvies?`,
                        `you already told me (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — change it?`,
                        `me l'hai già detto (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — lo cambi?`,
                        `hast du mir schon gesagt (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — ändern?`,
                        `tu me l'as déjà dit (${libres.find((l) => l.q === pasoActual.id)!.texto.slice(0, 40)}…) — tu le changes ?`)
                    : tr(lang, "Otra cosa: te lo cuento con mis palabras", "Una altra cosa: t'ho explico amb les meves paraules", "Something else: in my own words", "Altro: te lo dico con parole mie", "Etwas anderes: mit meinen eigenen Worten", "Autre chose : je te le dis avec mes mots")}
                </span>
                <span className="lbl shrink-0 text-ochre">✎</span>
              </button>
            ) : (
              <div className="border border-ochre/60 bg-ochre/5 px-5 py-4">
                <textarea
                  value={textoLibre}
                  onChange={(e) => setTextoLibre(e.target.value.slice(0, 300))}
                  autoFocus rows={2}
                  placeholder={tr(lang, "Escríbelo aquí, tal cual te salga…", "Escriu-ho aquí, tal com et surti…", "Write it here, however it comes out…", "Scrivilo qui, come ti viene…", "Schreib es hier, so wie es dir kommt…", "Écris-le ici, comme ça te vient…")}
                  className="w-full resize-none bg-transparent font-mono text-[14px] leading-relaxed text-ink placeholder:text-mute/90 focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  <button type="button" onClick={confirmarLibre} disabled={textoLibre.trim().length < 2}
                    className="lbl border border-ink bg-ink px-4 py-2 text-paper transition-opacity hover:opacity-85 disabled:opacity-40">
                    {tr(lang, "seguir →", "seguir →", "next →", "avanti →", "weiter →", "suivant →")}
                  </button>
                  <button type="button" onClick={() => setLibreDe(null)} className="lbl text-mute transition-colors hover:text-ink">
                    {tr(lang, "← mejor una opción de la lista", "← millor una opció de la llista", "← better one of the listed options", "← meglio un'opzione della lista", "← lieber eine Option der Liste", "← plutôt une option de la liste")}
                  </button>
                </div>
              </div>
            )}

            {paso > 0 && (
              <button onClick={atras} className="lbl mt-8 text-mute transition-colors hover:text-ink">
                ← {tr(lang, "atrás", "enrere", "back", "indietro", "zurück", "retour")}
              </button>
            )}
          </motion.div>
        ) : !enviado ? (
          /* ── último paso: el correo (v3.67) ── */
          <motion.div key="email" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }} className="mt-14">
            <div className="flex items-center justify-between gap-6">
              <p className="lbl text-mute">{tr(lang, "último paso", "últim pas", "last step", "ultimo passaggio", "letzter Schritt", "dernier pas")}</p>
              <div className="flex h-[3px] flex-1 gap-1">
                {pasosActivos.map((st, i) => (
                  <span key={st.id} className={`h-full flex-1 ${i < pasosActivos.length ? "bg-ochre" : "bg-ink/10"}`} />
                ))}
              </div>
            </div>
            <h2 className="mt-6 font-sans text-3xl font-medium md:text-4xl">
              {tr(lang, "¿Te lo mando", "Te l'envio", "Shall I send it", "Te lo invio", "Soll ich es dir", "Je te l'envoie")}{" "}
              <em className="font-serif italic">{tr(lang, "por correo?", "per correu?", "by email?", "via email?", "per E-Mail?", "par e-mail ?")}</em>
            </h2>
            <p className="mt-3 max-w-xl font-mono text-[13px] leading-relaxed text-mute">
              {tr(lang,
                "El plan, tus cifras y el porqué de cada cosa, redactados a tu medida y listos para guardar. Nada se muestra aquí: todo va a tu correo.",
                "El pla, les teves xifres i el perquè de cada cosa, redactats a la teva mida i a punt per guardar. També el veuràs a la pantalla a l'instant.",
                "The plan, your figures and the why of each item, written to fit you and ready to keep. You'll also see it on screen right away.",
                "Il piano, le tue cifre e il perché di ogni cosa, scritti su misura per te e pronti da conservare. Lo vedrai anche subito a schermo.",
                "Der Plan, deine Zahlen und das Warum dahinter — auf dich zugeschnitten und bereit zum Aufbewahren. Du siehst ihn auch sofort am Bildschirm.",
                "Le plan, tes chiffres et le pourquoi de chaque chose, écrits sur mesure et prêts à garder. Tu le verras aussi à l'écran immédiatement.")}
            </p>

            <form onSubmit={enviarPlan} className="mt-8 max-w-xl space-y-5">
              <input type="text" name="empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div>
                <label htmlFor="calc-email" className="lbl text-ink">{tr(lang, "Tu correo", "El teu correu", "Your email", "La tua email", "Deine E-Mail", "Ton e-mail")}</label>
                <input id="calc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={120}
                  className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[14px]"
                  placeholder={tr(lang, "tu@correo.com", "tu@correu.com", "you@email.com", "tu@email.com", "du@email.de", "toi@email.fr")} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-nombre" className="lbl text-ink">{tr(lang, "Tu nombre (opcional)", "El teu nom (opcional)", "Your name (optional)", "Il tuo nome (opzionale)", "Dein Name (optional)", "Ton nom (facultatif)")}</label>
                  <input id="calc-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" maxLength={60}
                    className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[14px]" />
                </div>
                <div>
                  <label htmlFor="calc-tel" className="lbl text-ink">{tr(lang, "Tu teléfono o WhatsApp", "El teu telèfon o WhatsApp", "Your phone or WhatsApp", "Il tuo telefono o WhatsApp", "Deine Telefonnummer oder WhatsApp", "Ton téléphone ou WhatsApp")} <span className="text-ochre">*</span></label>
                  <input id="calc-tel" type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} autoComplete="tel" maxLength={30}
                    placeholder={tr(lang, "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00")}
                    className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[14px]" />
                </div>
              </div>
              <div>
                <label htmlFor="calc-libre" className="lbl text-ink">{tr(lang, "¿Algo más que quieras contarme? (opcional)", "Vols explicar-me alguna cosa més? (opcional)", "Anything else you'd like to tell me? (optional)", "Vuoi raccontarmi qualcos'altro? (facoltativo)", "Noch etwas, das du mir sagen möchtest? (optional)", "Autre chose à me raconter ? (facultatif)")}</label>
                <textarea id="calc-libre" value={mensajeLibre} onChange={(e) => setMensajeLibre(e.target.value)} rows={3} maxLength={600}
                  className="mt-2 w-full resize-y border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[14px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none"
                  placeholder={tr(lang, "p. ej. los pacientes me dicen que la web va lenta y no encuentran el teléfono", "p. ex. els pacients em diuen que el web va lent i no troben el telèfon", "e.g. my patients tell me the site is slow and they can't find the phone number", "es. i pazienti mi dicono che il sito è lento e non trovano il telefono", "z. B. meine Patienten sagen, die Website ist langsam und sie finden die Telefonnummer nicht", "ex. mes patients me disent que le site est lent et ne trouvent pas le téléphone")} />
                <p className="mt-1 font-mono text-[12px] leading-relaxed text-mute">{tr(lang, "Lo leo y lo tengo en cuenta al escribirte el plan. Sin compromiso.", "Ho llegeixo i ho tinc en compte en escriure't el pla. Sense compromís.", "I read it and keep it in mind when I write your plan. No strings attached.", "Lo leggo e lo tengo presente quando ti scrivo il piano. Senza impegno.", "Ich lese es und nehme es beim Schreiben deines Plans auf. Unverbindlich.", "Je le lis et j'en tiens compte quand je t'écris le plan. Sans engagement.")}</p>
              </div>
              <label className="flex items-start gap-3 font-mono text-[12px] leading-relaxed text-mute">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0C7460]" />
                <span>
                  {tr(lang,
                    "Acepto que guardes mi correo y mis respuestas para enviarme el plan y, como mucho una vez por semana, avisos útiles sobre mi web y mi sector. Baja en un clic. ",
                    "Accepto que guardis el meu correu i les meves respostes per enviar-me el pla i, com a molt un cop per setmana, avisos útils sobre la meva web i el meu sector. Baixa amb un clic. ",
                    "I agree that you store my email and answers to send me the plan and, at most once a week, useful notes about my website and my sector. Unsubscribe in one click. ",
                    "Accetto che tu salvi la mia email e le mie risposte per inviarmi il piano e, al massimo una volta a settimana, consigli utili sul mio sito e sul mio settore. Disiscrizione con un clic. ",
                    "Ich stimme zu, dass du meine E-Mail und Antworten speicherst, um mir den Plan zu schicken und höchstens einmal pro Woche nützliche Hinweise zu meiner Website und meinem Bereich. Abmeldung mit einem Klick. ",
                    "J'accepte que tu conserves mon e-mail et mes réponses pour m'envoyer le plan et, au plus une fois par semaine, des conseils utiles sur mon site et mon secteur. Désinscription en un clic. ")}
                  <Link href={L("/legal/privacidad")} className="underline underline-offset-2">{tr(lang, "Política de privacidad", "Política de privacitat", "Privacy policy", "Informativa privacy", "Datenschutzerklärung", "Politique de confidentialité")}</Link>
                </span>
              </label>
              {emailError && <p className="c-error font-mono text-[12px]">{emailError}</p>}
              <button type="submit" disabled={enviando}
                className="lbl w-full border border-ink bg-ink px-6 py-3.5 text-center text-paper transition-colors hover:bg-ink/85 disabled:opacity-50 dark:border-nink dark:bg-nink dark:text-night sm:w-auto">
                {enviando
                  ? tr(lang, "Preparando tu plan…", "Preparant el teu pla…", "Preparing your plan…", "Preparo il tuo piano…", "Dein Plan wird vorbereitet…", "Préparation de ton plan…")
                  : tr(lang, "Enviarme el plan por correo", "Envia'm el pla per correu", "Email me the plan", "Inviami il piano via email", "Schick mir den Plan per E-Mail", "Envoie-moi le plan par e-mail")}
              </button>
              {paso > 0 && (
                <button type="button" onClick={atras} className="lbl mt-4 block text-mute transition-colors hover:text-ink">
                  ← {tr(lang, "atrás", "enrere", "back", "indietro", "zurück", "retour")}
                </button>
              )}
            </form>
          </motion.div>
        ) : enviado ? (
          <motion.div key="enviado" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <p className="lbl text-ochre">{tr(lang, "enviado", "enviat", "sent", "inviato", "gesendet", "envoyé")} ✓</p>
            <h2 className="mt-3 font-sans text-3xl font-medium leading-tight md:text-4xl">
              {tr(lang, "Tu plan está", "El teu pla és", "Your plan is", "Il tuo piano è", "Dein Plan ist", "Ton plan est")}{" "}
              <em className="font-serif italic">{tr(lang, "en camino.", "de camí.", "on its way.", "in viaggio.", "unterwegs.", "en route.")}</em>
            </h2>
            <p className="mt-5 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
              {tr(lang,
                `Te lo hemos enviado a ${email}: el desglose, las condiciones de tu combo y el porqué de cada cosa, escrito a tu medida. Revisa la bandeja (y el spam, por si acaso). Si quieres hablarlo, aquí tienes el WhatsApp.`,
                `Te l'hem enviat a ${email}: el desglossament, les condicions del teu combo i el perquè de cada cosa, escrit a la teva mida. Revisa la bústia (i l'spam, per si de cas). Si el vols parlar, aquí tens el WhatsApp.`,
                `We sent it to ${email}: the breakdown, your combo's terms and the why of each item, written to fit you. Check your inbox (and spam, just in case). If you'd like to talk it over, here's the WhatsApp.`,
                `Te l'abbiamo inviato a ${email}: il dettaglio, le condizioni del tuo combo e il perché di ogni cosa, scritto su misura per te. Controlla la casella (e lo spam, per sicurezza). Se vuoi parlarne, ecco il WhatsApp.`,
                `Wir haben es an ${email} geschickt: die Aufschlüsselung, die Bedingungen deines Combos und das Warum hinter jedem Punkt — auf dich zugeschnitten. Schau in dein Postfach (und in den Spam). Wenn du darüber sprechen willst, hier ist das WhatsApp.`,
                `Nous te l'avons envoyé à ${email} : le détail, les conditions de ton combo et le pourquoi de chaque chose, écrit sur mesure pour toi. Vérifie ta boîte (et les spams, au cas où). Si tu veux en parler, voici le WhatsApp.`)}
            </p>
            <div className="mt-7 max-w-xl rounded-2xl border border-gold/40 bg-paper/60 p-5 dark:border-nink dark:bg-night/60">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ochre">
                {tr(lang, "Tu plan también por WhatsApp", "El teu pla també per WhatsApp", "Your plan on WhatsApp too", "Il tuo piano anche su WhatsApp", "Dein Plan auch per WhatsApp", "Ton plan aussi sur WhatsApp")}
              </p>
              <p className="mt-2 font-mono text-[13.5px] leading-relaxed text-mute">
                {tr(lang,
                  "¿Prefieres oírlo? Escríbeme por WhatsApp y te lo mando hablado al momento, con tu nombre y todo.",
                  "¿Prefereixes sentir-lo? Escriu-me per WhatsApp i te l'envio parlat a l'instant, amb el teu nom i tot.",
                  "Prefer to hear it? Message me on WhatsApp and I'll send it to you spoken, with your name and all.",
                  "Preferisci ascoltarlo? Scrivimi su WhatsApp e te lo mando parlato subito, con il tuo nome e tutto.",
                  "Lieber hören? Schreib mir auf WhatsApp und ich schicke es dir sofort als Sprachnachricht, mit deinem Namen und allem.",
                  "Tu préfères l'entendre ? Écris-moi sur WhatsApp et je te l'envoie en audio, avec ton nom et tout.")}
              </p>
              <a
                href={"https://wa.me/34674979752?text=" + encodeURIComponent(
                  tr(lang,
                    `Hola Gerard, soy ${nombre || "un cliente"}. Acabo de calcular mi plan en tu web. ¿Me lo mandas por WhatsApp?`,
                    `Hola Gerard, soc ${nombre || "un client"}. Acabo de calcular el meu pla a la teva web. Me'l pots enviar per WhatsApp?`,
                    `Hi Gerard, I'm ${nombre || "a client"}. I just calculated my plan on your website. Can you send it to me on WhatsApp?`,
                    `Ciao Gerard, sono ${nombre || "un cliente"}. Ho appena calcolato il mio piano sul tuo sito. Me lo mandi su WhatsApp?`,
                    `Hallo Gerard, ich bin ${nombre || "ein Kunde"}. Ich habe gerade meinen Plan auf deiner Website berechnet. Kannst du ihn mir per WhatsApp schicken?`,
                    `Salut Gerard, je suis ${nombre || "un client"}. Je viens de calculer mon plan sur ton site. Tu peux me l'envoyer sur WhatsApp ?`))}
                target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full border border-ink bg-ink px-6 py-3 font-mono text-[13px] text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night dark:hover:bg-nink/85">
                {tr(lang, "Quiero mi plan por WhatsApp", "Vull el meu pla per WhatsApp", "Send me my plan on WhatsApp", "Voglio il mio piano su WhatsApp", "Ich will meinen Plan per WhatsApp", "Envoie-moi mon plan sur WhatsApp")}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <a href="https://wa.me/34674979752" target="_blank" rel="noopener noreferrer"
                className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
                {tr(lang, "Hablar con Gerard por WhatsApp", "Parlar amb en Gerard per WhatsApp", "Talk to Gerard on WhatsApp", "Parlare con Gerard su WhatsApp", "Mit Gerard per WhatsApp sprechen", "Parler à Gerard sur WhatsApp")}
              </a>
              <button onClick={reiniciar} className="lbl text-mute transition-colors hover:text-ink">{tr(lang, "↺ recalcular", "↺ recalcular", "↺ recalculate", "↺ ricalcola", "↺ neu rechnen", "↺ recalculer")}</button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
