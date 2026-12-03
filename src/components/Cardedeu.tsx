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

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import editorial from "./Cardedeu.module.css";
import TallerInteractivo, { SiguientePasoLocal } from "./TallerInteractivo";
import { Reveal } from "./fx";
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

const TITLE: Tup6 = ["Diseño web en Cardedeu.", "Disseny web a Cardedeu.", "Web design in Cardedeu.", "Web design a Cardedeu.", "Webdesign in Cardedeu.", "Création web à Cardedeu."];
const EMPHASIS: Tup6 = ["Hecho a mano.", "Fet a mà.", "Made by hand.", "Fatto a mano.", "Von Hand gemacht.", "Fait main."];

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

function PortadaLocal() {
  const [split, setSplit] = useState(50);
  const lang = useLang();
  const local = useLocalized();
  const t = (x:Tup6) => pick6(lang,x);
  return (
    <section className={editorial.hero} aria-labelledby="portada-local">
      <div className={editorial.heroCopy}>
        <p className={editorial.eyebrow}>{t(KICKER)}</p>
        <h1 id="portada-local"><span>{t(TITLE)}</span><em>{t(EMPHASIS)}</em></h1>
        <p className={editorial.stand}>{t(STAND)}</p>
        <div className={editorial.heroLinks}>
          <a className={editorial.primary} href="#taller-interactivo">{t(["Entra como tu cliente","Entra com el teu client","Step in as your customer","Entra come un tuo cliente","Wechsle die Perspektive","Mets-toi à la place du client"])} <span aria-hidden>↓</span></a>
          <a className={editorial.inline} href="#obra-local">{t(["Ver proyectos","Veure projectes","See projects","Vedi i progetti","Projekte ansehen","Voir les projets"])}</a>
        </div>
        <p className={editorial.meta}>{t(META)}</p>
      </div>
      <figure className={editorial.exhibit}>
        <div className={editorial.exhibitTop}><span><i aria-hidden />01 / Arnamar</span><span>Vallès Oriental</span></div>
        <div className={editorial.comparison} style={{"--split":`${split}%`} as CSSProperties}>
          <Image className={editorial.image} src="/img/arnamar-despues.avif" alt={t(["Web nueva de Arnamar con su visualizador de reformas","Web nou d'Arnamar amb el visualitzador de reformes","Arnamar’s new website with its renovation visualiser","Nuovo sito Arnamar con il visualizzatore","Neue Arnamar-Website mit Umbauvisualisierung","Nouveau site Arnamar avec visualisation des travaux"])} fill sizes="(max-width: 860px) 90vw, 48vw" priority />
          <div className={editorial.before}><Image className={editorial.image} src="/img/arnamar-antes.avif" alt="" fill sizes="(max-width: 860px) 90vw, 48vw" priority /></div>
          <span className={editorial.tagBefore}>{t(["Web anterior","Web anterior","Old website","Sito precedente","Alte Website","Ancien site"])}</span>
          <span className={editorial.tagAfter}>{t(["Web nueva","Web nou","New website","Nuovo sito","Neue Website","Nouveau site"])}</span>
          <div className={editorial.rule} aria-hidden><span><svg width="25" height="15" viewBox="0 0 25 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3 3.5 7.5 8 12M17 3l4.5 4.5L17 12M4 7.5H21"/></svg></span></div>
          <input className={editorial.range} type="range" min="0" max="100" step="1" value={split} onChange={(e)=>setSplit(Number(e.target.value))} aria-label={t(["Comparar la web anterior y la nueva de Arnamar","Comparar el web anterior i el nou d'Arnamar","Compare the old and new Arnamar websites","Confronta il sito precedente e il nuovo sito Arnamar","Alte und neue Arnamar-Website vergleichen","Comparer l’ancien et le nouveau site Arnamar"])} />
        </div>
        <figcaption className={editorial.exhibitBottom}><span>{t(["Arrastra para comparar","Arrossega per comparar","Drag to compare","Trascina per confrontare","Zum Vergleichen ziehen","Glisse pour comparer"])}</span><Link href={local("/casos/arnamar")}>{t(["Ver caso completo","Veure el cas complet","See the full case","Vedi il caso completo","Projekt ansehen","Voir le projet complet"])} <span aria-hidden>↗</span></Link></figcaption>
      </figure>
    </section>
  );
}

