// ══ audit-i18n — Las tarjetas técnicas de la radiografía en los 6 idiomas ══
// v3.23 (Gerard: «traduce TODA la web»): los ~64 hallazgos deterministas
// también viajan en el idioma del visitante. El español sirve inline en
// audit.ts (fallback y fuente); aquí viven ca/en/it/de/fr, una entrada por
// clave, con plantillas {var} para los datos medidos (quedan intactos).
// Regla del taller: igualdad de hechos en todos los idiomas — solo cambian
// las palabras, jamás las cifras ni lo que se afirma.
import type { Lang } from "./i18n";
import { HALLAZGOS_CA } from "./audit-i18n.ca";
import { HALLAZGOS_EN } from "./audit-i18n.en";
import { HALLAZGOS_IT } from "./audit-i18n.it";
import { HALLAZGOS_DE } from "./audit-i18n.de";
import { HALLAZGOS_FR } from "./audit-i18n.fr";

export type HallazgoTxt = { titulo: string; detalle?: string; queSignifica?: string };
export type HallazgosPack = Record<string, HallazgoTxt>;

const PACKS: Record<Exclude<Lang, "es">, HallazgosPack> = {
  ca: HALLAZGOS_CA,
  en: HALLAZGOS_EN,
  it: HALLAZGOS_IT,
  de: HALLAZGOS_DE,
  fr: HALLAZGOS_FR,
};

/** Texto traducido de un hallazgo (null si no hay pack para ese idioma). */
export function txtHallazgo(k: string, lang: Exclude<Lang, "es">): HallazgoTxt | null {
  return PACKS[lang][k] ?? null;
}
