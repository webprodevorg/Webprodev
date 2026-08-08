// v3.23 — Dieselben 64 Röntgen-Karten auf Deutsch.
// Gemessene Daten unberührt ({var}); nur die Worte ändern sich.
import type { HallazgosPack } from "./audit-i18n";

export const HALLAZGOS_DE: HallazgosPack = {
  dom_caduca_roja: {
    titulo: "Deine Domain läuft in {dias} Tagen ab",
    detalle: "Laut öffentlichem Register gehört dir die Domain ab {fecha} nicht mehr, wenn sie nicht verlängert wird.",
    queSignifica: "Die Panne, die nie warnt: Läuft die Domain ab, gehen Website und E-Mail über Nacht aus. Verlängern dauert fünf Minuten — aber man muss es wissen.",
  },
  dom_caduca_aviso: {
    titulo: "Deine Domain läuft bald ab: {fecha}",
    queSignifica: "In den nächsten Monaten verlängern — dass dich kein Versehen erwischt. Eine abgelaufene Domain legt Website und E-Mail auf einen Schlag lahm.",
  },
  dom_joven: {
    titulo: "Sehr junge Domain: {meses} Monate alt",
    detalle: "Registriert am {fecha}, laut öffentlichem Register.",
    queSignifica: "Kein Fehler, nur Jugend: Google fasst mit Monaten Vertrauen. Bis dahin zählen das Unternehmensprofil und Bewertungen doppelt.",
  },
  dom_ok: {
    titulo: "Domain mit Geschichte: registriert seit {fecha}",
    detalle: "Über {registrador} · läuft ab {caducidad}.",
    queSignifica: "Eine Domain mit Jahren schafft stilles Vertrauen — bei Google und bei jedem, der auf die Adresszeile schaut.",
  },
  desc_error: {
    titulo: "Deine Website antwortet mit Fehler {status}",
    detalle: "Die angegebene Adresse endet in einem HTTP {status}{extra}.",
    queSignifica: "Für einen Kunden ist deine Website geschlossen. Nicht hässlich: geschlossen. Das kostet dich jeden Tag Kunden.",
  },
  desc_saltos: {
    titulo: "Deine Adresse macht {n} Sprünge, bevor sie lädt",
    queSignifica: "Jeder Sprung sind verschenkte Zehntelsekunden und Verwirrung für den Kunden. Deine Website sollte direkt antworten.",
  },
  ttfb_fallo: {
    titulo: "Der Server braucht {ms} ms, nur um mit der Antwort zu beginnen",
    detalle: "Median aus {n} Messungen aus Barcelona ({muestras} ms), mobil. Gesund sind unter 600 ms.",
    queSignifica: "Bevor sie irgendetwas zeigt, lässt deine Website schon warten. Wer wartet, geht — besonders mit mobilen Daten.",
  },
  ttfb_aviso: {
    titulo: "Dein Server braucht {ms} ms für die Antwort",
    detalle: "Median aus {n} Messungen aus Barcelona ({muestras} ms). Akzeptabel, aber verbesserbar: unter 600 ms ist empfehlenswert.",
    queSignifica: "Es verschreckt niemanden, hilft aber auch nicht: Jede Zehntelsekunde zählt, wenn der Kunde vergleicht.",
  },
  ttfb_ok: {
    titulo: "Schnelle Serverantwort ({ms} ms)",
    detalle: "Median aus {n} Messungen aus Barcelona: {muestras} ms.",
    queSignifica: "Der Server antwortet, bevor der Kunde blinzelt. Gut.",
  },
  noindex: {
    titulo: "Deine Website sagt Google, dass sie NICHT gezeigt werden soll",
    detalle: "Das Robots-Tag lautet „{robots}“ — fast immer ein Überbleibsel aus der Bauzeit.",
    queSignifica: "Es ist der schwerste Fehler, den eine Website haben kann: Du existierst, aber du hast darum gebeten, nicht in der Suche zu erscheinen. Dringende Prüfung.",
  },
  sin_title: {
    titulo: "Deine Seite hat keinen Titel",
    queSignifica: "Der Titel ist dein Schild bei Google. Ohne ihn improvisiert Google — und improvisiert schlecht.",
  },
  title_largo: {
    titulo: "Der Titel ist {n} Zeichen lang (ideal: 15–65)",
    queSignifica: "Google schneidet ihn mittendrin ab und deine Botschaft hinkt.",
  },
  title_corto: {
    titulo: "Der Titel ist {n} Zeichen lang (ideal: 15–65)",
    queSignifica: "Du verschenkst Platz, um zu sagen, was du tust und wo du bist.",
  },
  title_ok: {
    titulo: "Titel in Ordnung",
    queSignifica: "Dein Schild bei Google sitzt richtig.",
  },
  sin_desc: {
    titulo: "Keine Beschreibung für Google",
    queSignifica: "Es ist der graue Text unter deinem Namen in der Suche. Ohne sie füllt Google mit irgendetwas auf — manchmal mit dem Schlechtesten der Seite.",
  },
  desc_len: {
    titulo: "Die Beschreibung ist {n} Zeichen lang (ideal: 70–170)",
    queSignifica: "Es ist dein Schaufenster bei Google: Nutze es ganz und lass es verkaufen.",
  },
  desc_ok: {
    titulo: "Beschreibung in Ordnung",
    queSignifica: "Der Text, der dich bei Google vorstellt, ist gearbeitet.",
  },
  sin_h1: {
    titulo: "Die Seite hat keine Hauptüberschrift (weder deklariert noch ein klarer Kandidat)",
    queSignifica: "Weder Google noch der hereinkommende Kunde weiß auf den ersten Blick, worum es geht. Wie ein Schaufenster ohne Schild.",
  },
  h1_suave: {
    titulo: "Die Überschrift der Startseite ist nicht als H1 deklariert",
    detalle: "Im Code gibt es kein H1-Tag; die sichtbare Überschrift sieht aus wie «{cand}».",
    queSignifica: "Fürs Auge gibt es ein Schild, aber für Google und Screenreader existiert es nicht: Augen sehen es, Maschinen nicht. Wird in Minuten richtig markiert.",
  },
  multi_h1: {
    titulo: "Es gibt {n} H1-Überschriften, und es sollte eine sein",
    queSignifica: "Mit mehreren Schildern gleichzeitig weiß Google nicht, welches wichtig ist, und verwässert deine Botschaft.",
  },
  h1_ok: {
    titulo: "Eine klare Hauptüberschrift",
    queSignifica: "Man versteht auf einen Blick, worum es geht. So ist es richtig.",
  },
  lang_ok: {
    titulo: "Deklarierte Sprache ({lang})",
    queSignifica: "Google weiß, in welcher Sprache du sprichst und wem man dich zeigen soll.",
  },
  lang_no: {
    titulo: "Sprache der Seite nicht deklariert",
    queSignifica: "Google kann deine Website Leuten zeigen, die in einer anderen Sprache suchen. Klein, aber leicht zu beheben.",
  },
  sin_viewport: {
    titulo: "Die Seite ist nicht für Mobilgeräte vorbereitet (kein Viewport)",
    queSignifica: "Die meisten deiner Kunden sehen dich vom Handy aus, und die Seite erscheint winzig. Ein Fehler, der die Tür schließt.",
  },
  imgs_alt: {
    titulo: "Nur {alt} von {n} Bildern haben Alternativtext",
    queSignifica: "Fotos deiner Arbeit helfen dir nicht, gefunden zu werden, wenn niemand Google sagt, was sie zeigen. Und Menschen mit Screenreader bleiben außen vor.",
  },
  pocas_palabras: {
    titulo: "Sehr wenig Text auf der Startseite (~{n} nützliche Wörter)",
    queSignifica: "Bei so wenig Lesestoff hat Google nichts, um zu wissen, wann es dich empfehlen soll. Weniger schöne Fotos, mehr sagen, was du tust.",
  },
  robots_ok: {
    titulo: "robots.txt vorhanden",
    queSignifica: "Suchmaschinen haben klare Anweisungen, um dich zu lesen.",
  },
  robots_bloquea: {
    titulo: "Deine robots.txt blockiert die GANZE Website für Suchmaschinen",
    queSignifica: "Derselbe schwere Fehler wie noindex: Deine Website verbietet Google das Lesen. Dringende Prüfung.",
  },
  sin_robots: {
    titulo: "Es gibt keine robots.txt",
    queSignifica: "Suchmaschinen kommen trotzdem rein, aber ohne Plan vom Haus. Leicht zu beheben und wirkt professionell.",
  },
  sitemap_ok: {
    titulo: "sitemap.xml vorhanden",
    queSignifica: "Google kennt alle deine Seiten und lässt keine aus.",
  },
  sin_sitemap: {
    titulo: "Es gibt keine sitemap.xml",
    queSignifica: "Google findet dich zwar auch so, aber später — und könnte Seiten auslassen. Zehn Minuten Arbeit.",
  },
  sin_favicon: {
    titulo: "Kein Icon (Favicon)",
    detalle: "Weder /favicon.ico noch <link rel=\"icon\"> im Code.",
    queSignifica: "Im Browser-Tab und in den Google-Ergebnissen erscheinst du ohne deine Marke. Ein Detail, das Nachlässigkeit ausstrahlt.",
  },
  git_exp: {
    titulo: "Der interne Code deiner Website ist öffentlich (.git offen)",
    detalle: "{url} antwortet offen",
    queSignifica: "Jeder kann den kompletten Code deiner Website herunterladen — Passwörter inklusive, falls sie jemand darin liegen ließ. Das ist ein echtes Sicherheitsproblem, kein Schreckgespenst.",
  },
  wpjson: {
    titulo: "WordPress legt seine öffentliche API offen (/wp-json/)",
    queSignifica: "Standardverhalten von WordPress, kein Hack — aber es verschenkt Informationen (Benutzer, Inhalte), die gezielte Angriffe erleichtern. Man kann es einschränken.",
  },
  negocio_ok: {
    titulo: "Strukturierte Geschäftsdaten ({tipos})",
    queSignifica: "Google und KIs wissen, was du bist, wo du bist und was du tust — ganz ohne Raten. Genau das ermöglicht es einer KI, dich zu empfehlen.",
  },
  negocio_aviso: {
    titulo: "Du hast strukturierte Daten, aber keine Geschäftsdaten ({tipos})",
    queSignifica: "Du sagst den Maschinen Dinge über deine Website, aber nicht das Wesentliche: was du bist, wo du bist, wann du öffnest. Genau das braucht eine KI, um dich zu empfehlen.",
  },
  negocio_cero: {
    titulo: "Null strukturierte Daten: Die Maschinen müssen dich erraten",
    queSignifica: "Weder Google noch ChatGPT wissen mit Sicherheit, was du bist oder wo du bist. Jeden Tag fragen mehr Menschen eine KI, wo sie kaufen sollen — und dich kann sie nicht sicher nennen.",
  },
  llms_ok: {
    titulo: "Du hast eine llms.txt (das „Lies-mich“ für KIs)",
    queSignifica: "Du bist 95 % der Websites voraus: KI-Assistenten bekommen direkte Anweisungen, um dich zu verstehen.",
  },
  sin_llms: {
    titulo: "Keine llms.txt",
    queSignifica: "KI-Assistenten haben dein „Lies-mich“ nicht: ein neuer, kostenloser Standard, der ihnen sagt, wer du bist und was auf deiner Website wichtig ist. Wenige haben ihn schon — ein leichter Vorsprung.",
  },
  faq_ok: {
    titulo: "FAQs für Suchmaschinen und KIs ausgezeichnet",
    queSignifica: "Deine Antworten können direkt bei Google und in KI-Antworten zitiert werden.",
  },
  hreflang_ok: {
    titulo: "Sprachen sauber ausgezeichnet (hreflang)",
    queSignifica: "Google weiß, welche Version deiner Website jeder Kunde sehen soll. Deine Sprachen kommen sich nicht in die Quere.",
  },
  tel_ok: {
    titulo: "Anklickbare Telefonnummer",
    queSignifica: "Ein Kunde mit dem Handy ruft dich mit einem Tippen an. So gehört es sich.",
  },
  tel_no: {
    titulo: "Die Telefonnummer lässt sich nicht zum Anrufen antippen",
    detalle: "Startseite und {n} Unterseiten geprüft; auf keiner vorhanden.",
    queSignifica: "Vom Handy aus muss der Kunde deine Nummer auswendig lernen und eintippen. Bei dieser Geste geht ein Teil der Anrufe verloren. Fünf Minuten Arbeit, kostet nichts.",
  },
  tel_sub: {
    titulo: "Eine klickbare Telefonnummer gibt es — nur nicht auf der Startseite",
    detalle: "Sie liegt auf: {paginas}. Auf der Startseite ist sie nicht antippbar.",
    queSignifica: "Besser versteckt als gar nicht — aber wer auf der Startseite landet und anrufen will, muss suchen. Jeder Seitenwechsel kostet Anrufe; die Nummer sollte überall antippbar sein.",
  },
  sin_vias: {
    titulo: "Kein Weg, dir zu schreiben: weder Formular noch WhatsApp noch anklickbare E-Mail",
    detalle: "Startseite und {n} Unterseiten geprüft; keine öffnet eine Tür.",
    queSignifica: "Der Kunde, der nicht anrufen will, hat keine Tür. Jeder schüchterne Interessent ist ein lautlos verlorener Kunde.",
  },
  vias_sub: {
    titulo: "Dir zu schreiben heißt: die Startseite verlassen",
    detalle: "Kein Formular, WhatsApp oder klickbare E-Mail auf der Startseite; vorhanden auf: {paginas}.",
    queSignifica: "Die Tür existiert, aber man muss den Weg kennen. Wer auf der Startseite landet und nicht anrufen will, braucht einen Weg direkt im Sichtfeld.",
  },
  chat_si: {
    titulo: "Du betreust auch per Chat ({motores})",
    queSignifica: "Wer nachts, in Eile oder ohne Lust zum Anrufen kommt, bekommt sofort ein Gespräch. Und wenn der Chat dir den Kontakt liefert, ist das ein Kanal mehr, der allein arbeitet.",
  },
  vias_wa: {
    titulo: "Kontaktwege (WhatsApp inklusive)",
    queSignifica: "Es gibt eine Tür für die Anrufer und für die Schreiber.",
  },
  vias_contacto: {
    titulo: "Kontaktwege",
    queSignifica: "Es gibt eine Tür für die Anrufer und für die Schreiber.",
  },
  sin_wa: {
    titulo: "Kein direktes WhatsApp",
    queSignifica: "WhatsApp ist der natürliche Kanal lokaler Betriebe: Der Kunde schreibt unverbindlich, und du antwortest, wenn du kannst. Ein Link kostet nichts.",
  },
  propone_ok: {
    titulo: "Die Website schlägt etwas vor (Termin, Angebot, Bewertungen…)",
    queSignifica: "Sie informiert nicht nur: Sie drängt zum nächsten Schritt. Genau das macht Besucher zu Kunden.",
  },
  no_propone: {
    titulo: "Die Website schlägt keinen nächsten Schritt vor",
    queSignifica: "Sie informiert, fragt aber nie nach etwas: kein Termin, kein Angebot, kein Anruf. Eine Website, die nichts vorschlägt, ist wie ein Verkäufer, der dich ansieht und schweigt.",
  },
  direccion_ok: {
    titulo: "Adresse sichtbar",
    queSignifica: "Der Kunde weiß, wo du bist — und Google auch, was hilft, auf der Karte zu erscheinen.",
  },
  sin_horario: {
    titulo: "Keine Öffnungszeiten auf der Startseite sichtbar",
    queSignifica: "„Haben die jetzt offen?“ ist eine der meistgesuchten Fragen bei lokalen Betrieben. Wenn sie nicht sichtbar ist, fragt der Kunde deine Konkurrenz.",
  },
  sin_legal: {
    titulo: "Kein Impressum/Datenschutz sichtbar",
    queSignifica: "Abgesehen von der Pflicht, wenn du Daten erhebst, ist es ein Vertrauenssignal. Sein Fehlen macht aufmerksame Kunden stutzig.",
  },
  sin_https: {
    titulo: "Deine Website nutzt kein HTTPS",
    queSignifica: "Der Browser markiert sie vor deinen Kunden als „nicht sicher“, und Google vergräbt sie. Heute ist das keine Option mehr.",
  },
  cab_fallo: {
    titulo: "Unvollständige Sicherheits-Header (fehlen: {lista})",
    queSignifica: "Deine Website funktioniert, aber sie fährt ohne Gurt: kostenlose Server-Einstellungen, die übliche Angriffe erschweren. Üblich bei Websites ohne Wartung; ein Techniker richtet es in einer Stunde.",
  },
  cab_menor: {
    titulo: "Kleinere Sicherheitsdetails fehlen ({lista})",
    queSignifica: "Nichts Dringendes; es sind die letzten Schliffe einer gut geschützten Website.",
  },
  cab_ok: {
    titulo: "Sicherheits-Header vollständig",
    queSignifica: "Der Server fährt mit Gurt und Airbag. Vorbildlich.",
  },
  server_anuncia: {
    titulo: "Dein Server verrät seine Technologie ({tec})",
    queSignifica: "Wie das Alarmanlagen-Modell an der Tür: Es öffnet selbst nichts, erleichtert aber die Arbeit dessen, der nach Rissen sucht.",
  },
  version_anuncia: {
    titulo: "Die Website verrät ihre Version („{version}“)",
    queSignifica: "Wenn diese Version eine bekannte Lücke hat, hast du es gerade allen erzählt. Die echte Lösung ist, Software aktuell zu halten — und sie nicht anzupreisen.",
  },
  cert_caducado: {
    titulo: "Das Sicherheitszertifikat ist ABGELAUFEN!",
    detalle: "Abgelaufen am {caduca} ({emisor})",
    queSignifica: "Browser zeigen deinen Kunden GERADE JETZT einen riesigen Sicherheitsalarm. Praktisch niemand kommt rein: geschlossene Tür mit Gefahrenschild.",
  },
  cert_pronto: {
    titulo: "Das Zertifikat läuft in {dias} Tagen ab ({caduca})",
    queSignifica: "Wird es nicht erneuert, zeigt deine Website in drei Wochen jedem Besucher einen Sicherheitsalarm. Klingt nach Alarm, weil es einer ist.",
  },
  cert_ok: {
    titulo: "Zertifikat gültig bis {caduca}",
    queSignifica: "Das Schloss im Browser funktioniert, und es gibt nichts zu befürchten.",
  },
  sin_mx: {
    titulo: "Die Domain deklariert keinen Mailserver (MX)",
    queSignifica: "Wo landen die E-Mails der Formulare? Wenn du Gmail/Hotmail fürs Geschäft nutzt, stell sicher, dass die Nachrichten der Website nicht unterwegs verloren gehen.",
  },
  sin_spf: {
    titulo: "Kein SPF-Eintrag",
    queSignifica: "Jeder kann E-Mails in deinem Domain-Namen verschicken, und deine eigenen Mails landen leichter im Spam. Zehn Minuten Arbeit im DNS.",
  },
  sin_dmarc: {
    titulo: "Kein DMARC",
    queSignifica: "Ohne DMARC bremst niemand, wenn jemand deine E-Mail fälscht, um einen deiner Kunden zu betrügen. Und deine Angebote landen öfter im Spam. Die am häufigsten vergessene Mail-Prüfung bei Kleinbetrieben.",
  },
  correo_ok: {
    titulo: "E-Mail gut abgeschirmt (MX + SPF + DMARC)",
    queSignifica: "Deine E-Mails kommen an, und niemand gibt sich für dich aus. Glückwunsch — das sieht man selten.",
  },
  psi_fallo: {
    titulo: "Google misst deine Geschwindigkeit mit {perf}/100 (mobil){extraDesk}",
    queSignifica: "Für Google ist deine Website wirklich langsam: Der Hauptinhalt braucht {lcp}, bis er erscheint. Mit mobilen Daten warten viele nicht so lange.",
  },
  psi_aviso: {
    titulo: "Google misst deine Geschwindigkeit mit {perf}/100 (mobil){extraDesk}",
    queSignifica: "Kein Desaster, aber du lässt Punkte (und ungeduldige Kunden) auf dem Tisch liegen. Schnelle Websites verkaufen mehr: eines der am häufigsten gemessenen Fakten im Netz.",
  },
  psi_ok: {
    titulo: "Vorbildliche Geschwindigkeit: {perf}/100 laut Google{extraDesk}",
    queSignifica: "Deine Website lädt, wie sie soll. Ein Verkaufsargument, kein technisches Detail.",
  },
  psi_seo: {
    titulo: "Google bewertet dein technisches SEO mit {seo}/100",
    queSignifica: "Laut Googles eigenem Werkzeug gibt es technische Hausaufgaben. Genau das, was die Röntgenaufnahme oben auflistet.",
  },
  psi_cuota: {
    titulo: "Heute konnten wir nicht mit Googles offiziellem Messgerät messen",
    detalle: "Das kostenlose Tageskontingent von PageSpeed ist im Moment erschöpft. Der Rest des Berichts nutzt eigene Messungen.",
    queSignifica: "Nicht deine Schuld: Es ist die Grenze von Googles Gratisdienst. Versuch es in ein paar Stunden erneut, dann bekommst du auch die offizielle Note.",
  },
  kb_pesada: {
    titulo: "Die Startseite wiegt {kb} KB allein an Code",
    queSignifica: "Viel Code für eine Seite: Kommt meist von Baukästen, die alles laden, obwohl nur zwei Sätze gezeigt werden. Man spürt es auf dem Handy.",
  },
  tel_js: {
    titulo: "Das klickbare Telefon erscheint erst, wenn der Browser das JavaScript ausführt",
    detalle: "In der Lesung des Basis-Codes war es nicht da; beim Öffnen der Seite in einem echten Remote-Browser (derselben Ansicht wie dein Kunde) ist es da.",
    queSignifica: "Der Kunde sieht es — aber erst, wenn sein Handy den ganzen Code ausgeführt hat. Bei langsamen Handys oder schlechtem Empfang heißt das warten — und wer wartet, ruft einen anderen an. Kanäle sollten fertig im HTML ankommen.",
  },
  vias_js: {
    titulo: "Dir zu schreiben erfordert Warten auf das Laden des JavaScripts",
    detalle: "Weder Formular noch WhatsApp noch E-Mail im Basis-Code; sie erscheinen erst in der gerenderten Version (Remote-Browser, dieselbe Ansicht wie dein Kunde).",
    queSignifica: "Die Tür existiert, öffnet aber langsam: Jede Sekunde JS-Ausführung sind Leute, die gehen, bevor sie sie sehen. Was zum Kontakt einlädt, sollte sofort ankommen, nicht nach der Hydration.",
  },
  js_vacio: {
    titulo: "Auch mit echtem Browser bestätigt: Es taucht kein Kontaktkanal auf",
    detalle: "Die Seite wurde gerendert in einem Remote-Browser geöffnet (so wie ein Kunde sie sieht) und selbst so tauchten weder klickbares Telefon, Formular, WhatsApp noch E-Mail auf.",
    queSignifica: "Kein Lesefehler: Die Tür ist weder im Basis-Code noch in dem, was das JS danach malt. Sie muss gebaut werden.",
  },
  entrega_ok: {
    titulo: "Der Server liefert die Website komprimiert ({via})",
    queSignifica: "Die Website reist gefaltet, wie sie soll: gleiche Inhalte, viel weniger Megabyte. Gut.",
  },
  sin_compresion: {
    titulo: "Die Website reist unkomprimiert ({kb} KB roh)",
    detalle: "Wir haben die komprimierte Version angefragt (br/gzip, wie jedes Handy) und der Server antwortete roh.",
    queSignifica: "Dieselbe Website könnte unterwegs mehrfach kleiner sein. Eine Server-Einstellung — kein Design — meist gratis und auf dem Handy spürbar.",
  },
  cache_cero: {
    titulo: "Keine Cache-Richtlinie deklariert",
    detalle: "Der Server sendet auf der Startseite keinen Cache-Control-Header.",
    queSignifica: "Nichts sagt dem Handy, was es vom letzten Besuch wiederverwenden kann: jeder Besuch lädt alles neu. Server-Fix — eine gut gesetzte Zeile.",
  },
  variantes_fallo: {
    titulo: "Deine Website öffnet unter {n} verschiedenen Adressen",
    detalle: "Sie antworten, ohne auf eine einzige offizielle weiterzuleiten: {lista}.",
    queSignifica: "Für Google bist du mehrere Websites, die sich das Verdienst teilen — für den Kunden Spiegelbilder desselben Geschäfts. Eine gut gebaute Website antwortet unter EINER Adresse, die anderen zeigen darauf.",
  },
  rescate_variante: {
    titulo: "Deine Website öffnet nicht, wenn man {origen} eingibt",
    detalle: "Gerade gemessen: {origen} antwortet nicht — der Browser wartet und endet mit einem Fehler. Die Website existiert und lädt einwandfrei von {destino}; von dieser Adresse aus wurde die gesamte Analyse gemacht.",
    queSignifica: "Wer die kurze Form eintippt — oder einem alten, so gespeicherten Link folgt — denkt, deine Website ist geschlossen, und geht wortlos. Gelöst wird das am Server und an der Domain: alle Varianten (mit und ohne www, über http und https) müssen immer auf deiner offiziellen Adresse landen.",
  },
  sociales_lista: {
    titulo: "Deine Social-Icons führen zu eigenen Profilen ({redes})",
    detalle: "Auf der Startseite gesehen: {lista}.",
    queSignifica: "Wer das Icon tippt, landet auf DEINEM Konto, nicht auf der Startseite des Netzwerks. Das ist die halbe Miete; die andere Hälfte ist ein lebendes Konto.",
  },
  externa_rota: {
    titulo: "{n} Links auf deiner Website zeigen auf Websites, die nicht mehr antworten",
    detalle: "Von der Startseite gemessen (HTTP «nicht gefunden» oder keine Antwort, mit Wiederholung bestätigt): {lista}.{nota}",
    queSignifica: "Den Link hast du gesetzt und heute stößt er an eine Wand auf einer fremden Website: Wer ihn tippt, zweifelt am Ganzen. Ausgehende Links einmal im Jahr prüfen ist billige Wartung.",
  },
  externos_ok: {
    titulo: "Die Links zu anderen Websites antworten alle ({n})",
    queSignifica: "Jeder Ausgang deiner Website führt auf eine lebendige Seite. Klingt selbstverständlich; ist es nicht so oft.",
  },
  osint_zona_abierta: {
    titulo: "Eine nicht für die Öffentlichkeit gedachte Zone ist OFFEN: {primero}",
    detalle: "Sie steht in öffentlichen Zertifikatsregistern und antwortet beim Aufruf mit einer lebendigen Website (gemessen): {lista}.",
    queSignifica: "Vergessene Testzonen und Panels bringen oft ungeschönte Fehler, Fake-Daten, die gar nicht so fake waren, oder alte Kopien des Betriebs mit. Mit Passwort schließen oder abschalten: fünf Minuten.",
  },
  osint_subdominios: {
    titulo: "{n} deiner Subdomains in öffentlichen Registern sichtbar",
    detalle: "Gesehen in Certificate Transparency (offenes Zertifikatsregister): {lista}. Keine wirkt wie eine exponierte Testzone.",
    queSignifica: "Das kann jeder sehen, ohne dich zu fragen: die öffentliche Landkarte deiner Website. Gesund, solange alles darin gewollt ist — darum prüfen wir es jetzt mit dir.",
  },
  osint_wayback: {
    titulo: "Öffentliche Historie: das Internet bewahrt Fotos deiner Website",
    detalle: "Das öffentliche Archiv (Wayback Machine) bewahrt Fotos deiner Website: zuerst gesehen am {primeraTxt} · zuletzt gefunden am {ultimaTxt}.",
    queSignifica: "Jeder — Kunde, Konkurrent — kann sehen, wie deine Website über die Jahre aussah. Eine lange, lebendige Historie schafft stillen Vertrauensvorschuss; und sie hilft dir, verlorene Texte oder Seiten wiederzufinden.",
  },
  sin_aaaa: {
    titulo: "Deine Website hat keine IPv6-Adresse",
    detalle: "Der DNS antwortet nur mit IPv4-Adressen.",
    queSignifica: "Heute bleibt deswegen fast niemand draußen — die Browser übersetzen —, aber ein guter Teil des Mobilfunkverkehrs reist schon über IPv6, und dein Hoster aktiviert das fast sicher mit einem Klick.",
  },
  sin_caa: {
    titulo: "Kein CAA-Eintrag: jede Behörde könnte Zertifikate für deine Domain ausstellen",
    detalle: "Der DNS deklariert nicht, welche Aussteller dein Schloss signieren dürfen.",
    queSignifica: "Weltweit gibt es rund hundert Behörden, die ein gültiges Schloss mit deinem Namen erzeugen können, wenn man sie täuscht. Eine DNS-Zeile begrenzt das auf die 2-3, die du wirklich nutzt. Eine der billigsten Sicherheitseinstellungen überhaupt.",
  },
  dkim_ok: {
    titulo: "E-Mails mit DKIM signiert (Selektor {sel})",
    queSignifica: "Deine E-Mails reisen mit authentischer Signatur: Sie kommen besser in ernsthaften Postfächern an und sind viel schwerer zu fälschen.",
  },
  dkim_no: {
    titulo: "E-Mails ohne sichtbare DKIM-Signatur",
    detalle: "Die {n} gängigsten Selektoren geprüft (google, default, k1…). Nutzt dein Anbieter einen eigenen, kannst du sie trotzdem haben, ohne dass ich sie sehe — deklariert.",
    queSignifica: "Ohne DKIM reist deine E-Mail ohne authentische Signatur: Sie punktet schlechter gegen Spam und lässt sich leichter vortäuschen. Bei Gmail/Outlook aktivierst du sie im Panel mit einem TXT-Eintrag.",
  },
  variantes_ok: {
    titulo: "Eine einzige offizielle Adresse",
    detalle: "Mit und ohne www, über http und https: alles landet auf {final}.",
    queSignifica: "Die ganze Kraft konzentriert sich auf eine Adresse. Korrekt.",
  },
  og_sin_foto: {
    titulo: "Beim Teilen deiner Website per WhatsApp erscheint kein Foto",
    detalle: "Es gibt kein og:image-Tag: WhatsApp, Telegram und die Netzwerke wissen nicht, welches Bild sie zeigen sollen, und lassen es leer.",
    queSignifica: "Wenn ein Kunde deine Website weiterreicht, kommt sie als graues Rechteck ohne Foto oder Vorstellung an. Deine digitale Visitenkarte — heute blanko unterwegs.",
  },
  og_parcial: {
    titulo: "Deine Teilen-Karte hinkt: Foto ja, Text fehlt",
    detalle: "Es fehlt {falta}: WhatsApp und die Netzwerke füllen nach Gutdünken.",
    queSignifica: "Die Karte existiert, sagt aber wenig. Eine Überschrift und ein Satz von Hand machen jedes Weiterreichen zu einer Gratis-Kleinanzeige.",
  },
  og_ok: {
    titulo: "Vollständige Teilen-Karte (Foto, Überschrift und Spruch)",
    queSignifica: "Wenn jemand deine Website per WhatsApp weiterreicht, kommt sie mit Foto und Vorstellung an. Jedes Weiterreichen ist eine Gratis-Kleinanzeige.",
  },
  social_generico: {
    titulo: "Das {red}-Symbol führt zu keinem Profil von dir",
    detalle: "Der Link zeigt auf die Startseite von {red}, nicht auf ein konkretes Konto.",
    queSignifica: "Der Kunde, der das Symbol tippt, will dich finden — und landet auf der Schwelle von {red} ohne Weiterkommen. Ein Template-Klassiker: der Link blieb Deko.",
  },
  interna_404: {
    titulo: "{n} Links deiner eigenen Website führen auf Seiten, die es nicht gibt",
    detalle: "Beim Folgen antwortet der Server «gibt es nicht» (404/410): {lista}.",
    queSignifica: "Der Kunde, der diesen Button tippt, stößt gegen eine Wand — und Google geht täglich durch. Auf einer gepflegten Website führt kein Button ins Leere.",
  },
  enlaces_ok: {
    titulo: "Die {n} geprüften internen Links antworten",
    detalle: "{extra}",
    queSignifica: "Kein Button führt ins Leere. Klingt selbstverständlich; ist es nicht so sehr.",
  },
  crux_lento: {
    titulo: "Echte Nutzer leiden unter deiner Website: {lista}",
    detalle: "Chrome-Felddaten (CrUX), 75. Perzentil von {alcance}, letzte 28 Tage. Keine Simulation: echte Besuche.",
    queSignifica: "Keine Debatte: echte Menschen warten am Handy länger als gesund. Der INP — die Zeit, bis die Website auf Tippen reagiert — lässt sich nur so messen, mit echten Nutzern.",
  },
  crux_justo: {
    titulo: "Echte Nutzer: {lista} (verbesserbar)",
    detalle: "Chrome-Felddaten (CrUX), 75. Perzentil von {alcance}, letzte 28 Tage.",
    queSignifica: "Nicht dramatisch, aber echte Besuche warten zu lange. Mit einer handgemachten Website werden diese Zahlen meist grün.",
  },
  crux_ok: {
    titulo: "Echte Nutzer haben eine gute Zeit: {lista}",
    detalle: "Chrome-Felddaten (CrUX), 75. Perzentil von {alcance}, letzte 28 Tage. Echter Besuch, kein Labor.",
    queSignifica: "Chrome misst deine Leute seit 28 Tagen und die Zahlen sind grün. Das kann man nicht kaufen: das baut man.",
  },

};
