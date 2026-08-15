// Datos REALES de los casos (recuperados del proyecto anterior, sin inventar).
// v3.12: fuera «Mondo» (concepto propio, no cliente) — a petición de Gerard.
// v3.35: nombre comercial retirado (a petición de Gerard: los vídeos no eran del
// cliente). El caso sigue siendo REAL —la web existe y está medida— pero se cuenta
// como «una óptica de Cardedeu», y los vídeos quedan etiquetados como piezas de
// muestra del taller ilustradas con IA. La medición enlazada se conserva (verificable).
import { CASOS_CA } from "./casos.ca";
import { CASOS_EN } from "./casos.en";
import { CASOS_IT } from "./casos.it";
import { CASOS_DE } from "./casos.de";
import { CASOS_FR } from "./casos.fr";
import type { Lang } from "./i18n";

export type Caso = {
  slug: string;
  name: string;
  sector: string;
  lugar: string;
  año: string;
  resultado: string;
  problema: string;
  solucion: string;
  stat: { n: string; label: string };
  chips: string[];
  cover: string;
  detail: string;
  /** En cristiano: qué le soluciona esto al dueño (v3.93) */
  beneficio?: string;
  /** URL pública del cliente para visitarla (v3.93) */
  url?: string;
  /** Captura de la web VIEJA (antes del encargo), para el comparador antes/después */
  antes?: string;
  antesNota?: string;
  /** Captura de la web NUEVA para el comparador (si no, se usa el cover) */
  despues?: string;
  /** Metraje del proyecto (generado con IA sobre la web real) — opcional por caso */
  video?: { src: string; poster: string; nota: string };
  /** PageSpeed REAL medido (solo si hay informe fechado; nunca inventado) */
  psi?: {
    score: number;
    /** Métricas de laboratorio del MISMO informe (opcionales: se publican
        solo cuando constan; la medición 6 ago 2026 llegó sin ellas) */
    fcp?: string; lcp?: string; tbt?: string; cls?: string; si?: string;
    fecha: string;
    /** Enlace directo al análisis para que cualquiera lo verifique */
    verifyUrl?: string;
    /** Resto de categorías del mismo informe (si constan) */
    cats?: { label: string; score: number }[];
  };
};

export const CASOS: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "La óptica de Cardedeu",
    sector: "Óptica",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "La encuentran en Google, carga al instante y atiende sola",
    problema:
      "Vivían del boca a boca: la web era una tarjeta de visita muerta que no traía a nadie por la puerta.",
    solucion:
      "Una web inmersiva de verdad, con asistente en cuatro idiomas y pensada para que les encuentren en su zona: quien busca óptica en Cardedeu o el Vallès Oriental les encuentra a ellos, no al primero de Google Maps.",
    beneficio: "En cristiano: la web está funciona sin fallos y fácil de encontrar — la encuentra quien la busca, carga al instante y atiende sola. Eso son clientes que entran por la puerta sin depender solo del boca a boca.",
    url: "https://quatre40optics.com/es",
    // v3.20: fuera el ×3 de visitas — era un dato «contado por la propia óptica»,
    // no reproducible por un tercero (Gerard: «huele a humo, verifícalo»). Lo que
    // SÍ puede comprobar cualquiera: la medición Lighthouse enlazada abajo.
    stat: { n: "95/100", label: "nota media de Google, sobre 100 — con dos máximos (100) en lo que más importa: que te encuentren y que funcione bien en el móvil. Enlace para comprobarlo." },
    chips: ["Web inmersiva", "hecha para que la encuentren en su zona", "Boca a boca → buscador"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "pieza de muestra del taller: una web de óptica en movimiento, ilustrada con IA",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6 ago 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "se usa bien en el móvil", score: 86 },
        { label: "funciona sin fallos", score: 100 },
        { label: "aparece en Google", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Reformas e interiorismo",
    lugar: "Barcelona",
    año: "2025",
    resultado: "El cliente ve su reforma antes de pagarla",
    problema:
      "Nadie paga una reforma a ciegas: sin verla, la duda congela la decisión y el presupuesto muere en un cajón.",
    solucion:
      "IA generativa que dibuja la reforma sobre la foto de tu propia casa. El “antes” se convierte en “después”, y la indecisión en firma.",
    beneficio: "En cristiano: el cliente ve su reforma dibujada sobre la foto de su casa antes de pagar. La duda desaparece y el presupuesto deja de morir en un cajón.",
    url: "https://www.arnamar.com",
    // v3.20: fuera el stat retórico («0 pagando a ciegas» era método, no dato).
    // Ahora un hecho comprobable del propio encargo.
    stat: { n: "foto → firma", label: "el cliente ve su reforma dibujada sobre la foto de su casa antes de decidir" },
    chips: ["IA generativa", "Visualización de reformas", "Menos presupuestos muertos"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "su web anterior ↔ la actual, con Imagina IA en el menú: el folleto quieto aprendió a dibujar reformas",
    // v3.20: PSI retirado — no hay URL pública de Arnamar que un tercero pueda
    // medir (doctrina: sin enlace de verificación, no se publica). Cuando Gerard
    // la pase, se repone con su fecha y su verifyUrl.
  },
];

/** v3.12: dos casos reales, uno junto al otro. */
export const NEXT_CASO: Record<string, string> = {
  "optica-cardedeu": "arnamar",
  arnamar: "optica-cardedeu",
};

/** v3.22: los casos hablan el idioma de la ruta (×6). */
export function getCasos(lang: Lang = "es"): Caso[] {
  if (lang === "ca") return CASOS_CA;
  if (lang === "en") return CASOS_EN;
  if (lang === "it") return CASOS_IT;
  if (lang === "de") return CASOS_DE;
  if (lang === "fr") return CASOS_FR;
  return CASOS;
}

export function getCaso(slug: string, lang: Lang = "es") {
  return getCasos(lang).find((c) => c.slug === slug);
}
