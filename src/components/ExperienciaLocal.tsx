"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang, useLocalized } from "@/lib/useLang";
import { pick6, type Tup6 } from "@/lib/i18n";
import s from "./ExperienciaLocal.module.css";

const layers: { label: Tup6; text: Tup6; icon: string }[] = [
  { icon:"frame", label:["Diseño","Disseny","Design","Design","Design","Design"], text:["En el primer pantallazo se entiende qué haces y dónde estás.","A la primera pantalla s’entén què fas i on ets.","The first screen shows what you do and where to find you.","La prima schermata mostra cosa fai e dove sei.","Der erste Bildschirm zeigt, was du machst und wo du bist.","Le premier écran montre ce que tu fais et où tu es."] },
  { icon:"flow", label:["Recorrido","Recorregut","Journey","Percorso","Ablauf","Parcours"], text:["Cada pantalla da pie a la siguiente: ver un ejemplo, resolver una duda y decidir.","Cada pantalla porta a la següent: mirar un exemple, resoldre un dubte i decidir.","Each screen leads to the next: see an example, answer a question and decide.","Una schermata porta all’altra: guarda un esempio, chiarisci un dubbio e decidi.","Jede Seite führt weiter: Beispiel ansehen, Frage klären und entscheiden.","Chaque écran mène au suivant : voir un exemple, lever un doute et décider."] },
  { icon:"send", label:["Contacto","Contacte","Contact","Contatto","Kontakt","Contact"], text:["Pedir hora o presupuesto tiene su propio sitio. Sin rebuscar en el menú.","Demanar hora o pressupost té el seu lloc. Sense remenar pel menú.","Booking or asking for a quote has a clear place. No digging through menus.","Prenotare o chiedere un preventivo è semplice, senza cercare nei menu.","Termin oder Angebot anfragen geht ohne Suchen im Menü.","Prendre rendez-vous ou demander un devis, sans fouiller les menus."] },
];
const cases: { title: string; tag: Tup6; description: Tup6; image: string; shot: string; path: string }[] = [
  { title:"Arnamar", tag:["Reformas","Reformes","Renovations","Ristrutturazioni","Renovierungen","Rénovation"], description:["Ver cómo podría quedar una reforma antes de decidir.","Veure com podria quedar una reforma abans de decidir.","See how a renovation could look before deciding.","Vedere come potrebbe venire prima di decidere.","Vorab sehen, wie der Umbau aussehen könnte.","Voir à quoi pourraient ressembler les travaux avant de décider."], image:"/img/arnamar-cover.jpg", shot:"/img/arnamar-despues.avif", path:"/casos/arnamar" },
  { title:"Quatre40 Optics", tag:["Óptica","Òptica","Optician","Ottica","Optik","Optique"], description:["Servicios, contacto y cómo pedir hora desde el móvil.","Serveis, contacte i com demanar hora des del mòbil.","Services, contact and how to ask for a time on mobile.","Servizi, contatti e come chiedere un appuntamento dal cellulare.","Leistungen, Kontakt und Terminanfrage per Smartphone.","Services, contact et prise de rendez-vous sur mobile."], image:"/img/optica-cardedeu-cover.jpg", shot:"/img/optica-cardedeu-detail.avif", path:"/casos/optica-cardedeu" },
];
function Glyph({ icon }: { icon: string }) {
  const d: Record<string,string> = {
    frame:"M3 5h18v14H3z M3 9h18 M7 12h6 M7 15h4",
    flow:"M4 5h5v5H4z M15 14h5v5h-5z M9 7.5h8.5V14 M15 11.5l2.5 2.5 2.5-2.5",
    send:"M4 5h16v12H9l-5 3V5z M8 9h8 M8 13h5",
    desktop:"M3 4h18v13H3z M12 17v4 M8 21h8",
    phone:"M8 3h8v18H8z M11 17h2",
    arrow:"M6 18 18 6 M8 6h10v10",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[icon]} /></svg>;
}
export function Mesa3D() {
  const lang = useLang();
  const t = (x:Tup6) => pick6(lang,x);
  const [layer,setLayer] = useState(0);
  const [spread,setSpread] = useState(58);
  const yaw = (e:PointerEvent<HTMLDivElement>) => {
    if(e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX-rect.left)/rect.width-.5;
    const y = (e.clientY-rect.top)/rect.height-.5;
    e.currentTarget.style.setProperty("--yaw",`${x*36}deg`);
    e.currentTarget.style.setProperty("--pitch",`${-y*24}deg`);
  };
  return (
    <section className={s.section} id="mesa-3d" aria-labelledby="mesa-3d-title">
      <div className={s.lab}>
        <div className={s.labCopy}>
          <p className={s.kicker}>01 / {t(["Mesa de trabajo","Taula de treball","Workbench","Banco di lavoro","Werkbank","Table de travail"])}</p>
          <h2 id="mesa-3d-title">{t(["Abre una web por capas.","Obre un web per capes.","Take a website apart.","Apri un sito a strati.","Eine Website in Schichten.","Explore un site par couches."])}</h2>
          <p className={s.intro}>{t(["Separa las piezas y toca una capa para ver qué hace.","Separa les peces i toca una capa per veure què fa.","Pull the pieces apart and tap a layer to see what it does.","Separa i pezzi e tocca uno strato per vedere cosa fa.","Zieh die Ebenen auseinander und wähle eine aus.","Sépare les pièces et touche une couche pour voir son rôle."])}</p>
          <div className={s.layerButtons}>{layers.map((l,i)=><button type="button" aria-pressed={i===layer} aria-controls="layer-detail" key={l.icon} onClick={()=>setLayer(i)}><Glyph icon={l.icon}/>{t(l.label)}</button>)}</div>
          <div className={s.detail} id="layer-detail" role="status"><span>0{layer+1}</span><p>{t(layers[layer].text)}</p></div>
        </div>
        <div className={s.labModel}>
          <div className={s.viewport} data-layer={layer} aria-hidden="true" style={{"--spread":spread/100} as CSSProperties} onPointerMove={yaw} onPointerLeave={e=>{e.currentTarget.style.removeProperty("--yaw");e.currentTarget.style.removeProperty("--pitch");}}>
            <span className={s.coordinates}>WPD / 01 <i/> XYZ</span>
            <div className={s.space}>
              <div className={s.plate} data-plane="2"><div className={s.vector}><Glyph icon="send"/><i/><i/></div><b>03</b></div>
              <div className={s.plate} data-plane="1"><div className={s.vector}><Glyph icon="flow"/><i/><i/></div><b>02</b></div>
              <div className={s.plate} data-plane="0"><div className={s.chrome}><i/><i/><i/></div><div className={s.design}><strong>Web<span>Pro</span>Dev.</strong><div><i/><i/><i/></div><Glyph icon="frame"/></div><b>01</b></div>
            </div>
          </div>
          <label className={s.explode}><span>{t(["Separar capas","Separar capes","Separate layers","Separa gli strati","Ebenen trennen","Séparer les couches"])}</span><input type="range" min="0" max="100" value={spread} onChange={e=>setSpread(Number(e.target.value))}/><output>{spread}%</output></label>
        </div>
      </div>
      <SimuladorPantallas />
    </section>
  );
}

