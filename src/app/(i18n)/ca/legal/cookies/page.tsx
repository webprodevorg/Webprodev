import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/legal/cookies",
  "Política de cookies · WebProDev",
  "webprodev.eu no fa servir cookies de seguiment, analítica ni publicitat. Només emmagatzematge local tècnic que no surt del teu navegador. Aquí tens el detall complet.");

export default function Cookies() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="ca"
        numero="doc. 03"
        titulo={<>Sense <em className="not-italic">cookies</em>.</>}
        bajada="Sí, has llegit bé: aquesta web no fa servir cookies. Aquesta pàgina existeix per explicar-te què fem servir al seu lloc — molt poc — i per què la llei ni tan sols obliga a demanar-te permís per això."
        actualizado="4 d'agost de 2026"
        sections={[
          {
            id: "marco",
            titulo: "Què diu la norma",
            body: (
              <p>
                L'article 22.2 de la LSSI i la guia de l'AEPD sobre cookies exigeixen informar-te i —
                llevat d'excepcions — demanar el teu consentiment abans d'instal·lar cookies.
                L'excepció clau: l'emmagatzematge de caràcter <strong>tècnic i necessari</strong>
                perquè la web funcioni o per recordar preferències que tu mateix has activat no
                requereix consentiment, només informació. Que és exactament el que estàs llegint.
              </p>
            ),
          },
          {
            id: "corta",
            titulo: "La resposta curta",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Cookies de seguiment:</strong> no.</li>
                <li><strong>Analítica</strong> (Google Analytics, Matomo, Meta Pixel…): no.</li>
                <li><strong>Publicitat o remarketing:</strong> no.</li>
                <li><strong>Botons o ginys de xarxes socials que et rastregen:</strong> no. Els enllaços a WhatsApp són això, enllaços: no carreguen res de Meta fins que tu hi fas clic.</li>
                <li><strong>Tipografies, imatges i vídeos:</strong> es serveixen des d'aquest mateix servidor, sense crides a tercers.</li>
              </ul>
            ),
          },
          {
            id: "tecnico",
            titulo: "L'únic que guardem: emmagatzematge local tècnic",
            body: (
              <>
                <p>
                  El teu navegador guarda un parell de notes tècniques per no marejar-te. Viuen al
                  teu dispositiu (localStorage/sessionStorage), <strong>mai no viatgen a cap
                  servidor</strong> i caduquen soles o quan tu les esborres:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-ink/24 font-mono text-[12.5px] uppercase tracking-[0.14em] text-ochre">
                        <th className="py-2 pr-4 font-normal">nom</th>
                        <th className="py-2 pr-4 font-normal">on</th>
                        <th className="py-2 pr-4 font-normal">per a què</th>
                        <th className="py-2 font-normal">durada</th>
                      </tr>
                    </thead>
                    <tbody className="text-ink/80">
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_cookies_v1</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">recorda que ja has llegit l'avís de cookies i no te'l repeteix</td>
                        <td className="py-2">fins que l'esborris</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_intro</td>
                        <td className="py-2 pr-4">sessió</td>
                        <td className="py-2 pr-4">evita repetir l'animació d'entrada (i els seus quadretets) cada cop que tornes a la home</td>
                        <td className="py-2">fins tancar la pestanya</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_theme</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">recorda si vas triar tema clar o fosc</td>
                        <td className="py-2">fins que l'esborris</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono">marques d'animació</td>
                        <td className="py-2 pr-4">memòria</td>
                        <td className="py-2 pr-4">els desplegaments de targetes només s'animen la primera vegada que els veus, per no cansar</td>
                        <td className="py-2">moren en recarregar</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Cap d'aquests elements t'identifica com a persona ni permet seguir-te per
                  altres webs.
                </p>
              </>
            ),
          },
          {
            id: "borrar",
            titulo: "Com esborrar-ho tot",
            body: (
              <p>
                A la configuració del teu navegador pots netejar l'emmagatzematge de
                webprodev.eu en dos clics: a Chrome, Firefox i Safari trobaràs l'opció a
                «Privacitat i seguretat → Dades de llocs» (o prement el cadenat de la barra
                d'adreces). En fer-ho, simplement tornaràs a veure l'avís una vegada més. Sense
                conseqüències: la web funciona igual de completa.
              </p>
            ),
          },
          {
            id: "futuro",
            titulo: "Si algun dia això canvia",
            body: (
              <p>
                El compromís del taller és que aquesta web es mantingui lliure de seguiment. Si en el
                futur s'hi afegís qualsevol cookie no exempta, es demanaria el teu consentiment previ
                amb un avís específic i aquesta pàgina s'actualitzaria amb el detall. Paraula d'artesà,
                i a més per escrit.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
