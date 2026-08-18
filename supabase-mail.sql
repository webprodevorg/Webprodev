-- ══ Buzón WebProDev — tablas para el SQL editor de Supabase (v3.94.40) ══
-- Pégalo entero en Supabase → SQL Editor → Run. 1 minuto.
-- Si ya lo habías ejecutado antes, "if not exists" lo hace idempotente.

create table if not exists mail_messages (
  id uuid primary key default gen_random_uuid(),
  resend_email_id text unique,
  carpeta text not null default 'recibidos',
  from_email text,
  from_name text,
  to_email text,
  to_name text,
  subject text,
  cuerpo_html text,
  cuerpo_text text,
  message_id text,
  in_reply_to text,
  references_text text,
  leido boolean not null default false,
  recibido_at timestamptz,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists mail_attachments (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references mail_messages(id) on delete cascade,
  resend_attachment_id text,
  filename text,
  content_type text,
  size int,
  data bytea,
  created_at timestamptz not null default now()
);

create table if not exists login_attempts (
  ip text primary key,
  intentos int not null default 1,
  updated_at timestamptz not null default now()
);

-- índices de uso diario
create index if not exists mail_messages_carpeta_idx on mail_messages(carpeta, created_at desc);
create index if not exists mail_messages_resend_idx on mail_messages(resend_email_id);
create index if not exists mail_attachments_msg_idx on mail_attachments(message_id);

-- RLS: las tablas del buzón SOLO se tocan desde el servidor con la service key.
alter table mail_messages enable row level security;
alter table mail_attachments enable row level security;
alter table login_attempts enable row level security;
