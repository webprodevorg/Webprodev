"use client";

/* /diseno-web-cardedeu — página pilar local (v3.56, Gerard).
   Por qué existe: los cinco primeros resultados de «diseño web Cardedeu»
   tienen TODOS una página dedicada exact-match; este taller no. Foto SERP
   medida el 8-08-2026: Grupo Actialia, jmwebs.cat, dvesign.com (estudio
   EN Cardedeu, 77 reseñas), gestinet y jmwebs.com.
   Regla del taller también aquí: cero humo. Solo se afirma lo real:
   Gerard vive y trabaja en Cardedeu; los dos casos son negocios reales
   del pueblo con web enlazada (comprobable). Ningún porcentaje, ningún
   superlativo, ningún precio (el número sale de la calculadora pública). */

import Link from "next/link";
import TallerInteractivo from "./TallerInteractivo";
import { Reveal } from "./fx";
import { GuiaHero, GuiaCTA } from "./guia-ui";
import { useLang, useLocalized } from "@/lib/useLang";
import { pick6, type Tup6 } from "@/lib/i18n";

const KICKER: Tup6 = [
  "diseño web en Cardedeu — estudio independiente, servicio presencial",
  "disseny web a Cardedeu — estudi independent, servei presencial",
  "web design in Cardedeu — independent studio, in-person service",
  "web design a Cardedeu — studio indipendente, servizio di persona",
  "Webdesign in Cardedeu — unabhängiges Studio, vor Ort",
  "création web à Cardedeu — studio indépendant, sur place",
];

const TITLE: Tup6 = [
  "Diseño web en Cardedeu, hecho a mano y sin plantillas.",
  "Disseny web a Cardedeu, fet a mà i sense plantilles.",
  "Web design in Cardedeu, handmade and template-free.",
  "Web design a Cardedeu, fatto a mano e senza modelli.",
  "Webdesign in Cardedeu, handgemacht und ohne Baukasten.",
  "Création web à Cardedeu, faite main et sans gabarits.",
];

const STAND: Tup6 = [
  "Me llamo Gerard y vivo y trabajo en Cardedeu. Hago webs a medida para negocios del Vallès Oriental: rápidas de verdad, claras y pensadas para que suene el teléfono — no para que «estén ahí». Si tienes el negocio cerca, voy a verte: así se trabaja entre vecinos.",
  "Em dic Gerard i visc i treballo a Cardedeu. Faig webs a mida per a negocis del Vallès Oriental: ràpides de veritat, clares i pensades perquè soni el telèfon — no perquè «hi siguin». Si tens el negoci a prop, vaig a veure't: així es treballa entre veïns.",
  "My name is Gerard and I live and work in Cardedeu. I build custom websites for businesses in the Vallès Oriental: genuinely fast, clear and designed to make the phone ring — not to just «be there». If your business is nearby, I'll come to you: that's how neighbours work.",
  "Mi chiamo Gerard e vivo e lavoro a Cardedeu. Costruisco siti su misura per attività del Vallès Oriental: veloci davvero, chiari e pensati per far squillare il telefono — non per «esserci e basta». Se la tua attività è vicina, vengo io da te: così si lavora tra vicini.",
  "Ich heiße Gerard und lebe und arbeite in Cardedeu. Ich baue maßgefertigte Websites für Betriebe im Vallès Oriental: wirklich schnell, klar und darauf ausgelegt, dass das Telefon klingelt — nicht damit sie einfach «da sind». Ist dein Betrieb in der Nähe, komme ich vorbei: so arbeitet man unter Nachbarn.",
  "Je m'appelle Gerard et je vis et travaille à Cardedeu. Je crée des sites sur mesure pour les commerces du Vallès Oriental : vraiment rapides, clairs et pensés pour faire sonner le téléphone — pas pour «être là». Si ton commerce est à côté, je viens te voir : c'est comme ça qu'on travaille entre voisins.",
];

