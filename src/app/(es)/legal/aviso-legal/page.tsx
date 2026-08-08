import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Aviso legal · WebProDev",
  description:
    "Información del titular, condiciones de uso y propiedad intelectual de webprodev.eu, conforme al artículo 10 de la LSSI-CE.",
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  alternates: { canonical: "/legal/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        numero="doc. 01"
        titulo={<>Aviso <em className="not-italic">legal</em>.</>}
        bajada="Quién está detrás de esta web, qué puedes esperar de ella y bajo qué reglas juega. Escrito en castellano claro, porque la letra pequeña también es diseño."
        actualizado="8 de agosto de 2026"
        sections={[
          {
            id: "titular",
            titulo: "Quién está detrás",
            body: (
              <>
                <p>
                  En cumplimiento del artículo 10 de la Ley 34/2002 de Servicios de la Sociedad de la
                  Información y del Comercio Electrónico (LSSI-CE), estos son los datos del titular:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li><strong>Titular:</strong> Gerard Morales — persona física. WebProDev es el
                  nombre del taller, no una sociedad.</li>
                  <li><strong>DNI/NIF:</strong> 26062474R</li>
                  <li><strong>Domicilio:</strong> Cardedeu (08440), Barcelona, Catalunya, España.
                  Taller sin tienda física al público: la dirección exacta no se publica por privacidad.</li>
                  <li><strong>Contacto:</strong> webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52</li>
                  <li><strong>Actividad:</strong> diseño y desarrollo web, mantenimiento y soluciones de
                  inteligencia artificial para autónomos y pymes.</li>
                </ul>
              </>
            ),
          },
          {
            id: "objeto",
            titulo: "Qué es esta web",
            body: (
              <p>
                webprodev.eu presenta los servicios y precios públicos del taller, casos de clientes
                reales y herramientas gratuitas (el diagnóstico de tu web y la calculadora de
                presupuesto). Navegar por ella es libre y no exige registro. Las herramientas ofrecen
                estimaciones informativas; el presupuesto cerrado se confirma siempre por escrito
                antes de empezar cualquier trabajo.
              </p>
            ),
          },
          {
            id: "uso",
            titulo: "Condiciones de uso",
            body: (
              <>
                <p>
                  Al usar esta web aceptas hacerlo de forma lícita y de buena fe. En concreto, te
                  comprometes a no:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Utilizar las herramientas para analizar webs de terceros sin autorización de su titular.</li>
                  <li>Intentar dañar, sobrecargar o acceder sin permiso a los sistemas del sitio.</li>
                  <li>Reutilizar los contenidos con fines comerciales sin consentimiento expreso.</li>
                </ul>
                <p>
                  Las herramientas automatizadas solo consultan información pública de la dirección
                  que tú mismo introduces (cabeceras, metadatos visibles, registros DNS y presencia
                  pública en buscadores). No realizan intrusiones ni pruebas ofensivas de seguridad.
                </p>
              </>
            ),
          },
          {
            id: "propiedad",
            titulo: "Propiedad intelectual e industrial",
            body: (
              <>
                <p>
                  Los textos, el diseño, el código, las animaciones y los elementos visuales de esta
                  web son obra de WebProDev y están protegidos. Los casos de estudio se publican con
                  autorización de los clientes mencionados; las capturas de sus webs y sus marcas
                  pertenecen a sus respectivos titulares.
                </p>
                <p>
                  Si ves algo tuyo que preferirías que no apareciera, escríbenos y se retira: trato
                  de artesano también aquí.
                </p>
              </>
            ),
          },
          {
            id: "responsabilidad",
            titulo: "Responsabilidad",
            body: (
              <>
                <p>
                  Trabajamos para que la información sea exacta — los precios publicados son los
                  reales y las métricas de los casos proceden de mediciones documentadas —, pero los
                  informes automáticos del diagnóstico son mediciones puntuales con fines
                  orientativos y pueden variar con el tiempo o la red. No constituyen asesoramiento
                  profesional vinculante.
                </p>
                <p>
                  No nos hacemos responsables de interrupciones técnicas ajenas (caídas del hosting,
                  operadores o proveedores externos) ni del uso que terceros hagan de la información
                  aquí publicada.
                </p>
              </>
            ),
          },
          {
            id: "enlaces",
            titulo: "Enlaces a terceros",
            body: (
              <p>
                Esta web enlaza a servicios externos que tú decides abrir (WhatsApp, webs de
                clientes en los casos de estudio). Al salir de webprodev.eu, sus propias políticas
                son las que aplican.
              </p>
            ),
          },
          {
            id: "ley",
            titulo: "Ley aplicable",
            body: (
              <p>
                Este aviso se rige por la legislación española. Para cualquier controversia serán
                competentes los tribunales que correspondan conforme a la normativa vigente — si
                actúas como consumidor, los de tu domicilio.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
