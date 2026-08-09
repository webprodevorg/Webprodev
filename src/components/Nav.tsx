"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { EASE, WMark } from "./fx";
import ThemeToggle from "./ThemeToggle";
import SoundToggle from "./SoundFX";
import { useLang, useLocalized } from "@/lib/useLang";
import { stripLang, withLang, langOf, tr, LANGS, LANG_LABEL, LANG_NAME, type Lang } from "@/lib/i18n";
import { leePref, marcaPref, idiomaDispositivo, existeRuta } from "@/lib/langpref";

/* Nav v3.13 — menú lateral tipo drawer (referencia: Menu-Slider-2 y
   AKNavMenuBox de Framer, que pasó Gerard) adaptado a la casa.
   · Una sola interacción en TODAS las pantallas: «Menú» abre el panel
     lateral noche (spring 400/49, como el original).
   · Dentro: enlaces grandes en serif con números, escalonados; en
     escritorio cada uno revela su foto a la derecha al pasar por encima.
   · Los anchors quedan también en un <nav> sr-only: los robots leen el
     mapa completo aunque nunca puedan abrir el panel.
   · ESC, clic fuera o elegir destino: se cierra. Scroll bloqueado. */

const LINKS = [
  { href: "#motor", es: "Motor", ca: "Motor", en: "Engine", it: "Motore", de: "Motor", fr: "Moteur", n: "01", img: "/img/metodo/m2.jpg" },
  { href: "#voces", es: "Voces", ca: "Veus", en: "Voices", it: "Voci", de: "Stimmen", fr: "Voix", n: "02", img: "/img/metodo/m5.jpg" },
  { href: "#obra", es: "Obra", ca: "Obra", en: "Work", it: "Lavori", de: "Arbeiten", fr: "Travaux", n: "03", img: "/img/optica-cardedeu-cover.jpg" },
  { href: "#galeria", es: "La pared", ca: "La paret", en: "The wall", it: "La parete", de: "Die Wand", fr: "Le mur", n: "04", img: "/galeria/pared-laminas.jpg" },
  { href: "#trato", es: "El trato", ca: "El tracte", en: "The deal", it: "Il patto", de: "Der Deal", fr: "Le pacte", n: "05", img: "/img/metodo/m1.jpg" },
  { href: "#herramientas", es: "Herramientas", ca: "Eines", en: "Tools", it: "Strumenti", de: "Werkzeuge", fr: "Outils", n: "06", img: "/img/metodo/m3.jpg" },
  { href: "#metodo", es: "El método", ca: "El mètode", en: "The method", it: "Il metodo", de: "Die Methode", fr: "La méthode", n: "07", img: "/img/metodo/m4.jpg" },
  { href: "#contacto", es: "Contacto", ca: "Contacte", en: "Contact", it: "Contatti", de: "Kontakt", fr: "Contact", n: "08", img: "/img/arnamar-cover.jpg" },
] as const;

const SPRING = { type: "spring", stiffness: 400, damping: 49 } as const;

/* v3.33 — enlaces de ruta con next/link animado: navegación interna sin
   recarga completa. La música del taller no se corta al cambiar de página
   (el reproductor vive fuera del árbol de React); antes, con <a> a pelo,
   cada salto de página reiniciaba el documento y el audio se paraba. */
const MotionLink = motion.create(Link);

/* v3.22 — Selector de los 6 idiomas: cambia LA MISMA página (hreflang
   hecho carne). Va en cabecera y al pie del drawer. */
