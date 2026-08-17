/* Landings ciudad × dental (auditoría 5.2, v3.94.37):
   una URL por ciudad + nicho, con el nº OFICIAL de clínicas autorizadas
   (Registre de centres sanitaris de la Generalitat, dataset 67jd-4x4g,
   11-08-2026 — los números los dio la auditoría externa del 16-ago-2026).
   El nombre propio del municipio no se traduce; la preposición la pone
   el componente con tr() por idioma. */

export interface CiudadDental {
  slug: string;
  nombre: string;
  /** Clínicas dentales autorizadas en el municipio (Generalitat). */
  n: number;
}

export const CIUDADES_DENTAL: CiudadDental[] = [
  { slug: "mataro", nombre: "Mataró", n: 84 },
  { slug: "badalona", nombre: "Badalona", n: 92 },
  { slug: "terrassa", nombre: "Terrassa", n: 87 },
  { slug: "granollers", nombre: "Granollers", n: 55 },
  { slug: "mollet-del-valles", nombre: "Mollet del Vallès", n: 33 },
  { slug: "sabadell", nombre: "Sabadell", n: 118 },
  { slug: "caldes-de-montbui", nombre: "Caldes de Montbui", n: 12 },
  { slug: "parets-del-valles", nombre: "Parets del Vallès", n: 10 },
  { slug: "sant-celoni", nombre: "Sant Celoni", n: 10 },
  { slug: "la-garriga", nombre: "La Garriga", n: 6 },
];

export function ciudadPorSlug(slug: string): CiudadDental | undefined {
  return CIUDADES_DENTAL.find((c) => c.slug === slug);
}