function Sec({ n, t, children }: { n: string; t: string; children: React.ReactNode }) {
  return (
    <Reveal as="div" className={`grid grid-cols-12 gap-y-6 border-b border-ink/18 py-12 md:gap-x-6 md:py-16 ${editorial.chapter}`}>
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
  const [sector, setSector] = useState(0);
  const local = useLocalized();
  const t6 = (x: Tup6) => pick6(lang, x);

  return (
    <article className={editorial.page}>
      <PortadaLocal />
      <div className={editorial.ledger}>
        <span><b>01</b>{t6(["Estudio independiente","Estudi independent","Independent studio","Studio indipendente","Unabhängiges Studio","Studio indépendant"])}</span>
        <span><b>02</b>{t6(["Sin plantillas","Sense plantilles","No templates","Senza modelli","Ohne Baukasten","Sans gabarits"])}</span>
        <span><b>03</b>{t6(["Precio por escrito","Preu per escrit","Price in writing","Prezzo per iscritto","Preis schriftlich","Prix par écrit"])}</span>
      </div>
      <TallerInteractivo index={sector} onSelect={setSector} />

      <section id="obra-local" className={editorial.work} aria-labelledby="obra-local-titulo">
        <p className={editorial.eyebrow}>01 / {t6(["Dos proyectos de aquí","Dos projectes d'aquí","Two local projects","Due progetti locali","Zwei Projekte aus der Region","Deux projets d’ici"])}</p>
        <h2 id="obra-local-titulo">{t6(["El trabajo, a la vista.","La feina, a la vista.","See the work for yourself.","Il lavoro, in vista.","Die Arbeit im Blick.","Le travail au grand jour."])}</h2>
        <div className={editorial.workGrid}>
          <Link className={editorial.workCard} href={local("/casos/optica-cardedeu")}>
            <div className={editorial.workImage}><Image fill sizes="(max-width: 700px) 90vw, 45vw" src="/img/optica-cardedeu-cover.jpg" alt="" /></div>
            <div className={editorial.workText}>
              <span className={editorial.eyebrow}>01 / {t6(["Óptica","Òptica","Optician","Ottica","Optik","Optique"])}</span>
              <h3>Quatre40 Optics</h3>
              <p>{t6(["Servicios, contacto y cómo pedir hora desde el móvil.","Serveis, contacte i com demanar hora des del mòbil.","Services, contact and how to ask for a time on mobile.","Servizi, contatti e come chiedere un appuntamento dal cellulare.","Leistungen, Kontakt und Terminanfrage per Smartphone.","Services, contact et prise de rendez-vous sur mobile."])}</p>
              <span className={editorial.cardArrow} aria-hidden>↗</span>
            </div>
          </Link>
          <Link className={editorial.workCard} href={local("/casos/arnamar")}>
            <div className={editorial.workImage}><Image fill sizes="(max-width: 700px) 90vw, 45vw" src="/img/arnamar-cover.jpg" alt="" /></div>
            <div className={editorial.workText}>
              <span className={editorial.eyebrow}>02 / {t6(["Reformas","Reformes","Renovations","Ristrutturazioni","Renovierungen","Rénovation"])}</span>
              <h3>Arnamar</h3>
              <p>{t6(["Ver cómo podría quedar una reforma antes de decidir.","Veure com podria quedar una reforma abans de decidir.","See how a renovation could look before deciding.","Vedere come potrebbe venire prima di decidere.","Vorab sehen, wie der Umbau aussehen könnte.","Voir à quoi pourraient ressembler les travaux avant de décider."])}</p>
              <span className={editorial.cardArrow} aria-hidden>↗</span>
            </div>
          </Link>
        </div>
      </section>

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
              "La calculadora te orienta. Antes de empezar, confirmamos por escrito qué se hace y el precio final.",
              "La calculadora t’orienta. Abans de començar, confirmem per escrit què es fa i el preu final.",
              "The calculator gives you an estimate. Before work starts, we confirm what’s included and the final price in writing.",
              "Il calcolatore dà una stima. Prima di iniziare confermiamo per iscritto cosa è incluso e il prezzo finale.",
              "Der Rechner liefert eine Schätzung. Vor Beginn bestätigen wir Umfang und Endpreis schriftlich.",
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
                "Lo mismo que en cualquier sitio: depende de lo que tenga que hacer, no del código postal. Aquí no hay precios inflados «por zona»: la calculadora da una orientación; el precio final se confirma por escrito antes de empezar.",
                "El mateix que a qualsevol lloc: depèn del que hagi de fer, no del codi postal. Aquí no hi ha preus inflats «per zona»: la calculadora dona una orientació; el preu final es confirma per escrit abans de començar.",
                "The same as anywhere: it depends on what it has to do, not the postcode. No postcode-inflated prices here: the calculator gives an estimate; the final price is confirmed in writing before we start.",
                "Come ovunque: dipende da cosa deve fare, non dal CAP. Qui niente prezzi gonfiati «per zona»: la calcolatrice pubblica ti dà il numero in due minuti, chiuso in anticipo.",
                "Wie überall: Es hängt davon ab, was sie leisten soll, nicht von der Postleitzahl. Hier gibt es keine «Zonen»-Aufschläge: der Rechner liefert eine Schätzung; der endgültige Preis wird vor Beginn schriftlich bestätigt.",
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

      <SiguientePasoLocal index={sector} />
    </article>
  );
}
