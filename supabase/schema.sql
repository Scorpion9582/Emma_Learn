-- À coller une seule fois dans Supabase : SQL Editor > New query > Run.
-- Deux tables privées : seul le serveur (avec la clé secrète) peut les lire ou les écrire.

create table if not exists public.kv (
  k text primary key,
  v jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  kind text not null,
  t bigint not null,
  data jsonb not null
);

create index if not exists events_kind_t on public.events (kind, t desc);

-- Sécurité : activée sans aucune règle d'accès public.
alter table public.kv enable row level security;
alter table public.events enable row level security;
