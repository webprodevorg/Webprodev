import type { Metadata } from "next";
import Nav from "@/components/Nav";
import LegalDoc from "@/components/LegalDoc";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/legal/aviso-legal",
  "Avís legal · WebProDev",
  "Informació del titular, condicions d'ús i propietat intel·lectual de webprodev.eu, d'acord amb l'article 10 de la LSSI-CE.");

export default function AvisLegal() {
  return (
    <>
      <Nav base="/" />
      <LegalDoc
        lang="ca"
        numero="doc. 01"
        titulo={<>Avís <em className="not-italic">legal</em>.</>}
        bajada="Qui hi ha darrere d'aquesta web, què hi pots esperar i sota quines regles juga. Escrit en català clar, perquè la lletra petita també és disseny."
        actualizado="8 d'agost de 2026"
        sections={[
          {
            id: "titular",
            titulo: "Qui hi ha darrere",
            body: (
              <>
                <p>
                  En compliment de l'article 10 de la Llei 34/2002 de Serveis de la Societat de la
                  Informació i del Comerç Electrònic (LSSI-CE), aquestes són les dades del titular:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li><strong>Titular:</strong> Gerard Morales — persona física. WebProDev és el
                  nom del taller, no una societat.</li>
                  <li><strong>DNI/NIF:</strong> 26062474R</li>
                  <li><strong>Domicili:</strong> Cardedeu (08440), Barcelona, Catalunya, Espanya.
                  Taller sense botiga física oberta al públic: l'adreça exacta no es publica per privacitat.</li>
                  <li><strong>Contacte:</strong> webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52</li>
                  <li><strong>Activitat:</strong> disseny i desenvolupament web, manteniment i solucions
                  d'intel·ligència artificial per a autònoms i pimes.</li>
                </ul>
              </>
            ),
          },
          {
            id: "objeto",
            titulo: "Què és aquesta web",
            body: (
              <p>
                webprodev.eu presenta els serveis i preus públics del taller, casos de clients
                reals i eines gratuïtes (el diagnòstic de la teva web i la calculadora de
                pressupost). Navegar-hi és lliure i no demana registre. Les eines ofereixen
                estimacions informatives; el pressupost tancat es confirma sempre per escrit
                abans de començar qualsevol treball.
              </p>
            ),
          },
          {
            id: "uso",
            titulo: "Condicions d'ús",
            body: (
              <>
                <p>
                  En fer servir aquesta web acceptes fer-ho de forma lícita i de bona fe. En concret,
                  et compromets a no:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Fer servir les eines per analitzar webs de tercers sense autorització del seu titular.</li>
                  <li>Intentar danyar, sobrecarregar o accedir sense permís als sistemes del lloc.</li>
                  <li>Reutilitzar-ne els continguts amb finalitats comercials sense consentiment exprés.</li>
                </ul>
                <p>
                  Les eines automatitzades només consulten informació pública de l'adreça
                  que hi introdueixes tu mateix (capçaleres, metadades visibles, registres DNS i
                  presència pública als cercadors). No fan intrusions ni proves ofensives de seguretat.
                </p>
              </>
            ),
          },
          {
            id: "propiedad",
            titulo: "Propietat intel·lectual i industrial",
            body: (
              <>
                <p>
                  Els textos, el disseny, el codi, les animacions i els elements visuals d'aquesta
                  web són obra de WebProDev i estan protegits. Els casos d'estudi es publiquen amb
                  autorització dels clients esmentats; les captures de les seves webs i les seves
                  marques pertanyen als seus respectius titulars.
                </p>
                <p>
                  Si hi veus alguna cosa teva que preferiries que no hi aparegués, escriu-nos i es retira:
                  tracte d'artesà també aquí.
                </p>
              </>
            ),
          },
          {
            id: "responsabilidad",
            titulo: "Responsabilitat",
            body: (
              <>
                <p>
                  Treballem perquè la informació sigui exacta — els preus publicats són els
                  reals i les mètriques dels casos provenen de mesuraments documentats —, però els
                  informes automàtics del diagnòstic són mesuraments puntuals amb finalitat
                  orientativa i poden variar amb el temps o la xarxa. No constitueixen
                  assessorament professional vinculant.
                </p>
                <p>
                  No ens fem responsables d'interrupcions tècniques alienes (caigudes de l'allotjament,
                  operadors o proveïdors externs) ni de l'ús que tercers facin de la informació
                  aquí publicada.
                </p>
              </>
            ),
          },
          {
            id: "enlaces",
            titulo: "Enllaços a tercers",
            body: (
              <p>
                Aquesta web enllaça a serveis externs que tu decides obrir (WhatsApp, webs de
                clients als casos d'estudi). En sortir de webprodev.eu, s'apliquen les seves
                pròpies polítiques.
              </p>
            ),
          },
          {
            id: "ley",
            titulo: "Llei aplicable",
            body: (
              <p>
                Aquest avís es regeix per la legislació espanyola. Per a qualsevol controvèrsia seran
                competents els tribunals que corresponguin d'acord amb la normativa vigent — si
                hi actues com a consumidor, els del teu domicili.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
