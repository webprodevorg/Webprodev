import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/legal/cookies",
  "Cookie policy · WebProDev",
  "webprodev.eu uses no tracking cookies, no analytics and no advertising. Only technical local storage that never leaves your browser. Here is the full detail.");

export default function Cookies() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="en"
        numero="doc. 03"
        titulo={<>No <em className="not-italic">cookies</em>.</>}
        bajada="Yes, you read that right: this website doesn't use cookies. This page exists to tell you what we use instead — very little — and why the law doesn't even require asking your permission for it."
        actualizado="4 August 2026"
        sections={[
          {
            id: "marco",
            titulo: "What the rules say",
            body: (
              <p>
                Article 22.2 of the Spanish LSSI and the AEPD's cookie guidance require informing you
                and — with exceptions — asking your consent before installing cookies. The key
                exception: storage of a <strong>technical and necessary</strong> nature, so the web
                works or to remember preferences you activated yourself, requires no consent, only
                information. Which is exactly what you're reading.
              </p>
            ),
          },
          {
            id: "corta",
            titulo: "The short answer",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Tracking cookies:</strong> no.</li>
                <li><strong>Analytics</strong> (Google Analytics, Matomo, Meta Pixel…): no.</li>
                <li><strong>Advertising or remarketing:</strong> no.</li>
                <li><strong>Social buttons or widgets that track you:</strong> no. The WhatsApp links are just that, links: they load nothing from Meta until you click.</li>
                <li><strong>Fonts, images and videos:</strong> served from this very server, with no calls to third parties.</li>
              </ul>
            ),
          },
          {
            id: "tecnico",
            titulo: "The only thing we store: technical local storage",
            body: (
              <>
                <p>
                  Your browser keeps a couple of technical notes so it doesn't pester you. They live
                  on your device (localStorage/sessionStorage), <strong>never travel to any
                  server</strong> and expire on their own or when you delete them:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-ink/24 font-mono text-[12.5px] uppercase tracking-[0.14em] text-ochre">
                        <th className="py-2 pr-4 font-normal">name</th>
                        <th className="py-2 pr-4 font-normal">where</th>
                        <th className="py-2 pr-4 font-normal">what for</th>
                        <th className="py-2 font-normal">duration</th>
                      </tr>
                    </thead>
                    <tbody className="text-ink/80">
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_cookies_v1</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">remembers you've already read the cookie notice and doesn't repeat it</td>
                        <td className="py-2">until you delete it</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_intro</td>
                        <td className="py-2 pr-4">session</td>
                        <td className="py-2 pr-4">avoids replaying the entry animation (and its little squares) every time you come back to the home</td>
                        <td className="py-2">until you close the tab</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_theme</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">remembers whether you chose light or dark theme</td>
                        <td className="py-2">until you delete it</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono">animation marks</td>
                        <td className="py-2 pr-4">memory</td>
                        <td className="py-2 pr-4">card deployments only animate the first time you see them, so they don't get tiresome</td>
                        <td className="py-2">die on reload</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  None of these items identifies you as a person or allows following you across
                  other websites.
                </p>
              </>
            ),
          },
          {
            id: "borrar",
            titulo: "How to delete everything",
            body: (
              <p>
                In your browser settings you can clear webprodev.eu's storage in two clicks: in
                Chrome, Firefox and Safari you'll find the option under "Privacy and security → Site
                data" (or by pressing the padlock in the address bar). When you do, you'll simply see
                the notice once more. No consequences: the website works just as fully.
              </p>
            ),
          },
          {
            id: "futuro",
            titulo: "If this ever changes",
            body: (
              <p>
                The workshop's commitment is that this website stays tracking-free. If any non-exempt
                cookie were ever added in the future, your prior consent would be requested with a
                specific notice and this page would be updated with the detail. A craftsman's word,
                and in writing too.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
