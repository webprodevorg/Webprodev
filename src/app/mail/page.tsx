import type { Metadata } from "next";
import MailApp from "@/components/MailApp";

/* Buzón privado — no indexado. Fuera de los grupos de idioma a propósito. */
export const metadata: Metadata = {
  title: "Correo — WebProDev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MailApp />;
}
