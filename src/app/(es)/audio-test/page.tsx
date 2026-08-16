import type { Metadata } from "next";
import AudioTest from "@/components/AudioTest";

export const metadata: Metadata = {
  title: "Prueba técnica de audio — WebProDev",
  robots: { index: false, follow: false },
};

export default function AudioTestPage() {
  return <AudioTest />;
}
