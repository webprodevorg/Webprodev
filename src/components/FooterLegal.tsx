"use client";
import Link from "next/link";
import Image from "next/image";
import { Ulink } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* v3.93 (Gerard): el pie legal vive FUERA de Contacto — la pared del taller
   cierra la página y el footer legal va después, para que el scroll siempre
   termine donde debe: en el copyright. */
export default function FooterLegal() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <footer className="night-fallback relative overflow-clip bg-night text-nink">
      <div className="px-6 pb-6 pt-10 md:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-nink/18 pt-6">
          <p className="lbl flex items-center gap-3 text-ash">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Image src="/img/wpd-mark.png" alt="" width={96} height={96} sizes="24px" className="h-6 w-6 rounded-[6px]" />
            © 2026 WebProDev · Barcelona — {tr(lang, "para toda Catalunya", "per a tota Catalunya", "serving all of Catalonia", "per tutta la Catalogna", "für ganz Katalonien", "pour toute la Catalogne")}
          </p>
          <p className="lbl hidden text-ash md:block">{tr(lang, "Sin plantillas, sin becarios, sin humo.", "Sense plantilles, sense becaris, sense fum.", "No templates, no interns, no hype.", "Niente template, niente stagisti, niente fumo.", "Keine Templates, keine Praktikanten, kein Hype.", "Pas de templates, pas de stagiaires, pas de fumée.")}</p>
          <p className="font-serif italic text-brassl">Fet a mà a Barcelona.</p>
          <Ulink href="#taller" className="lbl text-ash">
            {tr(lang, "volver arriba ↑", "tornar a dalt ↑", "back to top ↑", "torna su ↑", "nach oben ↑", "retour en haut ↑")}
          </Ulink>
        </div>
        {/* v3.95 (seo/descubrimiento): el pie ya no es solo legal. Cada página que
            debe vivir en el índice tiene aquí su enlace, en los 6 idiomas. */}
        <nav aria-label={tr(lang, "El taller", "El taller", "The studio", "Lo studio", "Das Studio", "L’atelier")} className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
          <Link href={L("/sectores/clinicas-dentales")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "webs para clínicas dentales", "webs per a clíniques dentals", "websites for dental clinics", "siti per cliniche odontoiatriche", "Websites für Zahnarztpraxen", "sites pour cliniques dentaires")}</Link>
          <Link href={L("/estudio/webs-clinicas-dentales-catalunya-2026")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "estudio 2026", "estudi 2026", "2026 study", "studio 2026", "Studie 2026", "étude 2026")}</Link>
          <Link href={L("/test")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "diagnóstico gratis", "diagnòstic gratis", "free diagnosis", "diagnosi gratuita", "kostenloser Check", "diagnostic gratuit")}</Link>
          <Link href={L("/el-taller")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "el taller", "el taller", "the studio", "lo studio", "das Studio", "l’atelier")}</Link>
          <Link href={L("/casos/optica-cardedeu")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "caso real medido", "cas real mesurat", "measured case study", "caso reale misurato", "gemessener Anwendungsfall", "cas réel mesuré")}</Link>
          <Link href={L("/comparativa")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "cuánto cuesta una web", "quant costa una web", "what a website costs", "quanto costa un sito", "was eine Website kostet", "combien coûte un site")}</Link>
        </nav>
        <nav aria-label={tr(lang, "Información legal", "Informació legal", "Legal information", "Informazioni legali", "Rechtliche Informationen", "Informations légales")} className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-2 pb-16 md:pb-2">
          <Link href={L("/legal/aviso-legal")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "aviso legal", "avís legal", "legal notice", "note legali", "Impressum", "mentions légales")}</Link>
          <Link href={L("/diseno-web-cardedeu")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "diseño web en Cardedeu", "disseny web a Cardedeu", "web design in Cardedeu", "web design a Cardedeu", "Webdesign in Cardedeu", "création web à Cardedeu")}</Link>
          <Link href={L("/legal/privacidad")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "privacidad", "privacitat", "privacy", "privacy", "Datenschutz", "confidentialité")}</Link>
          <Link href={L("/legal/cookies")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
