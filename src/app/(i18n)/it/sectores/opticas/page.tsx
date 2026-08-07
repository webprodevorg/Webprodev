import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/sectores/opticas",
  "Web design per ottiche — fatti trovare e fai entrare gente in negozio · WebProDev",
  "Siti su misura per ottiche in Catalogna: SEO locale per farti trovare nella tua città, assistente che risponde 24/7 in quattro lingue e campagna illustrata con IA. Un caso reale pubblicato, con risultati misurati e verificabili. Pagamento a traguardi.");

export default function Page() {
  return <OpticasPage lang="it" />;
}
