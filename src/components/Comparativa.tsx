"use client";

/* Comparativa — «el dinero, encima de la mesa» (v3.50, pedida por Gerard).
   Comparación OBJETIVA y VERIFICABLE de los cinco modelos reales de
   conseguir una web, con los precios que cada uno publica, enlazados a la
   fuente oficial y fechados (verificado el 8 de agosto de 2026).
   Marco legal: la publicidad comparativa es lícita en España (LCD 3/1991,
   art. 11 y LC 29/2009) si es objetiva, contrastable y no denigra — por
   eso aquí NO hay adjetivos sobre los demás: hay números con el enlace al
   lado y la fecha en que se comprobaron. Cero humo también hacia afuera:
   cada modelo tiene su momento y lo decimos — hasta cuándo NO elegirnos. */

import { Reveal } from "./fx";
import { GuiaHero, GuiaCTA } from "./guia-ui";
import { useLang, useLocalized } from "@/lib/useLang";
import { pick6, tr, type Tup6 } from "@/lib/i18n";

const FECHA: Tup6 = [
  "8 de agosto de 2026",
  "8 d'agost de 2026",
  "8 August 2026",
  "8 agosto 2026",
  "8. August 2026",
  "8 août 2026",
];

const KICKER: Tup6 = [
  "comparativa — el dinero, encima de la mesa",
  "comparativa — els diners, damunt la taula",
  "comparison — the money, on the table",
  "confronto — i soldi, sul tavolo",
  "Vergleich — das Geld, auf den Tisch",
  "comparatif — l'argent, sur la table",
];

const TITLE: Tup6 = [
  "Cuánto cuesta una web de verdad: cinco modelos, precios reales.",
  "Quant costa una web de veritat: cinc models, preus reals.",
  "What a website really costs: five models, real prices.",
  "Quanto costa davvero un sito: cinque modelli, prezzi reali.",
  "Was eine Website wirklich kostet: fünf Modelle, echte Preise.",
  "Combien coûte vraiment un site : cinq modèles, prix réels.",
];

const STAND: Tup6 = [
  "He abierto las páginas de precios de Wix, IONOS, Arsys, Fiverr y Upwork, el tarifario completo de una agencia real de la zona (PROWEB) y las webs de tres agencias de aquí; y he puesto al lado lo que cobro yo. Cada cifra va con su enlace oficial y la fecha en que la comprobé. Ninguna de estas empresas me paga ni sabe que existe esta página: si algo ha cambiado, dímelo y lo corrijo.",
  "He obert les pàgines de preus de Wix, IONOS, Arsys, Fiverr i Upwork, el tarifari complet d'una agència real de la zona (PROWEB) i les webs de tres agències d'aquí; i hi he posat al costat el que hi cobro jo. Cada xifra va amb el seu enllaç oficial i la data en què la vaig comprovar. Cap d'aquestes empreses em paga ni sap que existeix aquesta pàgina: si alguna cosa ha canviat, digue-m'ho i ho corregeixo.",
  "I opened the pricing pages of Wix, IONOS, Arsys, Fiverr and Upwork, the full rate card of a real local agency (PROWEB) and the sites of three agencies from the area; next to them, what I charge. Every figure comes with its official link and the date I checked it. None of these companies pays me or knows this page exists: if something changed, tell me and I'll fix it.",
  "Ho aperto le pagine dei prezzi di Wix, IONOS, Arsys, Fiverr e Upwork, il tariffario completo di un'agenzia reale della zona (PROWEB) e i siti di tre agenzie del territorio; accanto, quanto chiedo io. Ogni cifra ha il suo link ufficiale e la data in cui l'ho verificata. Nessuna di queste aziende mi paga né sa che esiste questa pagina: se qualcosa è cambiato, dimmelo e lo correggo.",
  "Ich habe die Preisseiten von Wix, IONOS, Arsys, Fiverr und Upwork geöffnet, die komplette Preisliste einer echten Agentur aus der Gegend (PROWEB) und die Websites von drei Agenturen von hier; daneben steht, was ich verlange. Jede Zahl steht mit ihrem offiziellen Link und dem Prüfdatum da. Keine dieser Firmen bezahlt mich oder weiß von dieser Seite: Wenn sich etwas geändert hat, sag es mir und ich korrigiere es.",
  "J'ai ouvert les pages de prix de Wix, IONOS, Arsys, Fiverr et Upwork, le tarif complet d'une vraie agence du coin (PROWEB) et les sites de trois agences d'ici ; en face, ce que je facture. Chaque chiffre va avec son lien officiel et la date de vérification. Aucune de ces entreprises ne me paie ni ne sait que cette page existe : si quelque chose a changé, dis-le-moi et je corrige.",
];

const META: Tup6 = [
  "7 min de lectura · precios verificados el 8-08-2026 · fuentes enlazadas al final",
  "7 min de lectura · preus verificats el 08-08-2026 · fonts enllaçades al final",
  "7 min read · prices checked on 8-08-2026 · sources linked at the bottom",
  "7 min di lettura · prezzi verificati l'8-08-2026 · fonti linkate in fondo",
  "7 Min. Lektüre · Preise geprüft am 08.08.2026 · Quellen unten verlinkt",
  "7 min de lecture · prix vérifiés le 08-08-2026 · sources liées en bas",
];

type Fuente = { label: string; url: string };
type Vistazo = {
  precioClave: Tup6;
  costeNivel: number;   // 1-5 (orientativo; el número real va al lado)
  trabajoNivel: number; // 1-5
  quien: Tup6;
  propiedad: Tup6;
  tiempo: Tup6;
  paraQuien: Tup6;
};

type Modelo = {
  idx: string;
  nombre: Tup6;
  marcas: string;
  lineas: { t: Tup6; fuente?: Fuente }[];
  verdad: Tup6;
  taller?: boolean;
  vistazo: Vistazo;
};

