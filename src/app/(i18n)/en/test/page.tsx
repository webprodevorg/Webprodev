import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/test",
  "The test — does your website bring you customers or drive them away? · WebProDev",
  "Free website diagnostic for businesses in Barcelona and Catalonia: a test adapted to your sector + a measured X-ray of your site (Google speed, SEO, GEO for ChatGPT, customer leaks and public security). No sign-up, nothing stored, results in minutes.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Test />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
