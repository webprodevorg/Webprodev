"use client";
/* Velocidad — v3.72 (Gerard): la primera impresión, la inseguridad de
   cualquier web, justo después del hero. Sistema de copy del taller:
   inseguridad → solución → autoridad → artesanal → honestidad.
   Sin gurús, sin humo: se mide, no se promete. */
import { Reveal, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, pick6, type Tup6 } from "@/lib/i18n";

const PASOS = [
  {
    n: "01",
    t: ["El cliente espera", "El client espera", "The customer waits", "Il cliente aspetta", "Der Kunde wartet", "Le client attend"],
    pasa: ["Tu web tarda más de 3 segundos en cargar.", "El teu web triga més de 3 segons a carregar.", "Your website takes more than 3 seconds to load.", "Il tuo sito impiega più di 3 secondi a caricare.", "Deine Website braucht mehr als 3 Sekunden zum Laden.", "Ton site met plus de 3 secondes à charger."],
    cuesta: ["Quien espera no espera: se va a la web del siguiente, y ese siguiente no eres tú. Cada segundo de carga es un cliente que no llama.", "Qui espera no espera: se'n va al web del següent, i aquest següent no ets tu. Cada segon de càrrega és un client que no truca.", "People who wait don't wait: they go to the next website, and that next one isn't you. Every second of load time is a customer who never calls.", "Chi aspetta non aspetta: va sul sito successivo, e quel successivo non sei tu. Ogni secondo di caricamento è un cliente che non chiama.", "Wer wartet, wartet nicht: Er geht zur nächsten Website — und der Nächste bist nicht du. Jede Ladesekunde ist ein Kunde, der nicht anruft.", "Qui attend n'attend pas : il va sur le site suivant, et ce suivant, ce n'est pas toi. Chaque seconde de chargement est un client qui n'appelle pas."],
  },
  {
    n: "02",
    t: ["En tu ordenador va fina", "Al teu ordinador va fina", "It's fine on your computer", "Sul tuo computer va bene", "Auf deinem Rechner läuft sie fein", "Sur ton ordinateur, ça va"],
    pasa: ["La miras desde tu despacho, con fibra.", "La mires des del teu despatx, amb fibra.", "You look at it from your desk, on fibre.", "La guardi dal tuo ufficio, in fibra.", "Du schaust sie vom Büro aus an, mit Glasfaser.", "Tu la regardes depuis ton bureau, en fibre."],
    cuesta: ["Tu cliente la abre con el móvil y datos, en la calle o en la sala de espera: si ahí se cae, esa visita no llega a tu puerta.", "El teu client l'obre amb el mòbil i dades, al carrer o a la sala d'espera: si allà cau, aquesta visita no arriba a la teva porta.", "Your customer opens it on their phone with mobile data, out in the street or in the waiting room: if it falls apart there, that visit never reaches your door.", "Il tuo cliente la apre col telefono e i dati, in strada o in sala d'attesa: se lì crolla, quella visita non arriva alla tua porta.", "Dein Kunde öffnet sie am Handy mit mobilen Daten, auf der Straße oder im Wartezimmer: Wenn sie dort auseinanderfällt, kommt dieser Besuch nie zu deiner Tür.", "Ton client l'ouvre au téléphone, en 4G, dans la rue ou en salle d'attente : si ça casse là, cette visite n'arrive jamais à ta porte."],
  },
  {
    n: "03",
    t: ["Google también lo mide", "Google també ho mesura", "Google measures it too", "Anche Google lo misura", "Auch Google misst das", "Google le mesure aussi"],
    pasa: ["Tiene una herramienta pública que puntúa tu web.", "Té una eina pública que puntua la teva web.", "It has a public tool that scores your website.", "Ha uno strumento pubblico che valuta il tuo sito.", "Es hat ein öffentliches Tool, das deine Website bewertet.", "Il a un outil public qui note ton site."],
    cuesta: ["Google puntúa tu web y las lentas salen más abajo en los resultados. Quien busca clica arriba: si no apareces, para el cliente no existes.", "Google puntua el teu web i els lents surten més avall als resultats. Qui busca clica a dalt: si no hi apareixes, per al client no existeixes.", "Google scores your website and slow ones rank lower. People click the top results: if you're not there, you don't exist to the customer.", "Google valuta il tuo sito e i lenti finiscono più in basso nei risultati. Chi cerca clicca in alto: se non ci sei, per il cliente non esisti.", "Google bewertet deine Website und langsame landen weiter unten. Wer sucht, klickt oben: Bist du nicht da, existierst du für den Kunden nicht.", "Google note ton site et les lents descendent dans les résultats. Celui qui cherche clique en haut : si tu n'y es pas, tu n'existes pas pour le client."],
  },
] as const;

