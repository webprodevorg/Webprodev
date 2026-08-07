// Agenda real del taller — Gerard edita ESTE archivo cuando cambia.
// Regla de la casa: nunca se escribe aquí nada que no sea verdad.
// Si no hay nada claro que decir, se deja `proximo` en null y la web
// solo muestra la capacidad (2 proyectos/mes), sin fechas inventadas.
export const AGENDA = {
  proyectosAlMes: 2,
  /** Texto del próximo hueco, p. ej. "septiembre 2026" · null = no prometer fecha */
  proximo: null as string | null,
};
