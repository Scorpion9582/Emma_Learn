-- Comptes utilisateurs (admin, parents, enfants).
-- À coller une seule fois dans Supabase : SQL Editor > New query > Run.
-- Les données existantes ne sont pas touchées : elles seront rattachées aux comptes
-- au moment de la création du compte admin, depuis l'application.

create table if not exists public.users (
  id text primary key,
  login text not null unique,
  role text not null check (role in ('admin', 'parent', 'enfant')),
  prenom text not null default '',
  nom text not null default '',
  email text,
  pwd text,
  act_hash text,
  act_exp bigint not null default 0,
  rec_hash text,
  fails int not null default 0,
  locked_until bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.links (
  parent_id text not null references public.users(id) on delete cascade,
  child_id text not null references public.users(id) on delete cascade,
  primary key (parent_id, child_id)
);

create table if not exists public.sessions (
  id text primary key,
  user_id text not null references public.users(id) on delete cascade,
  created bigint not null,
  seen bigint not null,
  exp bigint not null,
  agent text not null default ''
);

create index if not exists sessions_user on public.sessions (user_id);

alter table public.events add column if not exists owner text;
create index if not exists events_owner_kind_t on public.events (owner, kind, t desc);

alter table public.users enable row level security;
alter table public.links enable row level security;
alter table public.sessions enable row level security;

grant all on public.users, public.links, public.sessions, public.events, public.kv to service_role;
