"use client";
/* v3.62 (Gerard, urgente móvil): idioma que se acuerda + detección por
   dispositivo.
   · marcaPref: el usuario eligió a mano → su idioma manda para siempre.
   · idiomaDispositivo: navigator.languages EN ORDEN → primer soportado.
   · existeRuta: ¿la página existe de verdad en ese idioma? (HEAD — así los
     artículos solo-ES y /analiza se descartan solos, sin listas que olvidar).
   Todo client-side y sin tocar al crawler: para Google mandan siempre los
   hreflang, que ya están. Nada de redirigir a ciegas, nada de adivinar
   sin declarar.

   v3.63 — lección de Gerard: «tengo el móvil en español y me sale en
   italiano». El detector iba fino; la MEMORIA era una trampa silenciosa:
   un toque a «IT» probando y cada visita caía en /it/ sin aviso ni salida.
   Ahora la redirección por memoria: 1) solo una vez por sesión, 2) AVISA
   en el idioma que entiendes («te he traído al italiano porque lo elegiste
   la última vez») con vuelta atrás en un toque. */
import { LANGS, LANG_NAME, type Lang } from "./i18n";

const KEY_PREF = "wpd-lang";
const KEY_REDIR = "wpd-lang-redir";
const KEY_REDIRINFO = "wpd-lang-redirinfo";

/** Última elección manual del usuario (localStorage). null = nunca eligió. */
export function leePref(): Lang | null {
  try {
    const v = localStorage.getItem(KEY_PREF);
    return (LANGS as readonly string[]).includes(v ?? "") ? (v as Lang) : null;
  } catch {
    return null; // modo duro sin storage: sin preferencia, sin drama
  }
}

/** El usuario ha elegido idioma a mano: a partir de aquí manda él. */
export function marcaPref(l: Lang): void {
  try { localStorage.setItem(KEY_PREF, l); } catch { /* storage capado */ }
}

/** El idioma del dispositivo en su orden de gusto → primer idioma que
    tenemos (null si ninguno casa). */
export function idiomaDispositivo(): Lang | null {
  try {
    const lista = navigator.languages?.length ? [...navigator.languages] : [navigator.language];
    for (const raw of lista) {
      const sub = (raw ?? "").toLowerCase().split("-")[0];
      if ((LANGS as readonly string[]).includes(sub)) return sub as Lang;
    }
  } catch { /* sin navigator */ }
  return null;
}

const cacheExiste = new Map<string, Promise<boolean>>();

/** ¿Existe esta ruta (HEAD)? Cacheada por sesión; un 404 = nunca ofrecerla
    ni redirigir a ella — la peor «ayuda» de idioma es mandar a un 404. */
export function existeRuta(href: string): Promise<boolean> {
  if (!cacheExiste.has(href)) {
    cacheExiste.set(
      href,
      fetch(href, { method: "HEAD", cache: "no-store" })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }
  return cacheExiste.get(href)!;
}

/* ——— Redirección por memoria CON aviso (v3.63) ——— */

export interface RedirInfo {
  /** Ruta exacta (path+query) desde la que saltamos — ahí vive el idioma
      que la persona entiende. */
  de: string;
  /** Idioma al que la hemos llevado. */
  a: Lang;
}

/** ¿Ya la hemos movido esta sesión? Una redirección basta: perseguir a la
    persona en cada página es una trampa, no una ayuda. */
export function yaRedirigido(): boolean {
  try { return sessionStorage.getItem(KEY_REDIR) === "1"; } catch { return false; }
}
export function marcaRedirigido(): void {
  try { sessionStorage.setItem(KEY_REDIR, "1"); } catch { /* sin storage */ }
}

/** Guardamos de dónde venía justo antes del salto, para que el aviso del
    otro lado pueda ofrecer la vuelta. */
export function guardaRedir(info: RedirInfo): void {
  try { sessionStorage.setItem(KEY_REDIRINFO, JSON.stringify(info)); } catch { /* */ }
}

/** Lee (y borra) la marca de redirección: el aviso se enseña una vez. */
export function leeRedirInfo(): RedirInfo | null {
  try {
    const raw = sessionStorage.getItem(KEY_REDIRINFO);
    if (!raw) return null;
    sessionStorage.removeItem(KEY_REDIRINFO);
    const o = JSON.parse(raw) as Partial<RedirInfo>;
    if (typeof o.de !== "string" || !o.de.startsWith("/")) return null;
    if (!(LANGS as readonly string[]).includes(o.a ?? "")) return null;
    return { de: o.de, a: o.a as Lang };
  } catch { return null; }
}

/** Textos del aviso post-salto, EN EL IDIOMA DE ORIGEN (el que la persona
    estaba leyendo y por tanto entiende), citando los dos idiomas por su
    nombre nativo. */
export function avisoRedir(origen: Lang, destino: Lang): { msg: string; volver: string; quedarse: string } {
  const A = LANG_NAME[destino]; // «Italiano»
  const B = LANG_NAME[origen];  // «Español»
  const msg: Record<Lang, string> = {
    es: `Te he traído a la versión en ${A} porque la elegiste la última vez.`,
    ca: `T'he portat a la versió en ${A} perquè la vas triar l'última vegada.`,
    en: `I took you to the ${A} version because you chose it last time.`,
    it: `Ti ho portato alla versione in ${A} perché l'hai scelta l'ultima volta.`,
    de: `Ich habe dich zur Version auf ${A} gebracht, weil du sie beim letzten Mal gewählt hast.`,
    fr: `Je t'ai redirigé vers la version en ${A} parce que tu l'avais choisie la dernière fois.`,
  };
  const volver: Record<Lang, string> = {
    es: `Volver a ${B}`, ca: `Tornar a ${B}`, en: `Back to ${B}`,
    it: `Torna a ${B}`, de: `Zurück zu ${B}`, fr: `Revenir à ${B}`,
  };
  const quedarse: Record<Lang, string> = {
    es: "Quedarme aquí", ca: "Quedar-me aquí", en: "Stay here",
    it: "Resta qui", de: "Hier bleiben", fr: "Rester ici",
  };
  return { msg: msg[origen], volver: volver[origen], quedarse: quedarse[origen] };
}
