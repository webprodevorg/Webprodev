// v3.22 — Núcleo i18n del taller: es (raíz) + ca / en / it / de / fr (/xx/…).
// Decisiones de arquitectura (ver WEBPRODEV-v321.md y v322):
// · Español queda en las URLs de SIEMPRE (/, /test, …): cero daño a lo indexado.
// · El resto cuelga de /<lang>/… con su propio root layout (route groups):
//   <html lang>, canonical, og:locale y hreflang salen correctos en SSR.
// · Los componentes no reciben props: leen el idioma del pathname (useLang).
// · tr(lang, es, ca) sigue funcionando igual; admite 4 variantes más
//   opcionales (en, it, de, fr) con fallback limpio al español.
export type Lang = "es" | "ca" | "en" | "it" | "de" | "fr";
export const LANGS: Lang[] = ["es", "ca", "en", "it", "de", "fr"];

/** Prefijos de URL de cada idioma (español = raíz, sin prefijo). */
export const LANG_PREFIX: Record<Lang, string> = {
  es: "",
  ca: "/ca",
  en: "/en",
  it: "/it",
  de: "/de",
  fr: "/fr",
};

/** Idioma de una ruta: "/en/test" → en, "/ca" → ca; el resto, español. */
export function langOf(path: string): Lang {
  for (const l of LANGS) {
    if (l === "es") continue;
    const p = LANG_PREFIX[l];
    if (path === p || path.startsWith(p + "/")) return l;
  }
  return "es";
}

/** Ruta sin prefijo de idioma: "/en/test" → "/test", "/fr" → "/". */
export function stripLang(path: string): string {
  const l = langOf(path);
  if (l === "es") return path;
  const p = LANG_PREFIX[l];
  return path === p ? "/" : path.slice(p.length);
}

/** Ruta CON el prefijo del idioma pedido: ("en","/test") → "/en/test". */
export function withLang(lang: Lang, path: string): string {
  const p = LANG_PREFIX[lang];
  if (lang === "es") return path;
  return path === "/" ? p : `${p}${path}`;
}

/** Atajo para metadatos/hreflang: la versión catalana de una ruta. */
export function caPath(path: string): string {
  return withLang("ca", path);
}

/** Mapa completo de hreflang para una ruta (todas las variantes + x-default). */
/* v3.96: no todas las rutas tienen página en los 6 idiomas. Anunciarlas en
   hreflang o en el sitemap produce 404 reales (comprobado 28-ago: las 4 URLs
   /en|it|de|fr/estudio/webs-clinicas-dentales-catalunya-2026 devolvían 404
   mientras el sitemap las listaba). Un único sitio donde se declara la
   excepción: hreflangMap y el sitemap la consultan, así no pueden divergir. */
export const SOLO_IDIOMAS: Record<string, Lang[]> = {
  "/estudio/webs-clinicas-dentales-catalunya-2026": ["es", "ca"],
};

/** Idiomas en los que existe una ruta (por defecto, los 6). */
export function langsDe(path: string): Lang[] {
  for (const [pref, langs] of Object.entries(SOLO_IDIOMAS)) if (path.startsWith(pref)) return langs;
  return LANGS;
}

export function hreflangMap(path: string): Record<string, string> {
  const m: Record<string, string> = {};
  for (const l of langsDe(path)) m[l] = withLang(l, path);
  m["x-default"] = withLang("es", path);
  return m;
}

/** Traducción en línea para UI corta.
 *  Uso antiguo (2 idiomas):  tr(lang, "diseño", "disseny")
 *  Uso completo (6 idiomas): tr(lang, es, ca, en, it, de, fr)
 *  Si falta la variante pedida, cae limpiamente al español. */
export function tr(lang: Lang, es: string, ca: string, en?: string, it?: string, de?: string, fr?: string): string {
  if (lang === "ca") return ca;
  if (lang !== "es") {
    const m: Partial<Record<Lang, string | undefined>> = { en, it, de, fr };
    const v = m[lang];
    if (typeof v === "string") return v;
  }
  return es;
}

/** Diccionario corto de variantes por idioma + selector con fallback a ES. */
export type Dict6 = Partial<Record<Lang, string>> & { es: string };
export function tx(lang: Lang, dict: Dict6): string {
  return dict[lang] ?? dict.es;
}

/** Par [es, ca] (formato v3.21) convertido a selector de 6 con fallback. */
export function pick2(lang: Lang, par: readonly [string, string]): string {
  return lang === "ca" ? par[1] : par[0];
}

/** Tupla de 6 variantes [es, ca, en, it, de, fr] + selector con fallback a ES. */
export type Tup6 = readonly [string, string, string, string, string, string];
export function pick6(lang: Lang, t: Tup6): string {
  return t[LANGS.indexOf(lang)] ?? t[0];
}

/** Mapa por idioma con español obligatorio: lo que falte cae a ES. */
export type LangMap<T> = Partial<Record<Lang, T>> & { es: T };
export function pickL<T>(lang: Lang, map: LangMap<T>): T {
  return map[lang] ?? map.es;
}

/** Etiqueta del idioma para el switcher. */
export const LANG_LABEL: Record<Lang, string> = { es: "ES", ca: "CA", en: "EN", it: "IT", de: "DE", fr: "FR" };

/** Nombre del idioma en su propio idioma (para aria-labels del switcher). */
export const LANG_NAME: Record<Lang, string> = {
  es: "Español",
  ca: "Català",
  en: "English",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
};

/** Locale BCP-47 para fechas (toLocaleDateString). */
export const DATE_LOCALE: Record<Lang, string> = {
  es: "es-ES",
  ca: "ca-ES",
  en: "en-GB",
  it: "it-IT",
  de: "de-DE",
  fr: "fr-FR",
};

/** og:locale de cada idioma. */
export const OG_LOCALE: Record<Lang, string> = {
  es: "es_ES",
  ca: "ca_ES",
  en: "en_GB",
  it: "it_IT",
  de: "de_DE",
  fr: "fr_FR",
};
