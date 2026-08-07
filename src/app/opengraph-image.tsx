import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

/* OG estática del taller (home + fallback): tipografía de marca sobre papel. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "WebProDev — Estudio web independiente · Barcelona, para toda Catalunya";

export default async function OgImage() {
  const root = process.cwd();
  const [sg, iserif] = await Promise.all([
    readFile(join(root, "public/fonts/SpaceGrotesk-Bold.ttf")),
    readFile(join(root, "public/fonts/InstrumentSerif-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#FAF9F6",
          color: "#16130E",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Space Grotesk", fontSize: 34, letterSpacing: "-0.02em" }}>
            WebProDev®
          </span>
          <span style={{ fontFamily: "Space Grotesk", fontSize: 20, color: "#8A8272" }}>
            Barcelona, ES — 41.38°N, 2.17°E
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontFamily: "Space Grotesk", fontSize: 64, letterSpacing: "-0.03em" }}>
            Diseño de estudio grande,
          </span>
          <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 76, lineHeight: 1 }}>
            trato de artesano.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(22,19,14,0.15)",
            paddingTop: 24,
            fontFamily: "Space Grotesk",
            fontSize: 19,
            color: "#8A8272",
          }}
        >
          <span>Webs hechas a mano e IA aplicada — sin plantillas, sin humo</span>
          <span>webprodev.eu</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: sg, weight: 700, style: "normal" },
        { name: "Instrument Serif", data: iserif, weight: 400, style: "italic" },
      ],
    }
  );
}
