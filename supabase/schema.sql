-- Run this in Supabase SQL Editor. Create an Auth user for the TYGA owner separately.
create extension if not exists pgcrypto;
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 slug text unique not null,
 description text not null default '',
 category text not null,
 price_kobo integer not null check (price_kobo >= 0),
 image_url text,
 is_active boolean not null default true,
 stock_quantity integer not null default 0 check (stock_quantity >= 0),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null,
 customer_email text not null,
 customer_phone text,
 shipping_address jsonb not null default '{}'::jsonb,
 items jsonb not null,
 total_kobo integer not null check (total_kobo >= 0),
 payment_reference text unique,
 payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
 fulfilment_status text not null default 'new' check (fulfilment_status in ('new','processing','shipped','delivered','cancelled')),
 created_at timestamptz not null default now()
);
alter table public.products enable row level security;
alter table public.orders enable row level security;
-- Public can only read active products. Admin writes should be performed server-side
-- after verifying the authenticated user's admin role; never expose service-role keys.
create policy "Public can view active products" on public.products for select using (is_active = true);
-- No public order reads or writes. Create orders through a validated server route.
