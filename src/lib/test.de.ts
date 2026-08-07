// v3.22 — Der Test auf Deutsch (1:1-Übersetzung von test.ts: Fragen, Profile,
// WhatsApp-Nachrichten). Gleiche IDs, Punkte, Marken und Verzweigungen: die
// Logik bleibt unangetastet — nur der Text für den Besucher ändert sich.
import type { Pregunta, Perfil, MensajeWA } from "./test";

export const PREGUNTAS_DE: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "Womit beschäftigt sich dein Geschäft?",
    sub: "Damit ich dir Beispiele aus deiner Welt gebe, keine allgemeinen.",
    opciones: [
      { texto: "Laden oder lokaler Handel", puntos: 0, marca: "Laden" },
      { texto: "Restaurant, Bar oder Gastgewerbe", puntos: 0, marca: "Gastgewerbe" },
      { texto: "Klinik, Gesundheit oder Wellness", puntos: 0, marca: "Klinik" },
      { texto: "Renovierungen, Bau oder technische Dienste", puntos: 0, marca: "Renovierungen" },
      { texto: "Büro oder Dienstleistungen (Beratung, Immobilien…)", puntos: 0, marca: "Dienstleistungen" },
      { texto: "Etwas anderes", puntos: 0, marca: "lokales Geschäft" },
    ],
  },

  // ── Zweig MIT Website ──
  movil: {
    id: "movil",
    texto: "Öffne deine Website jetzt auf deinem Handy. Wie sieht sie aus?",
    sub: "Die meisten deiner Kunden schauen aus der Hosentasche, nicht vom Computer.",
    opciones: [
      { texto: "Perfekt: mühelos zu lesen und zu bedienen", puntos: 3 },
      { texto: "Geht so, aber man muss zoomen", puntos: 1, marca: "auf dem Handy sieht sie mäßig aus" },
      { texto: "Schlecht: unmögliche Buttons, winzige Schrift", puntos: 0, marca: "auf dem Handy sieht sie furchtbar aus" },
      { texto: "Ich hatte es ehrlich gesagt nie angeschaut", puntos: 1, marca: "ich hatte meine Website nie auf dem Handy angesehen" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "In derselben mobilen Ansicht: Kannst du dich selbst mit EINEM Tippen anrufen?",
    opciones: [
      { texto: "Ja, ich tippe auf die Nummer und es ruft an", puntos: 3 },
      { texto: "Nein: man muss sie merken und eintippen", puntos: 0, marca: "meine Telefonnummer ist nicht anklickbar" },
      { texto: "Die Telefonnummer ist nicht einmal sichtbar", puntos: 0, marca: "die Telefonnummer ist versteckt" },
    ],
  },
  carga: {
    id: "carga",
    texto: "Wie lange braucht sie zum Öffnen? Zähl im Kopf: „einundzwanzig, zweiundzwanzig…“",
    opciones: [
      { texto: "Öffnet fast sofort", puntos: 3 },
      { texto: "Drei Sekunden oder mehr, mit Geduld", puntos: 0, marca: "meine Website lädt langsam" },
      { texto: "Keine Ahnung — das müsst ihr messen", puntos: 2, marca: "ich weiß nicht, ob sie schnell lädt" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "Wann hast du zuletzt etwas auf der Website geändert?",
    sub: "Ein Text, ein Foto, Öffnungszeiten. Irgendetwas.",
    opciones: [
      { texto: "Diesen Monat", puntos: 3 },
      { texto: "Vor ein paar Monaten", puntos: 2 },
      { texto: "Vor über einem Jahr", puntos: 0, marca: "die Website wurde über ein Jahr nicht angefasst" },
      { texto: "Ich müsste jemanden fragen und der Aufwand schreckt mich ab", puntos: 1, marca: "etwas auf meiner Website zu ändern ist ein Akt" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Sei ehrlich: Wie viele Leute kontaktieren dich pro Woche ÜBER die Website?",
    opciones: [
      { texto: "Mehrere, Woche für Woche", puntos: 3 },
      { texto: "Ab und zu kommt einer", puntos: 2 },
      { texto: "Fast keiner, wenn ich ehrlich bin", puntos: 1, marca: "die Website bringt mir fast keine Anfragen" },
      { texto: "Keiner. Die Website ist eine Ausgabe, kein Werkzeug", puntos: 0, marca: "die Website bringt mir niemanden" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "Es ist 23:47 an einem Sonntag und jemand schreibt dir wegen eines Preises. Was passiert?",
    opciones: [
      { texto: "Sofortige Antwort (automatisches System)", puntos: 3 },
      { texto: "Nichts, bis ich am Montag öffne — falls ich überhaupt ans Antworten denke", puntos: 1, marca: "Nachrichten außerhalb der Öffnungszeiten kühlen ab" },
      { texto: "Ich weiß nicht einmal, ob mir Leute nachts schreiben", puntos: 1, marca: "ich weiß nicht, ob mir nachts jemand schreibt" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Google „deine Dienstleistung + deine Stadt“, wie es ein Kunde täte. Taucht du auf?",
    opciones: [
      { texto: "Ja, unter den ersten", puntos: 3 },
      { texto: "Ich tauche auf, aber vergraben", puntos: 1, marca: "ich bin bei Google vergraben" },
      { texto: "Nicht mal auf Seite drei", puntos: 0, marca: "ich bin bei Google unsichtbar" },
      { texto: "Habe es nie versucht", puntos: 1, marca: "ich habe nie nach mir gesucht" },
    ],
  },

  // ── Zweig OHNE Website ──
  ficha: {
    id: "ficha",
    texto: "Reden wir über dein Google-Unternehmensprofil: ist es beansprucht und gepflegt?",
    sub: "Echte Öffnungszeiten, eigene Fotos, beantwortete Bewertungen.",
    opciones: [
      { texto: "Ja, ich pflege es mit Liebe", puntos: 3 },
      { texto: "Es existiert, aber vernachlässigt", puntos: 1, marca: "das Google-Profil ist verwildert" },
      { texto: "Ich weiß nicht einmal, ob ich eines habe", puntos: 0, marca: "ich habe mein Google-Profil nicht im Griff" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "Hat dich ein Kunde schon mal gefragt: „Haben Sie eine Website?“",
    opciones: [
      { texto: "Ja, mehr als einmal", puntos: 0, marca: "Kunden fragen nach meiner Website und ich habe keine" },
      { texto: "Ein-, zweimal", puntos: 1, marca: "ich wurde schon mal nach einer Website gefragt" },
      { texto: "Nicht dass ich wüsste", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "Wie kommen deine Neukunden heutzutage zu dir?",
    opciones: [
      { texto: "Mundpropaganda, fast alles", puntos: 2, marca: "ich lebe von Mundpropaganda" },
      { texto: "Soziale Medien", puntos: 2, marca: "ich lebe von Instagram/Social Media" },
      { texto: "Sie gehen am Laden vorbei", puntos: 1, marca: "ich lebe vom Laufverkehr" },
      { texto: "Sie kommen nicht mehr wie früher, ehrlich gesagt", puntos: 0, marca: "die Kunden kommen nicht mehr wie früher" },
    ],
  },

  // ── Gemeinsamer Abschluss ──
  competencia: {
    id: "competencia",
    texto: "Schau dir die Website deines direktesten Konkurrenten an. Ist sie besser als deine?",
    opciones: [
      { texto: "Ja, und es ärgert mich, das zuzugeben", puntos: 0, marca: "meine Konkurrenz ist mir online voraus" },
      { texto: "Nein, ich liege vorn", puntos: 3 },
      { texto: "Wir sind beide gleich schlecht dran, mit Verlaub", puntos: 1, marca: "meine ganze Branche hinkt online hinterher" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "Wenn die Website dir nur EINE Sache besorgen könnte, welche wäre das?",
    opciones: [
      { texto: "Kunden, die zur Tür hereinkommen", puntos: 0, marca: "ich will mehr Kunden im Laden" },
      { texto: "Termine, ohne den Hörer abzunehmen", puntos: 0, marca: "ich will Termine ohne Anrufe" },
      { texto: "Mehr Anrufe und WhatsApps wegen Angeboten", puntos: 0, marca: "ich will mehr Angebotsanfragen" },
      { texto: "Direkt online verkaufen", puntos: 0, marca: "ich will online verkaufen" },
      { texto: "Man erwartet nur, dass man „da ist“ — ich traue dem nicht so", puntos: 1, marca: "ich bin Websites gegenüber skeptisch" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "Wie viel ECHTE Zeit kannst du persönlich pro Woche in die Website stecken?",
    opciones: [
      { texto: "Null: sie soll ohne mich funktionieren", puntos: 0, marca: "ich kann keine Zeit investieren" },
      { texto: "Ein Stündchen für Fotos oder Texte", puntos: 2 },
      { texto: "So viel wie nötig, ich bin dabei", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "Was hat dich bisher zurückgehalten?",
    opciones: [
      { texto: "Das Geld und die Angst, abgezockt zu werden", puntos: 0, marca: "der Preis hält mich zurück" },
      { texto: "Ich weiß nicht, wo man anfängt", puntos: 0, marca: "ich weiß nicht, wo ich anfangen soll" },
      { texto: "Ich wurde schon einmal hereingelegt", puntos: 0, marca: "ich wurde bei einer Website schon mal hereingelegt" },
      { texto: "Zeitmangel, schlicht und einfach", puntos: 0, marca: "die Zeit hält mich zurück" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "In welchen Sprachen sprechen deine Kunden mit dir?",
    opciones: [
      { texto: "Spanisch, im Grunde", puntos: 2 },
      { texto: "Spanisch und Katalanisch, je nachdem wer", puntos: 3 },
      { texto: "Von allem, Touristen inklusive", puntos: 3, marca: "ich brauche Sprachen" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "Wie steht es um deine Google-Bewertungen?",
    opciones: [
      { texto: "Gut: über 20 und eine gute Note", puntos: 3 },
      { texto: "Ein paar, aber wenige", puntos: 2 },
      { texto: "Kaum welche / keine", puntos: 1, marca: "ich habe keine Bewertungen" },
      { texto: "Ich habe eine schlechte unbeantwortet", puntos: 1, marca: "ich habe unbeantwortete schlechte Bewertungen" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "Bis wann willst du es haben?",
    opciones: [
      { texto: "Für gestern: ich verliere Kunden", puntos: 0, marca: "ich brauche es sofort" },
      { texto: "Dieses Quartal passt", puntos: 2 },
      { texto: "Ich schaue mich um, ohne Eile", puntos: 3, marca: "ich schaue mich ohne Eile um" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "Und eine letzte, unbequeme, aber nötige: Welche Investition klingt für dich vernünftig?",
    sub: "Ganz unverbindlich: nur um zu wissen, was dir anzubieten Sinn ergibt und was nicht.",
    opciones: [
      { texto: "So wenig wie möglich, mal sehen was passiert", puntos: 1, marca: "minimales Budget" },
      { texto: "Zwischen 600€ und 1.500€, wenn ich es klar sehe", puntos: 2, marca: "Bereich 600–1.500€" },
      { texto: "Was es kostet, es richtig zu machen", puntos: 3, marca: "ich will es richtig machen" },
      { texto: "Lieber einen Monatsbeitrag als eine große Zahlung", puntos: 2, marca: "ich bevorzuge einen Monatsbeitrag" },
    ],
  },
};

export const PERFILES_DE: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "Du bist",
    em: "unsichtbar.",
    descripcion:
      "Deine Arbeit existiert, aber im Internet gibt es kaum eine Spur davon. Das heißt: Jeder Kunde, der dich sucht und nicht findet, ruft am Ende jemand anderen an — und niemand sagt dir, dass es passiert ist. Die gute Nachricht: Bei null anzufangen ist ein Vorteil, denn es gibt nichts rückgängig zu machen, und der erste Sprung fällt am meisten auf.",
    consejos: [
      "Beanspruche HEUTE dein Google-Unternehmensprofil mit Öffnungszeiten, echten Fotos und Bewertungen: kostenlos und dein erstes Schaufenster.",
      "Kauf keine „Präsenz“-Website: Kauf eine, die Anrufe bringt. Der Unterschied liegt in der anklickbaren Telefonnummer, der Geschwindigkeit und darin, dass sie etwas anbietet.",
      "Fang klein an, aber gut: Eine ehrliche Landingpage mit Adresse, Leistungen und WhatsApp schlägt eine große, verlassene Website.",
    ],
    herramienta: { href: "/presupuesto", nombre: "der Rechner", por: "um zu sehen, was der Anfang kosten würde — unverbindlich" },
  },
  fugas: {
    id: "fugas",
    titulo: "Deine Website hat",
    em: "Lecks.",
    descripcion:
      "Du hast eine Website — das ist der halbe Weg — aber deinen Antworten nach entkommen Kunden durch konkrete Löcher: Leute, die es nicht schaffen anzurufen, die keine Lust mehr haben auf das Laden zu warten oder die nicht finden, wie sie dich um etwas bitten können. Es sind stille Lecks: Niemand sagt dir „ich hätte fast angerufen“.",
    consejos: [
      "Mach deine Telefonnummer und dein WhatsApp mobil anklickbar. Die 10-Minuten-Reparatur mit dem höchsten Ertrag, den es gibt.",
      "Miss deine echte Geschwindigkeit mit dem Röntgenbild unten: Lädst du länger als 3 Sekunden, geht da ein Teil deiner Besucher flöten.",
      "Aktualisiere diese Woche irgendetwas Sichtbares. Eine lebendige Website fällt auf; eine, die 2021 eingefroren wurde, auch.",
    ],
    herramienta: { href: "/analiza", nombre: "das Röntgenbild", por: "um die Lecks mit Daten gemessen zu sehen, eines nach dem anderen" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "Funktioniert… aber",
    em: "bleibt zurück.",
    descripcion:
      "Deine Website ist vorzeigbar und erfüllt ihre Visitenkarten-Rolle. Das Problem: Sie schläft, wenn du schläfst — Nachrichten außerhalb der Öffnungszeiten kühlen ab, sie bietet keine Termine an und lässt die liegen, die um 23:47 entscheiden. Sie muss nicht neu gebaut werden: Sie braucht einen Motor drin.",
    consejos: [
      "Biete Online-Termine oder -Buchungen an, wenn dein Geschäft vom Kalender lebt: Die Leute buchen, wenn es drückt, nicht wenn du öffnest.",
      "Ein System, das nachts die wiederkehrenden Fragen beantwortet (Zeiten, Preise, Verfügbarkeit), verwandelt Lust in Kalendereinträge.",
      "Stärke zuerst, was schon funktioniert: Aktive Bewertungen und ein aktuelles Google-Profil sind kostenlose Multiplikatoren.",
    ],
    herramienta: { href: "/#motor", nombre: "Aurora", por: "um live zu sehen, wie deine Website um 23:47 antworten würde" },
  },
  solido: {
    id: "solido",
    titulo: "Du spielst in",
    em: "einer anderen Liga.",
    descripcion:
      "Deine Antworten sind die eines gepflegten Geschäfts: aktuelle Website, klarer Kontakt, ordentliche Präsenz. Die Frage für dich lautet nicht mehr „funktioniert es?“, sondern „wie viel mehr kann es geben?“. Die nächste Stufe ist kein Marketing-Nebel: Es ist GEO (dass KIs dich verstehen und empfehlen) und Systeme, die arbeiten, während du es nicht tust.",
    consejos: [
      "Prüfe deinen GEO-Score mit dem Röntgenbild: das Terrain, auf dem in deiner Gegend noch fast niemand arbeitet.",
      "Strukturiere deine Daten für Maschinen (was du bist, wo du bist, wann du öffnest): Das lässt ChatGPT und Google dich mit Sicherheit nennen.",
      "Dokumentiere, was funktioniert (Bewertungen, echte Fälle) — das ist es, was KIs zitieren, wenn sie dich empfehlen.",
    ],
    herramienta: { href: "/analiza", nombre: "das Röntgenbild", por: "um deine echte Note zu messen und zu bestätigen, dass du oben bist" },
  },
};

export const MENSAJES_DE: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Direkt, als würdest du mich kennen",
    cuerpo: "Hallo Gerard, ich heiße {n}. Ich habe gerade den Test auf webprodev.eu mit meinem Fall ({m}) gemacht und „{p}“ erhalten. Ich erzähle dir: " },
  { id: "resultado-curioso", titulo: "Der Neugierige, der Zahlen will",
    cuerpo: "Hallo Gerard, ich bin {n}. Ich habe den Test auf webprodev.eu mit meinem Geschäft ({m}) gemacht und es kommt „{p}“ raus. Ich würde gern wissen, was das in echten Zahlen für mich bedeutet." },
  { id: "radiografia-pedir", titulo: "Ich will meinen Bericht sehen",
    cuerpo: "Hallo Gerard, ich bin {n}. Ich habe den Test gemacht ({p}) und möchte besprechen, was das Röntgenbild meiner Website gemessen hat. Schauen wir es uns an?" },
  { id: "presupuesto-franco", titulo: "Reden wir ohne Umschweife über Geld",
    cuerpo: "Hallo Gerard, ich bin {n}, mein Fall ist {m} und laut Test bin ich „{p}“. Ich will wissen, was das Reparieren kosten würde — eure öffentlichen Preise geben mir eine Vorstellung, aber ich hätte lieber eine feste Zahl." },
  { id: "sin-web-arrancar", titulo: "Ich fange bei null an",
    cuerpo: "Hallo Gerard, ich bin {n} und habe keine Website (Branche {m}). Der Test hat es klargestellt: „{p}“. Ich will mit etwas Kleinem, aber gut Gemachtem anfangen. Womit?" },
  { id: "web-vieja-renovar", titulo: "Meine Website ist alt geworden",
    cuerpo: "Hallo Gerard, ich bin {n}, habe eine Website mit ein paar Jahren ({m}) und der Test bestätigt es: „{p}“. Ich schwanke zwischen komplett erneuern oder neu bauen. Kannst du mich orientieren?" },
  { id: "motor-citas", titulo: "Ich will Termine ohne Anrufe",
    cuerpo: "Hallo Gerard, ich bin {n}, aus dem Bereich {m}. Der Test bestätigt, dass mir Nachrichten außerhalb der Zeiten verloren gehen. Wie würden automatische Termine in meinem Fall funktionieren?" },
  { id: "esceptico-sano", titulo: "Skeptisch, aber ich höre zu",
    cuerpo: "Hallo Gerard, ich bin {n} und ich bin ehrlich: Ich traue diesem Website-Ding nicht so richtig (ich bin aus dem Bereich {m}), aber der Test hat mich getroffen, wo es wehtut („{p}“). Überzeug mich mit Fakten, nicht mit Versprechen." },
  { id: "competencia-duele", titulo: "Meine Konkurrenz überholt mich",
    cuerpo: "Hallo Gerard, ich bin {n}, aus dem Bereich {m}, und meine direkte Konkurrenz ist online besser als ich. Der Test zeigt mir „{p}“. Wie überholt man die, ohne verrückt zu werden?" },
  { id: "nosotros-dos", titulo: "Zum Besprechen mit meinem Partner/meiner Partnerin",
    cuerpo: "Hallo Gerard, ich bin {n} und schreibe für ein Geschäft aus dem Bereich {m}. Wir haben den Test zu zweit gemacht und bekommen „{p}“, wollen aber vor der Entscheidung darüber reden. Wann passt dir ein kurzer Anruf?" },
  { id: "solo-precio", titulo: "Ich will nur den Preis, ohne Treffen",
    cuerpo: "Hallo Gerard, ich bin {n}. Ohne Umwege: Geschäft im Bereich {m}, Test „{p}“. Schickst du mir hier einen ungefähren Kostenvoranschlag und die Konditionen schriftlich?" },
  { id: "argelagues", titulo: "Ein Bekannter hat mir von dir erzählt",
    cuerpo: "Hallo Gerard, ich bin {n} und ein Bekannter hat dich empfohlen. Ich bin aus dem Bereich {m} und beim Test kommt „{p}“ raus. Hast du diese Woche einen Moment?" },
];

export const PERFIL_PLATA_DE: Record<string, string> = {
  invisible: "ich bin im Internet unsichtbar",
  fugas: "meine Website hat Lecks",
  desaprovechada: "die Website bleibt hinter ihren Möglichkeiten",
  solido: "es läuft gut, aber ich will mehr",
};
