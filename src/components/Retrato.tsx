"use client";
// ══ Retrato — la capa de mármol del hero (v3.97) ════════════════════════════
//   Port 1:1 de la mecánica del «Lorenzo Interactive Portrait» de Mrframer
//   (framer.com/m/LorenzoInteractivePortrait-oP29.js@tqnpAXVxZTj4euFM4cqv, leído
//   entero en work/framer/lorenzo-real.js), pero como SUPERFICIE DE LA PRIMERA
//   SECCIÓN, no como sección propia: el mármol es el campo sobre el que vive el
//   titular, y se abre con el puntero.
//
//   La matemática es la de él, término a término: búfer de retroalimentación
//   ping-pong (lee el rojo del fotograma anterior, resta clamp(dTime/fade,0,.05),
//   suma .25 dentro del radio), el radio modulado por dos value-noise en polares
//   (el borde que tiembla, nunca un círculo), el umbral 0.02 de la máscara y el
//   papel de isolíneas por dentro del hueco. Se copió hasta el order de capas.
//
//   De Framer NO se trae: three.min.js por CDN (603.445 B / 149.202 B gzip
//   medidos; `script-src 'self'` de next.config.mjs lo bloquea), `addPropertyControls`
//   (es el panel de Framer), el `touch-action:"none"` (se come el scroll), los
//   listeners que nunca se quitan, ni la ausencia de pausa (él no tiene
//   IntersectionObserver ni visibilitychange). Aquí: WebGL crudo como AuroraGL.
//
//   ── Por qué está detrás del texto y no debajo ────────────────────────────
//   Medido sobre este mármol (los BRILLOS de la foto llegan a luminancia 0.997):
//   pintar el reveal a plena potencia bajo el titular da un peor contraste de
//   1,01:1 (claro) y 1,00:1 (oscuro) → ilegible. Salvarlo con velo exige 0,82
//   de velo, y a 0,82 el mármol ya no es mármol. Así que en md+ el lienzo lleva
//   una MÁSCARA DE LECTURA: la franja del titular está transparente (se ve el
//   fondo de la página, que es el mismo color que la base del shader → costura
//   cero) y el mármol solo arde a la derecha. Contraste real del texto:
//   16,96:1 display y 7,40:1 mono en claro; 16,70:1 y 9,10:1 en oscuro, intactos.
//   La solución NO es una máscara CSS (eso dejaba zonas del hero muertas: pintabas
//   y no pasaba nada). El shader interpola el velo por x: bajo el titular el
//   revelado se pinta al 22 % sobre el fondo → 4,65:1 display y 4,51:1 mono en
//   claro, 10,20 y 5,56 en oscuro (AA de párrafo, medido con este JPEG y estos
//   tokens), y a partir de x=0,66 sube al 92 % y el mármol sale entero. En móvil no
//   hay banda libre, así que el suelo manda en todo el ancho. Si cambias la imagen,
//   se recalculan las cifras.
//
//   ── Se presenta sola ──────────────────────────────────────────────────────
//   Dos pasadas guionizadas al entrar en pantalla (1,5 s cada una, 0,6 s de
//   respiro) y luego REPOSO con un hueco abierto y congelado (dTime=0, RAF
//   parado → cero GPU mientras nadie toca). El primer gesto real cancela la
//   coreografía para siempre. Con `prefers-reduced-motion` no se crea ni el
//   contexto WebGL: el hero queda exactamente como era sin esta capa.
//   La textura se pide en un hueco de reposo (requestIdleCallback, el patrón de
//   AuroraGL): el hero es lo que se mide, y esto no es el LCP.
import { useEffect, useRef, useState } from "react";

