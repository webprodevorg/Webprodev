import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/legal/aviso-legal",
  "Legal notice · WebProDev",
  "Site owner information, terms of use and intellectual property of webprodev.eu, pursuant to article 10 of the Spanish LSSI-CE law.");

export default function LegalNotice() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="en"
        numero="doc. 01"
        titulo={<>Legal <em className="not-italic">notice</em>.</>}
        bajada="Who is behind this website, what you can expect from it and under which rules it plays. Written in plain English, because the small print is design too."
        actualizado="8 August 2026"
        sections={[
          {
            id: "titular",
            titulo: "Who is behind this",
            body: (
              <>
                <p>
                  In compliance with article 10 of Spanish Law 34/2002 on Information Society
                  Services and Electronic Commerce (LSSI-CE), these are the owner's details:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li><strong>Owner:</strong> Gerard Morales — a private individual. WebProDev is
                  the workshop's name, not a company.</li>
                  <li><strong>Tax ID (DNI/NIF):</strong> 26062474R (Spanish national ID number)</li>
                  <li><strong>Address:</strong> Cardedeu (08440), Barcelona, Catalonia, Spain.
                  Workshop with no physical storefront: the exact address is not published for privacy.</li>
                  <li><strong>Contact:</strong> webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52</li>
                  <li><strong>Activity:</strong> web design and development, maintenance and
                  artificial intelligence solutions for freelancers and small businesses.</li>
                </ul>
              </>
            ),
          },
          {
            id: "objeto",
            titulo: "What this website is",
            body: (
              <p>
                webprodev.eu presents the workshop's services and public prices, real client cases
                and free tools (the diagnostic of your website and the quote calculator). Browsing it
                is free and requires no sign-up. The tools offer informative estimates; the closed
                quote is always confirmed in writing before any work begins.
              </p>
            ),
          },
          {
            id: "uso",
            titulo: "Terms of use",
            body: (
              <>
                <p>
                  By using this website you agree to do so lawfully and in good faith. In particular,
                  you undertake not to:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Use the tools to analyse third-party websites without their owner's authorisation.</li>
                  <li>Attempt to damage, overload or access the site's systems without permission.</li>
                  <li>Reuse the content for commercial purposes without express consent.</li>
                </ul>
                <p>
                  The automated tools only consult public information from the address you type in
                  yourself (headers, visible metadata, DNS records and public search-engine presence).
                  They perform no intrusions or offensive security testing.
                </p>
              </>
            ),
          },
          {
            id: "propiedad",
            titulo: "Intellectual and industrial property",
            body: (
              <>
                <p>
                  The texts, design, code, animations and visual elements of this website are the
                  work of WebProDev and are protected. Case studies are published with the permission
                  of the clients mentioned; screenshots of their websites and their trademarks belong
                  to their respective owners.
                </p>
                <p>
                  If you see something of yours you'd rather not have here, write to us and it will be
                  removed: craftsman's treatment here too.
                </p>
              </>
            ),
          },
          {
            id: "responsabilidad",
            titulo: "Liability",
            body: (
              <>
                <p>
                  We work to keep information accurate — published prices are the real ones and case
                  metrics come from documented measurements — but the diagnostic's automatic reports
                  are one-off measurements for guidance purposes and may vary over time or with the
                  network. They do not constitute binding professional advice.
                </p>
                <p>
                  We are not responsible for third-party technical outages (hosting failures, carriers
                  or external providers) nor for how third parties use the information published here.
                </p>
              </>
            ),
          },
          {
            id: "enlaces",
            titulo: "Third-party links",
            body: (
              <p>
                This website links to external services you choose to open (WhatsApp, client websites
                in the case studies). Once you leave webprodev.eu, their own policies apply.
              </p>
            ),
          },
          {
            id: "ley",
            titulo: "Applicable law",
            body: (
              <p>
                This notice is governed by Spanish law. For any dispute, the courts with jurisdiction
                under current regulations will be competent — if you act as a consumer, those of your
                place of residence.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
