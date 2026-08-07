import Link from "next/link";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { LEGAL_SHORT } from "@/lib/legal-short";
import { withLang, type Lang } from "@/lib/i18n";

/* Página legal CORTA (IT/DE/FR): resumen cortés + banner hacia la versión
   completa y vinculante (ES) y la inglesa. */

export default function LegalShortPage({ lang, doc }: { lang: Lang; doc: string }) {
  const m = LEGAL_SHORT[lang][doc];
  const L = (p: string) => withLang(lang, p);
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang={lang}
        numero={m.numero}
        titulo={<>{m.h1} <em className="not-italic">{m.h1em}</em></>}
        bajada={m.bajada}
        actualizado={m.actualizado}
        sections={m.secs.map((s) => ({
          id: s.id,
          titulo: s.titulo,
          body: (
            <>
              {s.intro && <p>{s.intro}</p>}
              {s.items && (
                <ul className="list-disc space-y-2 pl-5">
                  {s.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              )}
              {s.parrafo && <p>{s.parrafo}</p>}
            </>
          ),
        }))}
      />
      <div className="mx-auto -mt-6 max-w-3xl px-6 pb-16 md:px-0">
        <p className="rounded-2xl border border-ochre/30 bg-ochre/5 p-5 font-sans text-[14px] leading-relaxed text-ochre">
          {m.bannerPre}
          <Link href={`/legal/${doc}`} hrefLang="es" className="underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current">{m.bannerLinkEs}</Link>{" "}
          {m.bannerConn}{" "}
          <Link href={`/en/legal/${doc}`} hrefLang="en" className="underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current">English</Link>.
        </p>
      </div>
    </>
  );
}

export { LEGAL_SHORT };