export function GaleriaLocal() {
  const lang = useLang();
  const local = useLocalized();
  const t = (x:Tup6) => pick6(lang,x);
  const [active,setActive] = useState(0);
  const [detail,setDetail] = useState(false);
  const item = cases[active];
  return (
    <section className={s.gallery} id="obra-local" aria-labelledby="obra-local-titulo">
      <p className={s.kicker}>03 / {t(["Casos reales","Casos reals","Real projects","Progetti reali","Echte Projekte","Projets réels"])}</p>
      <h2 id="obra-local-titulo">{t(["El trabajo, a la vista.","La feina, a la vista.","See the work for yourself.","Il lavoro, in vista.","Die Arbeit im Blick.","Le travail au grand jour."])}</h2>
      <div className={s.columns} data-active={active}>
        {cases.map((c,i)=><button className={s.column} key={c.path} type="button" aria-pressed={i===active} aria-controls="obra-detalle" onClick={()=>{setActive(i);setDetail(false);}}>
          <Image src={c.image} alt="" fill sizes="(max-width: 700px) 90vw, 65vw"/>
          <span className={s.colIndex}>0{i+1} / {t(c.tag)}</span>
          <span className={s.colTitle}>{c.title}<Glyph icon="arrow"/></span>
        </button>)}
      </div>
      <div className={s.project} id="obra-detalle">
        <div className={s.projectCopy}>
          <p className={s.kicker}>{item.title} / {t(item.tag)}</p>
          <p className={s.projectDesc}>{t(item.description)}</p>
          <Link className={s.caseLink} href={local(item.path)}>{t(["Ver caso completo","Veure el cas complet","See the full case","Vedi il caso completo","Projekt ansehen","Voir le projet complet"])} <Glyph icon="arrow"/></Link>
        </div>
        <div className={s.loupe}>
          <button type="button" aria-expanded={detail} aria-controls="project-closeup" onClick={()=>setDetail(v=>!v)}><Glyph icon="desktop"/>{detail?t(["Cerrar captura","Tancar captura","Close screenshot","Chiudi schermata","Ansicht schließen","Fermer la capture"]):t(["Abrir captura de la web","Obrir captura del web","Open website screenshot","Apri schermata del sito","Website-Ansicht öffnen","Ouvrir une capture du site"])}<span aria-hidden="true">{detail?"−":"+"}</span></button>
        </div>
        <div id="project-closeup" hidden={!detail} className={s.closeup}>{detail&&<Image src={item.shot} alt={t(["Captura de la web de ","Captura del web de ","Screenshot of the website for ","Schermata del sito di ","Ansicht der Website von ","Capture du site de "])+item.title} fill sizes="(max-width: 700px) 90vw, 75vw"/>}</div>
      </div>
    </section>
  );
}

