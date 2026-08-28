import type { MetadataRoute } from "next";
import { statSync } from "node:fs";
import { join } from "node:path";
import { CASOS } from "@/lib/casos";
import { articulosPublicados } from "@/lib/bitacora";
import { CIUDADES_DENTAL } from "@/lib/ciudadesDental";
import { hreflangMap, langsDe, withLang, LANGS, type Lang } from "@/lib/i18n";

/* Sitemap generado de los datos reales: caso, artículo o herramienta nueva,
   entra solo. Los artículos programados entran cuando se autopublican.
   v3.20 (mejora 2.6): lastModified REAL por ruta (fecha del archivo fuente
   en el build) — nada de fechas decorativas.
   v3.22: las 6 versiones de cada ruta, enlazadas entre sí con alternates
   (hreflang también viaja en el sitemap, como recomienda Google). */
function lm(rel: string): Date {
  try {
    return statSync(join(process.cwd(), "src/app", rel)).mtime;
  } catch {
    return new Date();
  }
}

/** Las 6 URLs de una ruta, alternando idiomas; lastModified real de cada fuente. */
function fila(path: string, relSrc: Record<Lang, string>, changeFrequency: "monthly" | "yearly", priority: number): MetadataRoute.Sitemap {
  // v3.52: hreflangMap() devuelve rutas RELATIVAS ("/ca/...") — perfectas para el
  // <head> (Next las absolutiza con metadataBase) pero INVÁLIDAS en el sitemap:
  // la spec exige URLs absolutas y Google rechazaba el sitemap entero
  // ("No se ha podido obtener" desde enero 2026). Aquí se absolutizan a mano.
  const languages = Object.fromEntries(
    Object.entries(hreflangMap(path)).map(([k, v]) => [k, v.startsWith("http") ? v : `https://webprodev.eu${v}`]),
  );
  // v3.96: solo los idiomas donde la página existe (langsDe) — el resto eran
  // 404 anunciados en el sitemap.
  return langsDe(path).map((l) => ({
    url: `https://webprodev.eu${withLang(l, path)}`,
    lastModified: lm(relSrc[l]),
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

/** Igual pero con fecha explícita (bitácora: el martes de autopublicación). */
function filaArticulo(slug: string, fechaISO: string): MetadataRoute.Sitemap {
  const path = `/bitacora/${slug}`;
  const languages = Object.fromEntries(
    Object.entries(hreflangMap(path)).map(([k, v]) => [k, v.startsWith("http") ? v : `https://webprodev.eu${v}`]),
  );
  return LANGS.map((l) => ({
    url: `https://webprodev.eu${withLang(l, path)}`,
    lastModified: `${fechaISO}T09:00:00+02:00`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    alternates: { languages },
  }));
}

const POR_IDIOMA = (es: string, i18n: string): Record<Lang, string> => ({
  es, ca: `(i18n)/ca/${i18n}`, en: `(i18n)/en/${i18n}`,
  it: `(i18n)/it/${i18n}`, de: `(i18n)/de/${i18n}`, fr: `(i18n)/fr/${i18n}`,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Portada en los 6 idiomas
    ...fila("/", POR_IDIOMA("(es)/page.tsx", "page.tsx"), "monthly", 1),
    // Herramientas gratuitas: contenido interactivo de alto valor
    ...fila("/test", POR_IDIOMA("(es)/test/page.tsx", "test/page.tsx"), "monthly", 0.9),
    ...fila("/presupuesto", POR_IDIOMA("(es)/presupuesto/page.tsx", "presupuesto/page.tsx"), "monthly", 0.8),
    // Guías largas (v3.44): contenido editorial SEO puro
    ...fila("/por-que-web", POR_IDIOMA("(es)/por-que-web/page.tsx", "por-que-web/page.tsx"), "monthly", 0.8),
    ...fila("/por-que-redes", POR_IDIOMA("(es)/por-que-redes/page.tsx", "por-que-redes/page.tsx"), "monthly", 0.8),
    // Comparativa de precios reales (v3.50): contenido editorial con fuentes
    ...fila("/comparativa", POR_IDIOMA("(es)/comparativa/page.tsx", "comparativa/page.tsx"), "monthly", 0.8),
    // Página pilar local (v3.56): la batalla «diseño web Cardedeu»
    ...fila("/diseno-web-cardedeu", POR_IDIOMA("(es)/diseno-web-cardedeu/page.tsx", "diseno-web-cardedeu/page.tsx"), "monthly", 0.9),
    ...fila("/video-para-clinicas", POR_IDIOMA("(es)/video-para-clinicas/page.tsx", "video-para-clinicas/page.tsx"), "monthly", 0.7),
    ...fila("/estudio/webs-clinicas-dentales-catalunya-2026", POR_IDIOMA("(es)/estudio/webs-clinicas-dentales-catalunya-2026/page.tsx", "estudio/webs-clinicas-dentales-catalunya-2026/page.tsx"), "yearly", 0.8),
    // v3.95 (seo/descubrimiento): la página de identidad, antes noindex y
    // ausente del mapa. Si los motores no la leen, nadie corrige cómo describen
    // el taller (los índices viejos seguían diciendo «agencia internacional»).
    ...fila("/el-taller", POR_IDIOMA("(es)/el-taller/page.tsx", "el-taller/page.tsx"), "monthly", 0.7),
    // Landings sectoriales: ópticas (v3.20) y clínicas dentales (v3.87, el nicho)
    ...fila("/sectores/opticas", POR_IDIOMA("(es)/sectores/opticas/page.tsx", "sectores/opticas/page.tsx"), "monthly", 0.8),
    ...fila("/sectores/clinicas-dentales", POR_IDIOMA("(es)/sectores/clinicas-dentales/page.tsx", "sectores/clinicas-dentales/page.tsx"), "monthly", 0.9),
    // Landings ciudad × dental (v3.94.37, auditoría 5.2): una URL por ciudad
    ...CIUDADES_DENTAL.flatMap((c) =>
      fila(`/sectores/clinicas-dentales/${c.slug}`, POR_IDIOMA("(es)/sectores/clinicas-dentales/[ciudad]/page.tsx", "sectores/clinicas-dentales/[ciudad]/page.tsx"), "monthly", 0.8),
    ),
    // Documentos legales: transparencia también indexable
    ...fila("/legal/aviso-legal", POR_IDIOMA("(es)/legal/aviso-legal/page.tsx", "legal/aviso-legal/page.tsx"), "yearly", 0.2),
    ...fila("/legal/privacidad", POR_IDIOMA("(es)/legal/privacidad/page.tsx", "legal/privacidad/page.tsx"), "yearly", 0.2),
    ...fila("/legal/cookies", POR_IDIOMA("(es)/legal/cookies/page.tsx", "legal/cookies/page.tsx"), "yearly", 0.2),
    // Casos reales del taller
    ...CASOS.flatMap((c) =>
      fila(`/casos/${c.slug}`, POR_IDIOMA("(es)/casos/[slug]/page.tsx", "casos/[slug]/page.tsx"), "yearly", 0.8),
    ),
    // Bitácora: solo artículos YA publicados (entran solos cada martes)
    ...articulosPublicados().flatMap((a) => filaArticulo(a.slug, a.fechaISO)),
  ];
}
