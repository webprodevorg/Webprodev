import Link from "next/link";
import type { ReactNode } from "react";
import { withLang, tr, type Lang } from "@/lib/i18n";

/**
 * LegalDoc — carcasa común de las páginas legales.
 * Misma tipografía del taller: número de capítulo en mono, titular serif
 * itálico, cuerpos legibles en columna estrecha. Server-safe.
 */

export type LegalSection = {
  id: string;
  titulo: string;
  body: ReactNode;
};

export default function LegalDoc({
  numero,
  titulo,
  bajada,
  actualizado,
  sections,
  lang = "es",
}: {
  numero: string;
  titulo: ReactNode;
  bajada: string;
  actualizado: string;
  sections: LegalSection[];
  lang?: Lang;
}) {
  const L = (p: string) => withLang(lang, p);
  return (
    <main id="contenido" className="px-6 pb-28 pt-32 md:px-12 md:pt-44">
      <header className="max-w-3xl">
        <p className="lbl text-ochre">{numero} · {tr(lang, "documento legal", "document legal", "legal document", "documento legale", "rechtliches Dokument", "document légal")}</p>
        <h1 className="mt-4 font-serif text-hero italic leading-[1.02] text-ink">{titulo}</h1>
        <p className="mt-6 max-w-2xl font-sans text-[17px] leading-relaxed text-mute">{bajada}</p>
        <p className="lbl mt-6 text-mute">{tr(lang, "última revisión", "darrera revisió", "last review", "ultima revisione", "letzte Überprüfung", "dernière révision")} · {actualizado}</p>
      </header>

      <div className="mt-16 max-w-3xl space-y-14">
        {sections.map((s, i) => (
          <section key={s.id} aria-labelledby={`s-${s.id}`}>
            <h2 id={`s-${s.id}`} className="flex items-baseline gap-4 font-sans text-xl font-medium text-ink">
              <span className="font-mono text-[13px] text-ochre">{String(i + 1).padStart(2, "0")}</span>
              {s.titulo}
            </h2>
            <div className="mt-4 space-y-3 border-l border-ink/18 pl-6 font-sans text-[15px] leading-relaxed text-ink/88">
              {s.body}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-20 max-w-3xl rounded-2xl border border-ink/18 bg-paper p-6">
        <p className="lbl text-ochre">{tr(lang, "nota del taller", "nota del taller", "workshop note", "nota del laboratorio", "Notiz der Werkstatt", "note de l'atelier")}</p>
        <p className="mt-3 font-sans text-[14px] leading-relaxed text-mute">
          {tr(lang,
            "Estos textos se han redactado con diligencia siguiendo el RGPD, la LOPDGDD y la LSSI, y se publican para informarte con claridad. No sustituyen asesoramiento legal profesional: los datos fiscales marcados entre corchetes se completarán con el alta definitiva, y el conjunto se revisará con el asesor antes del lanzamiento.",
            "Aquests textos s'han redactat amb diligència seguint el RGPD, la LOPDGDD i la LSSI, i es publiquen per informar-te amb claredat. No substitueixen assessorament legal professional: les dades fiscals marcades entre claudàtors es completaran amb l'alta definitiva, i el conjunt es revisarà amb l'assessor abans del llançament.",
            "These texts were drafted diligently following the GDPR, the LOPDGDD and the LSSI, and are published to inform you clearly. They do not replace professional legal advice: the tax details marked in brackets will be completed with the definitive registration, and the whole set will be reviewed with the advisor before launch.",
            "Questi testi sono stati redatti con diligenza seguendo il RGPD, la LOPDGDD e la LSSI, e sono pubblicati per informarti con chiarezza. Non sostituiscono una consulenza legale professionale: i dati fiscali segnati tra parentesi quadre saranno completati con la registrazione definitiva, e l'insieme sarà revisionato con il consulente prima del lancio.",
            "Diese Texte wurden sorgfältig nach DSGVO, LOPDGDD und LSSI verfasst und veröffentlicht, um dich klar zu informieren. Sie ersetzen keine professionelle Rechtsberatung: Die in Klammern markierten Steuerdaten werden mit der endgültigen Anmeldung ergänzt, und das Ganze wird vor dem Start mit dem Berater geprüft.",
            "Ces textes ont été rédigés avec diligence selon le RGPD, la LOPDGDD et la LSSI, et sont publiés pour t'informer clairement. Ils ne remplacent pas un conseil juridique professionnel : les données fiscales indiquées entre crochets seront complétées avec l'immatriculation définitive, et l'ensemble sera relu avec le conseiller avant le lancement.")}
        </p>
      </div>

      <nav aria-label={tr(lang, "Otros documentos legales", "Altres documents legals", "Other legal documents", "Altri documenti legali", "Weitere rechtliche Dokumente", "Autres documents légaux")} className="mt-14 flex flex-wrap gap-x-7 gap-y-2 border-t border-ink/18 pt-6">
        <Link href={L("/legal/aviso-legal")} className="lbl py-4 -my-4 text-mute transition-colors hover:text-ink">{tr(lang, "aviso legal", "avís legal", "legal notice", "avviso legale", "Impressum", "mentions légales")}</Link>
        <Link href={L("/legal/privacidad")} className="lbl py-4 -my-4 text-mute transition-colors hover:text-ink">{tr(lang, "privacidad", "privacitat", "privacy", "privacy", "Datenschutz", "confidentialité")}</Link>
        <Link href={L("/legal/cookies")} className="lbl py-4 -my-4 text-mute transition-colors hover:text-ink">cookies</Link>
        <Link href={L("/")} className="lbl ml-auto py-4 -my-4 text-mute transition-colors hover:text-ink">{tr(lang, "← volver al taller", "← tornar al taller", "← back to the workshop", "← torna al laboratorio", "← zurück zur Werkstatt", "← retour à l'atelier")}</Link>
      </nav>
    </main>
  );
}