const MODELOS: Modelo[] = [
  {
    idx: "01",
    nombre: [
      "Hazlo tú mismo: constructores",
      "Fes-ho tu mateix: constructors",
      "Do it yourself: site builders",
      "Fai da te: i costruttori di siti",
      "Selber machen: Baukästen",
      "Fais-le toi-même : les constructeurs",
    ],
    marcas: "Wix · IONOS · Arsys",
    vistazo: {
      precioClave: ["14–149 €/mes (o 0 € con anuncios)", "14–149 €/mes (o 0 € amb anuncis)", "€14–149/mo (or €0 with ads)", "14–149 €/mese (o 0 € con pubblicità)", "14–149 €/Monat (oder 0 € mit Werbung)", "14–149 €/mois (ou 0 € avec pubs)"],
      costeNivel: 2, trabajoNivel: 5,
      quien: ["lo haces tú", "ho fas tu", "you do it", "lo fai tu", "machst du selbst", "c'est toi qui le fais"],
      propiedad: ["alquiler: si no pagas, desaparece", "lloguer: si no pagues, desapareix", "rental: stop paying, it vanishes", "affitto: smetti di pagare, sparisce", "Miete: hörst du auf zu zahlen, verschwindet es", "location : tu arrêtes de payer, ça disparaît"],
      tiempo: ["tus horas", "les teves hores", "your hours", "le tue ore", "deine Stunden", "tes heures"],
      paraQuien: ["validar una idea con 0 €", "validar una idea amb 0 €", "validating an idea with €0", "validare un'idea con 0 €", "eine Idee mit 0 € prüfen", "valider une idée avec 0 €"],
    },
    lineas: [
      {
        t: [
          "Wix: plan gratis (0 €) con publicidad de Wix y subdominio, sin dominio propio. Planes de pago, con pago anual: Light ~14 €/mes, Core ~25 €/mes, Business ~34 €/mes, Elite ~149 €/mes. Pagando mes a mes, hasta un 40 % más.",
          "Wix: pla gratuït (0 €) amb publicitat de Wix i subdomini, sense domini propi. Plans de pagament, amb pagament anual: Light ~14 €/mes, Core ~25 €/mes, Business ~34 €/mes, Elite ~149 €/mes. Pagant mes a mes, fins a un 40 % més.",
          "Wix: free plan (€0) with Wix ads and a subdomain, no own domain. Paid plans, billed yearly: Light ~€14/mo, Core ~€25/mo, Business ~€34/mo, Elite ~€149/mo. Paying monthly costs up to 40% more.",
          "Wix: piano gratuito (0 €) con pubblicità Wix e sottodominio, senza dominio proprio. Piani a pagamento, fatturazione annuale: Light ~14 €/mese, Core ~25 €/mese, Business ~34 €/mese, Elite ~149 €/mese. Pagando mese per mese, fino al 40 % in più.",
          "Wix: Gratis-Plan (0 €) mit Wix-Werbung und Subdomain, ohne eigene Domain. Bezahlpläne bei Jahreszahlung: Light ~14 €/Monat, Core ~25 €/Monat, Business ~34 €/Monat, Elite ~149 €/Monat. Bei Monatszahlung bis zu 40 % mehr.",
          "Wix : plan gratuit (0 €) avec publicité Wix et sous-domaine, sans domaine propre. Plans payants, facturation annuelle : Light ~14 €/mois, Core ~25 €/mois, Business ~34 €/mois, Elite ~149 €/mois. Au mois, jusqu'à 40 % de plus.",
        ],
        fuente: { label: "wix.com/upgrade/website", url: "https://www.wix.com/upgrade/website" },
      },
      {
        t: [
          "IONOS (creador con IA): prueba gratis 30 días; promociones desde 1 €/mes los 6 primeros meses; después, de 6 € a 26 €/mes según plan (Standard, Plus, Premium, Ultimate).",
          "IONOS (constructor amb IA): prova gratis 30 dies; promocions des d'1 €/mes els 6 primers mesos; després, de 6 € a 26 €/mes segons pla (Standard, Plus, Premium, Ultimate).",
          "IONOS (AI builder): 30-day free trial; intro deals from €1/mo for the first 6 months; afterwards €6 to €26/mo depending on the plan (Standard, Plus, Premium, Ultimate).",
          "IONOS (costruttore con IA): prova gratis 30 giorni; promo da 1 €/mese per i primi 6 mesi; poi da 6 € a 26 €/mese a seconda del piano (Standard, Plus, Premium, Ultimate).",
          "IONOS (KI-Baukasten): 30 Tage kostenlos testen; Einstiegsangebote ab 1 €/Monat für die ersten 6 Monate; danach 6 € bis 26 €/Monat je nach Plan (Standard, Plus, Premium, Ultimate).",
          "IONOS (constructeur avec IA) : essai gratuit de 30 jours ; promos à partir de 1 €/mois les 6 premiers mois ; ensuite de 6 € à 26 €/mois selon le plan (Standard, Plus, Premium, Ultimate).",
        ],
        fuente: { label: "ionos.es/pagina-web", url: "https://www.ionos.es/pagina-web" },
      },
      {
        t: [
          "Arsys (Web Básica): 0,50 €/mes el primer año; después 1,25 €/mes. Dominio gratis el primer año.",
          "Arsys (Web Bàsica): 0,50 €/mes el primer any; després 1,25 €/mes. Domini gratis el primer any.",
          "Arsys (Basic Website): €0.50/mo the first year; then €1.25/mo. Free domain for the first year.",
          "Arsys (Web Base): 0,50 €/mese il primo anno; poi 1,25 €/mese. Dominio gratis il primo anno.",
          "Arsys (Web Basic): 0,50 €/Monat im ersten Jahr; danach 1,25 €/Monat. Domain im ersten Jahr gratis.",
          "Arsys (Web Basic) : 0,50 €/mois la première année ; ensuite 1,25 €/mois. Domaine offert la première année.",
        ],
        fuente: { label: "arsys.net/website/basic", url: "https://www.arsys.net/website/basic" },
      },
    ],
    verdad: [
      "La cuota es pequeña, pero el trabajo lo pones tú: tus horas, tus textos, tu diseño sobre una plantilla. Y la web es de alquiler: si dejas de pagar, desaparece, y el código no te lo llevas. Para validar una idea con 0 € es una opción honesta; para un negocio que ya factura, suele quedarse corta.",
      "La quota és petita, però la feina hi poses tu: les teves hores, els teus textos, el teu disseny sobre una plantilla. I la web és de lloguer: si deixes de pagar, desapareix, i el codi no te l'emportes. Per validar una idea amb 0 € és una opció honesta; per a un negoci que ja factura, sol quedar-se curta.",
      "The fee is small, but you do the work: your hours, your copy, your design on top of a template. And the site is rented: stop paying and it disappears — you can't take the code. Honest option to validate an idea with €0; a business that already bills usually outgrows it.",
      "La quota è piccola, ma il lavoro lo metti tu: le tue ore, i tuoi testi, il tuo design sopra un modello. E il sito è in affitto: se smetti di pagare, sparisce, e il codice non te lo porti via. Per validare un'idea con 0 € è una scelta onesta; per un'attività che già fattura, di solito resta stretta.",
      "Die Gebühr ist klein, aber die Arbeit leistest du: deine Stunden, deine Texte, dein Design auf einer Vorlage. Und die Website ist gemietet: Hört die Zahlung auf, verschwindet sie — den Code nimmst du nicht mit. Ehrliche Option, um eine Idee mit 0 € zu prüfen; ein Betrieb, der schon abrechnet, wächst meist heraus.",
      "La cotisation est petite, mais le travail, c'est toi : tes heures, tes textes, ton design sur un template. Et le site est en location : tu arrêtes de payer, il disparaît, et le code ne te suit pas. Option honnête pour valider une idée à 0 € ; un commerce qui facture déjà s'en lasse vite.",
    ],
  },
  {
    idx: "02",
    nombre: [
      "Marketplaces de freelance",
      "Mercats de freelance",
      "Freelance marketplaces",
      "Marketplace di freelance",
      "Freelancer-Marktplätze",
      "Places de marché freelance",
    ],
    marcas: "Fiverr · Upwork",
    vistazo: {
      precioClave: ["desde 5 $ el encargo", "des de 5 $ l'encàrrec", "from $5 per gig", "da 5 $ per lavoro", "ab 5 $ pro Auftrag", "dès 5 $ la mission"],
      costeNivel: 1, trabajoNivel: 4,
      quien: ["un freelance", "un freelance", "a freelancer", "un freelance", "ein Freelancer", "un freelance"],
      propiedad: ["según acuerdo", "segons el convingut", "as agreed", "come concordato", "wie vereinbart", "selon l'accord"],
      tiempo: ["días", "dies", "days", "giorni", "Tage", "jours"],
      paraQuien: ["piezas sueltas si eliges bien el perfil", "peces soltes si tries bé el perfil", "one-off pieces if you pick the profile well", "pezzi singoli se scegli bene il profilo", "Einzelstücke bei guter Profilwahl", "pièces isolées si tu choisis bien le profil"],
    },
    lineas: [
      {
        t: [
          "El precio lo fija cada perfil: hay gigs desde 5 $ y proyectos de miles. Fiverr retiene ~20 % al profesional y cobra al comprador un 5,5 % de tarifa de servicio (más 3,50 $ en pedidos pequeños).",
          "El preu el fixa cada perfil: hi ha gigs des de 5 $ i projectes de milers. Fiverr reté ~20 % al professional i cobra al comprador un 5,5 % de tarifa de servei (més 3,50 $ en comandes petites).",
          "Each profile sets its own price: gigs from $5 up to projects in the thousands. Fiverr keeps ~20% from the freelancer and charges the buyer a 5.5% service fee (plus $3.50 on small orders).",
          "Il prezzo lo fissa ogni profilo: ci sono gig da 5 $ e progetti da migliaia. Fiverr trattiene ~20 % al professionista e addebita all'acquirente il 5,5 % di commissione (più 3,50 $ sugli ordini piccoli).",
          "Der Preis kommt von jedem Profil: Gigs ab 5 $ bis zu Projekten in Tausenderhöhe. Fiverr behält ~20 % vom Freelancer ein und berechnet dem Käufer 5,5 % Servicegebühr (plus 3,50 $ bei kleinen Bestellungen).",
          "Le prix est fixé par chaque profil : des gigs dès 5 $ jusqu'à des projets de plusieurs milliers. Fiverr prélève ~20 % au freelance et facture à l'acheteur 5,5 % de frais de service (plus 3,50 $ sur les petites commandes).",
        ],
        fuente: { label: "fiverr.com/legal-portal", url: "https://www.fiverr.com/legal-portal/legal-terms/terms-of-service" },
      },
      {
        t: [
          "Upwork: comisión al profesional del 0-15 % (lo habitual, ~10 %) según lo facturado con ese cliente; al cliente, 3-5 % de tarifa de plataforma más una tasa de inicio de contrato de 0,99-14,99 $.",
          "Upwork: comissió al professional del 0-15 % (l'habitual, ~10 %) segons el facturat amb aquell client; al client, 3-5 % de tarifa de plataforma més una taxa d'inici de contracte de 0,99-14,99 $.",
          "Upwork: freelancer fee of 0-15% (typically ~10%) based on lifetime billings with that client; clients pay a 3-5% marketplace fee plus a contract initiation fee of $0.99-14.99.",
          "Upwork: commissione al professionista dello 0-15 % (di solito ~10 %) in base al fatturato con quel cliente; al cliente, 3-5 % di tariffa marketplace più una commissione di avvio contratto di 0,99-14,99 $.",
          "Upwork: Freelancer-Gebühr von 0-15 % (meist ~10 %), je nach Umsatz mit diesem Kunden; Kunden zahlen 3-5 % Marktplatzgebühr plus 0,99-14,99 $ Vertragsstart-Gebühr.",
          "Upwork : commission freelance de 0-15 % (souvent ~10 %) selon le facturé avec ce client ; côté client, 3-5 % de frais de plateforme plus des frais d'ouverture de contrat de 0,99-14,99 $.",
        ],
        fuente: { label: "upwork.com/legal", url: "https://www.upwork.com/legal" },
      },
    ],
    verdad: [
      "Puedes encontrar gente buenísima y barata, y también a quien desaparece a mitad. La plataforma se queda una parte de los dos lados, la conversación pasa por su chat y a menudo hay huso horario de por medio. Para piezas sueltas (un logo, una traducción) funciona; para la web entera de tu negocio, la suerte pesa mucho.",
      "Pots trobar gent boníssima i barata, i també qui desapareix a mitges. La plataforma s'emporta una part dels dos costats, la conversa passa pel seu xat i sovint hi ha fus horari pel mig. Per a peces soltes (un logotip, una traducció) funciona; per a la web sencera del teu negoci, la sort hi pesa molt.",
      "You can find brilliant, cheap people — and people who vanish mid-job. The platform takes a cut from both sides, the conversation runs through its chat and there is often a time zone in between. For one-off pieces (a logo, a translation) it works; for your business's whole site, luck weighs a lot.",
      "Puoi trovare persone bravissime ed economiche, e anche chi sparisce a metà. La piattaforma trattiene una parte da entrambi i lati, la conversazione passa dalla sua chat e spesso c'è un fuso orario di mezzo. Per pezzi singoli (un logo, una traduzione) funziona; per l'intero sito della tua attività, la fortuna pesa parecchio.",
      "Man kann großartige, günstige Leute finden — und welche, die mitten im Job verschwinden. Die Plattform nimmt auf beiden Seiten mit, die Unterhaltung läuft über ihren Chat, oft liegt eine Zeitzone dazwischen. Für Einzelstücke (ein Logo, eine Übersetzung) klappt es; für die ganze Website deines Betriebs wiegt das Glück schwer.",
      "Tu peux trouver des gens excellents et pas chers — et des gens qui disparaissent en cours de route. La plateforme prend une part des deux côtés, la conversation passe par son chat et il y a souvent un fuseau horaire entre vous. Pour des pièces isolées (un logo, une traduction), ça marche ; pour tout le site de ton commerce, la chance pèse lourd.",
    ],
  },
  {
    idx: "03",
    nombre: [
      "Agencia con tarifa pública",
      "Agència amb tarifa pública",
      "An agency with public rates",
      "Agenzia con tariffario pubblico",
      "Agentur mit öffentlicher Preisliste",
      "Agence avec tarif public",
    ],
    marcas: "PROWEB (Granollers) — proweb.cat",
    vistazo: {
      precioClave: ["3.000 € + IVA la web básica", "3.000 € + IVA la web bàsica", "€3,000 + VAT for a basic site", "3.000 € + IVA per il sito base", "3.000 € + MwSt. für die Basis-Website", "3.000 € + TVA pour le site de base"],
      costeNivel: 5, trabajoNivel: 2,
      quien: ["un equipo", "un equip", "a team", "un team", "ein Team", "une équipe"],
      propiedad: ["WordPress: pregúntalo", "WordPress: pregunta-ho", "WordPress: ask first", "WordPress: chiedi prima", "WordPress: vorher fragen", "WordPress : demande avant"],
      tiempo: ["semanas", "setmanes", "weeks", "settimane", "Wochen", "semaines"],
      paraQuien: ["proyecto grande que necesita equipo", "projecte gran que necessita equip", "a big project that needs a team", "progetto grande che richiede una squadra", "großes Projekt, das ein Team braucht", "gros projet qui demande une équipe"],
    },
    lineas: [
      {
        t: [
          "Branding (logo + universo gráfico): 2.000 € + IVA. Web informativa en WordPress: 3.000 € + IVA. Catálogo online: 4.000 €. Tienda online: 5.000 € (multi-idioma: +400 € y +30 €/mes).",
          "Branding (logotip + univers gràfic): 2.000 € + IVA. Web informativa en WordPress: 3.000 € + IVA. Catàleg online: 4.000 €. Botiga online: 5.000 € (multiidioma: +400 € i +30 €/mes).",
          "Branding (logo + graphic universe): €2,000 + VAT. Informational WordPress site: €3,000 + VAT. Online catalogue: €4,000. Online shop: €5,000 (multilingual: +€400 and +€30/mo).",
          "Branding (logo + universo grafico): 2.000 € + IVA. Sito informativo WordPress: 3.000 € + IVA. Catalogo online: 4.000 €. Negozio online: 5.000 € (multilingua: +400 € e +30 €/mese).",
          "Branding (Logo + grafisches Universum): 2.000 € + MwSt. Informative WordPress-Website: 3.000 € + MwSt. Online-Katalog: 4.000 €. Online-Shop: 5.000 € (mehrsprachig: +400 € und +30 €/Monat).",
          "Branding (logo + univers graphique) : 2.000 € + TVA. Site vitrine WordPress : 3.000 € + TVA. Catalogue en ligne : 4.000 €. Boutique en ligne : 5.000 € (multilingue : +400 € et +30 €/mois).",
        ],
        fuente: { label: "proweb.cat/preus", url: "https://proweb.cat/preus" },
      },
      {
        t: [
          "Servicios mensuales: mantenimiento web 120 €/mes + IVA · SEO 580 €/mes · redes sociales (8 posts, 3 redes + blog) 580 €/mes · pack PRO (todo junto) 980 €/mes. Sin permanencia. Packs de horas: de 46 €/h (10 h) a 40 €/h (30 h).",
          "Serveis mensuals: manteniment web 120 €/mes + IVA · SEO 580 €/mes · xarxes socials (8 posts, 3 xarxes + blog) 580 €/mes · pack PRO (tot junts) 980 €/mes. Sense permanència. Packs d'hores: de 46 €/h (10 h) a 40 €/h (30 h).",
          "Monthly services: site maintenance €120/mo + VAT · SEO €580/mo · social media (8 posts, 3 networks + blog) €580/mo · PRO pack (all together) €980/mo. No lock-in. Hour packs: from €46/h (10 h) to €40/h (30 h).",
          "Servizi mensili: manutenzione sito 120 €/mese + IVA · SEO 580 €/mese · social (8 post, 3 reti + blog) 580 €/mese · pack PRO (tutto insieme) 980 €/mese. Senza vincoli. Pacchetti ore: da 46 €/h (10 h) a 40 €/h (30 h).",
          "Monatliche Leistungen: Website-Wartung 120 €/Monat + MwSt. · SEO 580 €/Monat · Social Media (8 Posts, 3 Netzwerke + Blog) 580 €/Monat · PRO-Paket (alles zusammen) 980 €/Monat. Keine Bindung. Stundenpakete: von 46 €/h (10 h) bis 40 €/h (30 h).",
          "Services mensuels : maintenance du site 120 €/mois + TVA · SEO 580 €/mois · réseaux sociaux (8 posts, 3 réseaux + blog) 580 €/mois · pack PRO (tout inclus) 980 €/mois. Sans engagement. Packs d'heures : de 46 €/h (10 h) à 40 €/h (30 h).",
        ],
      },
    ],
    verdad: [
      "Es la referencia honesta a dos pueblos de aquí: tarifa completa publicada, equipo, procesos y un muro de clientes REALES (universidades, ayuntamientos) — lo que yo no paro de pedir a todo el mundo. Pagas estructura de agencia: precios +IVA y un mantenimiento mensual serio. Si tu proyecto es grande y necesita equipo, es dinero bien puesto.",
      "És la referència honesta a dos pobles d'aquí: tarifa completa publicada, equip, processos i un mur de clients REALS (universitats, ajuntaments) — el que jo no paro de demanar a tothom. Pagues estructura d'agència: preus +IVA i un manteniment mensual seriós. Si el teu projecte és gran i necessita equip, són diners ben posats.",
      "The honest reference two towns over: full published rate card, a team, processes and a wall of REAL clients (universities, town halls) — the thing I keep asking everyone to do. You pay for agency structure: prices +VAT and a serious monthly retainer. If your project is big and needs a team, that's money well spent.",
      "È il riferimento onesto a due paesi da qui: tariffario completo pubblicato, team, processi e un muro di clienti REALI (università, comuni) — quello che continuo a chiedere a tutti. Pagi la struttura di un'agenzia: prezzi +IVA e una manutenzione mensile seria. Se il tuo progetto è grande e serve una squadra, sono soldi ben spesi.",
      "Die ehrliche Referenz zwei Orte weiter: komplette öffentliche Preisliste, Team, Prozesse und eine Wand ECHTER Kunden (Universitäten, Rathäuser) — genau das, was ich von allen fordere. Du zahlst Agentur-Struktur: Preise +MwSt. und ein ernstes monatliches Retainer. Wenn dein Projekt groß ist und ein Team braucht, ist das gut angelegtes Geld.",
      "La référence honnête à deux villages d'ici : tarif complet publié, équipe, processus et un mur de clients RÉELS (universités, mairies) — exactement ce que je réclame à tout le monde. Tu paies la structure d'agence : prix +TVA et une maintenance mensuelle sérieuse. Si ton projet est gros et demande une équipe, c'est de l'argent bien placé.",
    ],
  },
  {
    idx: "04",
    nombre: [
      "Agencias de la zona sin tarifa publicada",
      "Agències de la zona sense tarifa publicada",
      "Local agencies with no published rates",
      "Agenzie della zona senza tariffario pubblico",
      "Agenturen der Gegend ohne öffentliche Preise",
      "Agences du coin sans tarif publié",
    ],
    marcas: "Perception · KMA Disseny · Creactitud",
    vistazo: {
      precioClave: ["presupuesto a medida (sin tarifa pública)", "pressupost a mida (sense tarifa pública)", "custom quote (no public rate)", "preventivo su misura (senza tariffario)", "individuelles Angebot (keine öffentlichen Preise)", "devis sur mesure (pas de tarif public)"],
      costeNivel: 4, trabajoNivel: 2,
      quien: ["un equipo", "un equip", "a team", "un team", "ein Team", "une équipe"],
      propiedad: ["según contrato", "segons contracte", "per contract", "secondo contratto", "je nach Vertrag", "selon contrat"],
      tiempo: ["semanas-meses", "setmanes-mesos", "weeks-months", "settimane-mesi", "Wochen-Monate", "semaines-mois"],
      paraQuien: ["si valoras reunión previa y portfolio", "si valores reunió prèvia i portfolio", "if you value a first meeting and portfolio", "se apprezzi incontro e portfolio", "wenn dir Gespräch und Portfolio wichtig sind", "si tu aimes la réunion préalable et le portfolio"],
    },
    lineas: [
      {
        t: [
          "En sus webs no hay tarifa publicada (comprobado el 8 de agosto de 2026): el precio sale de una reunión y un presupuesto a medida. Es lo normal del sector — también era lo mío antes de publicar la mía.",
          "A les seves webs no hi ha tarifa publicada (comprovat el 8 d'agost de 2026): el preu surt d'una reunió i un pressupost a mida. És el normal del sector — també era el meu abans de publicar la meva.",
          "Their sites publish no rate card (checked on 8 August 2026): the price comes out of a meeting and a custom quote. That's the industry norm — it was mine too before I published mine.",
          "Nei loro siti non c'è un tariffario pubblico (verificato l'8 agosto 2026): il prezzo nasce da un incontro e da un preventivo su misura. È la norma del settore — era anche la mia prima di pubblicare la mia.",
          "Auf ihren Websites steht keine Preisliste (geprüft am 8. August 2026): Der Preis entsteht aus einem Gespräch und einem individuellen Angebot. Das ist die Branchennorm — so war es bei mir auch, bevor ich meine veröffentlichte.",
          "Leurs sites ne publient aucun tarif (vérifié le 8 août 2026) : le prix vient d'une réunion et d'un devis sur mesure. C'est la norme du secteur — c'était la mienne aussi avant de publier la mienne.",
        ],
      },
    ],
    verdad: [
      "Que no publiquen precios no las hace sospechosas: hacen webs a medida con su equipo y su portfolio, y el presupuesto depende de cada caso. Lo que sí puedes pedir siempre: el precio por escrito antes de empezar y qué incluye exactamente. Si lo dan claro, van en serio; si no, pregunta dos veces.",
      "Que no publiquin preus no les fa sospitoses: fan webs a mida amb el seu equip i el seu portfolio, i el pressupost depèn de cada cas. El que sí que pots demanar sempre: el preu per escrit abans de començar i què inclou exactament. Si ho donen clar, van de debò; si no, pregunta dues vegades.",
      "Not publishing prices doesn't make them suspicious: they build custom sites with their team and portfolio, and the quote depends on each case. What you can always ask for: the price in writing before starting and what exactly it includes. If they're clear about it, they're serious; if not, ask twice.",
      "Non pubblicare i prezzi non le rende sospette: costruiscono siti su misura con il loro team e portfolio, e il preventivo dipende dal caso. Quello che puoi sempre chiedere: il prezzo per iscritto prima di iniziare e cosa include esattamente. Se lo danno chiaro, fanno sul serio; se no, chiedi due volte.",
      "Keine Preise zu veröffentlichen macht sie nicht verdächtig: Sie bauen individuelle Websites mit Team und Portfolio, und das Angebot hängt vom Fall ab. Was du immer verlangen kannst: den Preis schriftlich vor Beginn und was genau enthalten ist. Wenn das klar kommt, meinen sie es ernst; wenn nicht, frag zweimal nach.",
      "Ne pas publier de prix ne les rend pas suspectes : elles font des sites sur mesure avec leur équipe et leur portfolio, et le devis dépend de chaque cas. Ce que tu peux toujours exiger : le prix par écrit avant de commencer et ce qu'il inclut exactement. Si c'est clair, elles sont sérieuses ; sinon, redemande.",
    ],
  },
  {
    idx: "05",
    nombre: [
      "El taller (esto mismo)",
      "El taller (això mateix)",
      "The workshop (this very thing)",
      "Il laboratorio (questo stesso)",
      "Die Werkstatt (genau das hier)",
      "L'atelier (ceci même)",
    ],
    marcas: "WebProDev · Gerard · Cardedeu",
    vistazo: {
      precioClave: ["600–1.200 €, cerrado por escrito", "600–1.200 €, tancat per escrit", "€600–1,200, locked in writing", "600-1.200 €, chiuso per iscritto", "600-1.200 €, schriftlich fixiert", "600-1.200 €, fermé par écrit"],
      costeNivel: 3, trabajoNivel: 1,
      quien: ["Gerard, directo", "Gerard, directe", "Gerard, direct", "Gerard, diretto", "Gerard, direkt", "Gerard, direct"],
      propiedad: ["tuya desde el día 1", "teva des del dia 1", "yours from day 1", "tua dal giorno 1", "ab Tag 1 dein", "à toi dès le jour 1"],
      tiempo: ["7 días laborables", "7 dies hàbils", "7 working days", "7 giorni lavorativi", "7 Werktage", "7 jours ouvrés"],
      paraQuien: ["a medida, medida en público, con una persona al otro lado", "a mida, mesurada en públic, amb una persona a l'altra banda", "custom-made, measured publicly, one person on the other side", "su misura, misurato in pubblico, una persona dall'altra parte", "Maßarbeit, öffentlich gemessen, ein Mensch auf der anderen Seite", "sur mesure, mesuré publiquement, une personne en face"],
    },
    lineas: [
      {
        t: [
          "Landing 600 € · web completa 1.200 € · web con IA a medida 2.500 €. Precio cerrado POR ESCRITO antes de empezar: el número que firmas es el número que pagas.",
          "Landing 600 € · web completa 1.200 € · web amb IA a mida 2.500 €. Preu tancat PER ESCRIT abans de començar: el número que firmes és el número que pagues.",
          "Landing page €600 · full website €1,200 · site with custom AI €2,500. Price locked IN WRITING before starting: the number you sign is the number you pay.",
          "Landing 600 € · sito completo 1.200 € · sito con IA su misura 2.500 €. Prezzo chiuso PER ISCRITTO prima di iniziare: il numero che firmi è il numero che paghi.",
          "Landingpage 600 € · komplette Website 1.200 € · Website mit KI nach Maß 2.500 €. Preis vor Beginn SCHRIFTLICH fixiert: Die Zahl, die du unterschreibst, ist die Zahl, die du zahlst.",
          "Landing 600 € · site complet 1.200 € · site avec IA sur mesure 2.500 €. Prix fermé PAR ÉCRIT avant de commencer : le chiffre que tu signes est le chiffre que tu paies.",
        ],
      },
      {
        t: [
          "Web cuidada: 400 € de arranque + 100 €/mes (hosting, seguridad, copias, soporte por WhatsApp y 2 cambios al mes; el primer mes, gratis). Pieza suelta: 90 €. Vídeos para redes: 2 al mes por 250 € (sin web) o combos con web de 300-400 €/mes (primer mes, 150 €).",
          "Web cuidada: 400 € d'arrencada + 100 €/mes (allotjament, seguretat, còpies, suport per WhatsApp i 2 canvis al mes; el primer mes, gratis). Peça solta: 90 €. Vídeos per a xarxes: 2 al mes per 250 € (sense web) o combos amb web de 300-400 €/mes (primer mes, 150 €).",
          "Cared-for site: €400 kick-off + €100/mo (hosting, security, backups, WhatsApp support and 2 changes a month; the first month is free). Single piece: €90. Social videos: 2 a month for €250 (no site) or site combos at €300-400/mo (first month, €150).",
          "Sito curato: 400 € di avvio + 100 €/mese (hosting, sicurezza, backup, supporto WhatsApp e 2 modifiche al mese; il primo mese è gratis). Pezzo singolo: 90 €. Video per i social: 2 al mese a 250 € (senza sito) o combo con sito a 300-400 €/mese (primo mese, 150 €).",
          "Gepflegte Website: 400 € Start + 100 €/Monat (Hosting, Sicherheit, Backups, WhatsApp-Support und 2 Änderungen pro Monat; der erste Monat ist gratis). Einzelstück: 90 €. Social-Videos: 2 pro Monat für 250 € (ohne Website) oder Website-Combos für 300-400 €/Monat (erster Monat 150 €).",
          "Site soigné : 400 € de démarrage + 100 €/mois (hébergement, sécurité, sauvegardes, support WhatsApp et 2 modifications par mois ; le premier mois est offert). Pièce unique : 90 €. Vidéos réseaux : 2 par mois pour 250 € (sans site) ou combos avec site à 300-400 €/mois (premier mois, 150 €).",
        ],
      },
    ],
    verdad: [
      "Soy una persona física, no un equipo: hablas por WhatsApp con quien construye tu web, nada de tickets. A cambio, mi capacidad es la de una persona: si tu proyecto necesita cinco especialistas a la vez, la agencia de arriba es mejor opción y te lo digo sin problema. La velocidad de lo que hago se mide con la herramienta pública de Google, delante de ti.",
      "Sóc una persona física, no un equip: parles per WhatsApp amb qui construeix la teva web, res de tiquets. A canvi, la meva capacitat és la d'una persona: si el teu projecte necessita cinc especialistes alhora, l'agència de dalt és millor opció i t'ho dic sense problema. La velocitat del que faig es mesura amb l'eina pública de Google, davant teu.",
      "I'm one person, not a team: you talk on WhatsApp with the one building your site, no tickets. In return, my capacity is one person's: if your project needs five specialists at once, the agency above is the better option and I'll tell you so myself. The speed of what I build is measured with Google's public tool, in front of you.",
      "Sono una persona fisica, non un team: parli su WhatsApp con chi costruisce il tuo sito, niente ticket. In cambio, la mia capacità è quella di una persona: se il tuo progetto richiede cinque specialisti insieme, l'agenzia qui sopra è l'opzione migliore e te lo dico senza problemi. La velocità di ciò che costruisco si misura con lo strumento pubblico di Google, davanti a te.",
      "Ich bin eine Einzelperson, kein Team: Du sprichst per WhatsApp mit dem, der deine Website baut — keine Tickets. Dafür ist meine Kapazität die einer Person: Wenn dein Projekt fünf Spezialisten gleichzeitig braucht, ist die Agentur oben die bessere Wahl, und ich sage es dir selbst. Die Geschwindigkeit dessen, was ich baue, wird mit Googles öffentlichem Werkzeug gemessen — vor deinen Augen.",
      "Je suis une personne physique, pas une équipe : tu parles sur WhatsApp avec celui qui construit ton site, pas de tickets. En échange, ma capacité est celle d'une personne : si ton projet exige cinq spécialistes en même temps, l'agence au-dessus est la meilleure option et je te le dirai moi-même. La vitesse de ce que je construis se mesure avec l'outil public de Google, sous tes yeux.",
    ],
    taller: true,
  },
];

