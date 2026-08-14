-- ══ WebProDev — esquema de la base de datos de leads (v3.66) ════════════
-- Ejecuta esto en Supabase → SQL Editor (una sola vez).
-- La tabla guarda lo que pide Gerard: web analizada, nombre, correo,
-- problemas marcados, informe… para el correo personalizado semanal.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- contacto (lo que desbloquea el diagnóstico)
  nombre text not null,
  email text not null,
  telefono text,
  consent boolean not null default false,
  lang text not null default 'es',
  origen text not null default 'test',

  -- la web analizada
  web_url text,

  -- resultados del diagnóstico (se rellenan al terminar la radiografía)
  perfil text,
  nota_test integer,
  marcas jsonb,             -- dolores marcados en el test
  propias_palabras jsonb,   -- respuestas libres del visitante
  informe jsonb,            -- resumen + secciones + plan del informe IA
  scores jsonb,             -- puntuaciones por categoría

  -- gestión de comunicaciones
  baja boolean not null default false,
  email_enviado_at timestamptz,
  newsletter_enviado_at timestamptz, -- v3.90: última newsletter enviada
  email_intentos integer not null default 0
);

-- índices para el cron semanal y las bajas
create index if not exists leads_pendientes_idx
  on public.leads (baja, created_at) where informe is not null and email_enviado_at is null;
create index if not exists leads_email_idx on public.leads (email);

-- RLS: la clave de servicio (secret) lo ignora; esto solo protege la clave
-- publishable por si algún día se usara desde el navegador (no debería).
alter table public.leads enable row level security;
