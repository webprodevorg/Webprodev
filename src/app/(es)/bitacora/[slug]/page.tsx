import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Nav from "@/components/Nav";
import { OriginButton } from "@/components/fx";
import LegalStrip from "@/components/LegalStrip";
import { BITACORA, estaPublicado } from "@/lib/bitacora";
import { hreflangMap } from "@/lib/i18n";

/* ISR: se regenera como máximo 1 vez/día → cuando llega el martes de un
   artículo programado, la página "aparece" sola sin redeploy. */
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return BITACORA.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = BITACORA.find((x) => x.slug === slug);
  if (!a) return { title: "Bitácora — WebProDev", robots: { index: false, follow: false } };
  const pub = process.env.NODE_ENV === "development" || estaPublicado(a);
  return {
    title: `${a.titulo} — Bitácora · WebProDev`,
    description: a.intro,
    alternates: { canonical: `/bitacora/${slug}`, languages: hreflangMap(`/bitacora/${slug}`) },
    robots: pub ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function Articulo({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = BITACORA.find((x) => x.slug === slug);
  // En desarrollo se puede previsualizar cualquier artículo; en producción,
  // solo los publicados (fecha de autopublicación alcanzada).
  if (!a || (process.env.NODE_ENV !== "development" && !estaPublicado(a))) notFound();

  const articuloLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.intro,
    inLanguage: "es",
    datePublished: a.fechaISO,
    author: { "@type": "Person", name: "Gerard" },
    publisher: { "@type": "Organization", name: "WebProDev", url: "https://webprodev.eu" },
    mainEntityOfPage: `https://webprodev.eu/bitacora/${a.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articuloLd) }} />
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <article className="mx-auto max-w-3xl">
          <div className="flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6">
            <span className="lbl text-ochre">{a.categoria}</span>
            <span className="lbl text-mute">{a.minutos} min de lectura · {a.fecha}</span>
          </div>

          <h1 className="mt-10 font-sans font-medium text-h2 leading-[1.05]">{a.titulo}</h1>
          <p className="mt-6 font-serif italic text-xl leading-snug text-mute md:text-2xl">{a.intro}</p>

          {a.portada && (
            <figure className="mt-12">
              <Image
                src={a.portada}
                alt={a.titulo}
                width={1408}
                height={768}
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          )}

          <div className="mt-12 space-y-8">
            {a.bloques.map((b, i) => {
              if (b.tipo === "h") {
                return (
                  <h2 key={i} className="pt-4 font-sans text-2xl font-medium text-ink md:text-3xl">
                    {b.texto}
                  </h2>
                );
              }
              if (b.tipo === "cita") {
                return (
                  <blockquote key={i} className="border-l-2 border-ochre py-1 pl-6 font-serif italic text-xl leading-snug text-ink md:text-2xl">
                    {b.texto}
                  </blockquote>
                );
              }
              if (b.tipo === "cta") {
                return (
                  <aside key={i} className="night-fallback flex flex-col gap-5 p-8 text-nink md:flex-row md:items-center md:justify-between md:p-10">
                    <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-ash">{b.texto}</p>
                    <OriginButton href={b.href} variant="night">
                      {b.boton}
                    </OriginButton>
                  </aside>
                );
              }
              return (
                <p key={i} className="font-mono text-[14px] leading-[1.9] text-ink/80">
                  {b.texto}
                </p>
              );
            })}
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t border-ink/18 pt-10">
            <div>
              <p className="font-sans text-xl font-medium text-ink">¿Te quedas con alguna duda?</p>
              <p className="mt-2 font-mono text-[13px] text-mute">
                Me escribes y te contesto yo. Gerard — Barcelona, respuesta en menos de 24 h.
              </p>
            </div>
            <OriginButton href="/#contacto" variant="line">
              Hablemos →
            </OriginButton>
          </div>

          <a href="/#bitacora" className="lbl mt-14 inline-block text-mute transition-colors hover:text-ink">
            ← volver a la bitácora
          </a>

          <LegalStrip className="mt-14" />
        </article>
      </main>
    </>
  );
}
