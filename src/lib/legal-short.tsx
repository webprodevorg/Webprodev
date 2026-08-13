// v3.22 — versiones CORTAS (resumen cortés) de los tres documentos legales
// para IT/DE/FR. La versión completa y vinculante es la española (también hay
// EN completa); cada página corta enlaza a ambas al final.
import type { Lang } from "./i18n";

export type ShortSec = { id: string; titulo: string; intro?: string; items?: string[]; parrafo?: string };
export type ShortDoc = {
  numero: string; h1: string; h1em: string; bajada: string; actualizado: string;
  metaTitle: string; metaDesc: string;
  bannerPre: string; bannerLinkEs: string; bannerConn: string;
  secs: ShortSec[];
};

export const LEGAL_SHORT: Record<string, Record<string, ShortDoc>> = {
  it: {
    "aviso-legal": {
      numero: "doc. 01", h1: "Avviso", h1em: "legale.",
      bajada: "Questa è una sintesi in italiano, per cortesia. Il documento completo e giuridicamente vincolante è la versione spagnola: la trovi linkata qui sotto.",
      actualizado: "4 agosto 2026",
      metaTitle: "Avviso legale (sintesi) · WebProDev",
      metaDesc: "Sintesi in italiano dell'avviso legale di webprodev.eu: titolare, condizioni d'uso e proprietà intellettuale. Il testo completo e vincolante è quello in spagnolo.",
      bannerPre: "La versione completa e vincolante di questo documento è quella spagnola: ",
      bannerLinkEs: "leggi l'avviso legale in spagnolo",
      bannerConn: "o in inglese",
      secs: [
        { id: "titular", titulo: "Chi c'è dietro", items: [
          "Titolare: Gerard [Cognome] — persona fisica. WebProDev è il nome del laboratorio, non una società.",
          "DNI/NIF: [in attesa]",
          "Domicilio: Barcellona, Catalogna, Spagna [in attesa]",
          "Contatto: webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52",
          "Attività: design e sviluppo web, manutenzione e soluzioni di intelligenza artificiale per autonomi e PMI.",
        ]},
        { id: "uso", titulo: "Condizioni, in breve", items: [
          "Navigazione libera, senza registrazione. Gli strumenti (test e calcolatrice) danno stime informative: il preventivo chiuso si conferma sempre per iscritto.",
          "Vietato: analizzare siti di terzi senza autorizzazione, danneggiare o sovraccaricare i sistemi, riusare i contenuti a fini commerciali senza consenso.",
          "Testi, design, codice e animazioni sono opera di WebProDev e sono protetti; i casi di studio si pubblicano con il permesso dei clienti.",
          "I report automatici del test sono misurazioni puntuali e orientative, non consulenza vincolante. Non rispondiamo di guasti di terzi (hosting, provider).",
          "Legge applicabile: quella spagnola.",
        ]},
      ],
    },
    privacidad: {
      numero: "doc. 02", h1: "La tua", h1em: "privacy.",
      bajada: "Versione breve in italiano, per cortesia: questa web raccoglie il minimo, non ti traccia e non vende niente a nessuno. Il documento completo e vincolante è quello spagnolo, linkato qui sotto.",
      actualizado: "4 agosto 2026",
      metaTitle: "Informativa privacy (sintesi) · WebProDev",
      metaDesc: "Sintesi in italiano della privacy policy di webprodev.eu: quali dati trattiamo, perché, con chi e i tuoi diritti GDPR. Il testo completo è quello in spagnolo.",
      bannerPre: "La versione completa e vincolante di questo documento è quella spagnola: ",
      bannerLinkEs: "leggi l'informativa privacy in spagnolo",
      bannerConn: "o in inglese",
      secs: [
        { id: "responsable", titulo: "Titolare del trattamento", items: [
          "Titolare: Gerard [Cognome] (persona fisica · WebProDev) · DNI/NIF [in attesa]",
          "Domicilio: Barcellona, Catalogna, Spagna",
          "Contatto privacy: webprodev.eu@gmail.com",
        ]},
        { id: "datos", titulo: "Cosa trattiamo, in tre righe", items: [
          "Il test: salviamo nome, email (e telefono se lo lasci) e i risultati del test nella base dati del laboratorio, per inviarti il report e, se accetti, aggiornamenti utili sulla tua attività. Ogni email ha un link di disiscrizione immediata.",
          "La calcolatrice: se chiedi il piano via email, salviamo email, risposte e piano calcolato per inviartelo (e, se accetti, consigli settimanali). Senza richiesta, nulla esce dal dispositivo.",
          "Il contatto diretto (email o WhatsApp): trattiamo ciò che ci racconti per risponderti e, se c'è un incarico, per gestire preventivo, progetto e fatturazione.",
          "Condivisione: hosting Vercel (USA); se attivi il report IA, il testo pubblico del sito analizzato va una tantum all'API di NVIDIA (NIM); WhatsApp solo se ci scrivi lì. Mai dati a venditori, broker o analytics di terzi.",
        ]},
        { id: "derechos", titulo: "I tuoi diritti",
          parrafo: "Puoi esercitare accesso, rettifica, cancellazione, opposizione, limitazione e portabilità scrivendo a webprodev.eu@gmail.com. Risposta entro un mese. E puoi reclamare all'AEPD (www.aepd.es)." },
      ],
    },
    cookies: {
      numero: "doc. 03", h1: "Senza", h1em: "cookie.",
      bajada: "Versione breve in italiano, per cortesia: questa web non usa cookie. Il documento completo è quello spagnolo, linkato qui sotto.",
      actualizado: "4 agosto 2026",
      metaTitle: "Cookie policy (sintesi) · WebProDev",
      metaDesc: "Sintesi in italiano: webprodev.eu non usa cookie di tracciamento, analytics né pubblicità. Solo archiviazione locale tecnica che non esce dal tuo browser.",
      bannerPre: "La versione completa e vincolante di questo documento è quella spagnola: ",
      bannerLinkEs: "leggi la cookie policy in spagnolo",
      bannerConn: "o in inglese",
      secs: [
        { id: "corta", titulo: "La risposta corta", items: [
          "Cookie di tracciamento: no.",
          "Analytics (Google Analytics, Matomo, Meta Pixel…): no.",
          "Pubblicità o remarketing: no.",
          "Font, immagini e video si servono da questo stesso server, senza chiamate a terzi.",
        ]},
        { id: "tecnico", titulo: "Solo archiviazione locale tecnica",
          parrafo: "Il browser conserva alcune note tecniche sul tuo dispositivo (localStorage/sessionStorage), che non viaggiano mai a nessun server: wpd_cookies_v1 (ricorda che hai letto l'avviso), wpd_intro (non ripete l'animazione di entrata), wpd_theme (tema chiaro/scuro) e marcatori di animazione in memoria. Puoi cancellare tutto dalle impostazioni del browser in due clic." },
      ],
    },
  },
  de: {
    "aviso-legal": {
      numero: "doc. 01", h1: "Impressum", h1em: "(Kurzfassung).",
      bajada: "Dies ist eine deutsche Kurzfassung als Gefälligkeit. Das vollständige, rechtlich verbindliche Dokument ist die spanische Fassung: unten verlinkt.",
      actualizado: "4. August 2026",
      metaTitle: "Impressum (Kurzfassung) · WebProDev",
      metaDesc: "Deutsche Kurzfassung des Impressums von webprodev.eu: Betreiber, Nutzungsbedingungen und geistiges Eigentum. Der vollständige, verbindliche Text steht auf Spanisch.",
      bannerPre: "Die vollständige, verbindliche Fassung dieses Dokuments ist die spanische: ",
      bannerLinkEs: "lies das Impressum auf Spanisch",
      bannerConn: "oder auf Englisch",
      secs: [
        { id: "titular", titulo: "Wer dahinter steht", items: [
          "Betreiber: Gerard [Nachname] — eine natürliche Person. WebProDev ist der Name der Werkstatt, keine Gesellschaft.",
          "Steuer-ID (DNI/NIF): [ausstehend]",
          "Anschrift: Barcelona, Katalonien, Spanien [ausstehend]",
          "Kontakt: webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52",
          "Tätigkeit: Webdesign und -entwicklung, Wartung und KI-Lösungen für Selbstständige und KMU.",
        ]},
        { id: "uso", titulo: "Bedingungen, kurz", items: [
          "Freies Surfen, ohne Anmeldung. Die Werkzeuge (Test und Rechner) liefern Schätzwerte: Das feste Angebot wird immer schriftlich bestätigt.",
          "Verboten: Websites Dritter ohne Genehmigung analysieren, Systeme beschädigen oder überlasten, Inhalte ohne Zustimmung kommerziell nutzen.",
          "Texte, Design, Code und Animationen stammen von WebProDev und sind geschützt; Fallstudien erscheinen mit Erlaubnis der Kunden.",
          "Die automatischen Berichte des Tests sind punktuelle, orientierende Messungen, keine verbindliche Beratung. Keine Haftung für Ausfälle Dritter (Hosting, Provider).",
          "Anwendbares Recht: spanisches Recht.",
        ]},
      ],
    },
    privacidad: {
      numero: "doc. 02", h1: "Dein", h1em: "Datenschutz.",
      bajada: "Kurzfassung auf Deutsch als Gefälligkeit: Diese Website sammelt das Minimum, trackt dich nicht und verkauft nichts an niemanden. Das vollständige, verbindliche Dokument ist die spanische Fassung, unten verlinkt.",
      actualizado: "4. August 2026",
      metaTitle: "Datenschutzerklärung (Kurzfassung) · WebProDev",
      metaDesc: "Deutsche Kurzfassung der Datenschutzerklärung von webprodev.eu: welche Daten, warum, mit wem — und deine DSGVO-Rechte. Volltext auf Spanisch.",
      bannerPre: "Die vollständige, verbindliche Fassung dieses Dokuments ist die spanische: ",
      bannerLinkEs: "lies die Datenschutzerklärung auf Spanisch",
      bannerConn: "oder auf Englisch",
      secs: [
        { id: "responsable", titulo: "Verantwortlicher", items: [
          "Verantwortlicher: Gerard [Nachname] (natürliche Person · WebProDev) · Steuer-ID [ausstehend]",
          "Anschrift: Barcelona, Katalonien, Spanien",
          "Datenschutz-Kontakt: webprodev.eu@gmail.com",
        ]},
        { id: "datos", titulo: "Was wir verarbeiten, in drei Zeilen", items: [
          "Der Test: Wir speichern Name, E-Mail (und Telefon, falls angegeben) sowie die Testergebnisse in der Datenbank des Studios, um dir den Bericht zu schicken und — wenn du zustimmst — nützliche Hinweise zu deinem Geschäft. Jede E-Mail enthält einen direkten Abmeldelink.",
          "Der Rechner: Wenn du den Plan per E-Mail anforderst, speichern wir E-Mail, Antworten und den berechneten Plan, um ihn dir zu schicken (und auf Wunsch wöchentliche Hinweise). Ohne Anfrage verlässt nichts dein Gerät.",
          "Der direkte Kontakt (E-Mail oder WhatsApp): Wir verarbeiten, was du uns erzählst, um zu antworten und bei einem Auftrag Angebot, Projekt und Rechnung zu verwalten.",
          "Weitergabe: Hosting Vercel (USA); aktivierst du den KI-Bericht, geht der öffentliche Text der analysierten Website einmalig an die NVIDIA(NIM)-API; WhatsApp nur, wenn du uns dort schreibst. Niemals Daten an Werber, Broker oder Dritt-Analytics.",
        ]},
        { id: "derechos", titulo: "Deine Rechte",
          parrafo: "Zugriff, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit kannst du jederzeit per E-Mail an webprodev.eu@gmail.com ausüben. Antwort innerhalb eines Monats. Und du kannst dich bei der AEPD beschweren (www.aepd.es)." },
      ],
    },
    cookies: {
      numero: "doc. 03", h1: "Ohne", h1em: "Cookies.",
      bajada: "Kurzfassung auf Deutsch als Gefälligkeit: Diese Website benutzt keine Cookies. Das vollständige Dokument ist die spanische Fassung, unten verlinkt.",
      actualizado: "4. August 2026",
      metaTitle: "Cookie-Richtlinie (Kurzfassung) · WebProDev",
      metaDesc: "Deutsche Kurzfassung: webprodev.eu nutzt keine Tracking-Cookies, keine Analytics, keine Werbung. Nur technischer Lokalspeicher, der deinen Browser nie verlässt.",
      bannerPre: "Die vollständige, verbindliche Fassung dieses Dokuments ist die spanische: ",
      bannerLinkEs: "lies die Cookie-Richtlinie auf Spanisch",
      bannerConn: "oder auf Englisch",
      secs: [
        { id: "corta", titulo: "Die kurze Antwort", items: [
          "Tracking-Cookies: nein.",
          "Analytics (Google Analytics, Matomo, Meta Pixel…): nein.",
          "Werbung oder Remarketing: nein.",
          "Schriften, Bilder und Videos kommen von diesem Server, ohne Aufrufe an Dritte.",
        ]},
        { id: "tecnico", titulo: "Nur technischer Lokalspeicher",
          parrafo: "Der Browser hält ein paar technische Notizen auf deinem Gerät (localStorage/sessionStorage), die nie zu einem Server wandern: wpd_cookies_v1 (merkt sich, dass du den Hinweis gelesen hast), wpd_intro (wiederholt die Einstiegsanimation nicht), wpd_theme (helles/dunkles Theme) und Animations-Merker im Speicher. Du kannst alles in zwei Klicks in den Browser-Einstellungen löschen." },
      ],
    },
  },
  fr: {
    "aviso-legal": {
      numero: "doc. 01", h1: "Mentions", h1em: "légales.",
      bajada: "Ceci est un résumé en français, par courtoisie. Le document complet et juridiquement contraignant est la version espagnole : liée ci-dessous.",
      actualizado: "4 août 2026",
      metaTitle: "Mentions légales (résumé) · WebProDev",
      metaDesc: "Résumé en français des mentions légales de webprodev.eu : éditeur, conditions d'utilisation et propriété intellectuelle. Le texte complet et contraignant est en espagnol.",
      bannerPre: "La version complète et contraignante de ce document est la version espagnole : ",
      bannerLinkEs: "lis les mentions légales en espagnol",
      bannerConn: "ou en anglais",
      secs: [
        { id: "titular", titulo: "Qui est derrière", items: [
          "Éditeur : Gerard [Nom] — une personne physique. WebProDev est le nom de l'atelier, pas une société.",
          "Identifiant fiscal (DNI/NIF) : [en attente]",
          "Domicile : Barcelone, Catalogne, Espagne [en attente]",
          "Contact : webprodev.eu@gmail.com · WhatsApp +34 674 97 97 52",
          "Activité : design et développement web, maintenance et solutions d'intelligence artificielle pour indépendants et PME.",
        ]},
        { id: "uso", titulo: "Conditions, en bref", items: [
          "Navigation libre, sans inscription. Les outils (test et calculette) donnent des estimations : le devis ferme est toujours confirmé par écrit.",
          "Interdit : analyser des sites tiers sans autorisation, endommager ou surcharger les systèmes, réutiliser les contenus à des fins commerciales sans accord.",
          "Textes, design, code et animations sont l'œuvre de WebProDev et sont protégés ; les études de cas sont publiées avec l'accord des clients.",
          "Les rapports automatiques du test sont des mesures ponctuelles et indicatives, pas un conseil engageant. Aucune responsabilité pour les pannes de tiers (hébergeur, fournisseurs).",
          "Droit applicable : le droit espagnol.",
        ]},
      ],
    },
    privacidad: {
      numero: "doc. 02", h1: "Ta", h1em: "confidentialité.",
      bajada: "Résumé en français, par courtoisie : ce site collecte le minimum, ne te piste pas et ne vend rien à personne. Le document complet et contraignant est la version espagnole, liée ci-dessous.",
      actualizado: "4 août 2026",
      metaTitle: "Politique de confidentialité (résumé) · WebProDev",
      metaDesc: "Résumé en français de la politique de confidentialité de webprodev.eu : quelles données, pourquoi, avec qui — et tes droits RGPD. Texte complet en espagnol.",
      bannerPre: "La version complète et contraignante de ce document est la version espagnole : ",
      bannerLinkEs: "lis la politique de confidentialité en espagnol",
      bannerConn: "ou en anglais",
      secs: [
        { id: "responsable", titulo: "Responsable du traitement", items: [
          "Responsable : Gerard [Nom] (personne physique · WebProDev) · identifiant fiscal [en attente]",
          "Domicile : Barcelone, Catalogne, Espagne",
          "Contact confidentialité : webprodev.eu@gmail.com",
        ]},
        { id: "datos", titulo: "Ce qu'on traite, en trois lignes", items: [
          "Le test : nous conservons ton nom, ton e-mail (et ton téléphone si tu le laisses) ainsi que les résultats du test dans la base de données de l'atelier, pour t'envoyer le rapport et, si tu acceptes, des conseils utiles sur ton activité. Chaque e-mail contient un lien de désinscription immédiate.",
          "La calculette : si tu demandes le plan par e-mail, nous conservons ton e-mail, tes réponses et le plan calculé pour te l'envoyer (et, si tu acceptes, des conseils hebdomadaires). Sans demande, rien ne quitte ton appareil.",
          "Le contact direct (e-mail ou WhatsApp) : on traite ce que tu choisis de nous raconter pour te répondre et, s'il y a commande, pour gérer devis, projet et facturation.",
          "Partage : hébergement Vercel (États-Unis) ; si tu actives le rapport IA, le texte public du site analysé part une fois à l'API de NVIDIA (NIM) ; WhatsApp seulement si tu nous y écris. Jamais de données à des vendeurs, courtiers ou analytics tiers.",
        ]},
        { id: "derechos", titulo: "Tes droits",
          parrafo: "Accès, rectification, effacement, opposition, limitation et portabilité : écris à webprodev.eu@gmail.com. Réponse sous un mois. Et tu peux saisir l'AEPD (www.aepd.es)." },
      ],
    },
    cookies: {
      numero: "doc. 03", h1: "Sans", h1em: "cookies.",
      bajada: "Résumé en français, par courtoisie : ce site n'utilise pas de cookies. Le document complet est la version espagnole, liée ci-dessous.",
      actualizado: "4 août 2026",
      metaTitle: "Politique de cookies (résumé) · WebProDev",
      metaDesc: "Résumé en français : webprodev.eu n'utilise ni cookies de suivi, ni analytics, ni publicité. Seulement du stockage local technique qui ne quitte pas ton navigateur.",
      bannerPre: "La version complète et contraignante de ce document est la version espagnole : ",
      bannerLinkEs: "lis la politique de cookies en espagnol",
      bannerConn: "ou en anglais",
      secs: [
        { id: "corta", titulo: "La réponse courte", items: [
          "Cookies de suivi : non.",
          "Analytics (Google Analytics, Matomo, Meta Pixel…) : non.",
          "Publicité ou remarketing : non.",
          "Polices, images et vidéos sont servies depuis ce serveur, sans appels à des tiers.",
        ]},
        { id: "tecnico", titulo: "Seulement du stockage local technique",
          parrafo: "Le navigateur garde quelques notes techniques sur ton appareil (localStorage/sessionStorage), qui ne voyagent jamais vers un serveur : wpd_cookies_v1 (se souvient que tu as lu l'avis), wpd_intro (ne rejoue pas l'animation d'entrée), wpd_theme (thème clair/sombre) et des marqueurs d'animation en mémoire. Tu peux tout effacer en deux clics dans les réglages du navigateur." },
      ],
    },
  },
};
