-- MBS website: run this once in Supabase → SQL Editor → New query → Run.

create table if not exists registrations (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  full_name   text not null,
  email       text not null,
  phone       text not null,
  location    text not null,
  occupation  text,
  experience  text not null,
  class_format text not null,
  heard_from  text,
  goals       text
);

create table if not exists businesses (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  slug        text not null unique,
  name        text not null,
  short_name  text not null,
  tagline     text not null,
  about       text not null,
  services    text[] not null default '{}',
  image_url   text not null,
  sort_order  integer not null default 0
);

create table if not exists articles (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  slug        text not null unique,
  title       text not null,
  excerpt     text not null,
  company     text not null default 'group',
  published_on date not null default current_date,
  image_url   text not null,
  body        text not null
);

-- Only the website's server (using the service role key) may read or write these tables.
alter table registrations enable row level security;
alter table businesses   enable row level security;
alter table articles     enable row level security;

-- Public bucket for images uploaded from the admin panel.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Newer Supabase projects don't grant table access automatically. Only the server role gets it;
-- the public (anon) key gets nothing.
grant usage on schema public to service_role;
grant select, insert, update, delete on registrations, businesses, articles to service_role;
revoke all on registrations, businesses, articles from anon, authenticated;

-- Added later (safe to run again): order of businesses in menus and lists.
alter table businesses add column if not exists sort_order integer not null default 0;
