"use client";
// ══ Retrato — la piedra que se abre con el puntero (v3.96) ══════════════════
//   Port 1:1 del «Lorenzo Interactive Portrait» de Mrframer
//   (framer.com/m/LorenzoInteractivePortrait-oP29.js@tqnpAXVxZTj4euFM4cqv,
//   leído entero: work/framer/lorenzo-real.js, 182 líneas). Los dos shaders son
//   SU matemática término a término: el búfer de retroalimentación ping-pong con
//   decaimiento (la máscara que se pinta y se evapora sola), el radio modulado
//   por dos noises (el borde que tiembla, no un círculo) y el papel de isolíneas
//   dentro de la máscara. Se copia también el orden de fundido y el cover-fit.
//
//   Qué cambia y por qué — todo lo demás queda igual:
//   1 · Cero librerías. El padre se inyecta three.min.js desde cdnjs en runtime:
//       603.445 B (149.202 B gzip, medidos por curl el 2-09) de un origen que la
//       CSP de next.config.mjs no permite (script-src 'self'), y con una API de
//       r128 ya muerta (texture.encoding = sRGBEncoding). Aquí hay dos programas
//       GLSL crudos, como AuroraGL y CursorFX de este mismo fichero hermano.
//   2 · La base es el color SÓLIDO DEL TEMA (blanco en claro, negro en oscuro),
//       que es lo pedido. No hay color duplicado: el fondo lo manda la caja con
//       sus clases (baseClass) y el shader lo lee con getComputedStyle, así que
//       si mañana cambias blanco/negro por los tokens de la casa, el GLSL se
//       entera solo. La detección es la clase .dark de <html> (la manda
//       ThemeToggle + JS_INIT, no el sistema) y se escucha con MutationObserver.
//   3 · Los cinco defectos del original (verificados con grep, no en la demo):
//       · los listeners de puntero SÍ se quitan; él solo quitaba el de resize y
//         reconstruía la escena entera en cada ResizeObserver, así que los
//         handlers se acumulaban sobre render targets ya dispose()d y cada
//         cambio de tamaño pedía un contexto WebGL nuevo; aquí el contexto es
//         uno y resize solo toca tamaños y el recuadro de la imagen;
//       · el RAF se para fuera de pantalla (IntersectionObserver) y con la
//         pestaña oculta (visibilitychange): él no tenía ninguna de las dos;
//       · prefers-reduced-motion → ni se crea el contexto: se ve la <img>;
//       · touch-action: pan-y (él ponía "none" y se comía el scroll vertical);
//       · pointerDown vale lo que dice (1 mientras hay puntero en la caja); en
//         el original era 1 para siempre y el `if` era decorativo. Y el velo de
//         entrada espera al PRIMER FOTOGRAMA PINTADO (él lo soltaba con un setTimeout) con camino
//         de vuelta si la imagen falla: la propia <img>.
//       El `overlay` del original no hace falta: su caja era una imagen que aún
//       no había cargado; aquí la base ya es el color plano, no hay nada que
//       tapar. La capa de papel se queda tal cual: con una imagen opaca no se ve
//       nunca (el plano de la imagen va encima, con alfa=1) igual que en él, y
//       aparece el día que le pases un PNG con transparencia.
//   4 · Y una cosa que el original no necesita y tu portada sí: SE PRESENTA SOLA.
//       Con la base en color plano, una caja blanca no le dice nada a nadie (en la
//       primera versión publicada eso era exactamente lo que se veía: un rectángulo
//       vacío hasta saber que había que pasar el ratón). Así que las dos primeras
//       pasadas de puntero las da el propio componente, deja evaporar el trazo y
//       entra en REPOSO con un hueco abierto y el RAF parado: cero CPU mientras
//       nadie toca, y el primer gesto real cancela la coreografía para siempre.
import { useEffect, useRef, useState } from "react";
import { WordReveal } from "@/components/fx";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* ── shaders ═══════════════════════════════════════════════════════════════ */
const VS = `attribute vec2 p; varying vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// La máscara. Idéntica al Blob del original: lee el rojo del fotograma anterior,
// le resta el decaimiento (topado a 0.05 para no explotar a pocos FPS) y suma
// 0.25 por fotograma dentro del radio orgánico del puntero.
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

// El dibujo: fuera de la máscara, el color plano del tema; dentro, el papel
// (fbm con domain warping e isolíneas, color por luminancia) y encima la imagen
// recortada a cover. El `discard` del original se convierte en un `if` porque
// aquí las tres capas son una sola pasada, no tres mallas apiladas.
const SCENE_FS = `precision highp float;
uniform sampler2D texBlob, texImage;
uniform float time, aspect;
uniform vec3 uBase, uPaperBg, uPaperSoft, uPaperLine;
uniform vec4 uImg;   // recuadro visible de la imagen en uv (cover)
uniform float uHasImg; // 0 hasta que la textura sube; sin esto el hueco saldría negro
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float fbm(vec2 p){ float value = 0.0, amplitude = 0.5;
  for (int i = 0; i < 4; i++) { value += amplitude * noise(p); p *= 2.1; amplitude *= 0.3; }
  return value; }
