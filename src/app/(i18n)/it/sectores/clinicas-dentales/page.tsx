import type { Metadata } from "next";
import ClinicasDentalesPage from "@/components/ClinicasDentalesPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/sectores/clinicas-dentales",
  "Diseño web para clínicas dentales · WebProDev",
  "Webs a medida para clínicas dentales: citas online, asistente con IA 24/7 y SEO local por ciudad en Catalunya.");

export default function Page() {
  return <ClinicasDentalesPage lang="it" />;
}
