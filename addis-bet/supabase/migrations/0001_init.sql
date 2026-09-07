-- Addis Bet Properties — initial schema
-- Run this in the Supabase SQL Editor (or via `supabase db push`).

create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- properties
-- ─────────────────────────────────────────────────────────────
create table if not exists public.properties (
  id                        uuid primary key default gen_random_uuid(),
  slug                      text not null unique,
  name                      text not null,
  description               text not null default '',

  price                     numeric not null default 0,
  currency                  text not null default 'ETB',

  property_type             text not null default 'Villa',       -- Villa, Apartment, Commercial, etc.
  status                    text not null default 'for-sale'      -- for-sale | for-rent | sold | pending
                              check (status in ('for-sale', 'for-rent', 'sold', 'pending')),

  bedrooms                  int not null default 0,
  bathrooms                 int not null default 0,
  land_size                 numeric,          -- sqm
  building_size             numeric,          -- sqm
  parking_spaces            int,
  year_built                int,

  location                  text not null default '',
  neighborhood_description  text,
  latitude                  double precision,
  longitude                 double precision,

  hero_image_url            text,
  floor_plan_url            text,

  is_featured               boolean not null default false,
  is_published               boolean not null default false,

  created_at                timestamptz not null default now(),
  updated_at                timestamptz not null default now()
);

create index if not exists properties_slug_idx on public.properties (slug);
create index if not exists properties_published_idx on public.properties (is_published);

-- ─────────────────────────────────────────────────────────────
-- property_images  (gallery — ordered, many-per-property)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.property_images (
  id            uuid primary key default gen_random_uuid(),
  property_id   uuid not null references public.properties (id) on delete cascade,
  image_url     text not null,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists property_images_property_id_idx
  on public.property_images (property_id, sort_order);

-- ─────────────────────────────────────────────────────────────
-- property_features  (amenities — icon + label, many-per-property)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.property_features (
  id            uuid primary key default gen_random_uuid(),
  property_id   uuid not null references public.properties (id) on delete cascade,
  label         text not null,          -- "Modern Kitchen", "24/7 Security", etc.
  icon          text not null default 'home',  -- Tabler icon name, e.g. "bed", "bath", "car"
  sort_order    int not null default 0
);

create index if not exists property_features_property_id_idx
  on public.property_features (property_id, sort_order);

-- ─────────────────────────────────────────────────────────────
-- site_settings  (single row — contact info, social links, map defaults)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.site_settings (
  id              int primary key default 1 check (id = 1), -- enforce single row
  phone           text,
  email           text,
  whatsapp        text,
  facebook_url    text,
  twitter_url     text,
  linkedin_url    text,
  instagram_url   text,
  updated_at      timestamptz not null default now()
);

insert into public.site_settings (id) values (1)
  on conflict (id) do nothing;

-- ─────────────────────────────────────────────────────────────
-- updated_at trigger
-- ─────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_properties_updated_at on public.properties;
create trigger set_properties_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();
