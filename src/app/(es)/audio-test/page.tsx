import type { Metadata } from "next";
import AudioTest from "@/components/AudioTest";

export const metadata: Metadata = {
  title: "Prueba técnica de audio — WebProDev",
  robots: { index: false, follow: false },
};

// v3.94.9: nunca cachear — el HTML siempre fresco (el navegador se quedaba
// con la versión vieja por la caché de la CDN)
export const dynamic = "force-dynamic";

export default function AudioTestPage() {
  return <AudioTest />;
}
