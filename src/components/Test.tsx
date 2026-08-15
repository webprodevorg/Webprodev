"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE, ActionButton } from "./fx";
import { sevColor, sevIcono } from "./AuditReport";
import type { Informe, Paso } from "./AuditReport";
import {
  ESTADO_INICIAL, getMensajes, getPreguntas, resumenPerfil, siguienteId,
  type EstadoTest, type Opcion, type Perfil,
} from "@/lib/test";
import { PERFIL_PLATA_CA } from "@/lib/test.ca";
import { PERFIL_PLATA_EN } from "@/lib/test.en";
import { PERFIL_PLATA_IT } from "@/lib/test.it";
import { PERFIL_PLATA_DE } from "@/lib/test.de";
import { PERFIL_PLATA_FR } from "@/lib/test.fr";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";

/* ── El diagnóstico — test + radiografía juntos ──────────────────────────
   1. Datos: tu nombre + tu web (si tienes). 2. 7-9 preguntas adaptativas.
   3. Si hay web: radiografía medida en directo (SSE). 4. Resumen conjunto
   IA (test × medición) y luego cada cosa por separado, con todas las stats.
   Solo los 3 WhatsApps recomendados por perfil — nada de repertorios.     */

const PERFIL_PLATA_ES: Record<string, string> = {
  invisible: "soy invisible en internet",
  fugas: "mi web tiene fugas",
  desaprovechada: "la web se me queda corta",
  solido: "voy bien pero quiero más",
};
const PERFIL_PLATA = (lang: Lang) =>
  lang === "ca" ? PERFIL_PLATA_CA
  : lang === "en" ? PERFIL_PLATA_EN
  : lang === "it" ? PERFIL_PLATA_IT
  : lang === "de" ? PERFIL_PLATA_DE
  : lang === "fr" ? PERFIL_PLATA_FR
  : PERFIL_PLATA_ES;

const WA_POR_PERFIL: Record<string, string[]> = {
  invisible: ["sin-web-arrancar", "resultado-directo", "solo-precio"],
  fugas: ["web-vieja-renovar", "radiografia-pedir", "competencia-duele"],
  desaprovechada: ["motor-citas", "resultado-curioso", "presupuesto-franco"],
  solido: ["resultado-directo", "presupuesto-franco", "nosotros-dos"],
};

function interpola(cuerpo: string, est: EstadoTest, perfil: Perfil, lang: Lang): string {
  const Y: Record<Lang, string> = { es: " y ", ca: " i ", en: " and ", it: " e ", de: " und ", fr: " et " };
  const SECTOR: Record<Lang, string> = { es: "sector", ca: "sector", en: "sector", it: "settore", de: "Bereich", fr: "secteur" };
  const marcas = est.marcas.length > 0
    ? est.marcas.slice(0, 2).join(Y[lang])
    : `${SECTOR[lang]} ${est.sectorMarca}`;
  const plata = PERFIL_PLATA(lang);
  return cuerpo
    .replaceAll("{n}", est.nombre)
    .replaceAll("{m}", marcas)
    .replaceAll("{p}", plata[perfil.id] ?? perfil.id);
}

function waUrl(cuerpo: string, est: EstadoTest, perfil: Perfil, lang: Lang): string {
  const base = interpola(cuerpo, est, perfil, lang);
  /* v3.59: las respuestas libres viajan al WhatsApp tal cual las escribió
     el cliente — son su caso contado por él, lo más valioso del mensaje. */
  const extra = est.libre.slice(0, 2).map((l) => `«${l.texto.slice(0, 90)}»`).join(" ");
  const conPalabras = extra
    ? `${base}\n\n${tr(lang, "En mis palabras:", "Amb les meves paraules:", "In my own words:", "Con parole mie:", "In meinen eigenen Worten:", "Avec mes mots :")} ${extra}`
    : base;
  return `https://wa.me/34674979752?text=${encodeURIComponent(conPalabras)}`;
}

/* v3.58 (Gerard): el campo rechazaba la URL entera pegada desde el
   navegador (https://www.tuweb.com/) y la gente copia la dirección, no la
   teclea a pelo. Ahora se acepta cualquier forma razonable y se limpia a
   host(+ruta), que es lo que la API necesita. */
