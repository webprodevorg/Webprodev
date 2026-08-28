#!/usr/bin/env node
/* IndexNow — notifica URLs a Bing, Yandex, Seznam, Naver y (por compatibilidad)
   Google. Requiere que /<KEY>.txt esté publicado en la raíz del dominio:
   sin ese fichero accesible, los motores responden 422 y el lote se ignora.
   Uso:
     node scripts/indexnow.mjs                     # notifica las URLs por defecto
     node scripts/indexnow.mjs https://webprodev.eu/una-pagina https://…/otra
   Clave = GUID minúsculas sin guiones, única por host, y solo se pone donde
   ya haya contenido. Nota: en tu clone local ya existe una versión de este
   script con su propia clave (commit 49e4957, 20-ago): si la conservas, usa
   ESA clave y ese fichero .txt, no los de aquí. */
const KEY = process.env.INDEXNOW_KEY || "4f7d2a91c6b34e5f8a0d3e6c9b1f5207";
const HOST = "webprodev.eu";
const DEFAULT = [
  "/", "/el-taller", "/test", "/presupuesto", "/comparativa", "/por-que-web", "/por-que-redes",
  "/sectores/clinicas-dentales", "/estudio/webs-clinicas-dentales-catalunya-2026", "/video-para-clinicas",
  "/diseno-web-cardedeu", "/sectores/clinicas-dentales/sabadell", "/sectores/clinicas-dentales/terrassa",
  "/sectores/clinicas-dentales/mataro", "/sectores/clinicas-dentales/badalona", "/sectores/clinicas-dentales/granollers",
  "/sectores/clinicas-dentales/mollet-del-valles", "/sectores/clinicas-dentales/la-garriga",
  "/casos/optica-cardedeu", "/casos/arnamar",
  "/bitacora/cuanto-cuesta-web-clinica-dental-2026", "/bitacora/tu-web-no-trae-clientes-siete-motivos",
  "/bitacora/cuando-quien-recomienda-tu-negocio-ya-no-es-google",
];
const urls = (process.argv.length > 2 ? process.argv.slice(2) : DEFAULT)
  .map((u) => (u.startsWith("http") ? u : `https://${HOST}${u}`));

async function enviar(host, path, payload) {
  try {
    const r = await fetch(`https://${host}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: payload,
    });
    const marca = r.status === 202 ? " (aceptado)" : r.status === 422 ? " (clave no verificada: publica antes el .txt)" : "";
    console.log(`${host} → ${r.status}${marca}`);
  } catch (e) {
    console.log(`${host} → error ${e.message}`);
  }
}

const payload = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls });
console.log(`${urls.length} URLs · clave ${KEY} · ${new Date().toISOString()}`);
await enviar("api.indexnow.org", "/indexnow", payload); // reparte a los motores que la soportan
await enviar("www.bing.com", "/indexnow", payload);
/* Google soporta IndexNow pero exige dominio verificado en Search Console: */
await enviar("google.com", "/indexnow", payload);
