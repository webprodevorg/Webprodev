# GUÍA WHATSAPP — plan hablado automático (v3.92)

Flujo que ya está montado en el código:

1. El visitante rellena calculadora o diagnóstico (correo + teléfono + consentimiento).
2. El correo del plan sale automático (lo garantizado — ya funcionaba).
3. En la pantalla de resultado hay una tarjeta "Tu plan también por WhatsApp": si el
   visitante pica y envía el mensaje (1 toque), el webhook de Meta avisa a tu servidor,
   que busca su lead por teléfono y le responde **automáticamente**:
   - el **AUDIO** del plan si existe (guardado en `wa_audio`), o
   - el **resumen en texto** (`wa_resumen`).
4. El remitente es siempre tu número de negocio. Sin sorpresas: el visitante sabe que
   va a recibirlo (así lo decidiste).

Coste: conversación de servicio iniciada por el cliente → gratis hasta el 30/09/2026
(1.000/mes). Desde el 1/10/2026 Meta cobra ~0,02 € por conversación. Los mensajes
entrantes del cliente son siempre gratis.

---

## Paso 1 — Migración de la base (Supabase SQL Editor, 2 minutos)

Ejecuta esto en Supabase → SQL Editor:

```sql
alter table public.leads add column if not exists wa_telefono text;
alter table public.leads add column if not exists wa_resumen text;
alter table public.leads add column if not exists wa_audio text;
alter table public.leads add column if not exists wa_audio_mime text default 'audio/mpeg';
alter table public.leads add column if not exists wa_enviado_at timestamptz;
```

(También está pendiente de la v3.90: `alter table public.leads add column if not exists newsletter_enviado_at timestamptz;`)

## Paso 2 — Cuenta y app en Meta (30-40 minutos la primera vez)

1. Entra en https://developers.facebook.com → **My Apps** → **Create App**.
   - Use case: **Other** → tipo **Business**.
2. En la app, añade el producto **WhatsApp** → *Set up*.
3. **API Setup**: crea una *temporary access token* (te vale para probar) y anota el
   **Phone number ID** que te muestra.
4. Añade tu número: *Add phone number* → introduce **+34 674 97 97 52** y verifícalo
   con el código SMS que te manden.
   ⚠️ **IMPORTANTE:** desde que registres el 674 en la Cloud API, la app normal de
   WhatsApp de tu móvil deja de funcionar con ese número. Soluciones:
   - Instala la app **WhatsApp Business** en tu móvil y vincula el número ahí (es la
     vía oficial: gestionas los chats normal desde la app Business), o
   - Usa una **segunda SIM / número dedicado** para la API y deja el 674 personal.
   Decisión tuya; si no quieres líos con tu WhatsApp, número dedicado.
5. **Verificación de negocio** (obligatoria para producción): Meta Business Suite →
   *Business settings* → *Security Center* → verifica la empresa (nombre, NIF,
   dominio webprodev.eu, documento). Tarda 1-3 días.

## Paso 3 — Token permanente (System User)

1. En Business Manager (business.facebook.com) → *Users* → *System Users* → añade uno.
2. Dale permiso: *WhatsApp > whatsapp_business_messaging* y *WhatsApp > whatsapp_business_management*.
3. *Generate token* → elige tu app y el permiso → copia el token (caduca; genera uno
   de larga duración 60 días o renóvalo cuando caduque).

## Paso 4 — Webhook en Vercel

1. En la app de Meta: WhatsApp → **Configuration** → *Webhook* → **Edit**:
   - Callback URL: `https://webprodev.eu/api/wa/webhook`
   - Verify token: **inventa uno** (p.ej. `webprodev-wa-2026`) y guárdalo.
   - *Verify and save* → debe responder OK (el GET del webhook ya está montado).
2. Suscríbete al campo **messages**.

## Paso 5 — Variables de entorno (Vercel + .env.local)

| Variable | Valor |
|---|---|
| `WHATSAPP_PHONE_ID` | el Phone number ID de la app (Paso 2.3) |
| `WHATSAPP_TOKEN` | el token permanente del System User (Paso 3) |
| `WHATSAPP_VERIFY_TOKEN` | el token que inventaste en el Paso 4 |
| `WHATSAPP_NEGOCIO` | `34674979752` (o el del número dedicado) |

Añádelas en Vercel → Settings → Environment Variables (Production) y redeploy.

## Paso 6 — Probar

1. Ve a https://webprodev.eu/presupuesto, rellena y envía (con tu teléfono).
2. En la pantalla final, pica "Quiero mi plan por WhatsApp" → WhatsApp se abre con el
   mensaje pre-escrito → envíalo.
3. En segundos te llega la respuesta automática: el audio del plan (si hay audio
   guardado) o el resumen en texto.
4. Comprueba en Supabase que el lead tiene `wa_telefono` y `wa_enviado_at`.

## Voz del audio (pendiente de decisión)

El código ya guarda el audio que suba el navegador (`/api/wa/audio`, columna
`wa_audio`) y lo envía el webhook. Faltan elegir/montar el generador:

- **A. Navegador del visitante (ElevenLabs anónimo, 0 €):** el widget embebible ya no
  existe (404) y el endpoint anónimo exige hCaptcha con token de su dominio — no
  verificable desde IP de datacenter. Montable pero incierto; el fallback actual es
  el texto.
- **B. Kokoro en el servidor (0 €, CPU):** voz natural (no "loquendo"), sin catalán
  en v1.0. Recomendado como voz gratis fiable.
- **C. Edge TTS (0 €):** fiable, con catalán, pero suena a locutor (lo que Gerard no
  quiere).
- **D. ElevenLabs Starter 6 €/mes:** su voz clonada, API fiable, sin captcha.
