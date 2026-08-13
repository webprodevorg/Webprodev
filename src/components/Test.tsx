"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE, ActionButton } from "./fx";
import ScoreRing, { colorNota } from "./ScoreRing";
import AuditReport, {
  sevColor, sevIcono, type Informe, type Paso,
} from "./AuditReport";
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

type Fase = "gate" | "intro" | "datos" | "q" | "radio" | "fin";

export default function Test() {
  const lang = useLang();
  const L = useLocalized();
  const PREGUNTAS = getPreguntas(lang);
  const MENSAJES = getMensajes(lang);
  const plata = PERFIL_PLATA(lang);
  const [fase, setFase] = useState<Fase>("gate");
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

  /* v3.66 (orden de Gerard): gate de captación — nombre + email (teléfono
     opcional) a cambio del diagnóstico. Los datos van a Supabase (server)
     y sirven para el correo personalizado semanal. Quien ya se registró en
     esta sesión se salta la puerta. Degradación elegante: si el backend
     falla, el diagnóstico sigue sin guardar nada. */
  const [gateNombre, setGateNombre] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gateTelefono, setGateTelefono] = useState("");
  const [gateConsent, setGateConsent] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [enviandoGate, setEnviandoGate] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [empresa, setEmpresa] = useState(""); // honeypot anti-bot

  useEffect(() => {
    try {
      const id = sessionStorage.getItem("wpd-lead-id");
      if (id) { setLeadId(id); setFase("intro"); }
    } catch { /* sin storage: la puerta se muestra siempre */ }
  }, []);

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

  async function enviarGate(e: React.FormEvent) {
    e.preventDefault();
    const n = gateNombre.trim();
    const em = gateEmail.trim().toLowerCase();
    if (n.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || !gateConsent) {
      setGateError(tr(lang,
        "Revisa el formulario: nombre, correo válido y consentimiento.",
        "Revisa el formulari: nom, correu vàlid i consentiment.",
        "Check the form: name, a valid email and consent.",
        "Controlla il modulo: nome, email valida e consenso.",
        "Prüfe das Formular: Name, gültige E-Mail und Einwilligung.",
        "Vérifie le formulaire : nom, e-mail valide et consentement."));
      return;
    }
    setGateError(null);
    setEnviandoGate(true);
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: n, email: em, telefono: gateTelefono.trim(),
          web_url: webInput.trim(), lang, consent: gateConsent, empresa,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j?.ok && j?.id) {
        try { sessionStorage.setItem("wpd-lead-id", String(j.id)); } catch { /* sin storage */ }
        setLeadId(String(j.id));
      }
      // se entre o no el registro, el visitante pasa: no castigamos al
      // cliente por un fallo nuestro (degradación elegante v3.66)
      setNombre(n);
      setFase("intro");
    } catch {
      setNombre(n);
      setFase("intro");
    } finally {
      setEnviandoGate(false);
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
      /* v3.66: los resultados viajan al lead (Supabase) para el correo
         personalizado semanal. Nunca bloquea la pantalla. */
      if (leadId) {
        try {
          await fetch("/api/leads", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: leadId,
              perfil: res.perfil.id,
              nota_test: res.nota,
              marcas: estFinal.marcas,
              propias_palabras: estFinal.libre.slice(0, 4).map((l) => l.texto.slice(0, 140)),
              scores: informeFinal?.scores ?? null,
              informe: informeFinal
                ? {
                    url: informeFinal.finalUrl,
                    resumen: informeFinal.ia?.resumen ?? null,
                    secciones: informeFinal.ia?.secciones ?? null,
                    plan: informeFinal.ia?.plan ?? null,
                  }
                : null,
            }),
          }).catch(() => {});
        } catch { /* silencio: el correo es un extra, no una promesa */ }
      }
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
        {fase === "gate" && (
          <motion.div key="gate" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease: EASE }}>
            <p className="lbl text-ochre">{tr(lang, "herramienta del taller", "eina del taller", "workshop tool", "strumento del laboratorio", "Werkstatt-Tool", "outil de l'atelier")}</p>
            <h1 className="mt-6 font-sans font-medium text-h2">
              {tr(lang, "Tu web,", "La teva web,", "Your website,", "Il tuo sito,", "Deine Website,", "Ton site,")}{" "}
              <em className="font-serif italic">{tr(lang, "bajo la lupa.", "sota la lupa.", "under the microscope.", "sotto la lente.", "unter der Lupe.", "à la loupe.")}</em>
            </h1>
            <p className="mt-5 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
              {tr(lang,
                "El diagnóstico mide 6 categorías — velocidad, Google, presencia en las IA, fugas de clientes, seguridad y correo — y te deja un plan por escrito. Lo de abajo es solo una muestra con datos ficticios: el tuyo, con tus mediciones reales y tu sector (clínicas dentales), se desbloquea al dejar tu correo.",
                "El diagnòstic mesura 6 categories — velocitat, Google, presència a les IA, fuites de clients, seguretat i correu — i et deixa un pla per escrit. El que hi ha a sota és només una mostra amb dades fictícies: el teu, amb les teves mesures reals i el teu sector (clíniques dentals), es desbloqueja en deixar el teu correu.",
                "The diagnostic measures 6 categories — speed, Google, AI presence, customer leaks, security and email — and leaves you a written plan. What you see below is just a sample with made-up data: yours, with your real measurements and your sector (dental clinics), unlocks when you leave your email.",
                "Il test misura 6 categorie — velocità, Google, presenza nelle IA, fughe di clienti, sicurezza e posta — e ti lascia un piano scritto. Quello sotto è solo un esempio con dati fittizi: il tuo, con le tue misurazioni reali e il tuo settore (cliniche dentistiche), si sblocca lasciando la tua email.",
                "Die Diagnose misst 6 Kategorien — Geschwindigkeit, Google, KI-Präsenz, Kunden-Lecks, Sicherheit und E-Mail — und hinterlässt dir einen schriftlichen Plan. Was du unten siehst, ist nur eine Probe mit erfundenen Daten: deine, mit deinen echten Messungen und deinem Bereich (Zahnarztpraxen), wird mit deiner E-Mail freigeschaltet.",
                "Le diagnostic mesure 6 catégories — vitesse, Google, présence dans les IA, fuites de clients, sécurité et courrier — et te laisse un plan écrit. Ce que tu vois en dessous n'est qu'un échantillon avec des données fictives : le tien, avec tes vraies mesures et ton secteur (cliniques dentaires), se débloque en laissant ton e-mail.")}
            </p>

            {/* la muestra: una tarjeta visible (ejemplo), dos bloqueadas */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-ink/15 p-4 dark:border-nink/15">
                <span className="lbl text-ochre">{tr(lang, "ejemplo", "exemple", "sample", "esempio", "Beispiel", "exemple")}</span>
                <p className="mt-2 font-sans text-[13px] font-medium">{tr(lang, "Velocidad · 61/100", "Velocitat · 61/100", "Speed · 61/100", "Velocità · 61/100", "Geschwindigkeit · 61/100", "Vitesse · 61/100")}</p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-mute">
                  {tr(lang, "«El servidor tarda 1,4 s en empezar a responder; lo sano es menos de 0,6 s.» (datos ficticios)", "«El servidor triga 1,4 s a començar a respondre; el sa és menys de 0,6 s.» (dades fictícies)", "\"The server takes 1.4 s to start answering; under 0.6 s is healthy.\" (made-up data)", "«Il server impiega 1,4 s a iniziare a rispondere; la norma è sotto 0,6 s.» (dati fittizi)", "„Der Server braucht 1,4 s bis zur ersten Antwort; gesund sind unter 0,6 s.“ (erfundene Daten)", "« Le serveur met 1,4 s à commencer à répondre ; la norme est sous 0,6 s. » (données fictives)")}
                </p>
              </div>
              {[
                tr(lang, "Cómo te ve Google", "Com et veu Google", "How Google sees you", "Come ti vede Google", "Wie Google dich sieht", "Comment Google te voit"),
                tr(lang, "Fugas de clientes", "Fuites de clients", "Customer leaks", "Fughe di clienti", "Kunden-Lecks", "Fuites de clients"),
              ].map((t) => (
                <div key={t} className="relative overflow-hidden rounded-lg border border-ink/15 p-4 dark:border-nink/15">
                  <div aria-hidden className="select-none blur-[5px]">
                    <span className="lbl text-ochre">— — —</span>
                    <p className="mt-2 font-sans text-[13px] font-medium">{t}</p>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-mute">██████ ██████ ██████ ████ ███ ████</p>
                  </div>
                  <span aria-hidden className="absolute right-2.5 top-2.5 text-[13px]">🔒</span>
                </div>
              ))}
            </div>

            {/* el formulario de desbloqueo */}
            <form onSubmit={enviarGate} className="mt-8 max-w-xl space-y-5">
              <input type="text" name="empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div>
                <label htmlFor="gate-nombre" className="lbl text-ink">{tr(lang, "¿Cómo te llamas?", "Com et dius?", "What's your name?", "Come ti chiami?", "Wie heißt du?", "Comment tu t'appelles ?")}</label>
                <input id="gate-nombre" value={gateNombre} onChange={(e) => setGateNombre(e.target.value)} autoComplete="name" maxLength={60}
                  className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[14px] text-ink placeholder:text-mute/60 focus:border-ink focus:outline-none" />
              </div>
              <div>
                <label htmlFor="gate-email" className="lbl text-ink">{tr(lang, "Tu correo (para enviarte el informe)", "El teu correu (per enviar-te l'informe)", "Your email (to send you the report)", "La tua email (per inviarti il report)", "Deine E-Mail (um dir den Bericht zu schicken)", "Ton e-mail (pour t'envoyer le rapport)")}</label>
                <input id="gate-email" type="email" value={gateEmail} onChange={(e) => setGateEmail(e.target.value)} autoComplete="email" maxLength={120}
                  className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[14px] text-ink placeholder:text-mute/60 focus:border-ink focus:outline-none" />
              </div>
              <div>
                <label htmlFor="gate-tel" className="lbl text-ink">{tr(lang, "Tu teléfono o WhatsApp (opcional)", "El teu telèfon o WhatsApp (opcional)", "Your phone or WhatsApp (optional)", "Il tuo telefono o WhatsApp (opzionale)", "Deine Telefonnummer oder WhatsApp (optional)", "Ton téléphone ou WhatsApp (facultatif)")}</label>
                <input id="gate-tel" type="tel" value={gateTelefono} onChange={(e) => setGateTelefono(e.target.value)} autoComplete="tel" maxLength={30}
                  className="mt-2 w-full border border-ink/30 bg-transparent px-4 py-3.5 font-mono text-[14px] text-ink placeholder:text-mute/60 focus:border-ink focus:outline-none" />
              </div>
              <label className="flex items-start gap-3 font-mono text-[12px] leading-relaxed text-mute">
                <input type="checkbox" checked={gateConsent} onChange={(e) => setGateConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0C7460]" />
                <span>
                  {tr(lang,
                    "Acepto que guardes mis datos para enviarme el informe y, como mucho una vez por semana, avisos útiles sobre mi web y mi sector. Puedo darme de baja en un clic. ",
                    "Accepto que guardis les meves dades per enviar-me l'informe i, com a molt un cop per setmana, avisos útils sobre la meva web i el meu sector. Puc donar-me de baixa amb un clic. ",
                    "I agree that you store my data to send me the report and, at most once a week, useful notes about my website and my sector. I can unsubscribe in one click. ",
                    "Accetto che tu salvi i miei dati per inviarmi il report e, al massimo una volta a settimana, consigli utili sul mio sito e sul mio settore. Posso disiscrivermi con un clic. ",
                    "Ich stimme zu, dass du meine Daten speicherst, um mir den Bericht zu schicken und höchstens einmal pro Woche nützliche Hinweise zu meiner Website und meinem Bereich. Ich kann mich mit einem Klick abmelden. ",
                    "J'accepte que tu conserves mes données pour m'envoyer le rapport et, au plus une fois par semaine, des conseils utiles sur mon site et mon secteur. Je peux me désinscrire en un clic. ")}
                  <Link href={L("/legal/privacidad")} className="underline underline-offset-2">{tr(lang, "Política de privacidad", "Política de privacitat", "Privacy policy", "Informativa privacy", "Datenschutzerklärung", "Politique de confidentialité")}</Link>
                </span>
              </label>
              {gateError && <p className="c-error font-mono text-[12px]">{gateError}</p>}
              <ActionButton variant="solid" disabled={enviandoGate} type="submit">
                {enviandoGate
                  ? tr(lang, "Guardando…", "Desant…", "Saving…", "Salvataggio…", "Speichern…", "Enregistrement…")
                  : tr(lang, "Desbloquear mi diagnóstico", "Desbloquejar el meu diagnòstic", "Unlock my diagnostic", "Sblocca il mio test", "Meine Diagnose freischalten", "Débloquer mon diagnostic")}
              </ActionButton>
            </form>
          </motion.div>
        )}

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
                  className="mt-3 w-full border border-ink/30 bg-transparent px-5 py-4 font-mono text-[15px] text-ink placeholder:text-mute/60 focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="diag-web" className="lbl text-ink">{tr(lang, "Tu página web (si tienes)", "La teva pàgina web (si en tens)", "Your website (if you have one)", "Il tuo sito web (se ce l'hai)", "Deine Website (falls vorhanden)", "Ton site web (si tu en as un)")}</label>
                <input
                  id="diag-web" value={webInput} onChange={(e) => setWebInput(e.target.value)}
                  placeholder={tr(lang, "tuweb.com o pégala entera con https — si no tienes, déjalo vacío", "latevaweb.cat o enganxa-la sencera amb https — si no en tens, deixa-ho buit", "yoursite.com or paste the full https address — leave empty if none", "iltuosito.it o incolla l'indirizzo intero con https — se non ce l'hai, lascia vuoto", "deineseite.de oder ganze Adresse mit https einfügen — leer lassen, falls keine", "tonsite.fr ou colle l'adresse entière avec https — laisse vide si tu n'en as pas")}
                  inputMode="url" autoComplete="url" maxLength={200}
                  className="mt-3 w-full border border-ink/30 bg-transparent px-5 py-4 font-mono text-[15px] text-ink placeholder:text-mute/60 focus:border-ink focus:outline-none"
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
              <span className="lbl text-mute/60">~9</span>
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
                  className="group flex w-full items-center justify-between gap-4 border border-ink/24 px-6 py-4 text-left transition-colors duration-300 hover:border-ink hover:bg-ink"
                >
                  <span className="font-mono text-[13.5px] leading-relaxed text-ink transition-colors duration-300 group-hover:text-paper">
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
                  className="group flex w-full items-center justify-between gap-4 border border-dashed border-ink/24 px-6 py-4 text-left transition-colors duration-300 hover:border-ink hover:bg-ink"
                >
                  <span className="font-mono text-[13.5px] leading-relaxed text-ink transition-colors duration-300 group-hover:text-paper">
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
                    className="w-full resize-none bg-transparent font-mono text-[13.5px] leading-relaxed text-ink placeholder:text-mute/60 focus:outline-none"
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

        {fase === "fin" && resTest && (
          <motion.div key="fin" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {/* ── resumen conjunto ── */}
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-14">
              <ScoreRing value={resTest.nota} size={176} label={tr(lang, "tu test", "el teu test", "your test", "il tuo test", "dein Test", "ton test")} />
              {informe && <ScoreRing value={informe.scores.global} size={176} label={tr(lang, "tu web (medida)", "la teva web (mesurada)", "your website (measured)", "il tuo sito (misurato)", "deine Website (gemessen)", "ton site (mesuré)")} />}
              <div className="max-w-xl">
                <p className="lbl text-ochre">{tr(lang, "diagnóstico de", "diagnòstic de", "diagnostic for", "test di", "Diagnose für", "diagnostic de")} {est.nombre}</p>
                <h2 className="mt-3 font-sans text-3xl font-medium leading-tight md:text-4xl">
                  {resTest.perfil.titulo}{" "}
                  <em className="font-serif italic" style={{ color: colorNota(resTest.nota) }}>{resTest.perfil.em}</em>
                </h2>
                <p className="mt-5 font-serif italic text-lg leading-snug text-ink md:text-xl">
                  {informe?.ia?.conjunto ??
                    (informe
                      ? tr(lang,
                          `${est.nombre}: el test dice «${plata[resTest.perfil.id]}» y tu web mide ${informe.scores.global}/100. Abajo tienes cada mirada por separado.`,
                          `${est.nombre}: el test diu «${plata[resTest.perfil.id]}» i la teva web mesura ${informe.scores.global}/100. Avall tens cada mirada per separat.`,
                          `${est.nombre}: the test says "${plata[resTest.perfil.id]}" and your website measures ${informe.scores.global}/100. Below you have each look separately.`,
                          `${est.nombre}: il test dice «${plata[resTest.perfil.id]}» e il tuo sito misura ${informe.scores.global}/100. Sotto hai ogni sguardo separatamente.`,
                          `${est.nombre}: Der Test sagt „${plata[resTest.perfil.id]}“ und deine Website misst ${informe.scores.global}/100. Unten hast du jeden Blick einzeln.`,
                          `${est.nombre} : le test dit « ${plata[resTest.perfil.id]} » et ton site mesure ${informe.scores.global}/100. Ci-dessous, chaque regard séparément.`)
                      : tr(lang,
                          `${est.nombre}, esto es lo que dice tu test — y qué tres cosas lo arreglan.`,
                          `${est.nombre}, això és el que diu el teu test — i quines tres coses ho arranjen.`,
                          `${est.nombre}, this is what your test says — and which three things fix it.`,
                          `${est.nombre}, questo è ciò che dice il tuo test — e quali tre cose lo sistemano.`,
                          `${est.nombre}, das sagt dein Test — und welche drei Dinge es richten.`,
                          `${est.nombre}, voici ce que dit ton test — et quelles trois choses le réparent.`))}
                </p>
              </div>
            </div>

            {radioError && (
              <p className="mt-8 border border-[#8A6A2E]/40 bg-[#8A6A2E]/5 px-5 py-4 font-mono text-[13px] leading-relaxed text-[#8A6A2E]">
                {tr(lang,
                  `No hemos podido medir tu web esta vez (${radioError}). El diagnóstico del test sigue siendo válido; la radiografía la puedes repetir cuando quieras desde aquí mismo.`,
                  `No hem pogut mesurar la teva web aquest cop (${radioError}). El diagnòstic del test segueix sent vàlid; la radiografia la pots repetir quan vulguis des d'aquí mateix.`,
                  `We couldn't measure your website this time (${radioError}). The test diagnostic is still valid; you can repeat the X-ray whenever you want right here.`,
                  `Non siamo riusciti a misurare il tuo sito questa volta (${radioError}). Il test resta valido; la radiografia la puoi ripetere quando vuoi da qui.`,
                  `Wir konnten deine Website diesmal nicht messen (${radioError}). Die Test-Diagnose bleibt gültig; das Röntgenbild kannst du jederzeit hier wiederholen.`,
                  `Impossible de mesurer ton site cette fois (${radioError}). Le diagnostic du test reste valable ; tu peux refaire la radiographie quand tu veux, ici même.`)}
              </p>
            )}

            {/* ── parte 1: el test ── */}
            <div className="mt-16">
              <h3 className="font-sans text-2xl font-medium md:text-3xl">{tr(lang, "1. Lo que tú has contado", "1. El que tu has explicat", "1. What you told us", "1. Quello che hai raccontato", "1. Was du erzählt hast", "1. Ce que tu as raconté")} <em className="font-serif italic">{tr(lang, "(el test).", "(el test).", "(the test).", "(il test).", "(der Test).", "(le test).")}</em></h3>
              <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-ink/80">{resTest.perfil.descripcion}</p>
              <div className="mt-8 border-t border-ink/18">
                {resTest.perfil.consejos.map((c, i) => (
                  <div key={i} className="grid grid-cols-12 gap-x-4 border-b border-ink/18 py-5">
                    <span className="lbl col-span-2 text-ochre md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <p className="col-span-10 font-mono text-[13.5px] leading-relaxed text-ink/80 md:col-span-11">{c}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── parte 2: la radiografía completa ── */}
            {informe && (
              <div className="mt-20">
                <h3 className="mb-10 font-sans text-2xl font-medium md:text-3xl">{tr(lang, "2. Lo que los datos dicen", "2. El que les dades diuen", "2. What the data says", "2. Quello che dicono i dati", "2. Was die Daten sagen", "2. Ce que disent les données")} <em className="font-serif italic">{tr(lang, "(la radiografía).", "(la radiografia).", "(the X-ray).", "(la radiografia).", "(das Röntgenbild).", "(la radiographie).")}</em></h3>
                <AuditReport inf={informe} nombre={est.nombre} />
              </div>
            )}

            {/* ── WhatsApps recomendados (solo 3, sin repertorio) ── */}
            <div className="night-fallback mt-16 p-8 text-nink md:p-10">
              <p className="lbl text-atlantic">{tr(lang, "¿lo hablamos,", "ho parlem,", "shall we talk,", "ne parliamo,", "reden wir darüber,", "on en parle,")} {est.nombre}? {tr(lang, "elige el tono", "tria el to", "pick the tone", "scegli il tono", "wähl den Ton", "choisis le ton")}</p>
              <p className="mt-3 max-w-xl font-mono text-[13px] leading-relaxed text-ash">
                {tr(lang,
                  "Cada mensaje va ya redactado con tu nombre y tu resultado. Se abre tu WhatsApp y lo envías tú — o nadie. Gerard responde en menos de 24 h.",
                  "Cada missatge va ja redactat amb el teu nom i el teu resultat. S'obre el teu WhatsApp i l'envies tu — o ningú. En Gerard respon en menys de 24 h.",
                  "Each message comes already written with your name and your result. Your WhatsApp opens and YOU send it — or nobody does. Gerard replies within 24 h.",
                  "Ogni messaggio è già scritto con il tuo nome e il tuo risultato. Si apre il tuo WhatsApp e lo mandi TU — o nessuno. Gerard risponde entro 24 h.",
                  "Jede Nachricht ist schon mit deinem Namen und Ergebnis geschrieben. Dein WhatsApp öffnet sich und DU schickst sie ab — oder niemand. Gerard antwortet in unter 24 h.",
                  "Chaque message est déjà rédigé avec ton nom et ton résultat. C'est ton WhatsApp qui s'ouvre et c'est TOI qui envoies — ou personne. Gerard répond en moins de 24 h.")}
              </p>
              {/* v3.41 (Gerard): si la IA aterrizó, SU mensaje a medida va el
                 primero — lo escribió Nemotron con el diagnóstico de esta
                 persona; si no, quedan las plantillas fijas (honestas). */}
              {informe?.ia?.whatsapp && (
                <a
                  href={`https://wa.me/34674979752?text=${encodeURIComponent(informe.ia.whatsapp)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="group mt-7 flex items-center justify-between gap-4 border border-atlantic/65 bg-atlantic/10 px-5 py-4 transition-colors duration-300 hover:border-atlantic"
                >
                  <div>
                    <p className="font-sans text-sm font-medium text-nink">
                      ✳ {tr(lang,
                        "escrito por Aurora con tu diagnóstico",
                        "escrit per l'Aurora amb el teu diagnòstic",
                        "written by Aurora using your diagnosis",
                        "scritto da Aurora con la tua diagnosi",
                        "von Aurora anhand deiner Diagnose geschrieben",
                        "rédigé par Aurora à partir de ton diagnostic")}
                    </p>
                    <p className="mt-1 line-clamp-2 font-mono text-[12.5px] leading-relaxed text-ash">«{informe.ia.whatsapp}»</p>
                  </div>
                  <span className="lbl shrink-0 text-atlantic transition-transform duration-500 group-hover:translate-x-1">WhatsApp →</span>
                </a>
              )}
              <div className={`${informe?.ia?.whatsapp ? "mt-3" : "mt-7"} space-y-3`}>
                {(WA_POR_PERFIL[resTest.perfil.id] ?? []).map((id) => {
                  const m = MENSAJES.find((x) => x.id === id);
                  if (!m) return null;
                  return (
                    <a
                      key={id} href={waUrl(m.cuerpo, est, resTest.perfil, lang)}
                      target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 border border-nink/24 px-5 py-4 transition-colors duration-300 hover:border-atlantic/60"
                    >
                      <div>
                        <p className="font-sans text-sm font-medium text-nink">{m.titulo}</p>
                        <p className="mt-1 line-clamp-2 font-mono text-[12.5px] leading-relaxed text-ash">«{interpola(m.cuerpo, est, resTest.perfil, lang)}»</p>
                      </div>
                      <span className="lbl shrink-0 text-atlantic transition-transform duration-500 group-hover:translate-x-1">WhatsApp →</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              <button onClick={reiniciar} className="lbl text-mute transition-colors hover:text-ink">{tr(lang, "↺ empezar de nuevo", "↺ començar de nou", "↺ start over", "↺ ricomincia da capo", "↺ von vorne anfangen", "↺ recommencer")}</button>
              <Link href={L("/presupuesto")} className="lbl text-ochre transition-colors hover:text-ink">{tr(lang, "¿y cuánto costaría arreglarlo? la calculadora ↗", "i quant costaria arranjar-ho? la calculadora ↗", "and how much would fixing it cost? the calculator ↗", "e quanto costerebbe sistemarlo? la calcolatrice ↗", "und was würde die Reparatur kosten? der Rechner ↗", "et combien coûterait de le réparer ? la calculette ↗")}</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