function limpiaWebInput(s: string): string | null {
  let t = s.trim().toLowerCase();
  if (!t || /\s/.test(t)) return null;
  t = t.replace(/^https?:\/\//, ""); // protocolo pegado desde el navegador
  t = t.replace(/\/+$/, ""); // barras sobrantes al final
  if (!t) return null;
  return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+([/?#][^\s]*)?$/.test(t) ? t : null;
}
function pareceUrl(s: string): boolean {
  return limpiaWebInput(s) !== null;
}

type Fase = "intro" | "datos" | "q" | "radio" | "fin" | "enviado";

export default function Test() {
  const lang = useLang();
  const L = useLocalized();
  const PREGUNTAS = getPreguntas(lang);
  const MENSAJES = getMensajes(lang);
  const plata = PERFIL_PLATA(lang);
  const [fase, setFase] = useState<Fase>("intro");
  const [est, setEst] = useState<EstadoTest>(ESTADO_INICIAL);
  const [actual, setActual] = useState("sector");
  const [historial, setHistorial] = useState<[EstadoTest, string][]>([]);
  const [avance, setAvance] = useState(0);
  const [yaVistas, setYaVistas] = useState<Set<string>>(new Set());

  // datos
  const [nombre, setNombre] = useState("");
  const [webInput, setWebInput] = useState("");

  // v3.59: respuesta libre «otra cosa» — qué pregunta la tiene abierta y el texto
  const [libreDe, setLibreDe] = useState<string | null>(null);
  const [textoLibre, setTextoLibre] = useState("");

  // radiografía
  const [pasos, setPasos] = useState<Paso[]>([]);
  const [iaRun, setIaRun] = useState(false);
  const [informe, setInforme] = useState<Informe | null>(null);
  const [radioError, setRadioError] = useState<string | null>(null);

  // resultado del test (calculado al terminar preguntas)
  const [resTest, setResTest] = useState<{ perfil: Perfil; nota: number } | null>(null);

  /* v3.70 (orden de Gerard): el resultado del diagnóstico NUNCA se muestra
     en pantalla — al terminar se pide el correo y el informe completo
     (visual, con el diseño del taller) viaja a la bandeja. */
  const [emailDiag, setEmailDiag] = useState("");
  const [telDiag, setTelDiag] = useState("");
  const [consentDiag, setConsentDiag] = useState(false);
  const [empresaDiag, setEmpresaDiag] = useState(""); // honeypot
  const [diagError, setDiagError] = useState<string | null>(null);
  const [enviandoDiag, setEnviandoDiag] = useState(false);

  // ?url= pre-rellena la web (enlaces de outreach) — v3.58: se limpia igual
  // que lo escrito a mano, para que una URL completa llegue lista.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("url");
    if (!q) return;
    const l = limpiaWebInput(q);
    if (l) setWebInput(l);
  }, []);

  const q = PREGUNTAS[actual];

  function iniciarPreguntas(conUrl: boolean) {
    const url = conUrl ? limpiaWebInput(webInput) : null;
    const conWeb = conUrl && url !== null;
    setEst({
      ...ESTADO_INICIAL,
      nombre: nombre.trim(),
      webUrl: conWeb ? url : "",
      conWeb,
    });
    setYaVistas(new Set());
    setActual("sector");
    setFase("q");
  }



  /* v3.70: al terminar, el informe solo viaja por correo (nunca al front). */
  async function enviarInforme(e: React.FormEvent) {
    e.preventDefault();
    const em = emailDiag.trim().toLowerCase();
    const tel = telDiag.trim();
    const telOk = /^[+0-9][0-9 ()-]{5,}$/.test(tel);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || !telOk || !consentDiag) {
      setDiagError(tr(lang,
        "Revisa: correo válido, teléfono (mín. 6 dígitos) y marcar el consentimiento.",
        "Revisa: correu vàlid, telèfon (mín. 6 dígits) i marcar el consentiment.",
        "Check: a valid email, a phone number (min 6 digits) and the consent box.",
        "Controlla: email valida, telefono (min 6 cifre) e casella di consenso.",
        "Prüfe: gültige E-Mail, Telefonnummer (mind. 6 Ziffern) und das Kästchen für die Einwilligung.",
        "Vérifie : e-mail valide, téléphone (min 6 chiffres) et case de consentement."));
      return;
    }
    setDiagError(null);
    setEnviandoDiag(true);
    try {
      const r = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: est.nombre || nombre,
          email: em,
          telefono: telDiag.trim(),
          consent: consentDiag,
          lang,
          empresa: empresaDiag,
          web_url: est.webUrl,
          informe: informe,
          contexto: resTest
            ? {
                perfil: resTest.perfil.id,
                notaTest: resTest.nota,
                plata: resTest.perfil.titulo,
                marcas: est.marcas,
                propiasPalabras: est.libre.slice(0, 4).map((l) => l.texto.slice(0, 140)),
              }
            : null,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j?.ok) throw new Error("envio fallido");
      setFase("enviado");
    } catch {
      setDiagError(tr(lang,
        "El envío no ha podido salir ahora. Inténtalo en un momento o escríbeme por WhatsApp y te lo preparo a mano.",
        "L'enviament no ha pogut sortir ara. Torna-ho a provar en un moment o escriu-me per WhatsApp i te'l preparo a mà.",
        "The send couldn't go out right now. Try again in a moment or write me on WhatsApp and I'll prepare it by hand.",
        "L'invio non è riuscito ora. Riprova tra un momento o scrivimi su WhatsApp e te lo preparo a mano.",
        "Der Versand hat gerade nicht geklappt. Versuch es gleich nochmal oder schreib mir per WhatsApp, ich bereite es von Hand vor.",
        "L'envoi n'a pas pu partir maintenant. Réessaie dans un instant ou écris-moi sur WhatsApp et je te le prépare à la main."));
    } finally {
      setEnviandoDiag(false);
    }
  }

  async function lanzarRadiografia(res: { perfil: Perfil; nota: number }, estFinal: EstadoTest) {
    setFase("radio");
    setPasos([]); setInforme(null); setRadioError(null); setIaRun(false);
    let informeFinal: Informe | null = null;
    try {
      const r = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: estFinal.webUrl,
          contexto: {
            nombre: estFinal.nombre,
            notaTest: res.nota,
            perfil: res.perfil.id,
            plata: plata[res.perfil.id] ?? res.perfil.id,
            marcas: estFinal.marcas,
            lang, // v3.21: Aurora redacta el resumen en el idioma del visitante
            // v3.59: sus palabras exactas, como cita — nunca como medida
            propiasPalabras: estFinal.libre.slice(0, 4).map((l) => l.texto.slice(0, 140)),
          },
        }),
      });
      if (!r.ok || !r.body) {
        let msg = `error ${r.status}`;
        try { msg = (await r.json())?.error ?? msg; } catch { /* texto */ }
        throw new Error(msg);
      }
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lineas = buf.split("\n\n");
        buf = lineas.pop() ?? "";
        for (const l of lineas) {
          if (!l.startsWith("data:")) continue;
          try {
            const ev = JSON.parse(l.slice(5));
            if (ev.t === "paso") {
              setPasos((cur) => {
                const i = cur.findIndex((p) => p.id === ev.paso.id);
                if (i >= 0) { const cp = [...cur]; cp[i] = ev.paso; return cp; }
                return [...cur, ev.paso];
              });
            } else if (ev.t === "ia") setIaRun(ev.estado === "run");
            else if (ev.t === "fin") { setInforme(ev.informe); informeFinal = ev.informe as Informe; setFase("fin"); }
            else if (ev.t === "error") throw new Error(ev.mensaje);
          } catch (e) { if (e instanceof SyntaxError) continue; throw e; }
        }
      }
      setFase((f) => (f === "radio" ? "fin" : f));
    } catch (e) {
      setRadioError(e instanceof Error ? e.message : "No se ha podido medir tu web ahora.");
      setFase("fin");
    }
  }

  function responder(op: Opcion, libreTexto?: string) {
    const nuevo: EstadoTest = {
      ...est,
      ruta: [...est.ruta, actual],
      puntos: [...est.puntos, op.puntos],
      marcas: op.marca && !est.marcas.includes(op.marca) ? [...est.marcas, op.marca] : est.marcas,
      sectorMarca: actual === "sector" && op.marca ? op.marca : est.sectorMarca,
      libre: libreTexto ? [...est.libre, { q: actual, texto: libreTexto.slice(0, 160) }] : est.libre,
    };
    setHistorial((h) => [...h, [est, actual]]);
    setAvance((v) => v + 1);
    const sig = siguienteId(est, actual, op);
    if (!sig) {
      const res = resumenPerfil(nuevo, lang);
      setEst(nuevo);
      setResTest(res);
      if (nuevo.conWeb) lanzarRadiografia(res, nuevo);
      else setFase("fin");
      return;
    }
    setTimeout(() => {
      setEst(nuevo);
      setActual(sig);
      setYaVistas((s) => new Set(s).add(actual).add(sig));
    }, 240);
  }

  /* v3.59: respuesta libre — puntúa 1 (ni bien ni mal: no lo sabemos aún) y
     las palabras viajan con el estado → WhatsApp final y contexto Aurora. */
  function confirmaLibre() {
    const t = textoLibre.trim();
    if (t.length < 2) return;
    setLibreDe(null);
    setTextoLibre("");
    responder({ texto: t, puntos: 1 }, t);
  }

  function atras() {
    const ultima = historial[historial.length - 1];
    if (!ultima) { setFase("datos"); return; }
    setHistorial((h) => h.slice(0, -1));
    setEst(ultima[0]);
    setActual(ultima[1]);
    setAvance((v) => Math.max(0, v - 1));
  }

  function reiniciar() {
    setEst(ESTADO_INICIAL); setActual("sector"); setHistorial([]);
    setFase("intro"); setAvance(0); setYaVistas(new Set());
    setNombre(""); setWebInput("");
    setInforme(null); setRadioError(null); setResTest(null); setPasos([]);
  }

  const datosOk = nombre.trim().length >= 2 && (webInput.trim() === "" || pareceUrl(webInput));

  return (
    <div className="mx-auto max-w-3xl">
      <AnimatePresence mode="wait">
        {fase === "intro" && (
          <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease: EASE }} className="text-center">
            <p className="lbl text-ochre">{tr(lang, "herramienta gratuita del taller", "eina gratuïta del taller", "free workshop tool", "strumento gratuito del laboratorio", "kostenloses Werkstatt-Tool", "outil gratuit de l'atelier")}</p>
            <h1 className="mt-6 font-sans font-medium text-h2">
              {tr(lang, "Test + radiografía:", "Test + radiografia:", "Test + X-ray:", "Test + radiografia:", "Test + Röntgenbild:", "Test + radiographie :")} <em className="font-serif italic">{tr(lang, "el diagnóstico completo.", "el diagnòstic complet.", "the full diagnostic.", "il test completo.", "die volle Diagnose.", "le diagnostic complet.")}</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
              {tr(lang,
                "Dos miradas sobre tu negocio en una pasada: lo que TÚ cuentas (7-9 preguntas adaptadas a tu caso) y lo que los DATOS dicen de tu web (velocidad con Google, SEO, IA, fugas de clientes, seguridad pública). Y un resumen de IA que une las dos.",
                "Dues mirades sobre el teu negoci en una passada: el que TU expliques (7-9 preguntes adaptades al teu cas) i el que les DADES diuen de la teva web (velocitat amb Google, SEO, IA, fuites de clients, seguretat pública). I un resum d'IA que uneix les dues.",
                "Two looks at your business in one pass: what YOU say (7-9 questions adapted to your case) and what the DATA says about your website (speed with Google, SEO, AI, customer leaks, public security). Plus an AI summary that joins both.",
                "Due sguardi sulla tua attività in una sola passata: quello che racconti TU (7-9 domande adattate al tuo caso) e quello che dicono i DATI del tuo sito (velocità con Google, SEO, IA, fughe di clienti, sicurezza pubblica). E un riassunto IA che unisce i due.",
                "Zwei Blicke auf dein Geschäft in einem Durchgang: was DU erzählst (7-9 Fragen, angepasst an deinen Fall) und was die DATEN über deine Website sagen (Geschwindigkeit mit Google, SEO, KI, Kunden-Lecks, öffentliche Sicherheit). Plus eine KI-Zusammenfassung, die beides verbindet.",
                "Deux regards sur ton activité en une seule passe : ce que TU racontes (7-9 questions adaptées à ton cas) et ce que les DONNÉES disent de ton site (vitesse avec Google, SEO, IA, fuites de clients, sécurité publique). Et un résumé IA qui relie les deux.")}
            </p>
            <ul className="mx-auto mt-8 max-w-md space-y-2 text-left font-mono text-[12.5px] leading-relaxed text-mute">
              <li>{tr(lang, "— 2 minutos el test + 1 minuto la medición (si pones tu web).", "— 2 minuts el test + 1 minut el mesurament (si hi poses la teva web).", "— 2 minutes the test + 1 minute the measurement (if you add your site).", "— 2 minuti il test + 1 minuto la misurazione (se metti il tuo sito).", "— 2 Minuten der Test + 1 Minute die Messung (wenn du deine Website angibst).", "— 2 minutes le test + 1 minute la mesure (si tu mets ton site).")}</li>
              <li>{tr(lang, "— Tus datos (nombre, correo y web) se guardan en la base del taller para enviarte el informe y avisos útiles: nada se comparte con nadie y te puedes dar de baja en un clic.", "— Les teves dades (nom, correu i web) es desen a la base del taller per enviar-te l'informe i avisos útils: res no es comparteix amb ningú i et pots donar de baixa amb un clic.", "— Your data (name, email and website) is stored in the studio's database to send you the report and useful notes: nothing is shared with anyone and you can unsubscribe in one click.", "— I tuoi dati (nome, email e sito) sono salvati nel database del laboratorio per inviarti il report e consigli utili: nulla viene condiviso con nessuno e puoi disiscriverti con un clic.", "— Deine Daten (Name, E-Mail und Website) werden in der Datenbank des Studios gespeichert, um dir den Bericht und nützliche Hinweise zu schicken: nichts wird geteilt, und du kannst dich mit einem Klick abmelden.", "— Tes données (nom, e-mail et site) sont conservées dans la base de l'atelier pour t'envoyer le rapport et des conseils utiles : rien n'est partagé et tu peux te désinscrire en un clic.")}</li>
              <li>{tr(lang, "— Si tu web está bien, el informe lo dirá. No está hecho para asustarte.", "— Si la teva web està bé, l'informe ho dirà. No està fet per espantar-te.", "— If your website is fine, the report will say so. It isn't built to scare you.", "— Se il tuo sito va bene, il rapporto lo dirà. Non è fatto per spaventarti.", "— Wenn deine Website gut ist, sagt der Bericht es. Er ist nicht gebaut, um dir Angst zu machen.", "— Si ton site va bien, le rapport le dira. Il n'est pas fait pour te faire peur.")}</li>
            </ul>
            <div className="mt-10">
              <ActionButton onClick={() => setFase("datos")} variant="solid">
                {tr(lang, "Empezar el diagnóstico", "Començar el diagnòstic", "Start the diagnostic", "Inizia il test", "Diagnose starten", "Commencer le diagnostic")}
              </ActionButton>
            </div>
          </motion.div>
        )}

        {fase === "datos" && (
          <motion.div key="datos" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }}>
            <span className="lbl text-mute">{tr(lang, "antes de empezar", "abans de començar", "before we start", "prima di cominciare", "bevor es losgeht", "avant de commencer")}</span>
            <h2 className="mt-4 font-sans text-3xl font-medium md:text-4xl">
              {tr(lang, "¿Quién eres", "Qui ets", "Who are you", "Chi sei", "Wer bist du", "Qui es-tu")} <em className="font-serif italic">{tr(lang, "y dónde vives", "i on vius", "and where do you live", "e dove vivi", "und wo lebst du", "et où vis-tu")}</em> {tr(lang, "en internet?", "a internet?", "on the internet?", "su internet?", "im Internet?", "sur internet ?")}
            </h2>
            <p className="mt-3 font-mono text-[13px] leading-relaxed text-mute">
              {tr(lang,
                "El nombre es para que el informe te hable a ti, no a un genérico. La web es para medirla en directo; si no tienes, el diagnóstico se centra en el test.",
                "El nom és perquè l'informe et parli a tu, no a un genèric. La web és per mesurar-la en directe; si no en tens, el diagnòstic se centra en el test.",
                "The name is so the report talks to you, not to a generic. The website is to measure it live; if you don't have one, the diagnostic focuses on the test.",
                "Il nome serve perché il rapporto parli a te, non a un generico. Il sito serve per misurarlo dal vivo; se non ce l'hai, il test si concentra sulle domande.",
                "Der Name ist dafür da, dass der Bericht dich anspricht, nicht ein Generisches. Die Website wird live gemessen; hast du keine, konzentriert sich die Diagnose auf den Test.",
                "Le nom sert à ce que le rapport te parle à toi, pas à un générique. Le site sert à le mesurer en direct ; si tu n'en as pas, le diagnostic se concentre sur le test.")}
            </p>
            <div className="mt-10 space-y-6">
              <div>
                <label htmlFor="diag-nombre" className="lbl text-ink">{tr(lang, "¿Cómo te llamas?", "Com et dius?", "What's your name?", "Come ti chiami?", "Wie heißt du?", "Comment tu t'appelles ?")}</label>
                <input
                  id="diag-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)}
                  placeholder={tr(lang, "Tu nombre (o el de tu negocio)", "El teu nom (o el del teu negoci)", "Your name (or your business's)", "Il tuo nome (o quello della tua attività)", "Dein Name (oder der deines Geschäfts)", "Ton nom (ou celui de ton activité)")}
                  autoComplete="name" maxLength={60}
                  className="mt-3 w-full border border-ink/30 bg-transparent px-5 py-4 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[15px]"
                />
              </div>
              <div>
                <label htmlFor="diag-web" className="lbl text-ink">{tr(lang, "Tu página web (si tienes)", "La teva pàgina web (si en tens)", "Your website (if you have one)", "Il tuo sito web (se ce l'hai)", "Deine Website (falls vorhanden)", "Ton site web (si tu en as un)")}</label>
                <input
                  id="diag-web" value={webInput} onChange={(e) => setWebInput(e.target.value)}
                  placeholder={tr(lang, "tuweb.com o pégala entera con https — si no tienes, déjalo vacío", "latevaweb.cat o enganxa-la sencera amb https — si no en tens, deixa-ho buit", "yoursite.com or paste the full https address — leave empty if none", "iltuosito.it o incolla l'indirizzo intero con https — se non ce l'hai, lascia vuoto", "deineseite.de oder ganze Adresse mit https einfügen — leer lassen, falls keine", "tonsite.fr ou colle l'adresse entière avec https — laisse vide si tu n'en as pas")}
                  inputMode="url" autoComplete="url" maxLength={200}
                  className="mt-3 w-full border border-ink/30 bg-transparent px-5 py-4 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[15px]"
                />
                {webInput.trim() !== "" && !pareceUrl(webInput) && (
                  <p className="mt-2 font-mono text-[12.5px] text-[#8C3A2E]">{tr(lang, "Esto no parece una dirección de web (p. ej. tuweb.com). Revísala o déjalo vacío.", "Això no sembla una adreça de web (p. ex. latevaweb.cat). Revisa-la o deixa-ho buit.", "This doesn't look like a web address (e.g. yoursite.com). Check it or leave it empty.", "Questo non sembra un indirizzo web (es. iltuosito.it). Controllalo o lascialo vuoto.", "Das sieht nicht nach einer Webadresse aus (z. B. deineseite.de). Prüfe sie oder lass es leer.", "Ça ne ressemble pas à une adresse web (ex. tonsite.fr). Vérifie-la ou laisse vide.")}</p>
                )}
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ActionButton onClick={() => datosOk && iniciarPreguntas(true)} variant="solid" disabled={!datosOk}>
                {tr(lang, "Continuar al test", "Continuar al test", "Continue to the test", "Continua al test", "Weiter zum Test", "Continuer vers le test")}
              </ActionButton>
              {webInput.trim() !== "" && datosOk && (
                <button onClick={() => iniciarPreguntas(false)} className="lbl text-mute transition-colors hover:text-ink">
                  {tr(lang, "prefiero no medirla ahora →", "prefereixo no mesurar-la ara →", "I'd rather not measure it now →", "preferisco non misurarlo ora →", "ich möchte sie jetzt nicht messen →", "je préfère ne pas le mesurer maintenant →")}
                </button>
              )}
            </div>
          </motion.div>
        )}

        {fase === "q" && q && (
          <motion.div key={actual} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="mb-10 flex items-center gap-4">
              <span className="lbl text-mute">{tr(lang, "pregunta", "pregunta", "question", "domanda", "Frage", "question")} {avance + 1}</span>
              <div className="h-px flex-1 bg-ink/10">
                <motion.div className="h-px bg-ochre" animate={{ width: `${Math.min(100, (avance / 8) * 100)}%` }} transition={{ duration: 0.6, ease: EASE }} />
              </div>
              <span className="lbl text-mute/88">~9</span>
            </div>

            <h2 className="font-sans text-3xl font-medium leading-tight md:text-4xl">{q.texto}</h2>
            {q.sub && <p className="mt-3 font-mono text-[13px] leading-relaxed text-mute">{q.sub}</p>}

            <div className="mt-10 space-y-3" role="radiogroup" aria-label={q.texto}>
              {q.opciones.map((op, i) => (
                <motion.button
                  key={i}
                  // Las cuadriculas animan SOLO la primera vez que aparece la pregunta;
                  // al volver atrás se pintan de golpe (no cansan).
                  initial={yaVistas.has(actual) ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45, ease: EASE }}
                  onClick={() => responder(op)}
                  className="group flex w-full items-center justify-between gap-4 border border-ink/24 bg-paper px-6 py-4 text-left transition-colors duration-300 hover:border-ink hover:bg-ink/[0.04] dark:border-nink/24 dark:bg-night dark:hover:border-nink"
                >
                  <span className="min-w-0 flex-1 font-mono text-[13.5px] leading-relaxed text-ink dark:text-nink">
                    {op.texto}
                  </span>
                  <span className="lbl shrink-0 text-ochre transition-colors duration-300 group-hover:text-brassl">
                    {String.fromCharCode(65 + i)} →
                  </span>
                </motion.button>
              ))}
              {/* v3.59: «otra cosa, te lo cuento» — el cliente escribe su caso
                  con sus palabras cuando ninguna opción le encaja (Gerard). */}
              {libreDe !== actual ? (
                <motion.button
                  key="otra"
                  initial={yaVistas.has(actual) ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + q.opciones.length * 0.06, duration: 0.45, ease: EASE }}
                  onClick={() => { setLibreDe(actual); setTextoLibre(""); }}
                  className="group flex w-full items-center justify-between gap-4 border border-dashed border-ink/24 bg-paper px-6 py-4 text-left transition-colors duration-300 hover:border-ink hover:bg-ink/[0.04] dark:border-nink/24 dark:bg-night dark:hover:border-nink"
                >
                  <span className="font-mono text-[13.5px] leading-relaxed text-ink dark:text-nink">
                    {tr(lang, "Otra cosa: te lo cuento con mis palabras", "Una altra cosa: t'ho explico amb les meves paraules", "Something else: in my own words", "Altro: te lo dico con parole mie", "Etwas anderes: mit meinen eigenen Worten", "Autre chose : je te le dis avec mes mots")}
                  </span>
                  <span className="lbl shrink-0 text-ochre transition-colors duration-300 group-hover:text-brassl">✎</span>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="border border-ochre/60 bg-ochre/5 px-6 py-4"
                >
                  <textarea
                    value={textoLibre}
                    onChange={(e) => setTextoLibre(e.target.value.slice(0, 160))}
                    autoFocus rows={2}
                    placeholder={tr(lang, "Escríbelo aquí, tal cual te salga…", "Escriu-ho aquí, tal com et surti…", "Write it here, however it comes out…", "Scrivilo qui, come ti viene…", "Schreib es hier, so wie es dir kommt…", "Écris-le ici, comme ça te vient…")}
                    className="w-full resize-none bg-transparent font-mono text-[13.5px] leading-relaxed text-ink placeholder:text-mute/90 focus:outline-none"
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-5">
                    <button onClick={confirmaLibre} disabled={textoLibre.trim().length < 2} className="lbl border border-ink bg-ink px-4 py-2 text-paper transition-opacity hover:opacity-85 disabled:opacity-40">
                      {tr(lang, "seguir →", "seguir →", "next →", "avanti →", "weiter →", "suivant →")}
                    </button>
                    <button onClick={() => setLibreDe(null)} className="lbl text-mute transition-colors hover:text-ink">
                      {tr(lang, "← mejor una opción de la lista", "← millor una opció de la llista", "← better one of the listed options", "← meglio un'opzione della lista", "← lieber eine Option der Liste", "← plutôt une option de la liste")}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            <button onClick={atras} className="lbl mt-8 text-mute transition-colors hover:text-ink">
              {tr(lang, "← volver atrás", "← tornar enrere", "← go back", "← torna indietro", "← zurück", "← revenir en arrière")}
            </button>
          </motion.div>
        )}

        {fase === "radio" && (
          <motion.div key="radio" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease: EASE }}>
            <p className="lbl text-ochre">{tr(lang, `${est.nombre}, midiendo ahora tu web:`, `${est.nombre}, mesurant ara la teva web:`, `${est.nombre}, measuring your website now:`, `${est.nombre}, misurando ora il tuo sito:`, `${est.nombre}, deine Website wird jetzt gemessen:`, `${est.nombre}, mesure de ton site en cours :`)} {est.webUrl}</p>
            <h2 className="mt-4 font-sans text-3xl font-medium md:text-4xl">
              {tr(lang, "La radiografía,", "La radiografia,", "The X-ray,", "La radiografia,", "Das Röntgenbild,", "La radiographie,")} <em className="font-serif italic">{tr(lang, "delante de ti.", "davant teu.", "right in front of you.", "davanti a te.", "direkt vor dir.", "sous tes yeux.")}</em>
            </h2>
            {/* v3.46 (Gerard): barra de progreso con la estética de la casa —
                hairline ámbar como la de la intro + % en mono. Se alimenta de
                los pasos reales del SSE (v3.48: 10 de batería — con páginas
                internas y vistazo a la captura — + la síntesis IA). */}
            {(() => {
              const hechos = pasos.filter((p) => p.estado !== "run").length;
              const enCurso = pasos.some((p) => p.estado === "run") ? 0.5 : 0;
              const pct = Math.min(97, Math.round(((hechos + enCurso + (iaRun ? 0.6 : 0)) / 12) * 100));
              return (
                <div className="mt-6 flex items-center gap-4" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                  <p className="lbl shrink-0 text-mute">
                    {tr(lang, "midiendo en directo", "mesurant en directe", "measuring live", "misurando in diretta", "Live-Messung", "mesure en direct")}
                  </p>
                  <span aria-hidden className="relative h-px flex-1 overflow-hidden bg-ink/10">
                    <span
                      className="absolute inset-0 origin-left bg-ochre transition-transform duration-700"
                      style={{ transform: `scaleX(${pct / 100})`, transitionTimingFunction: "var(--ease)" }}
                    />
                  </span>
                  <span className="w-10 shrink-0 text-right font-mono text-[12.5px] tabular-nums text-mute">{pct}%</span>
                </div>
              );
            })()}
            <div className="mt-8 max-h-[380px] space-y-3 overflow-y-auto border border-ink/24 bg-paper p-6">
              {pasos.map((p) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className="flex items-baseline gap-3">
                  <span className="w-4 shrink-0 font-mono text-[13.5px]" style={{ color: sevColor(p.estado) }}>{sevIcono(p.estado)}</span>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-mono text-[13.5px] text-ink">{p.label}</span>
                    {p.detalle && <span className="font-mono text-[12.5px] text-mute">{p.detalle}</span>}
                  </div>
                  {p.estado === "run" && <span className="ml-auto h-1.5 w-1.5 animate-ping rounded-full bg-ochre" />}
                </motion.div>
              ))}
              {iaRun && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-baseline gap-3">
                  <span className="w-4 shrink-0 animate-pulse font-mono text-[13.5px] text-atlantic">✦</span>
                  <span className="font-mono text-[13.5px] text-ink">{tr(lang, "Aurora cruza tu test con la medición y redacta el informe…", "L'Aurora creua el teu test amb el mesurament i redacta l'informe…", "Aurora is crossing your test with the measurement and writing the report…", "Aurora sta incrociando il tuo test con la misurazione e scrive il rapporto…", "Aurora kreuzt deinen Test mit der Messung und schreibt den Bericht…", "Aurora croise ton test avec la mesure et rédige le rapport…")}</span>
                </motion.div>
              )}
            </div>
            <p className="mt-4 font-mono text-[12.5px] text-mute">
              {tr(lang,
                "Velocidad con la herramienta oficial de Google, código, dominio, correo, presencia para las IA y exposición pública de seguridad (gesto OWASP: solo lo público, nada intrusivo).",
                "Velocitat amb l'eina oficial de Google, codi, domini, correu, presència per a les IA i exposició pública de seguretat (gest OWASP: només allò públic, res d'intrusiu).",
                "Speed with Google's official tool, code, domain, email, presence for AIs and public security exposure (OWASP gesture: public data only, nothing intrusive).",
                "Velocità con lo strumento ufficiale di Google, codice, dominio, email, presenza per le IA ed esposizione pubblica di sicurezza (gesto OWASP: solo ciò che è pubblico, niente di intrusivo).",
                "Geschwindigkeit mit Googles offiziellem Tool, Code, Domain, E-Mail, Präsenz für KIs und öffentliche Sicherheits-Exposition (OWASP-Geste: nur das Öffentliche, nichts Eindringendes).",
                "Vitesse avec l'outil officiel de Google, code, domaine, e-mail, présence pour les IA et exposition publique de sécurité (geste OWASP : uniquement le public, rien d'intrusif).")}
            </p>
          </motion.div>
        )}

        {fase === "fin" && (
          <motion.div key="fin" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {radioError && (
              <p className="border border-[#7A5C26]/45 bg-[#8A6A2E]/5 px-5 py-4 font-mono text-[13px] leading-relaxed text-[#7A5C26]">
                {tr(lang,
                  `No hemos podido medir tu web esta vez (${radioError}).`,
                  `No hem pogut mesurar la teva web aquest cop (${radioError}).`,
                  `We couldn't measure your website this time (${radioError}).`,
                  `Non siamo riusciti a misurare il tuo sito questa volta (${radioError}).`,
                  `Wir konnten deine Website diesmal nicht messen (${radioError}).`,
                  `Impossible de mesurer ton site cette fois (${radioError}).`)}
              </p>
            )}

            {informe ? (
              <>
                <p className="lbl text-ochre">{tr(lang, "diagnóstico de", "diagnòstic de", "diagnostic for", "test di", "Diagnose für", "diagnostic de")} {est.nombre}</p>
                <h2 className="mt-3 font-sans text-3xl font-medium leading-tight md:text-4xl">
                  {tr(lang, "Tu diagnóstico está", "El teu diagnòstic està", "Your diagnostic is", "La tua diagnosi è", "Deine Diagnose ist", "Ton diagnostic est")}{" "}
                  <em className="font-serif italic">{tr(lang, "listo.", "llest.", "ready.", "pronta.", "fertig.", "prêt.")}</em>
                </h2>
                <p className="mt-5 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
                  {tr(lang,
                    "Te lo enviamos por correo: el informe completo, con tus puntuaciones, los hallazgos medidos de tu web y el plan — tal como lo verías en pantalla, pero para guardarlo. Nada se muestra aquí.",
                    "Te l'enviam per correu: l'informe complet, amb les teves puntuacions, les troballes mesurades de la teva web i el pla — tal com ho veuries a la pantalla, però per guardar-lo. Res no es mostra aquí.",
                    "We send it to you by email: the full report, with your scores, the measured findings on your website and the plan — just as you would see it on screen, but to keep. Nothing is shown here.",
                    "Te lo inviamo via email: il rapporto completo, con i tuoi punteggi, i risultati misurati del tuo sito e il piano — proprio come lo vedresti a schermo, ma da conservare. Qui non si mostra nulla.",
                    "Wir schicken es dir per E-Mail: den kompletten Bericht mit deinen Werten, den gemessenen Befunden deiner Website und dem Plan — genau wie du ihn am Bildschirm sehen würdest, nur zum Aufbewahren. Hier wird nichts gezeigt.",
                    "Nous te l'envoyons par e-mail : le rapport complet, avec tes scores, les constats mesurés de ton site et le plan — tel que tu le verrais à l'écran, mais à garder. Rien ne s'affiche ici.")}
                </p>

                <form onSubmit={enviarInforme} className="mt-8 max-w-xl space-y-5">
                  <input type="text" name="empresa" value={empresaDiag} onChange={(e) => setEmpresaDiag(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div>
                    <label htmlFor="diag-email" className="lbl text-ink">{tr(lang, "Tu correo", "El teu correu", "Your email", "La tua email", "Deine E-Mail", "Ton e-mail")}</label>
                    <input id="diag-email" type="email" value={emailDiag} onChange={(e) => setEmailDiag(e.target.value)} autoComplete="email" maxLength={120}
                      className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[14px]"
                      placeholder={tr(lang, "tu@correo.com", "tu@correu.com", "you@email.com", "tu@email.com", "du@email.de", "toi@email.fr")} />
                  </div>
                  <div>
                    <label htmlFor="diag-tel" className="lbl text-ink">{tr(lang, "Tu teléfono o WhatsApp", "El teu telèfon o WhatsApp", "Your phone or WhatsApp", "Il tuo telefono o WhatsApp", "Deine Telefonnummer oder WhatsApp", "Ton téléphone ou WhatsApp")} <span className="text-ochre">*</span></label>
                    <input id="diag-tel" type="tel" value={telDiag} onChange={(e) => setTelDiag(e.target.value)} autoComplete="tel" maxLength={30}
                      placeholder={tr(lang, "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00", "+34 600 00 00 00")}
                      className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[16px] text-ink placeholder:text-mute/90 focus:border-ink focus:outline-none sm:text-[14px]" />
                  </div>
                  <label className="flex items-start gap-3 font-mono text-[12px] leading-relaxed text-mute">
                    <input type="checkbox" checked={consentDiag} onChange={(e) => setConsentDiag(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0C7460]" />
                    <span>
                      {tr(lang,
                        "Acepto que guardes mi correo y el resultado para enviarme el informe y, como mucho una vez por semana, avisos útiles sobre mi web y mi sector. Baja en un clic. ",
                        "Accepto que guardis el meu correu i el resultat per enviar-me l'informe i, com a molt un cop per setmana, avisos útils sobre la meva web i el meu sector. Baixa amb un clic. ",
                        "I agree that you store my email and the result to send me the report and, at most once a week, useful notes about my website and my sector. Unsubscribe in one click. ",
                        "Accetto che tu salvi la mia email e il risultato per inviarmi il report e, al massimo una volta a settimana, consigli utili sul mio sito e sul mio settore. Disiscrizione con un clic. ",
                        "Ich stimme zu, dass du meine E-Mail und das Ergebnis speicherst, um mir den Bericht zu schicken und höchstens einmal pro Woche nützliche Hinweise zu meiner Website und meinem Bereich. Abmeldung mit einem Klick. ",
                        "J'accepte que tu conserves mon e-mail et le résultat pour m'envoyer le rapport et, au plus une fois par semaine, des conseils utiles sur mon site et mon secteur. Désinscription en un clic. ")}
                      <Link href={L("/legal/privacidad")} className="underline underline-offset-2">{tr(lang, "Política de privacidad", "Política de privacitat", "Privacy policy", "Informativa privacy", "Datenschutzerklärung", "Politique de confidentialité")}</Link>
                    </span>
                  </label>
                  {diagError && <p className="c-error font-mono text-[12px]">{diagError}</p>}
                  <button type="submit" disabled={enviandoDiag}
                    className="lbl w-full border border-ink bg-ink px-6 py-3.5 text-center text-paper transition-colors hover:bg-ink/85 disabled:opacity-50 dark:border-nink dark:bg-nink dark:text-night sm:w-auto">
                    {enviandoDiag
                      ? tr(lang, "Enviando tu informe…", "Enviant el teu informe…", "Sending your report…", "Invio del tuo report…", "Dein Bericht wird gesendet…", "Envoi de ton rapport…")
                      : tr(lang, "Enviarme el diagnóstico por correo", "Envia'm el diagnòstic per correu", "Email me the diagnostic", "Inviami il test via email", "Schick mir die Diagnose per E-Mail", "Envoie-moi le diagnostic par e-mail")}
                  </button>
                </form>
              </>
            ) : (
              <div className="mt-10 flex flex-wrap gap-6">
                <button onClick={reiniciar} className="lbl text-mute transition-colors hover:text-ink">{tr(lang, "↺ volver a intentarlo", "↺ tornar-ho a provar", "↺ try again", "↺ riprova", "↺ nochmal versuchen", "↺ réessayer")}</button>
              </div>
            )}
          </motion.div>
        )}

        {fase === "enviado" && (
          <motion.div key="enviado" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <p className="lbl text-ochre">{tr(lang, "enviado", "enviat", "sent", "inviato", "gesendet", "envoyé")} ✓</p>
            <h2 className="mt-3 font-sans text-3xl font-medium leading-tight md:text-4xl">
              {tr(lang, "Revisa tu", "Revisa la teva", "Check your", "Controlla la tua", "Prüf dein", "Vérifie ta")}{" "}
              <em className="font-serif italic">{tr(lang, "bandeja.", "bústia.", "inbox.", "casella.", "Postfach.", "boîte.")}</em>
            </h2>
            <p className="mt-5 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
              {tr(lang,
                `Tu diagnóstico está en camino a ${emailDiag} (mira también el spam, por si acaso). Si quieres hablarlo, aquí tienes el WhatsApp directo.`,
                `El teu diagnòstic és de camí a ${emailDiag} (mira també l'spam, per si de cas). Si el vols parlar, aquí tens el WhatsApp directe.`,
                `Your diagnostic is on its way to ${emailDiag} (check spam too, just in case). If you'd like to talk it over, here's the direct WhatsApp.`,
                `La tua diagnosi è in viaggio verso ${emailDiag} (controlla anche lo spam, per sicurezza). Se vuoi parlarne, ecco il WhatsApp diretto.`,
                `Deine Diagnose ist unterwegs an ${emailDiag} (schau auch in den Spam, für alle Fälle). Wenn du darüber sprechen willst, hier ist das direkte WhatsApp.`,
                `Ton diagnostic est en route vers ${emailDiag} (regarde aussi les spams, au cas où). Si tu veux en parler, voici le WhatsApp direct.`)}
            </p>
            <div className="mt-7 max-w-xl rounded-2xl border border-gold/40 bg-paper/60 p-5 dark:border-nink dark:bg-night/60">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ochre">
                {tr(lang, "Tu diagnóstico también por WhatsApp", "El teu diagnòstic també per WhatsApp", "Your diagnostic on WhatsApp too", "La tua diagnosi anche su WhatsApp", "Deine Diagnose auch per WhatsApp", "Ton diagnostic aussi sur WhatsApp")}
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
                    `Hola Gerard, soy ${nombre || "un cliente"}. Acabo de hacer el diagnóstico de mi web. ¿Me lo mandas por WhatsApp?`,
                    `Hola Gerard, soc ${nombre || "un client"}. Acabo de fer el diagnòstic de la meva web. Me'l pots enviar per WhatsApp?`,
                    `Hi Gerard, I'm ${nombre || "a client"}. I just ran the diagnostic of my website. Can you send it to me on WhatsApp?`,
                    `Ciao Gerard, sono ${nombre || "un cliente"}. Ho appena fatto la diagnosi del mio sito. Me la mandi su WhatsApp?`,
                    `Hallo Gerard, ich bin ${nombre || "ein Kunde"}. Ich habe gerade die Diagnose meiner Website gemacht. Kannst du sie mir per WhatsApp schicken?`,
                    `Salut Gerard, je suis ${nombre || "un client"}. Je viens de faire le diagnostic de mon site. Tu peux me l'envoyer sur WhatsApp ?`))}
                target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full border border-ink bg-ink px-6 py-3 font-mono text-[13px] text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night dark:hover:bg-nink/85">
                {tr(lang, "Quiero mi diagnóstico por WhatsApp", "Vull el meu diagnòstic per WhatsApp", "Send me my diagnostic on WhatsApp", "Voglio la mia diagnosi su WhatsApp", "Ich will meine Diagnose per WhatsApp", "Envoie-moi mon diagnostic sur WhatsApp")}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <a href="https://wa.me/34674979752" target="_blank" rel="noopener noreferrer"
                className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
                {tr(lang, "Hablar con Gerard por WhatsApp", "Parlar amb en Gerard per WhatsApp", "Talk to Gerard on WhatsApp", "Parlare con Gerard su WhatsApp", "Mit Gerard per WhatsApp sprechen", "Parler à Gerard sur WhatsApp")}
              </a>
              <button onClick={reiniciar} className="lbl text-mute transition-colors hover:text-ink">{tr(lang, "↺ empezar de nuevo", "↺ començar de nou", "↺ start over", "↺ ricomincia da capo", "↺ von vorne anfangen", "↺ recommencer")}</button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
