import type { Metadata } from "next";
import { FONT_VARS, JS_INIT } from "@/lib/root-shared";
import "../globals.css";

/* Layout propio de /mail (fuera de los grupos de idioma): sin banner de
   cookies, sin JSON-LD, sin analítica — herramienta privada del taller. */
export const metadata: Metadata = {
  title: "Correo — WebProDev",
  robots: { index: false, follow: false },
};

export default function MailLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={FONT_VARS} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