const META: Tup6 = [
  "servicio presencial en Cardedeu y alrededores · catalán y castellano · precio cerrado antes de empezar",
  "servei presencial a Cardedeu i rodalia · català i castellà · preu tancat abans de començar",
  "in-person service in Cardedeu and surroundings · Catalan and Spanish · fixed price agreed upfront",
  "servizio di persona a Cardedeu e dintorni · catalano e spagnolo · prezzo chiuso in anticipo",
  "persönlicher Service in Cardedeu und Umgebung · Katalanisch und Spanisch · Festpreis vor Beginn",
  "service sur place à Cardedeu et environs · catalan et espagnol · prix ferme convenu d'avance",
];

function Sec({ n, t, children }: { n: string; t: string; children: React.ReactNode }) {
  return (
    <Reveal as="div" className="grid grid-cols-12 gap-y-6 border-b border-ink/18 py-14 md:gap-x-6 md:py-20">
      <span className="lbl col-span-12 text-ochre md:col-span-1">{n}</span>
      <h2 className="col-span-12 font-sans text-2xl font-medium tracking-tight md:col-span-4 md:text-[32px] md:leading-[1.15]">
        {t}
      </h2>
      <div className="col-span-12 md:col-span-6 md:col-start-7">{children}</div>
    </Reveal>
  );
}

const P = "font-mono text-[13.5px] leading-relaxed text-ink/92 md:text-[14.5px]";

