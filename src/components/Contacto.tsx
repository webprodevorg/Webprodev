"use client";
import { useEffect, useState } from "react";
import { AuroraGL, OriginButton, WordReveal } from "./fx";
import { AGENDA } from "@/lib/agenda";
import { useLang } from "@/lib/useLang";
import { tr, DATE_LOCALE } from "@/lib/i18n";
import FormContacto from "./FormContacto";

function TallerClock({ loc = "es-ES" }: { loc?: string }) {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat(loc, {
          timeZone: "Europe/Madrid",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t}</span>;
}

export default function Contacto() {
  const lang = useLang();
  return (
    <section id="contacto" className="night-fallback relative overflow-clip bg-night text-nink">
      <div className="absolute inset-0">
        <AuroraGL strength={0.5} />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between gap-14 px-6 pb-8 pt-28 md:px-12">
        <div className="flex items-baseline justify-between gap-6">
          <span className="lbl text-atlantic">{tr(lang, "n.08 — El final del scroll", "n.08 — El final del desplaçament", "n.08 — The end of the scroll", "n.08 — La fine dello scroll", "n.08 — Das Ende des Scrollens", "n.08 — La fin du scroll")}</span>
          <span className="lbl text-ash">
            Cardedeu · <TallerClock loc={DATE_LOCALE[lang]} />
          </span>
        </div>

        <div>
          <WordReveal plain as="h2" text={tr(lang, "Hablemos.", "Parlem.", "Let's talk.", "Parliamone.", "Reden wir.", "Parlons.")} className="font-sans font-medium text-[clamp(3.6rem,13vw,12rem)] leading-[0.95]" />
          <p className="mt-6 max-w-md font-mono text-[13.5px] leading-relaxed text-ash">
            {tr(lang,
              "Escribes tú, contesto yo. Sin tickets, sin bots: Gerard, en Cardedeu — para toda Catalunya. El mismo que te va a hacer la web.",
              "Hi escrius tu, hi contesto jo. Sense tickets, sense bots: en Gerard, a Cardedeu — per a tota Catalunya. El mateix que et farà la web.",
              "You write, I answer. No tickets, no bots: Gerard, in Cardedeu — serving all of Catalonia. The same person who's going to build your website.",
              "Scrivi tu, rispondo io. Niente ticket, niente bot: Gerard, a Cardedeu — per tutta la Catalogna. La stessa persona che ti farà il sito.",
              "Du schreibst, ich antworte. Keine Tickets, keine Bots: Gerard, in Cardedeu — für ganz Katalonien. Derselbe, der dir die Website baut.",
              "Tu écris, je réponds. Pas de tickets, pas de bots : Gerard, à Cardedeu — pour toute la Catalogne. La même personne qui va te faire le site.")}
          </p>
          <ul className="mt-6 space-y-2.5 font-mono text-[13px] leading-relaxed text-ash">
            <li>{tr(lang, "— No prometo milagros: prometo horas devueltas.", "— No prometo miracles: prometo hores retornades.", "— I don't promise miracles: I promise hours returned.", "— Non prometto miracoli: prometto ore restituite.", "— Ich verspreche keine Wunder: ich verspreche zurückgegebene Stunden.", "— Je ne promets pas de miracles : je promets des heures rendues.")}</li>
            <li>
              {tr(lang, `— Cojo ${AGENDA.proyectosAlMes} proyectos nuevos al mes`, `— Agafo ${AGENDA.proyectosAlMes} projectes nous al mes`, `— I take on ${AGENDA.proyectosAlMes} new projects a month`, `— Prendo ${AGENDA.proyectosAlMes} progetti nuovi al mese`, `— Ich nehme ${AGENDA.proyectosAlMes} neue Projekte im Monat an`, `— Je prends ${AGENDA.proyectosAlMes} nouveaux projets par mois`)}
              {AGENDA.proximo ? tr(lang, `. Próximo hueco: ${AGENDA.proximo}`, `. Proper forat: ${AGENDA.proximo}`, `. Next opening: ${AGENDA.proximo}`, `. Prossimo posto: ${AGENDA.proximo}`, `. Nächster freier Platz: ${AGENDA.proximo}`, `. Prochaine place : ${AGENDA.proximo}`) : tr(lang, ". Si no queda sitio, te lo digo en el primer mensaje", ". Si no queda lloc, t'ho dic al primer missatge", ". If there's no room, I'll tell you in the first message", ". Se non c'è posto, te lo dico al primo messaggio", ". Wenn nichts frei ist, sage ich es dir in der ersten Nachricht", ". S'il n'y a plus de place, je te le dis au premier message")}.
            </li>
            <li>{tr(lang, "— Respuesta en menos de 24 h. Lo leo yo, no un bot.", "— Resposta en menys de 24 h. Ho llegeixo jo, no un bot.", "— Reply in under 24 h. I read it, not a bot.", "— Risposta entro 24 ore. Lo leggo io, non un bot.", "— Antwort in unter 24 Stunden. Gelesen von mir, nicht von einem Bot.", "— Réponse en moins de 24 h. C'est moi qui lis, pas un bot.")}</li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-5">
            <OriginButton href={tr(lang,
              "https://wa.me/34674979752?text=Hola%20Gerard%2C%20vengo%20de%20webprodev.eu%20y%20quiero%20contarte%20mi%20caso.",
              "https://wa.me/34674979752?text=Hola%20Gerard%2C%20vinc%20de%20webprodev.eu%20i%20vull%20explicar-te%20el%20meu%20cas.",
              "https://wa.me/34674979752?text=Hi%20Gerard%2C%20I%20come%20from%20webprodev.eu%20and%20I%20want%20to%20tell%20you%20about%20my%20case.",
              "https://wa.me/34674979752?text=Ciao%20Gerard%2C%20vengo%20da%20webprodev.eu%20e%20voglio%20raccontarti%20il%20mio%20caso.",
              "https://wa.me/34674979752?text=Hallo%20Gerard%2C%20ich%20komme%20von%20webprodev.eu%20und%20m%C3%B6chte%20dir%20mein%20Projekt%20erz%C3%A4hlen.",
              "https://wa.me/34674979752?text=Salut%20Gerard%2C%20je%20viens%20de%20webprodev.eu%20et%20je%20veux%20te%20raconter%20mon%20cas.")} variant="night">
              {tr(lang, "WhatsApp directo", "WhatsApp directe", "Direct WhatsApp", "WhatsApp diretto", "Direktes WhatsApp", "WhatsApp direct")}
            </OriginButton>
            {/* v3.55: la radiografía tenía razón — ni un tel: clicable en
                toda la web. Tercer canal a la vista, mismo número real. */}
            <a
              href="tel:+34674979752"
              className="group lbl self-center text-ash transition-colors hover:text-nink"
            >
              {tr(lang, "o llama: 674 97 97 52", "o truca: 674 97 97 52", "or call: 674 97 97 52", "o chiama: 674 97 97 52", "oder anrufen: 674 97 97 52", "ou appelle : 674 97 97 52")}{" "}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="mailto:gerard@webprodev.eu"
              className="group lbl self-center text-ash transition-colors hover:text-nink"
            >
              gerard@webprodev.eu{" "}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* v3.94.28 (auditoría 6.1): formulario de contacto real — que
              WhatsApp sea la vía rápida, no la única. */}
          <FormContacto lang={lang} />
        </div>

      </div>
    </section>
  );
}
