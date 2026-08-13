import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Política de cookies · WebProDev",
  description:
    "webprodev.eu no usa cookies de seguimiento, analítica ni publicidad. Solo almacenamiento local técnico que no sale de tu navegador. Aquí tienes el detalle completo.",
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  alternates: { canonical: "/legal/cookies" },
};

export default function Cookies() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        numero="doc. 03"
        titulo={<>Sin <em className="not-italic">cookies</em>.</>}
        bajada="Sí, has leído bien: esta web no usa cookies. Esta página existe para contarte qué usamos en su lugar — muy poco — y por qué la ley ni siquiera obliga a pedirte permiso por ello."
        actualizado="4 de agosto de 2026"
        sections={[
          {
            id: "marco",
            titulo: "Qué dice la norma",
            body: (
              <p>
                El artículo 22.2 de la LSSI y la guía de la AEPD sobre cookies exigen informarte y —
                salvo excepciones — pedir tu consentimiento antes de instalar cookies. La excepción
                clave: el almacenamiento de carácter <strong>técnico y necesario</strong> para que la
                web funcione o para recordar preferencias que tú mismo has activado no requiere
                consentimiento, solo información. Que es exactamente lo que estás leyendo.
              </p>
            ),
          },
          {
            id: "corta",
            titulo: "La respuesta corta",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Cookies de seguimiento:</strong> no.</li>
                <li><strong>Analítica</strong> (Google Analytics, Matomo, Meta Pixel…): no.</li>
                <li><strong>Publicidad o remarketing:</strong> no.</li>
                <li><strong>Botones o widgets de redes sociales que te rastrean:</strong> no. Los enlaces a WhatsApp son eso, enlaces: no cargan nada de Meta hasta que tú haces clic.</li>
                <li><strong>Fuentes, imágenes y vídeos:</strong> se sirven desde este mismo servidor, sin llamadas a terceros.</li>
              </ul>
            ),
          },
          {
            id: "tecnico",
            titulo: "Lo único que guardamos: almacenamiento local técnico",
            body: (
              <>
                <p>
                  Tu navegador guarda un par de notas técnicas para no marearte. Viven en tu
                  dispositivo (localStorage/sessionStorage), <strong>nunca viajan a ningún
                  servidor</strong> y caducan solas o cuando tú las borras:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-ink/24 font-mono text-[12.5px] uppercase tracking-[0.14em] text-ochre">
                        <th className="py-2 pr-4 font-normal">nombre</th>
                        <th className="py-2 pr-4 font-normal">dónde</th>
                        <th className="py-2 pr-4 font-normal">para qué</th>
                        <th className="py-2 font-normal">duración</th>
                      </tr>
                    </thead>
                    <tbody className="text-ink/88">
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_cookies_v1</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">recuerda que ya leíste el aviso de cookies y no te lo repite</td>
                        <td className="py-2">hasta que la borres</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_intro</td>
                        <td className="py-2 pr-4">sesión</td>
                        <td className="py-2 pr-4">evita repetir la animación de entrada (y sus cuadritos) cada vez que vuelves a la home</td>
                        <td className="py-2">hasta cerrar la pestaña</td>
                      </tr>
                      <tr className="border-b border-ink/14">
                        <td className="py-2 pr-4 font-mono">wpd_theme</td>
                        <td className="py-2 pr-4">local</td>
                        <td className="py-2 pr-4">recuerda si elegiste tema claro u oscuro</td>
                        <td className="py-2">hasta que la borres</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-4 font-mono">marcas de animación</td>
                        <td className="py-2 pr-4">memoria</td>
                        <td className="py-2 pr-4">los despliegues de tarjetas solo se animan la primera vez que los ves, para no cansar</td>
                        <td className="py-2">mueren al recargar</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Ninguno de estos elementos te identifica como persona ni permite seguirte por
                  otras webs.
                </p>
              </>
            ),
          },
          {
            id: "borrar",
            titulo: "Cómo borrarlo todo",
            body: (
              <p>
                En la configuración de tu navegador puedes limpiar el almacenamiento de
                webprodev.eu en dos clics: en Chrome, Firefox y Safari encontrarás la opción en
                «Privacidad y seguridad → Datos de sitios» (o pulsando el candado de la barra de
                direcciones). Al hacerlo, simplemente volverás a ver el aviso una vez más. Sin
                consecuencias: la web funciona igual de completa.
              </p>
            ),
          },
          {
            id: "futuro",
            titulo: "Si algún día esto cambia",
            body: (
              <p>
                El compromiso del taller es que esta web siga libre de seguimiento. Si en el futuro
                se añadiera cualquier cookie no exenta, se pediría tu consentimiento previo con un
                aviso específico y esta página se actualizaría con el detalle. Palabra de artesano,
                y además por escrito.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