export default function Cardedeu() {
  const lang = useLang();
  const L = useLocalized();
  const t6 = (x: Tup6) => pick6(lang, x);

  return (
    <article>
      <GuiaHero kicker={KICKER} title={TITLE} stand={STAND} meta={META} />
      <TallerInteractivo />

      {/* 01 — Casos reales del pueblo, enlazados y comprobables */}
      <Sec n="01" t={t6([
        "De este pueblo, para los negocios de este pueblo.",
        "D'aquest poble, per als negocis d'aquest poble.",
        "From this town, for this town's businesses.",
        "Di questo paese, per le attività di questo paese.",
        "Aus diesem Ort, für die Betriebe dieses Ortes.",
        "De ce village, pour les commerces de ce village.",
      ])}>
        <p className={P}>{t6([
          "No hablo de oídas: los dos proyectos que enseño aquí son de Cardedeu y del Vallès. Su pie de página dice quién las hizo — míralo tú mismo, que para eso están los enlaces.",
          "No parlo d'oïdes: els dos projectes que ensenyo aquí són de Cardedeu i del Vallès. El peu de pàgina diu qui les va fer — mira-t'ho tu mateix, que per això hi ha els enllaços.",
          "I'm not talking hearsay: the two projects shown here are from Cardedeu and the Vallès. Their footer says who built them — check it yourself, that's what the links are for.",
          "Non parlo per sentito dire: i due progetti che mostro qui sono di Cardedeu e del Vallès. Il loro footer dice chi li ha fatti — guardalo tu stesso, i link servono a questo.",
          "Ich rede nicht vom Hörensagen: die beiden Projekte hier kommen aus Cardedeu und dem Vallès. Ihre Fußzeile sagt, wer sie gebaut hat — schau selbst nach, dafür sind die Links da.",
          "Je ne parle pas par ouï-dire : les deux projets montrés ici sont de Cardedeu et du Vallès. Leur pied de page dit qui les a faits — vérifie toi-même, les liens sont là pour ça.",
        ])}</p>
        <ul className="mt-8 space-y-6 border-t border-ink/18 pt-8">
          <li className={P}>
            <a href="https://quatre40optics.com" target="_blank" rel="noopener" className="font-medium text-ink underline decoration-ochre/60 underline-offset-4 transition-colors hover:decoration-ochre">
              Quatre40 Optics — {t6(["óptica en Cardedeu", "òptica a Cardedeu", "optician in Cardedeu", "ottico a Cardedeu", "Optiker in Cardedeu", "opticien à Cardedeu"])}
            </a>
            <br />
            {t6([
              "Web a medida con reserva de cita, en la calle Mare de Déu del Pilar. En su pie se lee «Built by: Gerard · WebProDev.eu».",
              "Web a mida amb reserva de cita, al carrer Mare de Déu del Pilar. Al peu hi diu «Built by: Gerard · WebProDev.eu».",
              "Custom site with appointment booking, on Carrer Mare de Déu del Pilar. Its footer reads «Built by: Gerard · WebProDev.eu».",
              "Sito su misura con prenotazione, in Carrer Mare de Déu del Pilar. Nel footer si legge «Built by: Gerard · WebProDev.eu».",
              "Maß-Website mit Terminbuchung, in der Carrer Mare de Déu del Pilar. In der Fußzeile steht «Built by: Gerard · WebProDev.eu».",
              "Site sur mesure avec prise de rendez-vous, au Carrer Mare de Déu del Pilar. Le pied de page indique «Built by: Gerard · WebProDev.eu».",
            ])}
          </li>
          <li className={P}>
            <a href="https://arnamar.com" target="_blank" rel="noopener" className="font-medium text-ink underline decoration-ochre/60 underline-offset-4 transition-colors hover:decoration-ochre">
              Arnamar — {t6(["construcción y reformas, Vallès Oriental", "construcció i reformes, Vallès Oriental", "construction & renovation, Vallès Oriental", "costruzioni e ristrutturazioni, Vallès Oriental", "Bau & Renovierung, Vallès Oriental", "construction & rénovation, Vallès Oriental"])}
            </a>
            <br />
            {t6([
              "Construyendo casas desde 2011; su casa digital, con nosotros. Su primer día con web nueva registró 1.463 visitas — medido, no adivinado.",
              "Construint cases des del 2011; la seva casa digital, amb nosaltres. El seu primer dia amb web nova va registrar 1.463 visites — mesurat, no endevinat.",
              "Building houses since 2011; their digital home, with us. Their first day with the new site logged 1,463 visits — measured, not guessed.",
              "Costruisce case dal 2011; la sua casa digitale, con noi. Il suo primo giorno con il sito nuovo ha registrato 1.463 visite — misurato, non indovinato.",
              "Baut Häuser seit 2011; ihr digitales Zuhause mit uns. Ihr erster Tag mit der neuen Website verzeichnete 1.463 Besuche — gemessen, nicht geraten.",
              "Construit des maisons depuis 2011 ; sa maison numérique, avec nous. Son premier jour avec le nouveau site a enregistré 1 463 visites — mesuré, pas deviné.",
            ])}
          </li>
        </ul>
      </Sec>

      {/* 02 — Qué tiene de diferente un taller de uno */}
      <Sec n="02" t={t6([
        "Qué tiene de diferente un taller de uno.",
        "Què té de diferent un taller d'un sol.",
        "What's different about a one-man workshop.",
        "Cosa ha di diverso un laboratorio di uno solo.",
        "Was eine Ein-Mann-Werkstatt anders macht.",
        "Ce qu'un atelier d'une seule personne a de différent.",
      ])}>
        <ul className="space-y-4">
          {([
            [
              "Radiografía gratis primero: mido tu web actual (velocidad, cómo te ve Google, fugas de clientes) antes de hablar de dinero. Con el informe en la mano, decides.",
              "Radiografia gratuïta primer: mesuro el teu web actual (velocitat, com et veu Google, fugues de clients) abans de parlar de diners. Amb l'informe a la mà, decideixes.",
              "Free X-ray first: I measure your current site (speed, how Google sees you, customer leaks) before talking money. With the report in hand, you decide.",
              "Radiografia gratuita prima: misuro il tuo sito attuale (velocità, come ti vede Google, fughe di clienti) prima di parlare di soldi. Con il report in mano, decidi.",
              "Erst die kostenlose Röntgenaufnahme: Ich messe deine aktuelle Website (Tempo, wie Google dich sieht, Kundenlecks), bevor über Geld gesprochen wird. Mit dem Bericht in der Hand entscheidest du.",
              "Radiographie gratuite d'abord : je mesure ton site actuel (vitesse, comment Google te voit, fuites de clients) avant de parler argent. Rapport en main, tu décides.",
            ],
            [
              "Precio cerrado antes de empezar: lo calculas en dos minutos en la calculadora pública. Sin sustos después — y si no encaja, se dice a tiempo.",
              "Preu tancat abans de començar: el calcules en dos minuts a la calculadora pública. Sense sustos després — i si no encaixa, es diu a temps.",
              "Fixed price agreed upfront: calculated in two minutes on the public calculator. No surprises later — and if it doesn't fit, you hear it early.",
              "Prezzo chiuso in anticipo: lo calcoli in due minuti sulla calcolatrice pubblica. Niente sorprese dopo — e se non quadra, si dice in tempo.",
              "Festpreis vor Beginn: in zwei Minuten auf dem öffentlichen Rechner kalkuliert. Keine Überraschungen danach — und wenn es nicht passt, sagt man es rechtzeitig.",
              "Prix ferme avant de commencer : calculé en deux minutes sur la calculatrice publique. Pas de surprises ensuite — et si ça ne colle pas, on le dit à temps.",
            ],
            [
              "Velocidad medida delante de ti: la herramienta oficial de Google, con tu web vieja y con la nueva. Si no mejora, no tiene sentido cambiarla.",
              "Velocitat mesurada davant teu: l'eina oficial de Google, amb el teu web vell i amb el nou. Si no millora, no té sentit canviar-lo.",
              "Speed measured in front of you: Google's official tool, on your old site and on the new one. If it doesn't improve, changing makes no sense.",
              "Velocità misurata davanti a te: lo strumento ufficiale di Google, sul tuo vecchio sito e su quello nuovo. Se non migliora, cambiarlo non ha senso.",
              "Tempo vor deinen Augen gemessen: Googles offizielles Werkzeug, auf deiner alten und deiner neuen Website. Wird es nicht besser, ergibt ein Wechsel keinen Sinn.",
              "Vitesse mesurée devant toi : l'outil officiel de Google, sur ton ancien site et sur le nouveau. S'il n'y a pas de progrès, changer n'a pas de sens.",
            ],
            [
              "Una sola persona, todo el camino: quien responde el WhatsApp es quien escribe el código. Sin comerciales, sin becarios, sin rizos del teléfono roto.",
              "Una sola persona, tot el camí: qui respon el WhatsApp és qui escriu el codi. Sense comercials, sense becaris, sense telèfon escanyolit.",
              "One person, the whole way: who answers the WhatsApp is who writes the code. No sales reps, no interns, no broken telephone.",
              "Una sola persona, per tutto il percorso: chi risponde su WhatsApp è chi scrive il codice. Niente venditori, niente stagisti, niente telefono senza fili.",
              "Eine Person, den ganzen Weg: Wer auf WhatsApp antwortet, schreibt auch den Code. Keine Vertriebler, keine Praktikanten, keine stille Post.",
              "Une seule personne, tout du long : celui qui répond sur WhatsApp est celui qui écrit le code. Ni commerciaux, ni stagiaires, ni téléphone arabe.",
            ],
          ] as Tup6[]).map((v, i) => (
            <li key={i} className={P}>— {t6(v)}</li>
          ))}
        </ul>
      </Sec>

      {/* 03 — Zona de servicio presencial */}
      <Sec n="03" t={t6([
        "Del Vallès Oriental, no de un call center.",
        "Del Vallès Oriental, no d'un call center.",
        "From the Vallès Oriental, not from a call center.",
        "Del Vallès Oriental, non da un call center.",
        "Aus dem Vallès Oriental, nicht aus einem Callcenter.",
        "Du Vallès Oriental, pas d'un centre d'appels.",
      ])}>
        <p className={P}>{t6([
          "Servicio presencial en Cardedeu y pueblos de al lado: Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. Si tienes tienda, voy, veo el negocio y entiendo qué vende de verdad — una web para una óptica no se escribe igual que para una constructora.",
          "Servei presencial a Cardedeu i pobles del costat: Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. Si tens botiga, vaig, veig el negoci i entenc què ven de veritat — un web per a una òptica no s'escriu igual que per a una constructora.",
          "In-person service in Cardedeu and neighbouring towns: Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. If you have a shop, I come, see the business and understand what actually sells — a website for an optician isn't written like one for a builder.",
          "Servizio di persona a Cardedeu e paesi vicini: Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. Se hai un negozio, vengo, vedo l'attività e capisco cosa vende davvero — un sito per un ottico non si scrive come quello di un costruttore.",
          "Persönlicher Service in Cardedeu und den Nachbarorten: Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. Hast du ein Geschäft, komme ich, sehe den Betrieb und verstehe, was wirklich verkauft — eine Website für einen Optiker schreibt man nicht wie die eines Bauunternehmens.",
          "Service sur place à Cardedeu et dans les villages voisins : Llinars del Vallès, la Garriga, les Franqueses, l'Ametlla, Sant Antoni de Vilamajor, Granollers. Si tu as une boutique, je viens, je vois le commerce et je comprends ce qui se vend vraiment — un site pour un opticien ne s'écrit pas comme celui d'un constructeur.",
        ])}</p>
        <p className={`${P} mt-5`}>{t6([
          "Y si estás más lejos: el mismo trato por WhatsApp y videollamada. Lo de «presencial» es una promesa de cercanía, no un requisito postal.",
          "I si ets més lluny: el mateix tracte per WhatsApp i videotrucada. El «presencial» és una promesa de proximitat, no un requisit postal.",
          "And if you're further away: the same treatment over WhatsApp and video call. «In-person» is a promise of closeness, not a postcode requirement.",
          "E se sei più lontano: lo stesso trattamento via WhatsApp e videochiamata. «Di persona» è una promessa di vicinanza, non un requisito postale.",
          "Und wenn du weiter weg bist: derselbe Umgang per WhatsApp und Videoanruf. «Vor Ort» ist ein Versprechen von Nähe, keine Postleitzahl-Pflicht.",
          "Et si tu es plus loin : le même traitement par WhatsApp et visio. « Sur place » est une promesse de proximité, pas une condition de code postal.",
        ])}</p>
      </Sec>

      {/* 04 — FAQ honesta */}
      <Sec n="04" t={t6([
        "Preguntas que me haría si fuera del pueblo.",
        "Preguntes que faria si fos del poble.",
        "Questions I'd ask if I were from town.",
        "Domande che farei se fossi del paese.",
        "Fragen, die ich stellen würde, käme ich aus dem Ort.",
        "Questions que je poserais si j'étais du village.",
      ])}>
        <dl className="space-y-7">
          {([
            [
              [
                "¿Cuánto cuesta una web en Cardedeu?",
                "Quant costa una web a Cardedeu?",
                "How much does a website cost in Cardedeu?",
                "Quanto costa un sito a Cardedeu?",
                "Was kostet eine Website in Cardedeu?",
                "Combien coûte un site à Cardedeu ?",
              ] as Tup6,
              [
                "Lo mismo que en cualquier sitio: depende de lo que tenga que hacer, no del código postal. Aquí no hay precios inflados «por zona»: la calculadora pública te da el número en dos minutos, cerrado antes de empezar.",
                "El mateix que a qualsevol lloc: depèn del que hagi de fer, no del codi postal. Aquí no hi ha preus inflats «per zona»: la calculadora pública et dóna el número en dos minuts, tancat abans de començar.",
                "The same as anywhere: it depends on what it has to do, not the postcode. No postcode-inflated prices here: the public calculator gives you the number in two minutes, fixed before we start.",
                "Come ovunque: dipende da cosa deve fare, non dal CAP. Qui niente prezzi gonfiati «per zona»: la calcolatrice pubblica ti dà il numero in due minuti, chiuso in anticipo.",
                "Wie überall: Es hängt davon ab, was sie leisten soll, nicht von der Postleitzahl. Hier gibt es keine «Zonen»-Aufschläge: der öffentliche Rechner liefert die Zahl in zwei Minuten, fest vor Beginn.",
                "Comme partout : ça dépend de ce qu'il doit faire, pas du code postal. Ici pas de prix gonflés « par zone » : la calculatrice publique donne le chiffre en deux minutes, ferme avant de commencer.",
              ] as Tup6,
            ],
            [
              [
                "¿Tienes oficina donde pueda ir?",
                "Tens oficina on pugui anar?",
                "Do you have an office I can visit?",
                "Hai un ufficio dove posso venire?",
                "Hast du ein Büro, wo ich vorbeikommen kann?",
                "As-tu un bureau où je peux passer ?",
              ] as Tup6,
              [
                "Taller sin tienda física: trabajo desde Cardedeu y voy yo a tu negocio cuando haga falta. Para hablar, WhatsApp — respondo yo, en menos de 24 horas. Poco instagram de coworking, mucho trabajo hecho.",
                "Taller sense botiga física: treballo des de Cardedeu i vaig jo al teu negoci quan calgui. Per parlar, WhatsApp — responc jo, en menys de 24 hores. Poc instagram de coworking, molta feina feta.",
                "A workshop without a storefront: I work from Cardedeu and come to your business when needed. To talk, WhatsApp — I answer myself, in under 24 hours. Little coworking instagram, a lot of work done.",
                "Un laboratorio senza vetrina: lavoro da Cardedeu e vengo io nella tua attività quando serve. Per parlare, WhatsApp — rispondo io, entro 24 ore. Poco instagram di coworking, molto lavoro fatto.",
                "Werkstatt ohne Schaufenster: Ich arbeite aus Cardedeu und komme zu deinem Betrieb, wenn es nötig ist. Zum Reden: WhatsApp — ich antworte selbst, in unter 24 Stunden. Wenig Coworking-Instagram, viel fertige Arbeit.",
                "Un atelier sans vitrine : je travaille depuis Cardedeu et je viens dans ton commerce quand il le faut. Pour parler, WhatsApp — je réponds moi-même, en moins de 24 h. Peu d'Instagram de coworking, beaucoup de travail fait.",
              ] as Tup6,
            ],
            [
              [
                "Ya tengo web y no sé si está vieja. ¿Cómo lo sé?",
                "Ja tinc web i no sé si està vella. Com ho sé?",
                "I already have a website and don't know if it's outdated. How can I tell?",
                "Ho già un sito e non so se è vecchio. Come faccio a saperlo?",
                "Ich habe schon eine Website und weiß nicht, ob sie veraltet ist. Woran erkenne ich das?",
                "J'ai déjà un site et je ne sais pas s'il est vieux. Comment le savoir ?",
              ] as Tup6,
              [
                "Con la radiografía gratuita: en un par de minutos tienes medido lo que tarda, cómo te ve Google y por dónde se escapan los clientes. Gratis de verdad, sin email obligatorio — y si tu web está sana, te lo digo y tan amigos.",
                "Amb la radiografia gratuïta: en un parell de minuts tens mesurat el que triga, com et veu Google i per on s'escapen els clients. Gratis de veritat, sense correu obligatori — i si el teu web està sa, t'ho dic i tan amics.",
                "With the free X-ray: in a couple of minutes you'll have measured how long it takes, how Google sees you and where customers leak out. Truly free, no email required — and if your site is healthy, I'll say so and we're still friends.",
                "Con la radiografia gratuita: in un paio di minuti hai misurato quanto ci mette, come ti vede Google e dove scappano i clienti. Gratis davvero, senza email obbligatoria — e se il tuo sito è sano, te lo dico e restiamo amici.",
                "Mit der kostenlosen Röntgenaufnahme: In ein paar Minuten ist gemessen, wie lange sie braucht, wie Google dich sieht und wo Kunden entweichen. Wirklich gratis, ohne Pflicht-E-Mail — und wenn deine Website gesund ist, sage ich es dir und wir bleiben Freunde.",
                "Avec la radiographie gratuite : en deux minutes tu as mesuré le temps de chargement, comment Google te voit et où les clients fuient. Vraiment gratuit, sans email obligatoire — et si ton site est sain, je te le dis et on reste amis.",
              ] as Tup6,
            ],
            [
              [
                "¿Me ayudas a salir en el mapa de Google?",
                "M'ajudes a sortir al mapa de Google?",
                "Will you help me show up on Google Maps?",
                "Mi aiuti a comparire sulla mappa di Google?",
                "Hilfst du mir, auf Google Maps zu erscheinen?",
                "Tu m'aides à apparaître sur Google Maps ?",
              ] as Tup6,
              [
                "Sí. Para un negocio local, la ficha de Google Business bien puesta es media batalla: la montamos juntos, con tus horarios, tus fotos y tus servicios, y dejamos las reseñas trabajando ese perfil. Es el trabajo que más paga en un pueblo.",
                "Sí. Per a un negoci local, la fitxa de Google Business ben posada és la meitat de la batalla: la muntem junts, amb els teus horaris, les teves fotos i els teus serveis, i deixem les ressenyes treballant aquest perfil. És la feina que més paga en un poble.",
                "Yes. For a local business, a well-set Google Business profile is half the battle: we set it up together, with your hours, photos and services, and let the reviews work that profile. It's the work that pays most in a town.",
                "Sì. Per un'attività locale, la scheda Google Business ben fatta è metà della battaglia: la montiamo insieme, con i tuoi orari, le tue foto e i tuoi servizi, e lasciamo che le recensioni lavorino sul profilo. È il lavoro che paga di più in un paese.",
                "Ja. Für einen lokalen Betrieb ist ein gepflegtes Google-Business-Profil die halbe Schlacht: Wir richten es gemeinsam ein, mit deinen Zeiten, Fotos und Leistungen, und lassen die Bewertungen für dieses Profil arbeiten. Die Arbeit, die sich in einem Ort am meisten lohnt.",
                "Oui. Pour un commerce local, une fiche Google Business bien faite est la moitié de la bataille : on la monte ensemble, avec tes horaires, tes photos et tes services, et on laisse les avis travailler le profil. C'est le travail qui paie le plus dans un village.",
              ] as Tup6,
            ],
          ] as [Tup6, Tup6][]).map(([q, a], i) => (
            <div key={i}>
              <dt className="font-sans text-[16px] font-medium text-ink md:text-[17px]">{t6(q)}</dt>
              <dd className={`${P} mt-2`}>{t6(a)}</dd>
            </div>
          ))}
        </dl>
      </Sec>

      <GuiaCTA
        titulo={[
          "¿Hablamos diez minutos de tu web?",
          "Parlem deu minuts del teu web?",
          "Shall we talk ten minutes about your website?",
          "Parliamo dieci minuti del tuo sito?",
          "Reden wir zehn Minuten über deine Website?",
          "On parle dix minutes de ton site ?",
        ]}
        wa={[
          "Hola Gerard, soy de Cardedeu (o de cerca) y quiero hablar de mi web.",
          "Hola Gerard, sóc de Cardedeu (o de prop) i vull parlar del meu web.",
          "Hi Gerard, I'm from Cardedeu (or nearby) and I'd like to talk about my website.",
          "Ciao Gerard, sono di Cardedeu (o dei dintorni) e voglio parlare del mio sito.",
          "Hallo Gerard, ich bin aus Cardedeu (oder der Nähe) und möchte über meine Website sprechen.",
          "Salut Gerard, je suis de Cardedeu (ou des environs) et je veux parler de mon site.",
        ]}
        otros={[
          { href: L("/analiza"), label: [
            "radiografía gratis primero",
            "radiografia gratuïta primer",
            "free X-ray first",
            "radiografia gratuita prima",
            "erst die kostenlose Analyse",
            "d'abord la radiographie gratuite",
          ] },
          { href: L("/comparativa"), label: [
            "comparativa de precios reales",
            "comparativa de preus reals",
            "comparison with real prices",
            "confronto con prezzi reali",
            "Vergleich mit echten Preisen",
            "comparatif aux prix réels",
          ] },
          { href: L("/presupuesto"), label: [
            "calcula tu precio cerrado",
            "calcula el teu preu tancat",
            "calculate your fixed price",
            "calcola il tuo prezzo chiuso",
            "berechne deinen Festpreis",
            "calcule ton prix ferme",
          ] },
        ]}
      />
    </article>
  );
}