const VS = `attribute vec2 p; varying vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// La máscara (el «Blob» de él, igual).
const MASK_FS = `precision highp float;
uniform sampler2D prevFrame;
uniform float time, dTime, aspect, pointerDown, pointerRadius, pointerDuration;
uniform vec2 pointer; varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
void main(){
  float rVal = texture2D(prevFrame, vUv).r;
  rVal -= clamp(dTime / pointerDuration, 0.0, 0.05);
  rVal = clamp(rVal, 0.0, 1.0);
  float f = 0.0;
  if (pointerDown > 0.5) {
    vec2 uv = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
    vec2 mouse = pointer * vec2(aspect, 1.0);
    vec2 toMouse = uv - mouse;
    float angle = atan(toMouse.y, toMouse.x);
    float dist = length(toMouse);
    float noiseVal  = noise(vec2(angle * 3.0 + time * 0.5, dist * 5.0));
    float noiseVal2 = noise(vec2(angle * 5.0 - time * 0.3, dist * 3.0 + time));
    float radiusVariation = 0.7 + noiseVal * 0.5 + noiseVal2 * 0.3;
    float organicRadius = pointerRadius * radiusVariation;
    f = 1.0 - smoothstep(organicRadius * 0.05, organicRadius * 1.2, dist);
    f *= 0.8 + noiseVal * 0.2;
  }
  rVal += f * 0.25;
  rVal = clamp(rVal, 0.0, 1.0);
  gl_FragColor = vec4(vec3(rVal), 1.0);
}`;

// El dibujo. Fuera del hueco el lienzo sale TRANSPARENTE (en el original ahí
// estaba su foto base; aquí manda el fondo de la página, que es el mismo color:
// ni coste de textura ni costura). Dentro: papel de isolíneas y, si la foto ya
// subió, el mármol mezclado hacia el fondo según uVeil.
const SCENE_FS = `precision highp float;
uniform sampler2D texBlob, texImage;
uniform float time, aspect, uHasImg, uVeil, uVeilFull;
uniform vec3 uBase, uPaperBg, uPaperSoft, uPaperLine;
uniform vec4 uImg;   // recuadro visible de la imagen en uv (cover)
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float fbm(vec2 p){ float value = 0.0, amplitude = 0.5;
  for (int i = 0; i < 4; i++) { value += amplitude * noise(p); p *= 2.1; amplitude *= 0.3; }
  return value; }