const LANG_ARIA: Record<Lang, string> = {
  es: "Idioma", ca: "Llengua", en: "Language", it: "Lingua", de: "Sprache", fr: "Langue",
};
function LangSwitch({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname() ?? "/";
  const base = stripLang(pathname);
  const cur = langOf(pathname);
  const [movilAbierto, setMovilAbierto] = useState(false);
  const item = (lang: Lang) =>
    cur === lang ? (
      <span key={lang} aria-current="page" className="opacity-95 underline underline-offset-4">{LANG_LABEL[lang]}</span>
    ) : (
      <Link key={lang} href={withLang(lang, base)} hrefLang={lang} aria-label={`${LANG_NAME[lang]} (${LANG_LABEL[lang]})`}
        onClick={() => marcaPref(lang)}
        className={`opacity-75 underline-offset-4 transition-all hover:opacity-100 hover:underline ${dark ? "hover:text-brassl" : ""}`}>
        {LANG_LABEL[lang]}
      </Link>
    );
  return (
    <span className="lbl flex items-center gap-1.5" aria-label={LANG_ARIA[cur]}>
      {/* v3.62 (Gerard, urgente): en móvil el idioma ya no es texto muerto —
          es un chip tocable que abre los 6 nombres completos. Antes había
          que adivinar que las variantes estaban al pie del drawer. */}
      <span className="relative sm:hidden">
        <button
          type="button"
          onClick={() => setMovilAbierto((v) => !v)}
          aria-expanded={movilAbierto}
          aria-haspopup="true"
          aria-label={`${LANG_ARIA[cur]}: ${LANG_NAME[cur]} — ${tr(cur, "cambiar", "canviar", "change", "cambia", "wechseln", "changer")}`}
          className="lbl flex items-center gap-1 opacity-95 underline underline-offset-4"
        >
          {LANG_LABEL[cur]} <span aria-hidden className="text-[8px]">{movilAbierto ? "▴" : "▾"}</span>
        </button>
        {movilAbierto && (
          <>
            <button type="button" aria-hidden tabIndex={-1} onClick={() => setMovilAbierto(false)} className="fixed inset-0 z-[135] cursor-default" />
            <span role="menu" aria-label={tr(cur, "Elige idioma", "Tria llengua", "Choose language", "Scegli lingua", "Sprache wählen", "Choisir la langue")}
              className="absolute right-0 top-full z-[140] mt-3 flex min-w-[172px] flex-col border border-ink/30 bg-paper py-1 shadow-[0_20px_46px_-18px_rgba(28,22,16,0.5)]">
              {LANGS.map((l) =>
                cur === l ? (
                  <span key={l} aria-current="page" className="lbl flex items-center justify-between gap-3 px-4 py-2.5 text-ink">
                    {LANG_NAME[l]} <span aria-hidden className="text-ochre">●</span>
                  </span>
                ) : (
                  <Link key={l} role="menuitem" href={withLang(l, base)} hrefLang={l}
                    onClick={() => { marcaPref(l); setMovilAbierto(false); }}
                    className="lbl px-4 py-2.5 text-ink/80 transition-colors hover:bg-ink hover:text-paper">
                    {LANG_NAME[l]}
                  </Link>
                ),
              )}
            </span>
          </>
        )}
      </span>
      <span className="hidden items-center gap-1.5 sm:flex">
        {LANGS.flatMap((l, i) =>
          i === 0 ? [item(l)] : [<span key={`s-${l}`} aria-hidden className="opacity-30">/</span>, item(l)],
        )}
      </span>
    </span>
  );
}

/* v3.62 (Gerard): el idioma se acuerda y se detecta solo.
   · Si alguna vez elegiste a mano → tu idioma manda: al caer en otra
     lengua (p. ej. desde Google) te devolvemos a la tuya al instante.
   · Si nunca elegiste y tu dispositivo pide otro idioma que existe aquí →
     aviso amable abajo, EN TU IDIOMA, una vez por sesión. Jamás redirigir
   sin que conste, jamás ofrecer una página que dé 404: antes de sugerir
   se comprueba con HEAD que la ruta existe. Para Google mandan los
   hreflang de siempre; esto es solo para personas. */
function LangBanner() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const [sug, setSug] = useState<Lang | null>(null);
  useEffect(() => {
    let vivo = true;
    (async () => {
      const cur = langOf(pathname);
      const base = stripLang(pathname);
      const pref = leePref();
      if (pref && pref !== cur) {
        const destino = withLang(pref, base);
        if (await existeRuta(destino) && vivo) router.replace(destino);
        return;
      }
      if (pref) return; // eligió a mano alguna vez: cero banners, cero líos
      const dev = idiomaDispositivo();
      if (!dev || dev === cur) return;
      try { if (sessionStorage.getItem("wpd-lang-visto") === dev) return; } catch { /* sin storage */ }
      if (await existeRuta(withLang(dev, base)) && vivo) setSug(dev);
    })();
    return () => { vivo = false; };
  }, [pathname, router]);

  if (!sug) return null;
  const base = stripLang(pathname);
  const mensaje = tr(sug,
    "Esta página también está en español.",
    "Aquesta pàgina també està en català.",
    "This page is also available in English.",
    "Questa pagina è anche in italiano.",
    "Diese Seite gibt es auch auf Deutsch.",
    "Cette page existe aussi en français.");
  const cta = tr(sug, "Verla en español →", "Veure-la en català →", "View it in English →", "Vedila in italiano →", "Auf Deutsch ansehen →", "La voir en français →");
  const cierra = () => { try { sessionStorage.setItem("wpd-lang-visto", sug); } catch { /* */ } setSug(null); };
  return (
    <motion.div
      role="status"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="fixed inset-x-4 bottom-4 z-[150] mx-auto flex max-w-lg items-center justify-between gap-4 border border-ink/35 bg-paper px-4 py-3 shadow-[0_18px_44px_-16px_rgba(28,22,16,0.5)] sm:bottom-6"
    >
      <Link href={withLang(sug, base)} hrefLang={sug}
        onClick={() => marcaPref(sug)}
        className="font-mono text-[12.5px] leading-snug text-ink underline-offset-4 hover:underline">
        {mensaje} <span className="font-bold text-ochre">{cta}</span>
      </Link>
      <button type="button" onClick={cierra} aria-label={tr(sug, "Cerrar aviso de idioma", "Tancar l'avís de llengua", "Dismiss language note", "Chiudi l'avviso di lingua", "Sprachhinweis schließen", "Fermer l'avis de langue")}
        className="lbl shrink-0 text-ink/60 transition-colors hover:text-ink">×</button>
    </motion.div>
  );
}

