-- Asan Digital Karobar website — initial schema
-- Run this once in the Supabase project's SQL Editor (Dashboard → SQL Editor → New query → paste → Run).

create extension if not exists "pgcrypto";

-- ───────────────────────── services ─────────────────────────
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon_url text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ───────────────────────── testimonials ─────────────────────────
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_title text,
  company text,
  message text not null,
  rating integer check (rating between 1 and 5),
  avatar_url text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ───────────────────────── clients (delivered projects) ─────────────────────────
create table clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  project_type text,
  details text,
  project_link text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ───────────────────────── site_settings (singleton row) ─────────────────────────
create table site_settings (
  id integer primary key default 1,
  about_text text,
  fb_url text,
  insta_url text,
  linkedin_url text,
  youtube_url text,
  contact_email text,
  contact_phone text,
  whatsapp_number text,
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);
insert into site_settings (id) values (1);

-- ───────────────────────── contact_messages ─────────────────────────
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

-- ───────────────────────── Row Level Security ─────────────────────────
-- Public (anon) visitors: can read active content and submit a contact message.
-- Only a logged-in admin (authenticated role) can write to the content tables
-- or read/manage contact messages.

alter table services enable row level security;
alter table testimonials enable row level security;
alter table clients enable row level security;
alter table site_settings enable row level security;
alter table contact_messages enable row level security;

create policy "public read active services" on services
  for select using (is_active = true);
create policy "admin full access services" on services
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read active testimonials" on testimonials
  for select using (is_active = true);
create policy "admin full access testimonials" on testimonials
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read active clients" on clients
  for select using (is_active = true);
create policy "admin full access clients" on clients
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read site_settings" on site_settings
  for select using (true);
create policy "admin update site_settings" on site_settings
  for update using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public insert contact_messages" on contact_messages
  for insert with check (true);
create policy "admin read contact_messages" on contact_messages
  for select using (auth.role() = 'authenticated');
create policy "admin update contact_messages" on contact_messages
  for update using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin delete contact_messages" on contact_messages
  for delete using (auth.role() = 'authenticated');

-- ───────────────────────── Grants ─────────────────────────
-- RLS policies above only take effect once the underlying Postgres role has
-- base table privileges. Grant broadly here; RLS is what actually restricts
-- row-level access.

grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on services to anon, authenticated, service_role;
grant select, insert, update, delete on testimonials to anon, authenticated, service_role;
grant select, insert, update, delete on clients to anon, authenticated, service_role;
grant select, insert, update, delete on site_settings to anon, authenticated, service_role;
grant select, insert, update, delete on contact_messages to anon, authenticated, service_role;