void main(){
  if (texture2D(texBlob, vUv).r < 0.02) { discard; }
  vec2 uv = vUv * 3.5;
  float distortion = fbm(vUv * 2.0 + time * 0.2);
  float n = fbm(uv + (distortion - 0.5) * 0.7);
  float softShapeMix = smoothstep(0.1, 0.9, sin(n * 3.0));
  vec3 col = mix(uPaperBg, uPaperSoft, softShapeMix);
  float lineMix = 1.0 - smoothstep(0.49, 0.51, fract(n * 15.0));
  col = mix(col, uPaperLine, lineMix);
  vec4 img = texture2D(texImage, vUv * uImg.zw + uImg.xy);
  vec3 rev = mix(col, img.rgb, img.a * uHasImg);
  // Una sola forma de proteger el texto, sin máscaras CSS ni zonas muertas: la
  // franja del titular (x < 0,66) pinta el revelado a uVeil (0,78 medido: el peor
  // píxel del mármol deja 4,65:1 display y 4,51:1 mono en claro, 10,20 y 5,56 en
  // oscuro → AA de párrafo). A la derecha sube a uVeilFull y el mármol sale entero.
  // Pintar debajo del titular SIEMPRE da respuesta: se ve el fantasma.
  float zone = smoothstep(0.40, 0.66, vUv.x);
  float veil = mix(uVeil, uVeilFull, zone);
  gl_FragColor = vec4(mix(rev, uBase, veil), 1.0 - veil * (1.0 - min(img.a * uHasImg, 1.0)));
}`;

type Opts = {
  src: string; blobRadius: number; blobFadeSpeed: number;
  onReady: () => void; onFail: () => void;
};
type FBO = { tex: WebGLTexture; fb: WebGLFramebuffer };

function initField(canvas: HTMLCanvasElement, host: HTMLElement, cfg: Opts): () => void {
  const gl = canvas.getContext("webgl", { antialias: true, depth: false, stencil: false, alpha: true, premultipliedAlpha: false, powerPreference: "low-power" }) as WebGLRenderingContext | null;
  if (!gl) { cfg.onFail(); return () => {}; }

  const program = (fs: string) => {
    const mk = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    try {
      const p = gl.createProgram()!;
      gl.attachShader(p, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
      return p;
    } catch (e) { console.warn("[retrato] shader:", (e as Error).message); return null; }
  };
  const maskProg = program(MASK_FS), sceneProg = program(SCENE_FS);
  if (!maskProg || !sceneProg) { cfg.onFail(); return () => {}; }

  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  for (const pr of [maskProg, sceneProg]) {
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }
  const U = (p: WebGLProgram, ...n: string[]) => n.map((x) => gl.getUniformLocation(p, x));
  const [muTime, muDTime, muAspect, muDown, muRadius, muDuration, muPointer, muPrev] =
    U(maskProg, "time", "dTime", "aspect", "pointerDown", "pointerRadius", "pointerDuration", "pointer", "prevFrame");
  const [suTime, suAspect, suBlob, suImage, suHasImg, suVeil, suVeilFull, suBase, suBg, suSoft, suLine, suImg] =
    U(sceneProg, "time", "aspect", "texBlob", "texImage", "uHasImg", "uVeil", "uVeilFull", "uBase", "uPaperBg", "uPaperSoft", "uPaperLine", "uImg");

  // La máscara en dos render targets que se alternan. Con alfa: el hueco vive en
  // el rojo y el transparente lo decide el discard, no la opacidad.
  const MASK_MAX_W = 1100;
  const makeFBO = (w: number, h: number): FBO | null => {
    const tex = gl.createTexture(), fb = gl.createFramebuffer();
    if (!tex || !fb) return null;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    for (const t of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.LINEAR);
    for (const t of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb };
  };
  const dropFBO = (f: FBO | null) => { if (f) { gl.deleteTexture(f.tex); gl.deleteFramebuffer(f.fb); } };

  const img = new Image();
  img.decoding = "async";
  let hasImg = 0;
  let imgTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, imgTex);
  for (const t of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.LINEAR);
  for (const t of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  let w = 2, h = 2, mw = 2, mh = 2, aspect = 1, imgW = 0, imgH = 0;
  let a = makeFBO(2, 2), b = makeFBO(2, 2);
  if (!a || !b) { cfg.onFail(); return () => {}; }

  const rect = () => {
    gl.useProgram(sceneProg);
    if (!imgW || !imgH || !w || !h) { gl.uniform4f(suImg, 0, 0, 1, 1); return; }
    const ia = imgW / imgH, ba = w / h;
    if (ia > ba) { const sp = ba / ia; gl.uniform4f(suImg, (1 - sp) / 2, 0, sp, 1); }
    else { const sp = ia / ba; gl.uniform4f(suImg, 0, (1 - sp) / 2, 1, sp); }
  };
  // Su cover, pero en uv: el contenedor ve la franja central de la foto.
  const size = () => {
    const nw = Math.max(2, Math.round(host.clientWidth)), nh = Math.max(2, Math.round(host.clientHeight));
    if (!nw || !nh) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = nw; h = nh; aspect = nw / nh;
    canvas.width = Math.max(2, Math.round(nw * dpr)); canvas.height = Math.max(2, Math.round(nh * dpr));
    const k = Math.min(1, MASK_MAX_W / nw);
    mw = Math.max(2, Math.round(nw * k)); mh = Math.max(2, Math.round(nh * k));
    dropFBO(a); dropFBO(b); a = makeFBO(mw, mh); b = makeFBO(mw, mh);
    gl.useProgram(maskProg);
    gl.uniform1f(muAspect, aspect); gl.uniform1f(muRadius, cfg.blobRadius); gl.uniform1f(muDuration, cfg.blobFadeSpeed);
    gl.useProgram(sceneProg); gl.uniform1f(suAspect, aspect);
    rect();
  };

  // El color del papel se deriva del fondo real de la página (getComputedStyle):
  // una sola fuente de verdad, y en tema oscuro se invierte el signo de los tres
  // tonos (en claro son los valores de él: 1.0 / .961 / .91).
  const readBase = () => {
    // El color de la página es la variable --paper (:root y html.dark en
    // globals.css). El <section> del hero no tiene fondo propio, y el lienzo es
    // transparente fuera del hueco: si mezcláramos con otro color, se vería la
    // costura. Mismo origen de verdad que la CSS → imposible que se desincronice.
    const raw = (getComputedStyle(document.documentElement).getPropertyValue("--paper") || "").trim();
    const nums = raw.split(/[\s,/]+/).map(Number).filter(Number.isFinite);
    const bg: [number, number, number] = nums.length >= 3 ? [nums[0] / 255, nums[1] / 255, nums[2] / 255] : [1, 1, 1];
    const lum = 0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2];
    const k = lum > 0.5 ? -1 : 1, c = (v: number) => Math.min(1, Math.max(0, v));
    gl.useProgram(sceneProg);
    gl.uniform3f(suBase, bg[0], bg[1], bg[2]);
    gl.uniform3f(suBg, c(bg[0] + k * 0.02), c(bg[1] + k * 0.02), c(bg[2] + k * 0.02));
    gl.uniform3f(suSoft, c(bg[0] + k * 0.039), c(bg[1] + k * 0.039), c(bg[2] + k * 0.039));
    gl.uniform3f(suLine, c(bg[0] + k * 0.09), c(bg[1] + k * 0.09), c(bg[2] + k * 0.09));
  };
  readBase();
  const moTheme = new MutationObserver(() => { readBase(); requestAnimationFrame(readBase); });
  moTheme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  // Máscara de lectura en md+ / velo en móvil (los contrastes de arriba).
  const mqWide = window.matchMedia("(min-width: 768px)");
  const applyLegibility = () => {
    // uVeil es el suelo de seguridad (siempre 0,78); uVeilFull manda en la banda
    // libre: en pantallas estrechas no hay banda libre, así que el suelo aplica a
    // todo el ancho y el móvil se queda en fantasma legible.
    gl.useProgram(sceneProg);
    gl.uniform1f(suVeil, 0.78);
    gl.uniform1f(suVeilFull, mqWide.matches ? 0.08 : 0.78);
  };
  applyLegibility();
  mqWide.addEventListener("change", applyLegibility);

  const ptr = [10, 10];
  let down = 0, touching = false;
  const toNdc = (cx: number, cy: number) => {
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ptr[0] = ((cx - r.left) / r.width) * 2 - 1;
    ptr[1] = -(((cy - r.top) / r.height) * 2 - 1);
  };
  const user = () => { if (!userTouched) { userTouched = true; phase = "live"; } wake(); };
  const onDown = (e: PointerEvent) => { user(); if (e.pointerType !== "mouse") { touching = true; down = 1; toNdc(e.clientX, e.clientY); } };
  const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse" || touching) { user(); down = 1; toNdc(e.clientX, e.clientY); } };
  const onUp = () => { touching = false; down = 0; ptr[0] = 10; ptr[1] = 10; };
  const onLeave = () => { down = 0; ptr[0] = 10; ptr[1] = 10; };
  for (const [ev, fn] of [["pointerdown", onDown], ["pointermove", onMove], ["pointerup", onUp], ["pointercancel", onUp], ["pointerleave", onLeave]] as const)
    host.addEventListener(ev, fn, { passive: true });

  const DEMO = { strokes: 2, dur: 1.5, gap: 0.6, fade: 1.4 };
  let t = 0, raf = 0, last = 0, visible = true, awake = true, dead = false;
  let userTouched = false, painted = false, restFrames = 0, tPhase = 0;
  let phase: "demo" | "rest" | "live" = "demo";
  const stroke = (u: number, i: number) => {
    const s = i % 2 ? 1 - u : u;
    // x de 0,30 a 0,92: la máscara de lectura deja visible desde uv 0,62 (NDC
    // +0,24) hacia la derecha, así que la coreografía ocurre SIEMPRE fuera del
    // titular. Nada de pintar debajo del texto para que luego lo borre la máscara.
    return [0.30 + 0.62 * s, (i % 2 ? -1 : 1) * 0.30 * Math.sin(u * Math.PI * 2)];
  };
  const frame = (now: number) => {
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!userTouched && phase !== "live") {
      tPhase += dt;
      if (phase === "demo") {
        const cyc = DEMO.dur + DEMO.gap, i = Math.floor(tPhase / cyc), u = (tPhase % cyc) / DEMO.dur;
        if (i >= DEMO.strokes) { phase = "rest"; tPhase = 0; down = 0; }
        else if (u <= 1) { const q = stroke(u, i); ptr[0] = q[0]; ptr[1] = q[1]; down = 1; }
        else down = 0;
      } else if (tPhase < DEMO.fade) { down = 0; }
      else {
        dt = 0; ptr[0] = 0.62; ptr[1] = -0.10; down = 1;     // el hueco del reposo, en la banda derecha
        if (++restFrames > 6) { raf = 0; return; }
      }
    }
    t += dt;
    if (a && b) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb); gl.viewport(0, 0, mw, mh);
      gl.useProgram(maskProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform1i(muPrev, 0);
      gl.uniform1f(muTime, t); gl.uniform1f(muDTime, dt); gl.uniform1f(muDown, down);
      gl.uniform2f(muPointer, ptr[0], ptr[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const s = a; a = b; b = s;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(sceneProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform1i(suBlob, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, imgTex); gl.uniform1i(suImage, 1);
      gl.uniform1f(suTime, t); gl.uniform1f(suHasImg, hasImg);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!painted) { painted = true; cfg.onReady(); }
    }
    raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    const run = visible && awake && !dead;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const wake = () => { if (!raf && !dead && visible && awake) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(canvas);
  const onVis = () => { awake = document.visibilityState === "visible"; sync(); };
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => size());
  ro.observe(host);
  size();

  img.onload = () => {
    imgW = img.naturalWidth || img.width; imgH = img.naturalHeight || img.height;
    gl.bindTexture(gl.TEXTURE_2D, imgTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    hasImg = 1; rect(); wake();
  };
  img.onerror = () => cfg.onFail();
  img.src = cfg.src;
  sync();

  return () => {
    dead = true;
    if (raf) cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect(); moTheme.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    mqWide.removeEventListener("change", applyLegibility);
    for (const [ev, fn] of [["pointerdown", onDown], ["pointermove", onMove], ["pointerup", onUp], ["pointercancel", onUp], ["pointerleave", onLeave]] as const)
      host.removeEventListener(ev, fn);
    img.onload = null; img.onerror = null;
    dropFBO(a); dropFBO(b); if (imgTex) gl.deleteTexture(imgTex);
    gl.deleteProgram(maskProg); gl.deleteProgram(sceneProg); gl.deleteBuffer(buf);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

export default function Retrato({
  src = "/img/retrato-marmol.jpg",
  blobRadius = 0.35,
  blobFadeSpeed = 2.5,
}: { src?: string; blobRadius?: number; blobFadeSpeed?: number } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);        // el lienzo aparece cuando hay fotograma pintado
  const reduced = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const host = (canvasRef.current?.parentElement ?? null) as HTMLElement | null;
    const canvas = canvasRef.current;
    if (!host || !canvas || reduced) return;
    const cnv = canvas, box = host;
    let cancel = () => {};
    // Como AuroraGL: compilar en un hueco de reposo. El hero es lo que Lighthouse
    // mira; esto entra después, y si el navegador no tiene WebGL, no hay nada.
    const ric = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let id = typeof ric.requestIdleCallback === "function" ? ric.requestIdleCallback(boot, { timeout: 1400 }) : window.setTimeout(boot, 320);
    function boot() {
      cancel = initField(cnv, box, { src, blobRadius, blobFadeSpeed, onReady: () => setOn(true), onFail: () => setOn(false) });
    }
    return () => {
      if (id !== undefined) { if (typeof ric.cancelIdleCallback === "function") ric.cancelIdleCallback(id); else clearTimeout(id); }
      cancel();
    };
  }, [src, blobRadius, blobFadeSpeed, reduced]);

  return (
    <canvas ref={canvasRef} aria-hidden
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      style={{ opacity: on ? 1 : 0, transition: "opacity .9s ease-out" }} />
  );
}
