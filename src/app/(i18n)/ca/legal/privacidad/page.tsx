import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/legal/privacidad",
  "Política de privacitat · WebProDev",
  "Quines dades tracta webprodev.eu, per a què, amb qui les comparteix i com exercir els teus drets RGPD: accés, rectificació, supressió, oposició, limitació i portabilitat.");

export default function Privacitat() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="ca"
        numero="doc. 02"
        titulo={<>La teva <em className="not-italic">privacitat</em>.</>}
        bajada="La versió curta: aquesta web recull el mínim, no et rastreja i no ven res a ningú. Aquí tens la versió llarga, tal com demana el RGPD i la LOPDGDD 3/2018."
        actualizado="4 d'agost de 2026"
        sections={[
          {
            id: "responsable",
            titulo: "Responsable del tractament",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Responsable:</strong> Gerard [Cognoms] (persona física · WebProDev) · DNI/NIF [pendent]</li>
                <li><strong>Domicili:</strong> Barcelona, Catalunya, Espanya [adreça completa pendent]</li>
                <li><strong>Contacte per a privacitat:</strong> webprodev.eu@gmail.com</li>
              </ul>
            ),
          },
          {
            id: "datos",
            titulo: "Quines dades tractem i per a què",
            body: (
              <>
                <p>Només hi ha tres camins pels quals ens pots donar dades, i els tres els inicies tu:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>El diagnòstic (test + radiografia):</strong> et demanem el teu nom, el teu
                    correu, el teu telèfon (per poder trucar-te o escriure't per WhatsApp) i l'adreça de la teva web. El nom es fa
                    servir per adreçar-nos a tu a la pantalla i per redactar els missatges que
                    <em>tu decideixes</em> enviar-nos per WhatsApp. L'adreça s'analitza en el moment.
                    <strong>Guardem les teves dades</strong> (nom, correu, telèfon, web analitzada i
                    resultats del diagnòstic) a la base de dades del taller: serveixen per enviar-te
                    l'informe i, si ho acceptes, avisos útils sobre la teva web. Pots donar-te de
                    baixa amb un clic des de qualsevol correu que rebis.
                  </li>
                  <li>
                    <strong>La calculadora de pressupostos:</strong> en demanar el teu pla per
                    correu, guardem el teu correu, les teves respostes i el pla calculat per enviar-te'l
                    i, si ho acceptes, avisos útils setmanals. Sense aquesta petició, res no surt del teu
                    dispositiu.
                  </li>
                  <li>
                    <strong>El contacte directe</strong> (correu o WhatsApp): tractem el que decideixis
                    explicar-nos per respondre't i, si hi ha encàrrec, per preparar el pressupost i
                    gestionar el projecte i la seva facturació.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "base",
            titulo: "Base jurídica",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>El teu consentiment</strong> (art. 6.1.a RGPD): en fer servir el diagnòstic coneixent aquesta política.</li>
                <li><strong>Mesures precontractuals i contracte</strong> (art. 6.1.b): quan parlem del teu projecte i si ens encarregues feina.</li>
                <li><strong>Interès legítim</strong> (art. 6.1.f): la seguretat tècnica del lloc (registres tècnics del servidor que no identifiquen persones).</li>
              </ul>
            ),
          },
          {
            id: "destinatarios",
            titulo: "Amb qui compartim dades",
            body: (
              <>
                <p>L'imprescindible perquè la web existeixi i funcioni, i res més:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Allotjament:</strong> aquesta web es serveix des d'infraestructura de Vercel Inc.
                    (EUA), transferència internacional emparada en el marc legal aplicable.
                  </li>
                  <li>
                    <strong>Intel·ligència artificial:</strong> si actives l'informe amb IA, el text
                    públic de la web analitzada — i el teu nom, per personalitzar el resum — s'envia
                    puntualment a l'API de NVIDIA (NIM) únicament per generar aquest text a l'instant.
                    Si la IA no està disponible, l'informe es redacta amb un sistema automàtic local
                    que no envia res a tercers.
                  </li>
                  <li>
                    <strong>WhatsApp (Meta):</strong> només si tu tries escriure'ns per allà; llavors
                    s'aplica la seva política de privacitat.
                  </li>
                </ul>
                <p>
                  I la llista curta: <strong>no venem dades, no cedim dades per a publicitat,
                  no hi ha brokers, no hi ha analítica de tercers</strong>.
                </p>
              </>
            ),
          },
          {
            id: "conservacion",
            titulo: "Quant de temps conservem les dades",
            body: (
              <ul className="list-disc space-y-1 pl-5">
                <li><strong>Diagnòstic i calculadora:</strong> el diagnòstic guarda les dades que has donat amb consentiment; la calculadora només si demanes el pla per correu.</li>
                <li><strong>Converses comercials:</strong> mentre duri la relació i, si hi ha factures, els terminis que exigeix la normativa fiscal i comptable.</li>
              </ul>
            ),
          },
          {
            id: "derechos",
            titulo: "Els teus drets",
            body: (
              <p>
                Pots exercir en qualsevol moment els teus drets d'<strong>accés, rectificació,
                supressió, oposició, limitació i portabilitat</strong> escrivint a
                webprodev.eu@gmail.com. Et contestarà en Gerard, persona física, en un termini màxim
                d'un mes. I si alguna cosa no et sembla bé, tens dret a reclamar davant l'Agència
                Espanyola de Protecció de Dades (www.aepd.es · C/ Jorge Juan 6, 28001 Madrid).
              </p>
            ),
          },
          {
            id: "automatizadas",
            titulo: "Decisions automatitzades",
            body: (
              <p>
                El diagnòstic genera un informe automàtic — part del qual es pot redactar amb un
                model d'IA — amb finalitat exclusivament informativa. <strong>No es prenen decisions
                automatitzades que produeixin efectes jurídics sobre tu</strong> ni que t'afectin
                significativament (art. 22 RGPD).
              </p>
            ),
          },
          {
            id: "menores",
            titulo: "Menors",
            body: (
              <p>
                Els serveis del taller van dirigits a negocis. Si ets menor de 14 anys, no facis
                servir les eines ni ens enviïs dades.
              </p>
            ),
          },
          {
            id: "cambios",
            titulo: "Canvis en aquesta política",
            body: (
              <p>
                Si algun dia aquesta política canvia — per exemple, si s'hi afegís analítica, cosa que
                avui no existeix — s'actualitzarà aquest document, canviarà la seva data de revisió i,
                si el canvi ho requereix, es demanarà el teu consentiment de nou.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
