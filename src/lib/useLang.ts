"use client";
// v3.21 — Hook de idioma: cualquier componente cliente sabe si está en /ca.
// Funciona también durante el SSR (usePathname devuelve la ruta real).
import { usePathname } from "next/navigation";
import { langOf, withLang, type Lang } from "./i18n";

export function useLang(): Lang {
  return langOf(usePathname() ?? "/");
}

/** Localizador de enlaces internos: const L = useLocalized(); L("/test") */
export function useLocalized(): (path: string) => string {
  const lang = useLang();
  return (path: string) => withLang(lang, path);
}
