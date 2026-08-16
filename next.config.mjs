/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";
const CSP = [
  "default-src 'self'",
  // 'unsafe-eval' SOLO en desarrollo: next dev/react-refresh lo necesitan; producción queda blindada
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://js.hcaptcha.com`,
  // v3.94.3: hCaptcha necesita sus dominios (iframe del reto, assets y API)
  "style-src 'self' 'unsafe-inline' https://newassets.hcaptcha.com",
  "img-src 'self' data: https://*.hcaptcha.com",
  "font-src 'self' data:",
  // v3.94.1/3: connect a ElevenLabs (prueba del truco en /audio-test) y a hCaptcha
  "connect-src 'self' https://api.elevenlabs.io https://*.hcaptcha.com https://api.hcaptcha.com",
  "frame-src https://newassets.hcaptcha.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  // v3.42: aislamiento de pestaña ( Lighthouse «confianza» ) sin romper
  // las salidas a wa.me: allow-popups mantiene window.open saliente.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  // v3.94: msedge-tts trae su propio `ws` — si Next lo bundlea, choca con
  // su versión (b.mask is not a function). Fuera del bundle: se requiere
  // desde node_modules en runtime.
  serverExternalPackages: ["msedge-tts", "ws"],
  images: {
    // v3.11: next/image optimiza (AVIF primero, WebP de respaldo) y cachea
    // un mes en el navegador. Todo local: cero CDNs externas.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  experimental: {
    // v3.11: importa solo las piezas de motion usadas en cada módulo
    optimizePackageImports: ["motion/react"],
  },
  async redirects() {
    // v3.26: /bitacora sin slug = la sección de la home (evita 404 al recortar URLs)
    return [
      { source: "/bitacora", destination: "/#bitacora", permanent: true },
      { source: "/casos", destination: "/#obra", permanent: true },
      { source: "/ca/casos", destination: "/ca#obra", permanent: true },
      { source: "/en/casos", destination: "/en#obra", permanent: true },
      { source: "/it/casos", destination: "/it#obra", permanent: true },
      { source: "/de/casos", destination: "/de#obra", permanent: true },
      { source: "/fr/casos", destination: "/fr#obra", permanent: true },
      { source: "/ca/bitacora", destination: "/ca#bitacora", permanent: true },
      { source: "/en/bitacora", destination: "/en#bitacora", permanent: true },
      { source: "/it/bitacora", destination: "/it#bitacora", permanent: true },
      { source: "/de/bitacora", destination: "/de#bitacora", permanent: true },
      { source: "/fr/bitacora", destination: "/fr#bitacora", permanent: true },
      // v3.35: el expediente cambió de URL (fuera el nombre comercial).
      // Los enlaces viejos aterricen en el nuevo caso para siempre.
      { source: "/casos/quatre40", destination: "/casos/optica-cardedeu", permanent: true },
      { source: "/ca/casos/quatre40", destination: "/ca/casos/optica-cardedeu", permanent: true },
      { source: "/en/casos/quatre40", destination: "/en/casos/optica-cardedeu", permanent: true },
      { source: "/it/casos/quatre40", destination: "/it/casos/optica-cardedeu", permanent: true },
      { source: "/de/casos/quatre40", destination: "/de/casos/optica-cardedeu", permanent: true },
      { source: "/fr/casos/quatre40", destination: "/fr/casos/optica-cardedeu", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // v3.20 (mejora 1.2): caché real verificada en local — /audio y /video a
      // 1 año immutable (solo cambian con nombre nuevo); /img (incl. los frames
      // del scrub) a 30 días: de max-age=0 al-mes de salto en visitas repetidas.
      // (Intenté immutable específico para /img/scrub y la regla genérica se
      // impuso; 30 días es el trato honesto, no lo pinto como victoria total).
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/audio/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/video/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