/* ── La matriz honesta: 7 preguntas × 5 modelos ─────────────────────────── */

type Celda = { s: "ok" | "mid" | "no" | "na"; t: Tup6 };
const C = (s: Celda["s"], t: Tup6): Celda => ({ s, t });

const COLUMNAS: Tup6[] = [
  ["Hazlo tú (Wix · IONOS · Arsys)", "Fes-ho tu (Wix · IONOS · Arsys)", "DIY (Wix · IONOS · Arsys)", "Fai da te (Wix · IONOS · Arsys)", "Selber machen (Wix · IONOS · Arsys)", "Fais-le toi (Wix · IONOS · Arsys)"],
  ["Marketplace freelance", "Mercat freelance", "Freelance marketplace", "Marketplace freelance", "Freelancer-Marktplatz", "Place de marché freelance"],
  ["Agencia con tarifa (PROWEB)", "Agència amb tarifa (PROWEB)", "Agency with rates (PROWEB)", "Agenzia con tariffe (PROWEB)", "Agentur mit Preisen (PROWEB)", "Agence avec tarif (PROWEB)"],
  ["Agencia sin tarifa", "Agència sense tarifa", "Agency without rates", "Agenzia senza tariffe", "Agentur ohne Preise", "Agence sans tarif"],
  ["El taller (yo)", "El taller (jo)", "The workshop (me)", "Il laboratorio (io)", "Die Werkstatt (ich)", "L'atelier (moi)"],
];

