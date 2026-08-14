import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/legal/privacidad",
  "Privacy policy · WebProDev",
  "What data webprodev.eu processes, why, who it is shared with and how to exercise your GDPR rights: access, rectification, erasure, objection, restriction and portability.");

export default function Privacidad() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="en"
        numero="doc. 02"
        titulo={<>Your <em className="not-italic">privacy</em>.</>}
        bajada="The short version: this website collects the bare minimum, doesn't track you and sells nothing to anyone. Here is the long version, as required by the GDPR and Spanish law LOPDGDD 3/2018."
        actualizado="4 August 2026"
        sections={[
          {
            id: "responsable",
            titulo: "Data controller",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Controller:</strong> Gerard [Surname] (private individual · WebProDev) · Tax ID [pending]</li>
                <li><strong>Address:</strong> Barcelona, Catalonia, Spain [full address pending]</li>
                <li><strong>Privacy contact:</strong> webprodev.eu@gmail.com</li>
              </ul>
            ),
          },
          {
            id: "datos",
            titulo: "What data we process and why",
            body: (
              <>
                <p>There are only three ways you can give us data, and you start all three:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>The diagnostic (test + X-ray):</strong> we ask for your name, your email,
                    your phone (so we can call or WhatsApp you) and your website's address. The name is used to
                    address you on screen and to draft the messages <em>you decide</em> to send us on
                    WhatsApp. The address is analysed on the spot. <strong>We store your data</strong>
                    (name, email, phone, analysed website and diagnostic results) in the studio's
                    database: it lets us send you the report and, if you accept, useful notes about
                    your website. You can unsubscribe in one click from any email you receive.
                  </li>
                  <li>
                    <strong>The quote calculator:</strong> when you ask for your plan by email,
                    we store your email, your answers and the calculated plan to send it to you and,
                    if you accept, useful weekly notes. Without that request, nothing leaves your device.
                  </li>
                  <li>
                    <strong>Direct contact</strong> (email or WhatsApp): we process what you choose
                    to tell us in order to reply and, if there's a commission, to prepare the quote
                    and manage the project and its invoicing.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "base",
            titulo: "Legal basis",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Your consent</strong> (art. 6.1.a GDPR): when you use the diagnostic knowing this policy.</li>
                <li><strong>Pre-contractual measures and contract</strong> (art. 6.1.b): when we talk about your project and if you commission work from us.</li>
                <li><strong>Legitimate interest</strong> (art. 6.1.f): the site's technical security (server technical logs that do not identify people).</li>
              </ul>
            ),
          },
          {
            id: "destinatarios",
            titulo: "Who we share data with",
            body: (
              <>
                <p>The bare minimum for the website to exist and work, and nothing else:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Hosting:</strong> this website is served from Vercel Inc. infrastructure
                    (USA), an international transfer covered by the applicable legal framework.
                  </li>
                  <li>
                    <strong>Artificial intelligence:</strong> if you activate the AI report, the
                    public text of the analysed website — and your name, to personalise the summary —
                    is sent once to the NVIDIA (NIM) API solely to generate that text on the spot. If
                    the AI is unavailable, the report is written by a local automatic system that
                    sends nothing to third parties.
                  </li>
                  <li>
                    <strong>WhatsApp (Meta):</strong> only if you choose to write to us there; in that
                    case its own privacy policy applies.
                  </li>
                </ul>
                <p>
                  And the short list: <strong>we don't sell data, we don't hand data over for
                  advertising, there are no brokers, there is no third-party analytics</strong>.
                </p>
              </>
            ),
          },
          {
            id: "conservacion",
            titulo: "How long we keep data",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Diagnostic and calculator:</strong> the diagnostic stores the data you give with consent; the calculator only if you request the plan by email.</li>
                <li><strong>Commercial conversations:</strong> for as long as the relationship lasts and, if there are invoices, for the periods required by tax and accounting regulations.</li>
              </ul>
            ),
          },
          {
            id: "derechos",
            titulo: "Your rights",
            body: (
              <p>
                You may exercise your rights of <strong>access, rectification, erasure, objection,
                restriction and portability</strong> at any time by writing to
                webprodev.eu@gmail.com. Gerard, a private individual, will reply within one month at
                most. And if something doesn't seem right, you have the right to complain to the
                Spanish Data Protection Agency (www.aepd.es · C/ Jorge Juan 6, 28001 Madrid, Spain).
              </p>
            ),
          },
          {
            id: "automatizadas",
            titulo: "Automated decisions",
            body: (
              <p>
                The diagnostic generates an automatic report — part of which may be written with an
                AI model — for purely informative purposes. <strong>No automated decisions are made
                that produce legal effects on you</strong> or significantly affect you (art. 22 GDPR).
              </p>
            ),
          },
          {
            id: "menores",
            titulo: "Minors",
            body: (
              <p>
                The workshop's services are aimed at businesses. If you are under 14, do not use the
                tools or send us any data.
              </p>
            ),
          },
          {
            id: "cambios",
            titulo: "Changes to this policy",
            body: (
              <p>
                If this policy ever changes — for example, if analytics were added, which today does
                not exist — this document will be updated, its review date will change and, where the
                change requires it, your consent will be requested again.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
