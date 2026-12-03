"use client";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";
import Retrato from "@/components/Retrato";

// Hero — v3.94.30 (auditoría 3.1): resultado en vez de proceso, precio y
// plazo arriba, garantía con número, un CTA principal (el diagnóstico).
export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  return (
    <section
      id="taller"
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12"
    >
      {/* v3.97 · la capa de mármol: el campo sobre el que vive el titular. No es
          una sección, no añade una palabra, no toca el LCP (textura a idle y
          canvas absoluto) y en md+ la máscara de lectura deja la franja del
          titular transparente → los contrastes del hero no cambian.

          v3.102 (09-09-2026, a pedido de Gerard): el pincel, más pequeño. Iba a
          0,5 —el doble que el defecto del componente (0,35)— y al pasar el ratón
          se revelaba casi un tercio del lienzo, con lo que el mármol se comía la
          composición. Medido sobre la misma matemática del sombreado (dos
          pasadas de ratón + 2,2 s de olvido, umbral r>0,02):
              radio 0,50 → 10,4 % del hero en reposo · 34,1 % de pico
              radio 0,30 →  4,6 % del hero en reposo · 22,0 % de pico
          O sea un 56 % menos de superficie revelada y el trazo queda donde está
          el cursor. El radio orgánico del shader lo multiplica 0,7·1,5 (ruído),
          así que 0,30 sigue dando hoja de acanto legible, no un punto.
          Si se quiere aún más contenido, la otra perilla es blobFadeSpeed
          (olvido más rápido = mancha más ceñida al ratón). */}
      <Retrato blobRadius={0.3} />
      {/* meta superior */}
      <div className="relative z-10 flex items-start justify-between gap-8">
        <p className="lbl text-mute">{tr(lang,
          "Clínicas dentales · Cardedeu, Vallès Oriental — para toda Catalunya",
          "Clíniques dentals · Cardedeu, Vallès Oriental — per a tota Catalunya",
          "Dental clinics · Cardedeu, Vallès Oriental — serving all of Catalonia",
          "Cliniche dentistiche · Cardedeu, Vallès Oriental — per tutta la Catalogna",
          "Zahnarztpraxen · Cardedeu, Vallès Oriental — für ganz Katalonien",
          "Cliniques dentaires · Cardedeu, Vallès Oriental — pour toute la Catalogne")}</p>
        <p className="hidden max-w-[320px] text-right font-mono text-[13px] leading-relaxed text-mute md:block">
          {tr(lang,
            "Hago webs para clínicas dentales que quieren citas, no adornos. Hechas a mano, con trato de artesano y el precio por escrito antes de empezar.",
            "Faig webs per a clíniques dentals que volen cites, no adornos. Fetes a mà, amb tracte d'artesà i el preu per escrit abans de començar.",
            "I build websites for dental clinics that want bookings, not decorations. Handmade, with an artisan's care and the price in writing before we start.",
            "Faccio siti per cliniche dentistiche che vogliono prenotazioni, non addobbi. Fatti a mano, con la cura di un artigiano e il prezzo per iscritto prima di iniziare.",
            "Ich baue Websites für Zahnarztpraxen, die Termine wollen, keine Deko. Handgemacht, mit der Sorgfalt eines Handwerkers und dem Preis schriftlich vor Beginn.",
            "Je fais des sites pour des cliniques dentaires qui veulent des rendez-vous, pas des décorations. Faits main, avec le soin d'un artisan et le prix par écrit avant de commencer.")}
        </p>
      </div>

      {/* titular — la propuesta del auditor (3.1) */}
      <div className="relative z-10 pb-8 md:pb-12">
        <h1 className="font-sans font-medium text-display">
          <WordReveal plain as="span" text={tr(lang, "La web de tu clínica dental,", "La web de la teva clínica dental,", "Your dental clinic's website,", "Il sito della tua clinica dentale,", "Die Website deiner Zahnarztpraxis,", "Le site de ta clinique dentaire,")} className="block" />
          <em className="font-serif italic">
            <WordReveal plain as="span" text={tr(lang, "contestando a las 23:47.", "contestant a les 23:47.", "answering at 11:47 pm.", "che risponde alle 23:47.", "das um 23:47 Uhr antwortet.", "qui répond à 23 h 47.")} delay={0.2} />
          </em>
        </h1>

        <p className="mt-8 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute md:text-[14px]">
          {tr(lang,
            "Citas online que se reservan con un dedo, un asistente que responde con TUS horarios y TUS precios mientras duermes, y SEO local de tu ciudad. 1.200 €, precio cerrado por escrito. Tres semanas. Si no saca 90/100 en la herramienta pública de Google, no la pagas.",
            "Cites online que es reserven amb un dit, un assistent que respon amb ELS TEUS horaris i ELS TEUS preus mentre dorms, i SEO local de la teva ciutat. 1.200 €, preu tancat per escrit. Tres setmanes. Si no treu 90/100 a l'eina pública de Google, no la pagues.",
            "One-tap online booking, an assistant that answers with YOUR hours and YOUR prices while you sleep, and local SEO for your city. €1,200, fixed price in writing. Three weeks. If it doesn't score 90/100 on Google's public tool, you don't pay.",
            "Prenotazioni online con un dito, un assistente che risponde con I TUOI orari e I TUOI prezzi mentre dormi, e SEO locale della tua città. 1.200 €, prezzo chiuso per iscritto. Tre settimane. Se non prende 90/100 sullo strumento pubblico di Google, non lo paghi.",
            "Online-Termine mit einem Finger, ein Assistent, der mit DEINEN Zeiten und DEINEN Preisen antwortet, während du schläfst, und lokales SEO für deine Stadt. 1.200 €, Festpreis schriftlich. Drei Wochen. Erreicht es nicht 90/100 in Googles öffentlichem Tool, zahlst du nicht.",
            "Rendez-vous en ligne d'un doigt, un assistant qui répond avec TES horaires et TES prix pendant que tu dors, et SEO local de ta ville. 1 200 €, prix ferme par écrit. Trois semaines. S'il n'obtient pas 90/100 à l'outil public de Google, tu ne paies pas.")}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-ink/18 pt-8">
          <OriginButton href={L("/test")} variant="solid">
            {tr(lang, "Ver qué le falta a la web de tu clínica", "Veure què li falta a la web de la teva clínica", "See what your clinic's website is missing", "Vedi cosa manca al sito della tua clinica", "Sehen, was deiner Praxis-Website fehlt", "Voir ce qui manque au site de ta clinique")}
          </OriginButton>
          <p className="lbl text-mute">
            {tr(lang, "gratis · 3 minutos · sin registro", "gratis · 3 minuts · sense registre", "free · 3 minutes · no sign-up", "gratis · 3 minuti · senza registrazione", "kostenlos · 3 Minuten · ohne Anmeldung", "gratuit · 3 minutes · sans inscription")}
          </p>
          <a href="#trato" className="group lbl text-ink">
            {tr(lang, "ver precios", "veure preus", "see prices", "vedi prezzi", "Preise ansehen", "voir les prix")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-y-1">↓</span>
          </a>
          <a href="https://wa.me/34674979752" target="_blank" rel="noopener noreferrer" className="group lbl text-ochre">
            {tr(lang, "WhatsApp directo", "WhatsApp directe", "Direct WhatsApp", "WhatsApp diretto", "Direktes WhatsApp", "WhatsApp direct")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </a>
          <Link href={L("/diseno-web-cardedeu")} className="lbl text-ink underline decoration-ochre/60 underline-offset-4 hover:decoration-ochre">
            {tr(lang, "¿Tienes otro negocio?", "Tens un altre negoci?", "Run another kind of business?", "Hai un'altra attività?", "Du führst einen anderen Betrieb?", "Tu as une autre activité ?")}
          </Link>
          <p className="lbl ml-auto hidden pr-40 text-mute md:block">{tr(lang,
            "Sin plantillas · precio cerrado · sin letra pequeña",
            "Sense plantilles · preu tancat · sense lletra petita",
            "No templates · fixed price · no fine print",
            "Niente template · prezzo chiuso · niente lettere piccole",
            "Keine Templates · Festpreis · kein Kleingedrucktes",
            "Pas de templates · prix ferme · pas de petites lignes")}</p>
        </div>
      </div>

      {/* cue de scroll */}
      <div aria-hidden className="absolute bottom-10 left-6 hidden md:left-12 md:block">
        <span className="cue block h-14 w-px bg-ink/25" />
      </div>
    </section>
  );
}
