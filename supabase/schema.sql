-- VANTA ecommerce schema for Supabase
-- Run this in the Supabase SQL editor, then enable Storage buckets for product and tournament images.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'operator' check (role in ('admin', 'operator', 'editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null,
  category_id uuid references public.categories(id),
  price integer not null check (price >= 0),
  compare_at_price integer check (compare_at_price >= 0),
  discount integer not null default 0 check (discount between 0 and 95),
  stock integer not null default 0 check (stock >= 0),
  sizes text[] not null default '{}',
  images text[] not null default '{}',
  description text not null default '',
  badges text[] not null default '{}',
  featured boolean not null default false,
  is_world_cup boolean not null default false,
  active boolean not null default true,
  views integer not null default 0,
  added_to_cart integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_images_min_max check (array_length(images, 1) between 1 and 5)
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null,
  cta text not null,
  image_url text,
  active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.tournaments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  description text not null,
  location text not null,
  year integer not null,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.world_mode (
  id boolean primary key default true,
  manual boolean not null default false,
  start_date date not null,
  end_date date not null,
  headline text not null default 'Modo Argentina activo',
  updated_at timestamptz not null default now(),
  constraint single_world_mode_row check (id)
);

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.whatsapp_orders (
  id uuid primary key default gen_random_uuid(),
  customer_phone text,
  message text not null,
  total integer not null default 0,
  status text not null default 'sent' check (status in ('draft', 'sent', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.whatsapp_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.whatsapp_orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name text not null,
  size text not null,
  quantity integer not null check (quantity > 0),
  unit_price integer not null check (unit_price >= 0)
);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  product_id uuid references public.products(id),
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.banners enable row level security;
alter table public.tournaments enable row level security;
alter table public.world_mode enable row level security;
alter table public.site_content enable row level security;
alter table public.whatsapp_orders enable row level security;
alter table public.whatsapp_order_items enable row level security;
alter table public.analytics_events enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create policy "Public can read active categories" on public.categories
  for select using (active = true);

create policy "Public can read active products" on public.products
  for select using (active = true);

create policy "Public can read active banners" on public.banners
  for select using (active = true);

create policy "Public can read active tournaments" on public.tournaments
  for select using (active = true);

create policy "Public can read world mode" on public.world_mode
  for select using (true);

create policy "Public can read site content" on public.site_content
  for select using (true);

create policy "Admins manage categories" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage products" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage banners" on public.banners
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage tournaments" on public.tournaments
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage world mode" on public.world_mode
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage site content" on public.site_content
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins read orders" on public.whatsapp_orders
  for select using (public.is_admin());

create policy "Anyone can create orders" on public.whatsapp_orders
  for insert with check (true);

create policy "Admins read order items" on public.whatsapp_order_items
  for select using (public.is_admin());

create policy "Anyone can create order items" on public.whatsapp_order_items
  for insert with check (true);

create policy "Anyone can create analytics events" on public.analytics_events
  for insert with check (true);

create policy "Admins read analytics events" on public.analytics_events
  for select using (public.is_admin());

insert into public.categories (name, slug, sort_order)
values
  ('Futbol 11', 'futbol-11', 1),
  ('Futbol 5', 'futbol-5', 2),
  ('Futsal', 'futsal', 3)
on conflict (slug) do nothing;

insert into public.world_mode (id, manual, start_date, end_date, headline)
values (true, false, '2026-06-01', '2026-07-20', 'Modo Argentina activo')
on conflict (id) do update
set manual = excluded.manual,
    start_date = excluded.start_date,
    end_date = excluded.end_date,
    headline = excluded.headline,
    updated_at = now();