const PREGUNTAS: { q: Tup6; celdas: [Celda, Celda, Celda, Celda, Celda] }[] = [
  {
    q: ["¿Precio publicado y verificable?", "¿Preu publicat i verificable?", "Published, checkable price?", "Prezzo pubblicato e verificabile?", "Öffentlicher, prüfbarer Preis?", "Prix publié et vérifiable ?"],
    celdas: [
      C("ok", ["sí, en su web", "sí, a la seva web", "yes, on their site", "sì, sul loro sito", "ja, auf ihrer Seite", "oui, sur leur site"]),
      C("ok", ["sí, cada perfil", "sí, cada perfil", "yes, per profile", "sì, ogni profilo", "ja, pro Profil", "oui, par profil"]),
      C("ok", ["sí, tarifario completo", "sí, tarifari complet", "yes, full rate card", "sì, tariffario completo", "ja, komplette Liste", "oui, tarif complet"]),
      C("no", ["no; presupuesto", "no; pressupost", "no; quote only", "no; preventivo", "nein; nur Angebot", "non ; devis uniquement"]),
      C("ok", ["sí, y cerrado por escrito", "sí, i tancat per escrit", "yes, and locked in writing", "sì, e chiuso per iscritto", "ja, und schriftlich fixiert", "oui, et fermé par écrit"]),
    ],
  },
  {
    q: ["¿Hablas con quien lo construye?", "¿Parles amb qui ho construeix?", "Do you talk to the builder?", "Parli con chi lo costruisce?", "Sprichst du mit dem Erbauer?", "Tu parles avec celui qui construit ?"],
    celdas: [
      C("no", ["tickets y centro de ayuda", "tiquets i centre d'ajuda", "tickets & help center", "ticket e centro assistenza", "Tickets & Hilfecenter", "tickets et centre d'aide"]),
      C("mid", ["por el chat de la plataforma", "pel xat de la plataforma", "via the platform chat", "via chat della piattaforma", "über den Plattform-Chat", "via le chat de la plateforme"]),
      C("mid", ["comercial y equipo", "comercial i equip", "sales rep and team", "commerciale e team", "Vertrieb und Team", "commercial et équipe"]),
      C("mid", ["según el caso", "segons el cas", "depends", "dipende", "je nach Fall", "selon le cas"]),
      C("ok", ["WhatsApp directo conmigo", "WhatsApp directe amb mi", "direct WhatsApp with me", "WhatsApp diretto con me", "direktes WhatsApp mit mir", "WhatsApp direct avec moi"]),
    ],
  },
  {
    q: ["¿A medida, sin plantilla?", "¿A mida, sense plantilla?", "Custom-made, no template?", "Su misura, senza template?", "Maßarbeit, keine Vorlage?", "Sur mesure, sans template ?"],
    celdas: [
      C("no", ["plantilla", "plantilla", "template", "template", "Vorlage", "template"]),
      C("mid", ["depende del perfil", "depèn del perfil", "depends on the profile", "dipende dal profilo", "abhängig vom Profil", "selon le profil"]),
      C("ok", ["sí", "sí", "yes", "sì", "ja", "oui"]),
      C("ok", ["sí, habitualmente", "sí, habitualment", "yes, usually", "sì, di solito", "ja, meistens", "oui, en général"]),
      C("ok", ["sí, código a medida", "sí, codi a mida", "yes, custom code", "sì, codice su misura", "ja, maßgeschneiderter Code", "oui, code sur mesure"]),
    ],
  },
  {
    q: ["Si te vas, ¿te lo llevas?", "Si te'n vas, te l'emportes?", "If you leave, do you take it?", "Se te ne vai, lo porti via?", "Wenn du gehst, nimmst du es mit?", "Si tu pars, tu l'emportes ?"],
    celdas: [
      C("no", ["no: es de alquiler", "no: és de lloguer", "no: it's rented", "no: è in affitto", "nein: gemietet", "non : c'est loué"]),
      C("mid", ["según lo acordado", "segons el convingut", "as agreed", "come concordato", "wie vereinbart", "selon l'accord"]),
      C("mid", ["WordPress: pregúntalo", "WordPress: pregunta-ho", "WordPress: ask first", "WordPress: chiedi prima", "WordPress: vorher fragen", "WordPress : demande avant"]),
      C("na", ["depende del contrato", "depèn del contracte", "depends on the contract", "dipende dal contratto", "je nach Vertrag", "selon le contrat"]),
      C("ok", ["sí, a tu nombre desde el día 1", "sí, al teu nom des del dia 1", "yes, in your name from day 1", "sì, a tuo nome dal giorno 1", "ja, ab Tag 1 auf deinen Namen", "oui, à ton nom dès le jour 1"]),
    ],
  },
  {
    q: ["¿Quién la mantiene luego?", "¿Qui la manté després?", "Who maintains it afterwards?", "Chi la mantiene dopo?", "Wer pflegt sie danach?", "Qui l'entretient ensuite ?"],
    celdas: [
      C("mid", ["tú, dentro de tu cuota", "tu, dins la teva quota", "you, within your plan", "tu, nella tua quota", "du, innerhalb deines Plans", "toi, dans ta cotisation"]),
      C("no", ["nadie; pieza aparte", "ningú; peça a part", "no one; separate gig", "nessuno; lavoro a parte", "niemand; extra Auftrag", "personne ; mission à part"]),
      C("ok", ["120 €/mes + IVA publicado", "120 €/mes + IVA publicat", "€120/mo + VAT, published", "120 €/mese + IVA, pubblicato", "120 €/Monat + MwSt., öffentlich", "120 €/mois + TVA, publié"]),
      C("na", ["pregunta en la reunión", "pregunta a la reunió", "ask in the meeting", "chiedi all'incontro", "im Gespräch fragen", "demande en réunion"]),
      C("ok", ["100 €/mes; primer mes gratis", "100 €/mes; primer mes gratis", "€100/mo; first month free", "100 €/mese; primo mese gratis", "100 €/Monat; 1. Monat gratis", "100 €/mois ; 1er mois offert"]),
    ],
  },
  {
    q: ["Web básica: coste orientativo", "Web bàsica: cost orientatiu", "Basic site: ballpark cost", "Sito base: costo indicativo", "Basis-Website: ungefähre Kosten", "Site basique : coût indicatif"],
    celdas: [
      C("mid", ["0-400 €/año en cuotas + tus horas", "0-400 €/any en quotes + les teves hores", "€0-400/year in fees + your hours", "0-400 €/anno di quote + le tue ore", "0-400 €/Jahr an Gebühren + deine Stunden", "0-400 €/an de cotisation + tes heures"]),
      C("mid", ["gigs desde 5 $ + comisiones", "gigs des de 5 $ + comissions", "gigs from $5 + fees", "gig da 5 $ + commissioni", "Gigs ab 5 $ + Gebühren", "gigs dès 5 $ + commissions"]),
      C("ok", ["3.000 € + IVA publicado", "3.000 € + IVA publicat", "€3,000 + VAT, published", "3.000 € + IVA, pubblicato", "3.000 € + MwSt., öffentlich", "3.000 € + TVA, publié"]),
      C("na", ["presupuesto a medida", "pressupost a mida", "custom quote", "preventivo su misura", "individuelles Angebot", "devis sur mesure"]),
      C("ok", ["600-1.200 €, cerrado", "600-1.200 €, tancat", "€600-1,200, locked", "600-1.200 €, chiuso", "600-1.200 €, fixiert", "600-1.200 €, fermé"]),
    ],
  },
  {
    q: ["Su mejor momento (honesto)", "El seu millor moment (honest)", "Its best moment (honest)", "Il suo momento migliore (onesto)", "Ihr bester Moment (ehrlich)", "Son meilleur moment (honnête)"],
    celdas: [
      C("ok", ["validar una idea sin presupuesto", "validar una idea sense pressupost", "validating an idea with no budget", "validare un'idea senza budget", "eine Idee ohne Budget prüfen", "valider une idée sans budget"]),
      C("ok", ["piezas sueltas sabiendo elegir perfil", "peces soltes sabent triar perfil", "one-off pieces if you pick well", "pezzi singoli scegliendo bene", "Einzelstücke bei guter Profilwahl", "pièces isolées en choisissant bien"]),
      C("ok", ["proyecto grande con equipo y SEO continuo", "projecte gran amb equip i SEO continu", "a big project with a team and ongoing SEO", "progetto grande con team e SEO continua", "großes Projekt mit Team und laufendem SEO", "gros projet avec équipe et SEO continu"]),
      C("ok", ["si valoras reunión previa y portfolio", "si valores reunió prèvia i portfolio", "if you value a first meeting and portfolio", "se apprezzi incontro e portfolio", "wenn dir Gespräch und Portfolio wichtig sind", "si tu aimes la réunion préalable et le portfolio"]),
      C("ok", ["a medida, medida en público, con una persona al otro lado", "a mida, mesurada en públic, amb una persona a l'altra banda", "custom-made, measured publicly, one person on the other side", "su misura, misurato in pubblico, una persona dall'altra parte", "Maßarbeit, öffentlich gemessen, ein Mensch auf der anderen Seite", "sur mesure, mesuré publiquement, une personne en face"]),
    ],
  },
];

