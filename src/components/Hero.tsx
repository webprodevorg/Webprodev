"use client";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang, useLocalized } from "@/lib/useLang";
import { pick6, type Tup6 } from "@/lib/i18n";
import s from "./HeroPortfolio.module.css";

const notes = [
  ["Así pasó Arnamar de mostrar reformas a dejar que el cliente imagine la suya.","Així va passar Arnamar de mostrar reformes a deixar que el client s’imagini la seva.","How Arnamar went from showing renovations to helping customers picture their own.","Come Arnamar è passata dal mostrare ristrutturazioni al far immaginare la propria.","Wie Arnamar aus gezeigten Umbauten eine Vorschau für das eigene Projekt macht.","Comment Arnamar est passé de montrer des rénovations à aider chacun à imaginer la sienne."],
  ["En Quatre40, la prioridad era otra: encontrar los servicios y saber cómo pedir hora desde el móvil.","A Quatre40, la prioritat era una altra: trobar els serveis i saber com demanar hora des del mòbil.","For Quatre40 the priority was different: find services and see how to book from your phone.","Per Quatre40 la priorità era diversa: trovare i servizi e capire come prenotare dal cellulare.","Bei Quatre40 lag der Fokus woanders: Leistungen finden und per Handy einen Termin anfragen.","Chez Quatre40, la priorité était autre : trouver les services et savoir prendre rendez-vous sur mobile."],
] satisfies Tup6[];

