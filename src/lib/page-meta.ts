// v3.22 — helper de metadata para subpáginas por idioma: canonical localizado,
// hreflang completo (×6 + x-default) y robots coherente con el despliegue.
import type { Metadata } from "next";
import { hreflangMap, withLang, type Lang } from "./i18n";

export function pageMeta(
  lang: Lang,
  path: string, // ruta sin idioma: "/test", "/casos/optica-cardedeu"…
  title: string,
  description: string,
): Metadata {
  const canonical = withLang(lang, path) || "/";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://webprodev.eu${canonical === "/" ? "" : canonical}`,
    },
    alternates: {
      canonical,
      languages: hreflangMap(path),
      types: { "application/rss+xml": "https://webprodev.eu/rss.xml" },
    },
    robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  };
}
