-- Run this in Supabase Dashboard → SQL Editor

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  plan text not null default 'Dosa Flyer',
  dosa_type text not null default 'Masala Dosa',
  address text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Anyone can place an order"
  on public.orders
  for insert
  to anon, authenticated
  with check (true);

create policy "Anyone can read orders"
  on public.orders
  for select
  to anon, authenticated
  using (true);
