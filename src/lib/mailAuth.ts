// ══ Buzón WebProDev — sesión y contraseña (v3.94.40) ══
// Cookie HttpOnly+Secure firmada con HMAC-SHA256. Sin dependencias.
import { createHmac, createHash, timingSafeEqual, randomBytes } from "node:crypto";

const SECRET = process.env.MAIL_SESSION_SECRET ?? "";
const PASSWORD_HASH = process.env.MAIL_PASSWORD_HASH ?? "";
export const COOKIE = "wpd_mail";
const DIAS = 30;

export function sha256Hex(s: string): string {
  return createHash("sha256").update(s).digest("hex");
}

function b64u(s: string): string {
  return Buffer.from(s).toString("base64url");
}

/** Firma payload JSON → cookie. */
export function crearCookie(): string {
  const payload = b64u(JSON.stringify({ exp: Date.now() + DIAS * 86400_000, v: 1 }));
  const sig = createHmac("sha256", SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

/** Verifica la cookie; devuelve true si es válida y no ha expirado. */
export function cookieValida(token: string | undefined): boolean {
  if (!token || !SECRET) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const esperado = createHmac("sha256", SECRET).update(payload).digest("hex");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(esperado, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

/** Comprueba contraseña contra MAIL_PASSWORD_HASH (sha256 hex). */
export function passwordOk(pass: string): boolean {
  if (!PASSWORD_HASH) return false;
  const h = sha256Hex(pass);
  const a = Buffer.from(h, "hex");
  const b = Buffer.from(PASSWORD_HASH, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function nuevoSecretHex(): string {
  return randomBytes(32).toString("hex");
}

/* ══ Magic link (v3.94.46): enlace de un solo uso, 10 min ══
   Token firmado con HMAC: {tipo:"magic", exp, nonce}. Sin estado en BD:
   la expiración corta + firma lo hacen seguro para un buzón de un solo
   usuario. No viaja por el chat; solo al correo de Gerard. */
const MAGIC_MS = 10 * 60_000;

export function crearMagicToken(): string {
  const payload = b64u(JSON.stringify({ tipo: "magic", exp: Date.now() + MAGIC_MS, nonce: randomBytes(16).toString("hex") }));
  const sig = createHmac("sha256", SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function magicTokenValido(token: string | undefined): boolean {
  if (!token || !SECRET) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const esperado = createHmac("sha256", SECRET).update(payload).digest("hex");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(esperado, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const { tipo, exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return tipo === "magic" && typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

