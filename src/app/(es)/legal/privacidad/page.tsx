import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Política de privacidad · WebProDev",
  description:
    "Qué datos trata webprodev.eu, para qué, con quién los comparte y cómo ejercer tus derechos RGPD: acceso, rectificación, supresión, oposición, limitación y portabilidad.",
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  alternates: { canonical: "/legal/privacidad" },
};

export default function Privacidad() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        numero="doc. 02"
        titulo={<>Tu <em className="not-italic">privacidad</em>.</>}
        bajada="La versión corta: esta web recoge lo mínimo, no te rastrea y no vende nada a nadie. Aquí está la versión larga, tal y como pide el RGPD y la LOPDGDD 3/2018."
        actualizado="4 de agosto de 2026"
        sections={[
          {
            id: "responsable",
            titulo: "Responsable del tratamiento",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  <strong>Responsable:</strong> Gerard Morales, persona física. «WebProDev» es el nombre
                  comercial del taller, no una sociedad: quien responde es una persona, con su NIF, y así
                  figura también en el aviso legal.
                </li>
                <li>
                  <strong>NIF:</strong> 26062474R (el mismo que publicamos en el aviso legal, para que las
                  dos páginas digan exactamente lo mismo).
                </li>
                <li>
                  <strong>Domicilio:</strong> Cardedeu (08440), Barcelona, Catalunya, España. El portal
                  concreto no se publica aquí por minimización: te lo damos en el contrato, en la factura y
                  cuando lo pidas — y en el aviso legal consta la localidad y el código postal.
                </li>
                <li><strong>Contacto para privacidad:</strong> gerard@webprodev.eu</li>
              </ul>
            ),
          },
          {
            id: "datos",
            titulo: "Qué datos tratamos y para qué",
            body: (
              <>
                <p>Solo hay tres caminos por los que puedes darnos datos, y los tres los inicias tú:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>El diagnóstico (test + radiografía):</strong> te pedimos tu nombre, tu email,
                    tu teléfono (para poder llamarte o escribirte por WhatsApp) y la dirección de tu web. El nombre se usa para
                    dirigirnos a ti en pantalla y para redactar los mensajes que <em>tú decides</em>
                    enviarnos por WhatsApp. La dirección se analiza en el momento. <strong>Guardamos
                    tus datos</strong> (nombre, email, teléfono, web analizada y resultados del
                    diagnóstico) en la base de datos del taller: sirven para enviarte el informe y,
                    si lo aceptas, avisos útiles sobre tu web. Puedes darte de baja en un clic desde
                    cualquier correo que recibas.
                  </li>
                  <li>
                    <strong>La calculadora de presupuestos:</strong> al pedir tu plan por correo,
                    guardamos tu correo, tus respuestas y el plan calculado para enviártelo y, si lo
                    aceptas, avisos útiles semanales. Sin ese pedido, nada sale de tu dispositivo.
                  </li>
                  <li>
                    <strong>El contacto directo</strong> (correo o WhatsApp): tratamos lo que decidas
                    contarnos para responderte y, si hay encargo, para preparar el presupuesto y
                    gestionar el proyecto y su facturación.
                  </li>
                </ul>
                <p className="mt-4">
                  <strong>Comunicaciones por correo:</strong> si haces el diagnóstico y dejas tu
                  email, podemos enviarte —como mucho una vez por semana— un mensaje personalizado
                  sobre tu web y tu sector (clínicas dentales y negocios locales), redactado con los
                  datos de TU diagnóstico. Nunca compraremos ni alquilaremos tu dirección, y cada
                  correo lleva un enlace de baja inmediata. Sin permiso, no hay correos.
                </p>
              </>
            ),
          },
          {
            id: "base",
            titulo: "Base jurídica",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Tu consentimiento</strong> (art. 6.1.a RGPD): al usar el diagnóstico conociendo esta política.</li>
                <li><strong>Medidas precontractuales y contrato</strong> (art. 6.1.b): cuando hablamos de tu proyecto y si nos encargas trabajo.</li>
                <li><strong>Interés legítimo</strong> (art. 6.1.f): la seguridad técnica del sitio (registros técnicos del servidor que no identifican personas).</li>
              </ul>
            ),
          },
          {
            id: "destinatarios",
            titulo: "Con quién compartimos datos",
            body: (
              <>
                <p>Lo imprescindible para que la web exista y funcione, y nada más:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Alojamiento:</strong> esta web se sirve desde infraestructura de Vercel Inc.
                    (EE. UU.), transferencia internacional amparada en el marco legal aplicable.
                  </li>
                  <li>
                    <strong>Inteligencia artificial:</strong> si activas el informe con IA, el texto
                    público de la web analizada — y tu nombre, para personalizar el resumen — se
                    envía puntualmente a la API de NVIDIA (NIM) únicamente para generar ese texto al
                    momento. Si la IA no está disponible, el informe se redacta con un sistema
                    automático local que no envía nada a terceros.
                  </li>
                  <li>
                    <strong>WhatsApp (Meta):</strong> solo si tú eliges escribirnos por ahí; entonces
                    aplica su política de privacidad.
                  </li>
                </ul>
                <p>
                  Y la lista corta: <strong>no vendemos datos, no cedemos datos para publicidad,
                  no hay brokers, no hay analítica de terceros</strong>.
                </p>
              </>
            ),
          },
          {
            id: "conservacion",
            titulo: "Cuánto tiempo conservamos los datos",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Diagnóstico y calculadora:</strong> nada se conserva; se procesa en memoria durante tu visita.</li>
                <li><strong>Conversaciones comerciales:</strong> mientras dure la relación y, si hay facturas, los plazos que exige la normativa fiscal y contable.</li>
              </ul>
            ),
          },
          {
            id: "derechos",
            titulo: "Tus derechos",
            body: (
              <p>
                Puedes ejercer en cualquier momento tus derechos de <strong>acceso, rectificación,
                supresión, oposición, limitación y portabilidad</strong> escribiendo a
                gerard@webprodev.eu. Te contestará Gerard, persona física, en un plazo máximo de
                un mes. Y si algo no te parece bien, tienes derecho a reclamar ante la Agencia
                Española de Protección de Datos (www.aepd.es · C/ Jorge Juan 6, 28001 Madrid).
              </p>
            ),
          },
          {
            id: "automatizadas",
            titulo: "Decisiones automatizadas",
            body: (
              <p>
                El diagnóstico genera un informe automático — parte de él puede redactarse con un
                modelo de IA — con fines exclusivamente informativos. <strong>No se toman decisiones
                automatizadas que produzcan efectos jurídicos sobre ti</strong> ni que te afecten
                significativamente (art. 22 RGPD).
              </p>
            ),
          },
          {
            id: "menores",
            titulo: "Menores",
            body: (
              <p>
                Los servicios del taller van dirigidos a negocios. Si eres menor de 14 años, no uses
                las herramientas ni nos envíes datos.
              </p>
            ),
          },
          {
            id: "cambios",
            titulo: "Cambios en esta política",
            body: (
              <p>
                Si alguna vez esta política cambia — por ejemplo, si se añadiera analítica, cosa que
                hoy no existe — se actualizará este documento, cambiará su fecha de revisión y, si el
                cambio lo requiere, se pedirá tu consentimiento de nuevo.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
