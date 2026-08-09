"use client";
/* v3.62 (Gerard, urgente móvil): idioma que se acuerda + detección por
   dispositivo.
   · marcaPref: el usuario eligió a mano → su idioma manda para siempre.
   · idiomaDispositivo: navigator.languages EN ORDEN → primer soportado.
   · existeRuta: ¿la página existe de verdad en ese idioma? (HEAD — así los
     artículos solo-ES y /analiza se descartan solos, sin listas que olvidar).
   Todo client-side y sin tocar al crawler: para Google mandan siempre los
   hreflang, que ya están. Nada de redirigir a ciegas, nada de adivinar
   sin declarar. */
import { LANGS, type Lang } from "./i18n";

const KEY_PREF = "wpd-lang";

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