export default function Velocidad() {
  const lang = useLang();
  return (
    <section id="velocidad" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.00 — La primera impresión", "n.00 — La primera impressió", "n.00 — The first impression", "n.00 — La prima impressione", "n.00 — Der erste Eindruck", "n.00 — La première impression")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang,
          "la inseguridad de cualquier web — y lo que te cuesta",
          "la inseguretat de qualsevol web — i el que et costa",
          "the insecurity of any website — and what it costs you",
          "l'insicurezza di qualsiasi sito — e quanto ti costa",
          "die Unsicherheit jeder Website — und was sie dich kostet",
          "l'insécurité de tout site — et ce que ça te coûte")}</span>
      </div>

      <h2 className="font-sans font-medium text-h2">
        <WordReveal as="span" text={tr(lang, "La velocidad importa.", "La velocitat importa.", "Speed matters.", "La velocità conta.", "Geschwindigkeit zählt.", "La vitesse compte.")} className="block" />
        <em className="font-serif italic">
          <WordReveal as="span" text={tr(lang, "Más de lo que parece.", "Més del que sembla.", "More than it seems.", "Più di quanto sembri.", "Mehr, als es scheint.", "Plus qu'il n'y paraît.")} delay={0.18} />
        </em>
      </h2>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Si tu web no carga en menos de 3 segundos, tu posible cliente ya está mirando la web de al lado. No es una opinión: es lo que miden los datos. Y la mayoría de webs de negocio local suspenden esa prueba en el móvil, con datos — que es donde están tus clientes.",
              "Si el teu web no carrega en menys de 3 segons, el teu possible client ja està mirant el web del costat. No és una opinió: és el que mesuren les dades. I la majoria de webs de negoci local suspenen aquesta prova al mòbil, amb dades — que és on són els teus clients.",
              "If your website doesn't load in under 3 seconds, your would-be customer is already looking at the site next door. That's not an opinion: it's what the data says. And most local-business websites fail that test on mobile data — which is where your customers are.",
              "Se il tuo sito non carica in meno di 3 secondi, il tuo potenziale cliente sta già guardando il sito accanto. Non è un'opinione: è quello che dicono i dati. E la maggior parte dei siti di attività locali boccia quel test sul telefono, con i dati — che è dove sono i tuoi clienti.",
              "Lädt deine Website nicht in unter 3 Sekunden, schaut dein möglicher Kunde schon auf die Website nebenan. Das ist keine Meinung: Das sagen die Daten. Und die meisten Websites lokaler Betriebe fallen bei diesem Test auf dem Handy durch — mit mobilen Daten, wo deine Kunden sind.",
              "Si ton site ne charge pas en moins de 3 secondes, ton client potentiel regarde déjà le site d'à côté. Ce n'est pas une opinion : c'est ce que disent les données. Et la plupart des sites de commerces locaux ratent ce test sur mobile, en 4G — là où sont tes clients.")}
          </p>
        </Reveal>

        <div className="space-y-8">
          {PASOS.map((p, i) => (
            <Reveal key={p.n}>
              <div className="grid grid-cols-12 gap-x-4 border-b border-ink/12 pb-6">
                <span className="lbl col-span-2 pt-1 text-ochre md:col-span-1">{p.n}</span>
                <div className="col-span-10 md:col-span-11">
                  <p className="font-sans text-lg font-medium leading-snug md:text-xl">{pick6(lang, p.t)}</p>
                  <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-ink/80 dark:text-nink/85">
                    <span className="text-ochre">{tr(lang, "lo que pasa · ", "què passa · ", "what happens · ", "cosa succede · ", "was passiert · ", "ce qui se passe · ")}</span>
                    {pick6(lang, p.pasa)}
                  </p>
                  <p className="mt-1 font-mono text-[12.5px] leading-relaxed text-ink/80 dark:text-nink/85">
                    <span className="text-ochre">{tr(lang, "lo que cuesta · ", "què costa · ", "what it costs · ", "cosa costa · ", "was es kostet · ", "ce que ça coûte · ")}</span>
                    {pick6(lang, p.cuesta)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-16 max-w-2xl border-l-2 border-ochre pl-5 md:mt-20">
        <p className="font-mono text-[13.5px] leading-relaxed text-ink/85 dark:text-nink/90">
          {tr(lang,
            "Aquí se arregla: te la dejo rápida de verdad — y lo compruebas tú con la herramienta pública de Google, delante de ti. Se mide, no se promete. Y si tu web ya está bien, te lo diré igual.",
            "Aquí s'arregla: te'l deixo ràpid de veritat — i ho comproves tu amb l'eina pública de Google, davant teu. Es mesura, no es promet. I si el teu web ja està bé, t'ho diré igual.",
            "That's what I fix: I make it genuinely fast — and you check it yourself with Google's public tool, in front of you. Measured, not promised. And if your website is already fine, I'll tell you that too.",
            "È qui che si sistema: lo lascio veloce davvero — e lo verifichi tu con lo strumento pubblico di Google, davanti a te. Si misura, non si promette. E se il tuo sito va già bene, te lo dico lo stesso.",
            "Das richte ich: Ich mache sie wirklich schnell — und du prüfst es selbst mit dem öffentlichen Tool von Google, vor deinen Augen. Gemessen, nicht versprochen. Und wenn deine Website schon gut ist, sage ich dir das auch.",
            "C'est là que je le répare : je le rends vraiment rapide — et tu le vérifies toi-même avec l'outil public de Google, sous tes yeux. Ça se mesure, ça ne se promet pas. Et si ton site est déjà bien, je te le dis aussi.")}
        </p>
      </Reveal>
    </section>
  );
}