function SimuladorPantallas() {
  const lang = useLang();
  const t = (x:Tup6) => pick6(lang,x);
  const [phone,setPhone] = useState(false);
  const [opened,setOpened] = useState(false);
  return (
    <div className={s.device}>
      <div className={s.deviceCopy}>
        <p className={s.kicker}>01B / {t(["Demo responsive","Demo adaptable","Responsive demo","Demo adattiva","Responsive Demo","Démo responsive"])}</p>
        <h3>{t(["La misma web, dos pantallas.","El mateix web, dues pantalles.","One site, two screens.","Un sito, due schermi.","Eine Website, zwei Bildschirme.","Un site, deux écrans."])}</h3>
        <p className={s.intro}>{t(["Cambia a móvil y prueba el botón. El diseño cambia; pedir hora no se complica.","Canvia a mòbil i prova el botó. El disseny canvia; demanar hora no es complica.","Switch to mobile and try the button. The layout changes; booking stays simple.","Passa al cellulare e prova il pulsante. Il layout cambia, prenotare resta semplice.","Wechsle zu Mobil und probiere die Schaltfläche. Das Layout ändert sich, die Buchung bleibt einfach.","Passe sur mobile et essaie le bouton. La mise en page change, le rendez-vous reste simple."])}</p>
        <div className={s.deviceButtons}>
          <button type="button" aria-pressed={!phone} aria-controls="responsive-demo" onClick={()=>setPhone(false)}><Glyph icon="desktop"/>{t(["Escritorio","Escriptori","Desktop","Computer","Desktop","Ordinateur"])}</button>
          <button type="button" aria-pressed={phone} aria-controls="responsive-demo" onClick={()=>setPhone(true)}><Glyph icon="phone"/>{t(["Móvil","Mòbil","Mobile","Cellulare","Mobil","Mobile"])}</button>
        </div>
      </div>
      <div className={s.deviceStage}>
        <div className={s.deviceFrame} id="responsive-demo" data-phone={phone}>
          <div className={s.deviceTop}><b>WPD / LAB</b><span className={s.deviceStamp}>Demo</span></div>
          <div className={s.deviceInner}>
            <div className={s.deviceSketch}><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="18" cy="33" r="11"/><circle cx="43" cy="33" r="11"/><path d="M29 33q2-6 3 0M3 25l5 4M57 25l-4 4"/><path d="M30 7v9M25.5 11.5h9"/></svg></div>
            <div><strong>{t(["Tu óptica, cerca.","La teva òptica, a prop.","Your local optician.","La tua ottica, vicina.","Deine Optik vor Ort.","Ton opticien, tout près."])}</strong><button type="button" aria-expanded={opened} aria-controls="demo-booking" onClick={()=>setOpened(v=>!v)}>{opened?t(["Cerrar","Tancar","Close","Chiudi","Schließen","Fermer"]):t(["Pedir hora","Demanar hora","Book a visit","Prenota","Termin buchen","Prendre rendez-vous"])}</button></div>
          </div>
          <div className={s.deviceResult} id="demo-booking" hidden={!opened}>{t(["Aquí elegirías cómo pedir hora. Es una demo: no se envía nada.","Aquí triaries com demanar hora. És una demo: no s’envia res.","Here you’d choose how to book. This is a demo: nothing is sent.","Qui sceglieresti come prenotare. È una demo: non viene inviato nulla.","Hier würdest du wählen, wie du buchst. Dies ist eine Demo: Nichts wird gesendet.","Ici, tu choisirais comment prendre rendez-vous. C’est une démo : rien n’est envoyé."])}</div>
        </div>
      </div>
    </div>
  );
}