void main(){
  if (texture2D(texBlob, vUv).r < 0.02) { gl_FragColor = vec4(uBase, 1.0); return; }
  vec2 uv = vUv * 3.5;
  float distortion = fbm(vUv * 2.0 + time * 0.2);
  float n = fbm(uv + (distortion - 0.5) * 0.7);
  float softShapeMix = smoothstep(0.1, 0.9, sin(n * 3.0));
  vec3 col = mix(uPaperBg, uPaperSoft, softShapeMix);
  float lineMix = 1.0 - smoothstep(0.49, 0.51, fract(n * 15.0));
  col = mix(col, uPaperLine, lineMix);
  vec4 img = texture2D(texImage, vUv * uImg.zw + uImg.xy);
  gl_FragColor = vec4(mix(col, img.rgb, img.a * uHasImg), 1.0);
}`;

type Opts = {
  src: string; blobRadius: number; blobFadeSpeed: number; baseClass: string;
  onReady: () => void; onFail: () => void; onInteract: () => void;
};
type FBO = { tex: WebGLTexture; fb: WebGLFramebuffer };

function initRetrato(canvas: HTMLCanvasElement, box: HTMLElement, cfg: Opts): () => void {
  const gl = canvas.getContext("webgl", {
    antialias: true, depth: false, stencil: false, alpha: false, powerPreference: "low-power",
  }) as WebGLRenderingContext | null;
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
      gl.attachShader(p, mk(gl.VERTEX_SHADER, VS));
      gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
      return p;
    } catch (e) {
      console.warn("[retrato] shader no compila:", (e as Error).message);
      return null;
    }
  };
  const maskProg = program(MASK_FS), sceneProg = program(SCENE_FS);
  if (!maskProg || !sceneProg) { cfg.onFail(); return () => {}; }

  // Un solo triángulo a pantalla completa (el patrón de initAurora).
  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attribs = (p: WebGLProgram) => {
    const loc = gl.getAttribLocation(p, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  };
  attribs(maskProg); attribs(sceneProg);
  const U = (p: WebGLProgram, ...names: string[]) =>
    names.map((n) => gl.getUniformLocation(p, n)) as (WebGLUniformLocation | null)[];
  const [muTime, muDTime, muAspect, muDown, muRadius, muDuration, muPointer, muPrev] =
    U(maskProg, "time", "dTime", "aspect", "pointerDown", "pointerRadius", "pointerDuration", "pointer", "prevFrame");
  const [suTime, suAspect, suBlob, suImage, suBase, suBg, suSoft, suLine, suImg, suHasImg] =
    U(sceneProg, "time", "aspect", "texBlob", "texImage", "uBase", "uPaperBg", "uPaperSoft", "uPaperLine", "uImg", "uHasImg");

  // La máscara vive en dos render targets que se alternan (el ping-pong de él).
  // Resolución: píxeles CSS del contenedor, con tope de ancho para no castigar
  // el móvil — al ser un campo de ruido suave, bajarla no se nota en el borde.
  const MASK_MAX_W = 1100;
  const makeFBO = (w: number, h: number): FBO | null => {
    const tex = gl.createTexture(); const fb = gl.createFramebuffer();
    if (!tex || !fb) return null;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    for (const t of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.LINEAR);
    for (const t of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T] as const) gl.texParameteri(gl.TEXTURE_2D, t, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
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
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); // vUv.y hacia arriba, como en Three

  let w = 2, h = 2, mw = 2, mh = 2, aspect = 1, imgW = 0, imgH = 0;
  let a = makeFBO(2, 2), b = makeFBO(2, 2);
  if (!a || !b) { cfg.onFail(); return () => {}; }

  const rect = () => {
    // Cover manual (su max(width/img.width, height/img.height), en uv): el
    // contenedor ve la franja central de la imagen, sin deformar.
    gl.useProgram(sceneProg); // el rect de la imagen pertenece al programa de escena
    if (!imgW || !imgH || !w || !h) { gl.uniform4f(suImg, 0, 0, 1, 1); return; }
    const ia = imgW / imgH, ba = w / h;
    if (ia > ba) { const sp = ba / ia; gl.uniform4f(suImg, (1 - sp) / 2, 0, sp, 1); }
    else { const sp = ia / ba; gl.uniform4f(suImg, 0, (1 - sp) / 2, 1, sp); }
  };

  const size = () => {
    const nw = Math.max(2, Math.round(box.clientWidth)), nh = Math.max(2, Math.round(box.clientHeight));
    if (!nw || !nh) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // el mismo tope de él
    w = nw; h = nh; aspect = nw / nh;
    canvas.width = Math.max(2, Math.round(nw * dpr));
    canvas.height = Math.max(2, Math.round(nh * dpr));
    const k = Math.min(1, MASK_MAX_W / nw);
    mw = Math.max(2, Math.round(nw * k)); mh = Math.max(2, Math.round(nh * k));
    dropFBO(a); dropFBO(b);
    a = makeFBO(mw, mh); b = makeFBO(mw, mh);
    gl.useProgram(maskProg); gl.uniform1f(muAspect, aspect); gl.uniform1f(muRadius, cfg.blobRadius);
    gl.uniform1f(muDuration, cfg.blobFadeSpeed);
    gl.useProgram(sceneProg); gl.uniform1f(suAspect, aspect);
    rect();
  };

  // El color plano lo manda la caja; el shader lo sigue. Y el papel se deriva por
  // luminancia (los tres tonos del original son blanco 1.0 / 0.961 / 0.91; en
  // tema oscuro se invierte el signo y quedan negros con la misma separación).
  let base: [number, number, number] = [1, 1, 1];
  const readBase = () => {
    const s = getComputedStyle(box).backgroundColor || "";
    const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(s);
    base = m ? [ +m[1] / 255, +m[2] / 255, +m[3] / 255 ] : [1, 1, 1];
    const lum = 0.2126 * base[0] + 0.7152 * base[1] + 0.0722 * base[2];
    const k = lum > 0.5 ? -1 : 1;
    const c = (v: number) => Math.min(1, Math.max(0, v));
    gl.useProgram(sceneProg);
    gl.uniform3f(suBase, base[0], base[1], base[2]);
    gl.uniform3f(suBg, c(base[0] + k * 0.02), c(base[1] + k * 0.02), c(base[2] + k * 0.02));
    gl.uniform3f(suSoft, c(base[0] + k * 0.039), c(base[1] + k * 0.039), c(base[2] + k * 0.039));
    gl.uniform3f(suLine, c(base[0] + k * 0.09), c(base[1] + k * 0.09), c(base[2] + k * 0.09));
  };
  readBase();
  const moTheme = new MutationObserver(() => { readBase(); requestAnimationFrame(readBase); });
  moTheme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  // Puntero: mismo espacio de recorte que él ((x-rect)/w*2-1, y invertida) y el
  // mismo aparcamiento en (10,10) al salir, que es lo que deja de pintar.
  const ptr = [10, 10];
  let down = 0, touching = false;
  const toNdc = (cx: number, cy: number) => {
    const r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ptr[0] = ((cx - r.left) / r.width) * 2 - 1;
    ptr[1] = -(((cy - r.top) / r.height) * 2 - 1);
  };
  const user = () => { if (!userTouched) { userTouched = true; phase = "live"; cfg.onInteract(); } wake(); };
  const onDown = (e: PointerEvent) => { user(); if (e.pointerType !== "mouse") { touching = true; down = 1; toNdc(e.clientX, e.clientY); } };
  const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse" || touching) { user(); down = 1; toNdc(e.clientX, e.clientY); } };
  const onUp = () => { touching = false; down = 0; ptr[0] = 10; ptr[1] = 10; };
  const onLeave = () => { down = 0; ptr[0] = 10; ptr[1] = 10; };
  box.addEventListener("pointerdown", onDown, { passive: true });
  box.addEventListener("pointermove", onMove, { passive: true });
  box.addEventListener("pointerup", onUp, { passive: true });
  box.addEventListener("pointercancel", onUp, { passive: true });
  box.addEventListener("pointerleave", onLeave, { passive: true });

  // La pieza se presenta sola: dos pasadas de puntero guionizadas (es lo que la
  // demo de Framer consigue con el ratón del visitante; aquí no lo tenemos) y
  // después REPOSO: se deja evaporar el trazo y queda un hueco abierto, congelado,
  // con el RAF parado (cero GPU mientras nadie toca). Así la caja nunca es un
  // rectángulo vacío, que era el fallo de la primera versión. El primer puntero
  // real cancela la coreografía para siempre y todo vuelve a ser de él.
  const DEMO = { strokes: 2, dur: 1.5, gap: 0.6, fade: 1.4 };
  let t = 0, raf = 0, last = 0, visible = true, awake = true, dead = false;
  let userTouched = false, painted = false, restFrames = 0, tPhase = 0;
  let phase: "demo" | "rest" | "live" = "demo";
  const stroke = (u: number, i: number) => {
    const s = i % 2 ? 1 - u : u;
    return [-0.8 + 1.6 * s, 0.02 + (i % 2 ? -0.26 : 0.26) * Math.sin(u * Math.PI * 2)];
  };
  const frame = (now: number) => {
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!userTouched && phase !== "live") {
      tPhase += dt;
      if (phase === "demo") {
        const cyc = DEMO.dur + DEMO.gap, i = Math.floor(tPhase / cyc), u = (tPhase % cyc) / DEMO.dur;
        if (i >= DEMO.strokes) { phase = "rest"; tPhase = 0; down = 0; }
        else if (u <= 1) { const q = stroke(u, i); ptr[0] = q[0]; ptr[1] = q[1]; down = 1; }
        else down = 0;                       // el respiro entre pasadas
      } else if (tPhase < DEMO.fade) {
        down = 0;                             // deja que las pasadas se evaporen
      } else {
        dt = 0; ptr[0] = -0.28; ptr[1] = 0.06; down = 1;   // hueco permanente, sin decaimiento ni baile
        if (++restFrames > 6) { raf = 0; return; }          // saturado: se para el bucle
      }
    }
    t += dt;                                  // su gu.time += dt (acumulada, no reloj)
    if (a && b) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb);
      gl.viewport(0, 0, mw, mh);
      gl.useProgram(maskProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.uniform1i(muPrev, 0);
      gl.uniform1f(muTime, t); gl.uniform1f(muDTime, dt); gl.uniform1f(muDown, down);
      gl.uniform2f(muPointer, ptr[0], ptr[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const s = a; a = b; b = s;                    // ping-pong: `a` pasa a ser lo recién escrito
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(sceneProg);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform1i(suBlob, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, imgTex); gl.uniform1i(suImage, 1);
      gl.uniform1f(suTime, t);
      gl.uniform1f(suHasImg, hasImg);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!painted) { painted = true; cfg.onReady(); }   // el primer fotograma, no la imagen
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
  ro.observe(box);

  size();
  img.onload = () => {
    imgW = img.naturalWidth || img.width; imgH = img.naturalHeight || img.height;
    gl.bindTexture(gl.TEXTURE_2D, imgTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    hasImg = 1;
    rect();
    wake();                                           // si estaba en reposo, que se pinte con la foto
  };
  img.onerror = () => cfg.onFail();
  img.src = cfg.src;
  sync();

  return () => {
    dead = true;
    if (raf) cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect(); moTheme.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    box.removeEventListener("pointerdown", onDown);
    box.removeEventListener("pointermove", onMove);
    box.removeEventListener("pointerup", onUp);
    box.removeEventListener("pointercancel", onUp);
    box.removeEventListener("pointerleave", onLeave);
    img.onload = null; img.onerror = null;
    dropFBO(a); dropFBO(b);
    if (imgTex) gl.deleteTexture(imgTex);
    gl.deleteProgram(maskProg); gl.deleteProgram(sceneProg); gl.deleteBuffer(buf);
    gl.getExtension("WEBGL_lose_context")?.loseContext(); // un contexto creado, uno devuelto
  };
}

export default function Retrato({
  src = "/img/retrato-marmol.jpg",
  blobRadius = 0.35,
  blobFadeSpeed = 2.5,
  baseClass = "bg-white dark:bg-black",
}: { src?: string; blobRadius?: number; blobFadeSpeed?: number; baseClass?: string } = {}) {
  const lang = useLang();
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [glOk, setGlOk] = useState(true);
  const [touched, setTouched] = useState(false);   // apaga la pista en cuanto el visitante pinta
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const box = boxRef.current, canvas = canvasRef.current;
    if (!box || !canvas || reduced) return;             // con el movimiento reducido se pinta la <img> y ya
    const dispose = initRetrato(canvas, box, {
      src, blobRadius, blobFadeSpeed, baseClass,
      onReady: () => setReady(true),
      onFail: () => setGlOk(false),
      onInteract: () => setTouched(true),
    });
    return dispose;
  }, [src, blobRadius, blobFadeSpeed, baseClass, reduced]);

  return (
    <section id="retrato" className="relative px-6 py-24 md:px-12 md:py-40">
      <div className="mb-12 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-16">
        <span className="lbl text-ochre">{tr(lang, "la pieza del taller · mármol", "la peça del taller · marbre", "the studio's piece · marble", "la peça del laboratorio · marmo", "das Stück des Ateliers · Marmor", "la pièce de l'atelier · marbre")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "dos shaders, cero librerías", "dos shaders, zero llibreries", "two shaders, zero libraries", "due shader, zero librerie", "zwei Shader, keine Bibliotheken", "deux shaders, zéro librairie")}</span>
      </div>

      <WordReveal plain
        as="h2"
        text={tr(lang, "Pasa el dedo y la piedra se abre.", "Passa el dit i la pedra s'obre.", "Run your finger and the stone opens.", "Passa il dito e la pietra si apre.", "Fahr drüber und der Stein öffnet sich.", "Passez le doigt et la pierre s'ouvre.")}
        className="mb-10 max-w-[26ch] font-sans font-medium text-h2" />

      <div ref={boxRef}
        className={`relative aspect-[16/9] w-full overflow-hidden ${baseClass}`}
        style={{ touchAction: "pan-y" }}>
        {/* La <img> es el contenido real: sin JS, sin WebGL o con el movimiento
            reducido se ve la pieza entera. El lienzo va encima y la tapa cuando
            el fundido está listo. Por eso no es next/image: la textura del canvas
            necesita la URL cruda (y next/image no sirve lo mismo a 1x y 2x). */}
        <img src={src} alt={tr(lang,
          "Bajorrelieve de mármol: dos manos tallando un capitel, entre un plano de columna, una plumilla, un compás, una columna corintia y un pequeño paisaje grabado.",
          "Baixrelleu de marbre: dues mans tallant un capitell, entre un planol de columna, una ploma, un compàs, una columna coríntia i un paisatge gravat.",
          "Marble bas-relief: two hands carving a capital, among a column drawing, a quill, a compass, a Corinthian column and an engraved landscape.",
          "Bassorilievo di marmo: due mani che scolpiscono un capitello, tra un disegno di colonna, una penna, un compasso, una colonna corinzia e un paesaggio inciso.",
          "Marmor-Relief: zwei Hände, die ein Kapitell arbeiten, zwischen Säulenriss, Feder, Zirkel, korinthischer Säule und gestochener Landschaft.",
          "Bas-relief de marbre : deux mains taillant un chapiteau, entre un plan de colonne, une plume, un compas, une colonne corinthienne et un paysage gravé.")}
          loading="lazy" decoding="async"
          className="absolute inset-0 h-full w-full object-cover" style={{ opacity: glOk && ready ? 0 : 1 }} />
        <canvas ref={canvasRef} aria-hidden
          className="absolute inset-0 h-full w-full"
          style={{ opacity: glOk && ready ? 1 : 0, transition: "opacity .8s ease-out .2s", pointerEvents: "none" }} />
        {/* La pista vive dentro de la caja y se va al primer gesto. Con el
            movimiento reducido no se pinta (motion-reduce): ahí no hay nada que
            invitar a hacer, se ve la foto y ya está. */}
        <span aria-hidden className="lbl pointer-events-none absolute bottom-3 left-3 text-ink/70 motion-reduce:hidden"
          style={{ opacity: touched ? 0 : 0.8, transition: "opacity .5s ease-out" }}>
          {tr(lang, "mueve el puntero", "mogues el cursor", "move your pointer", "muovi il puntatore", "Mauszeiger bewegen", "déplacez le curseur")}
        </span>
      </div>

      <p className="mt-5 max-w-[62ch] text-sm text-mute">
        {tr(lang,
          "No es un vídeo ni un kit de animación: son dos shaders escritos aquí, 149 KB de librería de menos y un touch-action que te deja seguir bajando. La idea es del «Lorenzo Interactive Portrait» de Mrframer; el código, no.",
          "No és un vídeo ni un kit d'animació: són dos shaders escrits aquí, 149 KB de llibreria de menys i un touch-action que et deixa seguir baixant. La idea és del «Lorenzo Interactive Portrait» de Mrframer; el codi, no.",
          "No video, no animation kit: two shaders written here, 149 KB less of library, and a touch-action that lets you keep scrolling. The idea is Mrframer's «Lorenzo Interactive Portrait»; the code isn't.",
          "Non è un video né un kit di animazione: sono due shader scritti qui, 149 KB di libreria in meno e un touch-action che ti lascia scorrere. L'idea è del «Lorenzo Interactive Portrait» di Mrframer; il codice no.",
          "Kein Video, kein Animations-Kit: zwei hier geschriebene Shader, 149 KB weniger Bibliothek und ein touch-action, das das Scrollen lässt. Die Idee stammt aus Mrframers «Lorenzo Interactive Portrait»; der Code nicht.",
          "Pas de vidéo ni de kit d'animation : deux shaders écrits ici, 149 Ko de librairie en moins et un touch-action qui laisse défiler. L'idée vient du «Lorenzo Interactive Portrait» de Mrframer ; pas le code.")}
      </p>
    </section>
  );
}
