"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/* ── DockLazy — AuroraDock (chat) cargado en diferido ────────────────
   El chat es secundario: ni LCP ni SEO. No viaja en el primer JavaScript;
   se importa cuando el hilo principal queda libre (requestIdleCallback)
   O al instante si alguien pide a Aurora antes (evento «wpd:aurora»).
   Robots y medidores (html.no-intro): no lo reciben — son KB de JS que
   no les sirven y solo ensuciarían las métricas.                     */
const AuroraDock = dynamic(() => import("./AuroraDock"), { ssr: false });

export default function DockLazy() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (document.documentElement.classList.contains("no-intro")) return;
    const ahora = () => setOn(true);
    window.addEventListener("wpd:aurora", ahora);
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let limpia: (() => void) | undefined;
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => setOn(true), { timeout: 2200 });
      limpia = () => w.cancelIdleCallback?.(id);
    } else {
      const t = window.setTimeout(() => setOn(true), 1200);
      limpia = () => window.clearTimeout(t);
    }
    return () => {
      window.removeEventListener("wpd:aurora", ahora);
      limpia?.();
    };
  }, []);
  return on ? <AuroraDock /> : null;
}
