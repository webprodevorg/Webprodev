// ══ Guion del audio — la nota de voz de Gerard (v3.94) ═════════════════
// Corto (≈30-40 s al hablar), con el nombre y los datos reales del lead,
// en el idioma del visitante. Determinista: sin llamadas a la IA (barato
// y rápido). El audio es un EXTRA: quien lo escucha oye a Gerard decir su
// nombre y su plan — y luego el correo con el detalle.
import { tr, type Lang } from "./i18n";
import type { ResultadoCalc } from "./presupuesto";

export function guionPlan(lang: Lang, nombre: string, r: ResultadoCalc | Record<string, unknown>): string {
  const combo = String(r?.combo ?? "");
  const comboNombre = String(r?.comboNombre ?? "");
  const setup = String(r?.setup ?? "");
  const mensual = r?.mensual ? ` ${String(r.mensual)}` : "";
  const nom = nombre?.trim() || "";
  const saludo = nom ? tr(lang, `Hola ${nom},`, `Hola ${nom},`, `Hi ${nom},`, `Ciao ${nom},`, `Hallo ${nom},`, `Salut ${nom},`) : tr(lang, "Hola,", "Hola,", "Hi,", "Ciao,", "Hallo,", "Salut,");
  return (
    saludo +
    " " +
    tr(lang,
      `soy Gerard, de WebProDev. [smiles] He visto lo que has calculado… y te he preparado el plan ${combo} — ${comboNombre} — por ${setup}${mensual}. Te lo he dejado explicado con calma en tu correo. Si te encaja, escríbeme y lo cerramos sin compromiso.`,
      `soc Gerard, de WebProDev. [smiles] He vist el que has calculat i t'he preparat el pla ${combo} — ${comboNombre} — per ${setup}${mensual}. Te l'he deixat explicat amb calma al teu correu. Si et quadra, escriu-me i ho tanquem sense compromís.`,
      `it's Gerard from WebProDev. [smiles] I saw what you calculated and I've put together plan ${combo} — ${comboNombre} — for ${setup}${mensual}. I've explained it all calmly in your email. If it works for you, write to me and we'll close it, no strings.`,
      `sono Gerard, di WebProDev. [smiles] Ho visto cosa hai calcolato e ti ho preparato il piano ${combo} — ${comboNombre} — per ${setup}${mensual}. Ti ho lasciato tutto spiegato con calma nella tua email. Se ti va bene, scrivimi e lo chiudiamo senza impegno.`,
      `ich bin Gerard von WebProDev. [smiles] Ich habe gesehen, was du berechnet hast, und habe dir den Plan ${combo} — ${comboNombre} — für ${setup}${mensual} vorbereitet. Alles habe ich dir in Ruhe in deiner E-Mail erklärt. Wenn es passt, schreib mir und wir machen es unverbindlich klar.`,
      `c'est Gerard, de WebProDev. [smiles] J'ai vu ce que tu as calculé et je t'ai préparé le plan ${combo} — ${comboNombre} — pour ${setup}${mensual}. Je t'ai tout expliqué tranquillement dans ton e-mail. Si ça te va, écris-moi et on le boucle sans engagement.`)
  );
}

export function guionDiagnostico(lang: Lang, nombre: string, dominio: string, score: number): string {
  const nom = nombre?.trim() || "";
  const saludo = nom ? tr(lang, `Hola ${nom},`, `Hola ${nom},`, `Hi ${nom},`, `Ciao ${nom},`, `Hallo ${nom},`, `Salut ${nom},`) : tr(lang, "Hola,", "Hola,", "Hi,", "Ciao,", "Hallo,", "Salut,");
  return (
    saludo +
    " " +
    tr(lang,
      `soy Gerard, de WebProDev. [chuckles] He analizado tu web ${dominio || "y te he puesto nota"}… un ${score} sobre 100. Te he mandado el informe por correo, con lo que yo haría y en cristiano. Si quieres, escríbeme y te lo cuento sin compromiso.`,
      `soc Gerard, de WebProDev. [chuckles] He analitzat el teu web ${dominio || "i t'he posat nota"}: un ${score} sobre 100. T'he enviat l'informe per correu, amb el que jo faria i en cristià. Si vols, escriu-me i t'ho explico sense compromís.`,
      `it's Gerard from WebProDev. [chuckles] I analysed your website ${dominio || "and gave it a score"}: ${score} out of 100. I've sent you the report by email, with what I would do, in plain words. If you want, write to me and I'll walk you through it, no strings.`,
      `sono Gerard, di WebProDev. [chuckles] Ho analizzato il tuo sito ${dominio || "e ti ho dato un voto"}: ${score} su 100. Ti ho inviato il rapporto via email, con quello che farei io, in parole semplici. Se vuoi, scrivimi e te lo spiego senza impegno.`,
      `ich bin Gerard von WebProDev. [chuckles] Ich habe deine Website ${dominio || "analysiert und benotet"}: ${score} von 100. Ich habe dir den Bericht per E-Mail geschickt, mit dem, was ich tun würde, in klaren Worten. Wenn du willst, schreib mir und ich erkläre es dir unverbindlich.`,
      `c'est Gerard, de WebProDev. [chuckles] J'ai analysé ton site ${dominio || "et je t'ai mis une note"}: ${score} sur 100. Je t'ai envoyé le rapport par e-mail, avec ce que je ferais, en clair. Si tu veux, écris-moi et je t'explique sans engagement.`)
  );
}


/** v3.94.21: quita los audio tags de ElevenLabs ([smiles], [chuckles]…)
    para los sintetizadores que NO los entienden (Edge TTS los leería en
    voz alta). Se usa en el fallback del pipeline. */
export function sinTags(texto: string): string {
  return texto
    .replace(/\[[a-z][a-z ]*\]/gi, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