const SIMBOLO: Record<Celda["s"], { mark: string; cls: string }> = {
  ok: { mark: "✓", cls: "text-[#3E715C]" },
  mid: { mark: "◐", cls: "text-[#7A5C26]" },
  no: { mark: "✗", cls: "text-[#8C3A2E]" },
  na: { mark: "—", cls: "text-mute" },
};

/* ── v3.67: piezas visuales — barras y chips de un vistazo ──────────────
   Las barras son ORIENTATIVAS (1-5); el número real va siempre al lado.
   La gente no lee párrafos: mira, compara y decide. */

function Barra({ nivel, label, max = 5 }: { nivel: number; label: string; max?: number }) {
  return (
    <div className="min-w-[92px]">
      <div className="flex gap-[3px]">
        {Array.from({ length: max }).map((_, i) => (
          <span key={i} className={`h-[7px] flex-1 rounded-[2px] ${i < nivel ? "bg-ochre" : "bg-ink/10 dark:bg-nink/15"}`} />
        ))}
      </div>
      <span className="lbl mt-1 block text-[8.5px] text-mute">{label}</span>
    </div>
  );
}

function Chip({ txt, destacado = false }: { txt: string; destacado?: boolean }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-1 font-mono text-[10px] leading-none tracking-wide ${destacado ? "border-ochre/50 bg-ochre/10 text-ochre" : "border-ink/20 text-mute dark:border-nink/25"}`}>
      {txt}
    </span>
  );
}

/* ── Fuentes ────────────────────────────────────────────────────────────── */

const FUENTES: { nombre: string; url: string }[] = [
  { nombre: "Wix — planes (pago anual)", url: "https://www.wix.com/upgrade/website" },
  { nombre: "IONOS — creador de páginas web", url: "https://www.ionos.es/pagina-web" },
  { nombre: "Arsys — Web Básica", url: "https://www.arsys.net/website/basic" },
  { nombre: "Fiverr — condiciones del servicio", url: "https://www.fiverr.com/legal-portal/legal-terms/terms-of-service" },
  { nombre: "Upwork — condiciones legales", url: "https://www.upwork.com/legal" },
  { nombre: "PROWEB — tarifas publicadas", url: "https://proweb.cat/preus" },
  { nombre: "Perception — perception.es", url: "https://perception.es" },
  { nombre: "KMA Disseny — kmadisseny.es", url: "https://www.kmadisseny.es" },
  { nombre: "Creactitud — creactitud.com", url: "https://creactitud.com" },
];

export default function Comparativa() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <>
      <GuiaHero kicker={KICKER} title={TITLE} stand={STAND} meta={META} />

      {/* ── El golpe de vista (v3.67): 5 tarjetas, se entiende en 10 s ── */}
      <Reveal as="div" className="border-b border-ink/18 py-14 md:py-20">
        <p className="lbl text-ochre">
          {tr(lang, "el golpe de vista", "el cop d'ull", "at a glance", "a colpo d'occhio", "auf einen Blick", "d'un coup d'œil")}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {MODELOS.map((m) => (
            <div key={m.idx} className={`flex flex-col gap-3 rounded-xl border p-4 ${m.taller ? "border-ochre/40 bg-ochre/[0.05]" : "border-ink/15 dark:border-nink/15"}`}>
              <p className="lbl text-[10.5px] text-mute">{m.idx}</p>
              <h3 className="font-sans text-[15px] font-medium leading-tight">{pick6(lang, m.nombre)}</h3>
              <p className="lbl text-[10.5px] text-mute">{m.marcas}</p>
              <p className={`font-sans text-[19px] font-medium leading-snug ${m.taller ? "text-ochre" : "text-ink dark:text-nink"}`}>
                {pick6(lang, m.vistazo.precioClave)}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Barra nivel={m.vistazo.costeNivel} label={tr(lang, "coste", "cost", "cost", "costo", "Kosten", "coût")} />
                <Barra nivel={m.vistazo.trabajoNivel} label={tr(lang, "trabajo tuyo", "feina teva", "your work", "lavoro tuo", "deine Arbeit", "travail à toi")} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Chip txt={pick6(lang, m.vistazo.quien)} />
                <Chip txt={pick6(lang, m.vistazo.propiedad)} />
                <Chip txt={pick6(lang, m.vistazo.tiempo)} />
              </div>
              <p className="mt-auto font-mono text-[10.5px] leading-relaxed text-mute">→ {pick6(lang, m.vistazo.paraQuien)}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 font-mono text-[12px] text-mute">
          {tr(lang,
            "Barras orientativas (1–5) para leer de un vistazo; los números de verdad están en cada tarjeta y enlazados a su fuente.",
            "Barres orientatives (1–5) per llegir d'un cop d'ull; els números de veritat són a cada targeta i enllaçats a la seva font.",
            "Bars are orientative (1–5) for quick reading; the real numbers are on each card and linked to its source.",
            "Le barre sono indicative (1–5) per leggere d'un colpo; i numeri veri sono su ogni card e linkati alla fonte.",
            "Balken sind orientierend (1–5) für den schnellen Blick; die echten Zahlen stehen auf jeder Karte, mit Quellenlink.",
            "Les barres sont indicatives (1–5) pour lire d'un coup ; les vrais chiffres sont sur chaque carte, source liée.")}
        </p>
      </Reveal>

      {/* ── Los cinco modelos, con sus números ─────────────────────────── */}
      {MODELOS.map((m) => (
        <Reveal
          as="div"
          key={m.idx}
          className={`grid grid-cols-12 gap-y-6 border-b border-ink/18 py-14 md:gap-x-6 md:py-20 ${m.taller ? "bg-ochre/[0.04]" : ""}`}
        >
          <span className="lbl col-span-12 text-ochre md:col-span-1">{m.idx}</span>
          <div className="col-span-12 md:col-span-4">
            <h2 className="font-sans text-2xl font-medium tracking-tight md:text-[32px] md:leading-[1.15]">
              {pick6(lang, m.nombre)}
            </h2>
            <p className="lbl mt-4 text-mute">{m.marcas}</p>
            {/* v3.67: la franja visual de cada modelo */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
              <Barra nivel={m.vistazo.costeNivel} label={tr(lang, "coste", "cost", "cost", "costo", "Kosten", "coût")} />
              <Barra nivel={m.vistazo.trabajoNivel} label={tr(lang, "trabajo tuyo", "feina teva", "your work", "lavoro tuo", "deine Arbeit", "travail à toi")} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Chip txt={pick6(lang, m.vistazo.quien)} />
              <Chip txt={pick6(lang, m.vistazo.propiedad)} />
              <Chip txt={pick6(lang, m.vistazo.tiempo)} />
            </div>
            <p className="mt-4 font-sans text-[17px] font-medium leading-snug text-ochre">
              {pick6(lang, m.vistazo.precioClave)}
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <ul className="space-y-4">
              {m.lineas.map((li, i) => (
                <li key={i} className="font-mono text-[13.5px] leading-relaxed text-ink/92 md:text-[14.5px]">
                  {pick6(lang, li.t)}
                  {li.fuente && (
                    <>
                      {" "}
                      <a
                        href={li.fuente.url}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="whitespace-nowrap text-ochre underline decoration-ochre/40 underline-offset-4 transition-colors hover:decoration-ochre"
                      >
                        {li.fuente.label} ↗
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-l-2 border-ochre pl-5 font-mono text-[13.5px] leading-relaxed text-ink md:text-[14.5px]">
              {pick6(lang, m.verdad)}
            </p>
          </div>
        </Reveal>
      ))}

      {/* ── La matriz honesta ──────────────────────────────────────────── */}
      <Reveal as="div" className="border-b border-ink/18 py-14 md:py-20">
        <p className="lbl text-ochre">
          {tr(lang, "la tabla — siete preguntas, sin adjetivos", "la taula — set preguntes, sense adjectius", "the table — seven questions, no adjectives", "la tabella — sette domande, senza aggettivi", "die Tabelle — sieben Fragen, ohne Adjektive", "le tableau — sept questions, sans adjectifs")}
        </p>
        <h2 className="mt-5 max-w-3xl font-sans text-2xl font-medium tracking-tight md:text-[32px] md:leading-[1.15]">
          {tr(lang,
            "Lo mismo que me preguntaría yo antes de pagar a alguien.",
            "El mateix que em preguntaria jo abans de pagar algú.",
            "The same things I'd ask myself before paying anyone.",
            "Le stesse cose che chiederei io prima di pagare qualcuno.",
            "Dasselbe, was ich fragen würde, bevor ich jemanden bezahle.",
            "Les mêmes choses que je me demanderais avant de payer quelqu'un.")}
        </h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <thead>
              <tr>
                <th className="lbl w-[16%] border-b border-ink/18 pb-4 pr-4 align-bottom text-mute">{tr(lang, "pregunta", "pregunta", "question", "domanda", "Frage", "question")}</th>
                {COLUMNAS.map((c, i) => (
                  <th key={i} className={`lbl w-[16.8%] border-b border-ink/18 pb-4 pr-4 align-bottom ${i === 4 ? "text-ochre" : "text-ink"}`}>
                    {pick6(lang, c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PREGUNTAS.map((p, i) => (
                <tr key={i}>
                  <th className="border-b border-ink/18 py-4 pr-4 align-top font-mono text-[12.5px] font-normal leading-relaxed text-ink">
                    {pick6(lang, p.q)}
                  </th>
                  {p.celdas.map((c, j) => (
                    <td key={j} className={`border-b border-ink/18 py-4 pr-4 align-top font-mono text-[12.5px] leading-relaxed ${j === 4 ? "bg-ochre/[0.04]" : ""}`}>
                      <span className={`${SIMBOLO[c.s].cls} font-bold`}>{SIMBOLO[c.s].mark}</span>{" "}
                      <span className="text-ink/92">{pick6(lang, c.t)}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 font-mono text-[12.5px] leading-relaxed text-mute">
          {tr(lang,
            "✓ suficiente para la mayoría de casos · ◐ depende / parcial · ✗ no por defecto · — pregúntalo. Es mi lectura honesta con los datos públicos de arriba; la última fila dice cuándo GANA cada modelo, también los que no soy yo.",
            "✓ suficient per a la majoria de casos · ◐ depèn / parcial · ✗ no per defecte · — pregunta-ho. És la meva lectura honesta amb les dades públiques de dalt; l'última fila diu quan GUANYA cada model, també els que no sóc jo.",
            "✓ good enough for most cases · ◐ depends / partial · ✗ no by default · — ask. My honest read from the public data above; the last row says when each model WINS, including the ones that aren't me.",
            "✓ sufficiente per la maggior parte dei casi · ◐ dipende / parziale · ✗ no di default · — chiedilo. La mia lettura onesta dei dati pubblici qui sopra; l'ultima riga dice quando VINCE ogni modello, anche quelli che non sono io.",
            "✓ ausreichend für die meisten Fälle · ◐ kommt drauf an / teilweise · ✗ standardmäßig nein · — frag nach. Meine ehrliche Lesart der öffentlichen Daten oben; die letzte Zeile sagt, wann jedes Modell GEWINNT, auch die, die nicht ich bin.",
            "✓ suffisant dans la plupart des cas · ◐ ça dépend / partiel · ✗ non par défaut · — demande. Ma lecture honnête des données publiques ci-dessus ; la dernière ligne dit quand chaque modèle GAGNE, y compris ceux qui ne sont pas moi.")}
        </p>
      </Reveal>

      {/* ── Fuentes y marco honesto ────────────────────────────────────── */}
      <Reveal as="div" className="border-b border-ink/18 py-14 md:py-20">
        <p className="lbl text-ochre">
          {tr(lang, "las fuentes — compruébalo todo", "les fonts — comprova-ho tot", "the sources — check everything", "le fonti — controlla tutto", "die Quellen — prüf alles nach", "les sources — vérifie tout")}
        </p>
        <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-ink/92 md:text-[14.5px]">
          {tr(lang,
            `Todos los números salen de estas páginas oficiales, tal como estaban el ${pick6(lang, FECHA)}. Las cifras con «~» dependen del país, la divisa y si pagas mes o año: el número exacto de HOY está en su web, no en la mía.`,
            `Tots els números surten d'aquestes pàgines oficials, tal com estaven el ${pick6(lang, FECHA)}. Les xifres amb «~» depenen del país, la divisa i si pagues mes o any: el número exacte d'AVUI és a la seva web, no a la meva.`,
            `All figures come from these official pages, as they stood on ${pick6(lang, FECHA)}. Figures with «~» depend on country, currency and monthly vs yearly billing: today's exact number is on their site, not mine.`,
            `Tutte le cifre vengono da queste pagine ufficiali, com'erano il ${pick6(lang, FECHA)}. Le cifre con «~» dipendono da paese, valuta e pagamento mensile o annuale: il numero esatto di OGGI è sul loro sito, non sul mio.`,
            `Alle Zahlen stammen von diesen offiziellen Seiten, Stand ${pick6(lang, FECHA)}. Angaben mit «~» hängen von Land, Währung und Monats- oder Jahreszahlung ab: Die exakte Zahl von HEUTE steht auf ihrer Website, nicht auf meiner.`,
            `Tous les chiffres viennent de ces pages officielles, telles qu'elles étaient le ${pick6(lang, FECHA)}. Les montants avec « ~ » dépendent du pays, de la devise et du paiement mensuel ou annuel : le chiffre exact d'AUJOURD'HUI est sur leur site, pas sur le mien.`)}
        </p>
        <ul className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {FUENTES.map((f) => (
            <li key={f.url} className="font-mono text-[13px] leading-relaxed">
              <a
                href={f.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ochre hover:decoration-ochre"
              >
                {f.nombre} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl font-mono text-[12.5px] leading-relaxed text-mute">
          {tr(lang,
            "Marco honesto: las marcas citadas pertenecen a sus dueños y se nombran solo para comparar precios públicos y objetivos (publicidad comparativa lícita: Ley 3/1991, art. 11 — misma necesidad, datos contrastables, sin denigrar ni confundir). Ninguna de estas empresas me paga, me patrocina ni sabe quién soy. Los precios pueden cambiar en cualquier momento: si ves uno desactualizado, escríbeme y lo corrijo con la misma fecha de corrección al lado.",
            "Marc honest: les marques citades pertanyen als seus propietaris i es nomenen només per comparar preus públics i objectius (publicitat comparativa lícita: Llei 3/1991, art. 11 — mateixa necessitat, dades contrastables, sense denigrar ni confondre). Cap d'aquestes empreses em paga, em patrocina ni sap qui sóc. Els preus poden canviar en qualsevol moment: si en veus un desactualitzat, escriu-me i ho corregeixo amb la mateixa data de correcció al costat.",
            "Honest frame: the brands named belong to their owners and appear only to compare public, objective prices (lawful comparative advertising: Spain's Ley 3/1991, art. 11 — same need, verifiable data, no denigration, no confusion). None of these companies pays me, sponsors me or knows who I am. Prices can change at any time: if you spot an outdated one, write to me and I'll fix it with the correction date next to it.",
            "Cornice onesta: i marchi citati appartengono ai loro proprietari e sono nominati solo per confrontare prezzi pubblici e oggettivi (pubblicità comparativa lecita: Ley 3/1991, art. 11 — stesso bisogno, dati verificabili, senza denigrare né confondere). Nessuna di queste aziende mi paga, mi sponsorizza o sa chi sono. I prezzi possono cambiare in qualsiasi momento: se ne vedi uno non aggiornato, scrivimi e lo correggo con la data della correzione accanto.",
            "Ehrlicher Rahmen: Die genannten Marken gehören ihren Inhabern und werden nur genannt, um öffentliche, objektive Preise zu vergleichen (zulässige vergleichende Werbung: Ley 3/1991, Art. 11 — gleiches Bedürfnis, überprüfbare Daten, keine Herabsetzung, keine Verwechslung). Keine dieser Firmen bezahlt mich, sponsert mich oder weiß, wer ich bin. Preise können sich jederzeit ändern: Wenn du einen veralteten siehst, schreib mir und ich korrigiere ihn — mit dem Korrekturdatum daneben.",
            "Cadre honnête : les marques citées appartiennent à leurs propriétaires et ne sont nommées que pour comparer des prix publics et objectifs (publicité comparative licite : Ley 3/1991, art. 11 — même besoin, données vérifiables, sans dénigrer ni induire en erreur). Aucune de ces entreprises ne me paie, ne me sponsorise ni ne sait qui je suis. Les prix peuvent changer à tout moment : si tu en vois un périmé, écris-moi et je le corrige avec la date de correction à côté.")}
        </p>
      </Reveal>

      <GuiaCTA
        titulo={[
          "¿Hacemos números con tu caso, no con el de otro?",
          "¿Fem números amb el teu cas, no amb el d'un altre?",
          "Shall we run the numbers on YOUR case, not someone else's?",
          "Facciamo i conti sul TUO caso, non su quello di un altro?",
          "Rechnen wir mit DEINEM Fall, nicht mit dem eines anderen?",
          "On calcule avec TON cas, pas celui d'un autre ?",
        ]}
        wa={[
          "Hola Gerard, he leído la comparativa de precios (webprodev.eu/comparativa) y quiero ver números para mi caso: ",
          "Hola Gerard, he llegit la comparativa de preus (webprodev.eu/comparativa) i vull veure números per al meu cas: ",
          "Hi Gerard, I read the price comparison (webprodev.eu/en/comparativa) and I'd like numbers for my case: ",
          "Ciao Gerard, ho letto il confronto prezzi (webprodev.eu/it/comparativa) e vorrei i conti per il mio caso: ",
          "Hallo Gerard, ich habe den Preisvergleich gelesen (webprodev.eu/de/comparativa) und möchte Zahlen für meinen Fall: ",
          "Bonjour Gerard, j'ai lu le comparatif de prix (webprodev.eu/fr/comparativa) et je voudrais des chiffres pour mon cas : ",
        ]}
        otros={[
          {
            href: L("/presupuesto"),
            label: [
              "La calculadora: tu horquilla en 1 minuto",
              "La calculadora: la teva forquilla en 1 minut",
              "The calculator: your range in 1 minute",
              "La calcolatrice: la tua forchetta in 1 minuto",
              "Der Rechner: deine Spanne in 1 Minute",
              "La calculette : ta fourchette en 1 minute",
            ],
          },
          {
            href: L("/test"),
            label: [
              "El diagnóstico gratis de tu web actual",
              "El diagnòstic gratis de la teva web actual",
              "The free diagnosis of your current site",
              "La diagnosi gratuita del tuo sito attuale",
              "Die kostenlose Diagnose deiner aktuellen Website",
              "Le diagnostic gratuit de ton site actuel",
            ],
          },
        ]}
      />
    </>
  );
}