/* v3.16 — Aurora ya no flota: se abre desde aquí y vive en su drawer.
   Marcamos la intención (si el chat aún se está cargando en diferido,
   lo recoge al montar) y despachamos el evento. Helper local para no
   importar el chat y romper su carga perezosa. */
const abreAurora = () => {
  (window as unknown as { __wpdAurora?: boolean }).__wpdAurora = true;
  window.dispatchEvent(new CustomEvent("wpd:aurora"));
};

export default function Nav({ base = "" }: { base?: string }) {
  const lang = useLang();
  const L = useLocalized();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(2); // preview por defecto: la obra
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 160);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  // anchors → home del idioma + #ancla (funciona desde subpáginas);
  // rutas internas → con su prefijo /ca cuando toca (v3.21)
  const home = lang === "es" ? base : withLang(lang, "/");
  const url = (href: string) => (href.startsWith("#") ? `${home}${href}` : L(href));

  return (
    <>
      {/* Mapa para robots/lectores de pantalla: siempre en el HTML */}
      <nav className="sr-only" aria-label={tr(lang, "Mapa del sitio", "Mapa del lloc", "Site map", "Mappa del sito", "Sitemap", "Plan du site")}>
        {LINKS.map((l) => (
          <a key={l.href} href={url(l.href)}>{tr(lang, l.es, l.ca, l.en, l.it, l.de, l.fr)}</a>
        ))}
        <Link href={L("/test")}>{tr(lang, "Diagnóstico", "Diagnòstic", "Diagnosis", "Diagnosi", "Diagnose", "Diagnostic")}</Link>
        <Link href={L("/presupuesto")}>{tr(lang, "Presupuesto", "Pressupost", "Quote", "Preventivo", "Angebot", "Devis")}</Link>
        <Link href={L("/casos/optica-cardedeu")}>{tr(lang, "El caso de la óptica", "El cas de l'òptica", "The optician's case", "Il caso dell'ottica", "Der Fall des Optikers", "Le cas de l'opticien")}</Link>
        <Link href={L("/casos/arnamar")}>{tr(lang, "Caso Arnamar", "Cas Arnamar", "Arnamar case study", "Caso Arnamar", "Fallstudie Arnamar", "Étude de cas Arnamar")}</Link>
        <Link href={L("/por-que-redes")}>{tr(lang, "Guía: las redes, sin humo", "Guia: les xarxes, sense fum", "Guide: social media, no smoke", "Guida: i social, senza fumo", "Leitfaden: Social Media ohne Nebel", "Guide : les réseaux, sans fumée")}</Link>
        <Link href={L("/por-que-web")}>{tr(lang, "Guía: la web, sin tecnicismos", "Guia: la web, sense tecnicismes", "Guide: websites, no jargon", "Guida: il sito, senza tecnicismi", "Leitfaden: Websites ohne Fachchinesisch", "Guide : le site, sans jargon")}</Link>
        <Link href={L("/comparativa")}>{tr(lang, "Comparativa: precios reales", "Comparativa: preus reals", "Comparison: real prices", "Confronto: prezzi reali", "Vergleich: echte Preise", "Comparatif : prix réels")}</Link>
      </nav>

      {/* v3.62: detección de idioma del dispositivo + memoria de tu elección */}
      <LangBanner />

      {/* Barra: se invierte sola sobre cualquier capítulo (v3.11: base fija
          #1A1713 + invert; 16:1 declarado, no depende de tokens de tema). */}
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE }}
        className="fixed left-0 top-0 z-[100] w-full text-[#1A1713] invert mix-blend-difference"
      >
        <nav className="flex items-center justify-between px-6 py-5 md:px-12" aria-label="Principal">
          <Link href={`${home}#taller`} aria-label="WebProDev — inicio" className="flex items-center gap-2.5 font-sans text-sm font-bold tracking-tight">
            <WMark className="h-[15px] w-[15px]" />
            <span className="hidden sm:inline">WebProDev</span>
          </Link>
          <div className="flex items-center gap-3.5 sm:gap-5 md:gap-6">
            <LangSwitch />
            {/* v3.18 · decisión por simulación (Monte Carlo, 1.000 agentes):
                el contacto lo veía solo el 4% — la llave del taller debe
                estar siempre a un clic, no al final de 25 pantallas. */}
            <Link
              href={L("/test")}
              className="lbl hidden rounded-full border border-current/35 px-3.5 py-2 transition-colors hover:border-current lg:block"
            >
              {tr(lang, "Diagnóstico ↗", "Diagnòstic ↗", "Diagnosis ↗", "Diagnosi ↗", "Diagnose ↗", "Diagnostic ↗")}
            </Link>
            <span className="hidden lg:block">
              <SoundToggle />
            </span>
            <button
              type="button"
              className="lbl aurora-toggle whitespace-nowrap"
              aria-haspopup="dialog"
              onClick={abreAurora}
            >
              Aurora <span aria-hidden className="text-[12.5px]">✳</span>
            </button>
            <ThemeToggle className="opacity-90 transition-opacity hover:opacity-100" />
            <span aria-hidden className="h-4 w-px bg-current opacity-25" />
            <button
              type="button"
              className="lbl"
              aria-expanded={open}
              aria-controls="menu-lateral"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? tr(lang, "Cerrar ×", "Tancar ×", "Close ×", "Chiudi ×", "Schließen ×", "Fermer ×") : tr(lang, "Menú +", "Menú +", "Menu +", "Menu +", "Menü +", "Menu +")}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Telón */}
      <AnimatePresence>
        {open && (
          <motion.button
            key="telon"
            type="button"
            aria-label={tr(lang, "Cerrar el menú", "Tancar el menú", "Close the menu", "Chiudi il menu", "Menü schließen", "Fermer le menu")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[128] cursor-default bg-ink/50 backdrop-blur-[6px]"
          />
        )}
      </AnimatePresence>

      {/* Drawer lateral noche — entra desde la derecha con spring */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="drawer"
            id="menu-lateral"
            role="dialog"
            aria-modal="true"
            aria-label={tr(lang, "Índice del taller", "Índex del taller", "Studio index", "Indice dello studio", "Studio-Index", "Index de l’atelier")}
            initial={{ x: "104%" }}
            animate={{ x: 0 }}
            exit={{ x: "104%" }}
            transition={SPRING}
            className="night-fallback fixed inset-y-0 right-0 z-[130] flex w-full flex-col bg-night text-nink shadow-[-40px_0_90px_-30px_rgba(10,8,6,0.65)] sm:w-[min(660px,94vw)] sm:border-l sm:border-nink/18"
          >
            {/* cabecera del panel */}
            <div className="flex items-center justify-between border-b border-nink/18 px-7 py-5 md:px-10">
              <span className="lbl text-ash">{tr(lang, "índice del taller", "índex del taller", "studio index", "indice dello studio", "Studio-Index", "index de l’atelier")}</span>
              <button type="button" className="lbl text-nink/80 transition-colors hover:text-nink" onClick={() => setOpen(false)}>
                {tr(lang, "Cerrar ×", "Tancar ×", "Close ×", "Chiudi ×", "Schließen ×", "Fermer ×")}
              </button>
            </div>

            {/* enlaces + preview */}
            <div className="relative flex flex-1 overflow-hidden">
              <nav className="flex flex-1 flex-col justify-center gap-1 px-7 py-6 md:px-10" aria-label="Secciones">
                {LINKS.map((l, i) => (
                  <MotionLink
                    key={l.href}
                    href={url(l.href)}
                    hrefLang={lang}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 14, transition: { duration: 0.18 } }}
                    transition={{ delay: 0.12 + i * 0.055, duration: 0.55, ease: EASE }}
                    className="group flex items-baseline gap-5 border-b border-nink/14 py-3.5 outline-none md:py-4"
                  >
                    <span className="lbl w-7 text-ash transition-colors group-hover:text-brassl">{l.n}</span>
                    <span className="font-sans text-4xl font-medium tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-brassl group-focus-visible:translate-x-2 group-focus-visible:text-brassl md:text-[42px]">
                      {tr(lang, l.es, l.ca, l.en, l.it, l.de, l.fr)}
                    </span>
                  </MotionLink>
                ))}
                {/* el destacado: el diagnóstico gratuito */}
                <MotionLink
                  href={L("/test")}
                  hrefLang={lang}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14, transition: { duration: 0.18 } }}
                  transition={{ delay: 0.12 + LINKS.length * 0.055, duration: 0.55, ease: EASE }}
                  className="group mt-6 flex items-baseline gap-5 outline-none"
                >
                  <span className="lbl w-7 text-brassl">✳</span>
                  <span className="font-serif text-2xl italic text-brassl transition-all duration-300 group-hover:translate-x-2 md:text-3xl">
                    {tr(lang, "Diagnóstico gratuito ↗", "Diagnòstic gratuït ↗", "Free diagnosis ↗", "Diagnosi gratuita ↗", "Kostenlose Diagnose ↗", "Diagnostic gratuit ↗")}
                  </span>
                </MotionLink>
              </nav>

              {/* preview al hover — solo pantallas con sitio de sobra */}
              <div aria-hidden className="relative hidden w-[180px] shrink-0 self-center pr-8 lg:block">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-nink/24">
                  {LINKS.map((l, i) => (
                    <Image
                      key={l.href}
                      src={l.img}
                      alt=""
                      fill
                      sizes="180px"
                      className={`object-cover transition-all duration-500 ${
                        hover === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                      }`}
                    />
                  ))}
                </div>
                <p className="lbl mt-3 text-ash">{tr(lang, "una puerta por sección", "una porta per secció", "one door per section", "una porta per sezione", "eine Tür pro Abschnitt", "une porte par section")}</p>
              </div>
            </div>

            {/* pie del panel: contacto directo + sonido + legal */}
            <div className="border-t border-nink/18 px-7 py-6 md:px-10">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/34674979752"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brassl px-5 py-2.5 font-sans text-sm font-semibold text-night transition-opacity hover:opacity-85"
                >
                  WhatsApp ↗
                </a>
                <a href="mailto:webprodev.eu@gmail.com" className="lbl text-nink/85 underline-offset-4 transition-colors hover:text-nink hover:underline">
                  webprodev.eu@gmail.com
                </a>
                <span className="md:hidden"><SoundToggle /></span>
                <button
                  type="button"
                  className="lbl aurora-toggle text-nink/85 underline-offset-4 transition-colors hover:text-nink hover:underline md:hidden"
                  aria-haspopup="dialog"
                  onClick={() => { setOpen(false); abreAurora(); }}
                >
                  {tr(lang, "Aurora ✳ pregúntale al taller", "Aurora ✳ pregunta-li al taller", "Aurora ✳ ask the studio", "Aurora ✳ chiedi allo studio", "Aurora ✳ frag das Studio", "Aurora ✳ demande à l’atelier")}
                </button>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <p className="lbl text-ash">Barcelona, CAT · GMT+2</p>
                <div className="flex gap-4">
                  <Link href={L("/legal/aviso-legal")} className="lbl text-ash transition-colors hover:text-nink">{tr(lang, "Aviso", "Avís", "Legal", "Note legali", "Impressum", "Mentions légales")}</Link>
                  <Link href={L("/legal/privacidad")} className="lbl text-ash transition-colors hover:text-nink">{tr(lang, "Privacidad", "Privacitat", "Privacy", "Privacy", "Datenschutz", "Confidentialité")}</Link>
                  <Link href={L("/legal/cookies")} className="lbl text-ash transition-colors hover:text-nink">Cookies</Link>
                </div>
              </div>
              <div className="mt-4"><LangSwitch dark /></div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