export default function Hero() {
  const lang = useLang();
  const local = useLocalized();
  const t = (x:Tup6) => pick6(lang,x);
  const [active, setActive] = useState(0);
  const [split, setSplit] = useState(50);
  const [played, setPlayed] = useState(false);
  const release = () => setPlayed(true);
  return (
    <section id="taller" className={s.hero} aria-labelledby="home-intro">
      <div className={s.meta}><span>{t(["WebProDev / Taller independiente","WebProDev / Taller independent","WebProDev / Independent studio","WebProDev / Studio indipendente","WebProDev / Unabhängiges Studio","WebProDev / Atelier indépendant"])}</span><span>Cardedeu · Vallès Oriental</span></div>
      <div className={s.spread}>
        <div className={s.copy}>
          <h1 id="home-intro"><span>{t(["Webs para negocios.","Webs per a negocis.","Websites for businesses.","Siti per attività.","Websites für Betriebe.","Des sites pour les entreprises."])}</span><em>{t(["No para rellenar internet.","No per omplir internet.","Not to fill up the internet.","Non per riempire internet.","Nicht fürs bloße Dasein.","Pas pour remplir Internet."])}</em></h1>
          <p>{t(["Soy Gerard. Hago webs en Cardedeu. Antes de diseñar, te pregunto qué quieres que pueda hacer tu cliente sin llamarte: pedir hora, ver una reforma o encontrar tu tienda.","Soc en Gerard. Faig webs a Cardedeu. Abans de dissenyar, et pregunto què vols que pugui fer el teu client sense trucar-te: demanar hora, veure una reforma o trobar la teva botiga.","I’m Gerard. I build websites in Cardedeu. Before I design anything, I ask what your customers should be able to do without calling: book a visit, picture a renovation or find your shop.","Sono Gerard. Realizzo siti a Cardedeu. Prima di progettare ti chiedo cosa vuoi far fare ai clienti senza una telefonata: prenotare, vedere una ristrutturazione o trovare il negozio.","Ich bin Gerard und baue Websites in Cardedeu. Vor dem Entwurf frage ich, was deine Kunden ohne Anruf tun sollen: Termine anfragen, einen Umbau ansehen oder dein Geschäft finden.","Je suis Gerard, je crée des sites à Cardedeu. Avant de concevoir, je te demande ce que tes clients devraient pouvoir faire sans appeler : prendre rendez-vous, visualiser une rénovation ou trouver ta boutique."])}</p>
          <a className={s.primary} href="#prueba-web">{t(["Ver lo que hice","Veure què he fet","See what I made","Vedi i miei lavori","Meine Arbeit ansehen","Voir mon travail"])} <span aria-hidden>↓</span></a>
        </div>
        <div id="prueba-web" className={s.proof}>
          <div className={s.proofTop}><span>{t(["Trabajos reales","Feines reals","Real work","Progetti reali","Echte Arbeiten","Projets réels"])}</span><div role="group" aria-label={t(["Elegir proyecto","Triar projecte","Choose project","Scegli il progetto","Projekt wählen","Choisir un projet"])}>{["Arnamar", "Quatre40"].map((item,i)=><button type="button" key={item} aria-pressed={i===active} aria-controls="prueba-contenido" onClick={()=>{release();setActive(i)}}>{item}</button>)}</div></div>
          <div id="prueba-contenido">
            {active===0
              ? <div className={s.frame} data-intro={!played} style={{"--split":`${split}%`} as CSSProperties}>
                  <Image src="/img/arnamar-despues.avif" alt={t(["Web nueva de Arnamar","Web nou d’Arnamar","Arnamar’s new website","Nuovo sito di Arnamar","Neue Arnamar-Website","Nouveau site d’Arnamar"])} fill sizes="(max-width: 930px) 94vw, 52vw" priority />
                  <div className={s.before}><Image src="/img/arnamar-antes.avif" alt="" fill sizes="(max-width: 930px) 94vw, 52vw" priority /></div>
                  <span className={s.beforeTag} aria-hidden>{t(["Antes","Abans","Before","Prima","Vorher","Avant"])}</span>
                  <span className={s.afterTag} aria-hidden>{t(["Después","Després","After","Dopo","Nachher","Après"])}</span>
                  <div className={s.rule} aria-hidden><span>↔</span></div>
                  <input aria-label={t(["Comparar el antes y después de Arnamar","Comparar l’abans i el després d’Arnamar","Compare Arnamar before and after","Confronta Arnamar prima e dopo","Arnamar vorher und nachher vergleichen","Comparer Arnamar avant et après"])} className={s.range} type="range" min="0" max="100" value={split} onFocus={release} onPointerDown={release} onChange={e=>{release();setSplit(Number(e.target.value))}} />
                </div>
              : <div className={s.frame}><Image className={s.optica} src="/img/optica-cardedeu-cover.jpg" alt={t(["Proyecto de Quatre40 Optics","Projecte de Quatre40 Optics","Quatre40 Optics project","Progetto Quatre40 Optics","Projekt Quatre40 Optics","Projet Quatre40 Optics"])} fill sizes="(max-width: 930px) 94vw, 52vw" /></div>}
            <div className={s.caption}><p>{t(notes[active])}</p><Link href={local(active===0?"/casos/arnamar":"/casos/optica-cardedeu")}>{t(["Ver el caso","Veure el cas","See the project","Vedi il progetto","Projekt ansehen","Voir le projet"])} <span aria-hidden>↗</span></Link></div>
          </div>
        </div>
      </div>
      <nav className={s.index} aria-label={t(["Sectores y siguientes pasos","Sectors i passos següents","Sectors and next steps","Settori e prossimi passi","Branchen und nächste Schritte","Secteurs et prochaines étapes"])}>
        <Link href={local("/sectores/clinicas-dentales")}>{t(["Clínicas dentales","Clíniques dentals","Dental clinics","Cliniche dentistiche","Zahnarztpraxen","Cliniques dentaires"])} ↗</Link>
        <Link href={local("/sectores/opticas")}>{t(["Ópticas","Òptiques","Opticians","Ottica","Optiken","Opticiens"])} ↗</Link>
        <Link href={local("/casos/arnamar")}>{t(["Reformas","Reformes","Renovations","Ristrutturazioni","Renovierungen","Rénovation"])} ↗</Link>
        <Link href={local("/diseno-web-cardedeu")}>{t(["Otros negocios","Altres negocis","Other businesses","Altre attività","Andere Betriebe","Autres entreprises"])} ↗</Link>
        <Link href={local("/presupuesto")} className={s.quote}>{t(["Pedir presupuesto","Demanar pressupost","Get a quote","Chiedi un preventivo","Angebot anfragen","Demander un devis"])} ↗</Link>
      </nav>
    </section>
  );
}
