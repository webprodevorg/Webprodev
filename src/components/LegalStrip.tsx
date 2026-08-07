import Link from "next/link";
/**
 * LegalStrip — fila discreta con los enlaces legales.
 * Se coloca al pie de las páginas-herramienta, artículos y casos para que
 * el aviso legal sea accesible desde cualquier página (LSSI).
 * Server-safe: sin estado ni hooks.
 */
import { withLang, tr, type Lang } from "@/lib/i18n";

export default function LegalStrip({ night = false, className = "", lang = "es" }: { night?: boolean; className?: string; lang?: Lang }) {
  const line = night ? "border-nink/24" : "border-ink/18";
  // v3.11 a11y: py-4/-my-4 = diana táctil ≥48 px sin cambiar el trazado.
  const link = night
    ? "lbl py-4 -my-4 text-ash transition-colors hover:text-nink"
    : "lbl py-4 -my-4 text-mute transition-colors hover:text-ink";
  return (
    <nav
      aria-label={tr(lang, "Información legal", "Informació legal", "Legal information", "Informazioni legali", "Rechtliche Informationen", "Informations légales")}
      className={`flex flex-wrap items-center gap-x-7 gap-y-1 border-t pt-6 ${line} ${className}`}
    >
      <Link href={withLang(lang, "/legal/aviso-legal")} className={link}>{tr(lang, "aviso legal", "avís legal", "legal notice", "note legali", "Impressum", "mentions légales")}</Link>
      <Link href={withLang(lang, "/legal/privacidad")} className={link}>{tr(lang, "privacidad", "privacitat", "privacy", "privacy", "Datenschutz", "confidentialité")}</Link>
      <Link href={withLang(lang, "/legal/cookies")} className={link}>cookies</Link>
    </nav>
  );
}
