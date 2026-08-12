create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  sku text not null unique,
  name text not null,
  short_description text not null,
  category text not null,
  category_label text not null,
  price_label text not null default 'Liên hệ báo giá',
  availability text not null default 'Liên hệ' check (availability in ('Sẵn hàng', 'Đặt trước', 'Liên hệ')),
  is_best_seller boolean not null default false,
  featured_rank integer,
  image_position text not null default 'center',
  image_url text,
  attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;
create policy "Public can read catalog" on public.products for select to anon, authenticated using (true);
create index if not exists products_category_idx on public.products(category);
create index if not exists products_search_idx on public.products using gin (to_tsvector('simple', name || ' ' || sku || ' ' || short_description));

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, company text, email text not null, phone text, product text,
  message text not null, status text not null default 'new' check (status in ('new','in_progress','closed')),
  source text not null default 'website', created_at timestamptz not null default now()
);
alter table public.contact_requests enable row level security;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog', 'catalog', true, 6291456, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
