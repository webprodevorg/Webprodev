"use client";

/* guia-ui — esqueleto compartido de las dos guías «sin humo» (v3.33).
   Gerard las pidió como SUBPÁGINAS aparte de la landing (con solo un
   enlace sutil desde ella): una sobre redes y otra sobre la web.
   Tono de la casa: cercano, honesto, cero tecnicismos, sin postureo
   de gurú; lo que se afirma es suave y de sentido común, y la única
   prueba dura que se cita es la nota pública de Google, enlazada y
   comprobable por cualquiera (v3.45: fuera el «perfil de prueba»,
   era inventado). */

import Link from "next/link";
import { OriginButton, Reveal, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { pick6, tr, type Tup6 } from "@/lib/i18n";

export function GuiaHero({ kicker, title, stand, meta }: { kicker: Tup6; title: Tup6; stand: Tup6; meta: Tup6 }) {
  const lang = useLang();
  return (
    <header className="border-b border-ink/18 pb-14 md:pb-20">
      <p className="lbl text-ochre">{pick6(lang, kicker)}</p>
      <h1 className="mt-8 max-w-4xl font-sans font-medium text-h2">
        <WordReveal as="span" text={pick6(lang, title)} />
      </h1>
      <p className="mt-8 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute md:text-[15px]">
        {pick6(lang, stand)}
      </p>
      <p className="lbl mt-10 text-mute">{pick6(lang, meta)}</p>
    </header>
  );
}

export function GuiaCap({
  n, t, paras, vinetas,
}: { n: string; t: Tup6; paras: Tup6[]; vinetas?: Tup6[] }) {
  const lang = useLang();
  return (
    <Reveal as="div" className="grid grid-cols-12 gap-y-6 border-b border-ink/18 py-14 md:gap-x-6 md:py-20">
      <span className="lbl col-span-12 text-ochre md:col-span-1">{n}</span>
      <h2 className="col-span-12 font-sans text-2xl font-medium tracking-tight md:col-span-4 md:text-[32px] md:leading-[1.15]">
        {pick6(lang, t)}
      </h2>
      <div className="col-span-12 md:col-span-6 md:col-start-7">
        {paras.map((p, i) => (
          <p key={i} className="font-mono text-[13.5px] leading-relaxed text-ink/85 md:text-[14.5px] [&:not(:first-child)]:mt-5">
            {pick6(lang, p)}
          </p>
        ))}
        {vinetas && (
          <ul className="mt-6 space-y-4 border-t border-ink/18 pt-6">
            {vinetas.map((v, i) => (
              <li key={i} className="font-mono text-[13.5px] leading-relaxed text-ink/85 md:text-[14.5px]">
                — {pick6(lang, v)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

export function GuiaMedia({ titulo, items, nota }: { titulo: Tup6; items: Tup6[]; nota: Tup6 }) {
  const lang = useLang();
  return (
    <Reveal as="div" className="border-b border-ink/18 py-14 md:py-20">
      <div className="grid grid-cols-12 gap-y-8 md:gap-x-6">
        <div className="col-span-12 md:col-span-5">
          <p className="lbl text-ochre">{tr(lang, "lo que hace la mayoría", "el que fa la majoria", "what most people do", "quello che fanno quasi tutti", "was die meisten machen", "ce que fait la majorité")}</p>
          <h2 className="mt-5 font-sans text-2xl font-medium tracking-tight md:text-[32px] md:leading-[1.15]">
            {pick6(lang, titulo)}
          </h2>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <ul className="space-y-4">
            {items.map((v, i) => (
              <li key={i} className="font-mono text-[13.5px] leading-relaxed text-ink/85 md:text-[14.5px]">
                — {pick6(lang, v)}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-2 border-ochre pl-5 font-mono text-[13.5px] leading-relaxed text-ink md:text-[14.5px]">
            {pick6(lang, nota)}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function GuiaCTA({
  titulo, wa, otros,
}: {
  titulo: Tup6;
  wa: Tup6; // mensaje prellenado por idioma
  otros: { href: string; label: Tup6 }[];
}) {
  const lang = useLang();
  const waUrl = `https://wa.me/34674979752?text=${encodeURIComponent(pick6(lang, wa))}`;
  return (
    <section className="pt-16 md:pt-24">
      <p className="lbl text-ochre">{tr(lang, "si te ha servido", "si t'ha servit", "if this helped", "se ti è servito", "wenn dir das geholfen hat", "si ça t'a aidé")}</p>
      <h2 className="mt-6 max-w-3xl font-serif text-3xl italic tracking-tight md:text-5xl">
        {pick6(lang, titulo)}
      </h2>
      <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
        <OriginButton href={waUrl} variant="solid">
          {tr(lang, "Escríbeme por WhatsApp", "Escriu-me per WhatsApp", "Message me on WhatsApp", "Scrivimi su WhatsApp", "Schreib mir per WhatsApp", "Écris-moi sur WhatsApp")}
        </OriginButton>
        {otros.map((o) => (
          <Link key={o.href} href={o.href} className="group lbl text-ink">
            {pick6(lang, o.label)}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        ))}
      </div>
      <p className="mt-12 font-mono text-[13px] leading-relaxed text-mute">
        {tr(lang,
          "Sin compromiso y sin llamada comercial rara: escribes, te contesto yo (Gerard), y si no encaja te lo digo igual de claro.",
          "Sense compromís i sense trucada comercial estranya: escrius, et contesto jo (Gerard), i si no hi encaixa t'ho dic igual de clar.",
          "No strings attached and no weird sales call: you write, I (Gerard) answer, and if it doesn't fit I'll tell you just as plainly.",
          "Senza impegno e senza strane chiamate commerciali: scrivi, ti rispondo io (Gerard), e se non fa per te te lo dico altrettanto chiaramente.",
          "Unverbindlich und ohne seltsames Verkaufsgespräch: Du schreibst, ich (Gerard) antworte, und wenn es nicht passt, sage ich es genauso klar.",
          "Sans engagement et sans drôle d'appel commercial : tu écris, c'est moi (Gerard) qui réponds, et si ça ne colle pas, je te le dis aussi franchement.")}
      </p>
    </section>
  );
}
