-- ReSell — Campus Marketplace
-- Migration 001: Initial PostgreSQL Schema, Constraints, Triggers & Indexes

-- Extensions
create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- Enum types
do $$ begin
  create type public.product_category as enum (
    'textbooks',
    'electronics',
    'furniture',
    'bikes',
    'apparel',
    'supplies',
    'sports',
    'kitchen'
  );
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.product_condition as enum (
    'like-new',
    'good',
    'fair',
    'well-used'
  );
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.product_status as enum (
    'available',
    'reserved',
    'sold'
  );
exception when duplicate_object then null;
end $$;

-- Shared updated_at trigger helper
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ============================================================================
-- 1. PROFILES (extends auth.users)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null check (char_length(trim(name)) between 2 and 80),
  campus_year text not null default 'Student',
  department text not null default 'General Studies',
  dorm text not null default '',
  phone text not null default '',
  bio text not null default '' check (char_length(bio) <= 320),
  avatar_url text,
  verified boolean not null default false,
  rating numeric(2,1) not null default 5.0 check (rating >= 0 and rating <= 5),
  completed_sales integer not null default 0 check (completed_sales >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Automatically provision profile row when a user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    email,
    name,
    campus_year,
    department
  )
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), split_part(coalesce(new.email, 'student'), '@', 1)),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'campus_year'), ''), 'Student'),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'department'), ''), 'General Studies')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- 2. PRODUCTS
-- ============================================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 4 and 90),
  description text not null check (char_length(trim(description)) between 15 and 1500),
  price numeric(10,2) not null check (price > 0 and price <= 20000),
  original_price numeric(10,2) check (original_price is null or original_price >= price),
  category public.product_category not null,
  condition public.product_condition not null,
  status public.product_status not null default 'available',
  location text not null check (char_length(trim(location)) between 2 and 120),
  images text[] not null default '{}'::text[] check (cardinality(images) >= 1 and cardinality(images) <= 5),
  negotiable boolean not null default true,
  featured boolean not null default false,
  views integer not null default 0 check (views >= 0),
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(location, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'C')
  ) stored,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.handle_updated_at();

-- Atomic view increment helper (callable safely from API/RPC)
create or replace function public.increment_product_views(target_product_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_views integer;
begin
  update public.products
  set views = views + 1
  where id = target_product_id
  returning views into updated_views;
  return updated_views;
end;
$$;

-- ============================================================================
-- 3. WISHLISTS
-- ============================================================================
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, product_id)
);

-- ============================================================================
-- 4. CONTACT MESSAGES
-- ============================================================================
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  name text not null check (char_length(trim(name)) between 2 and 100),
  email text not null check (char_length(trim(email)) between 5 and 254),
  subject text not null check (char_length(trim(subject)) between 2 and 160),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- 5. INDEXES FOR FAST FILTERING, SORTING & SEARCH
-- ============================================================================
create index if not exists idx_products_seller_id on public.products (seller_id);
create index if not exists idx_products_category_status_created on public.products (category, status, created_at desc);
create index if not exists idx_products_status_created on public.products (status, created_at desc);
create index if not exists idx_products_price on public.products (price);
create index if not exists idx_products_condition on public.products (condition);
create index if not exists idx_products_views_desc on public.products (views desc);
create index if not exists idx_products_featured on public.products (featured) where featured = true;
create index if not exists idx_products_search_vector on public.products using gin (search_vector);
create index if not exists idx_products_title_trgm on public.products using gin (title gin_trgm_ops);

create index if not exists idx_wishlists_user_created on public.wishlists (user_id, created_at desc);
create index if not exists idx_wishlists_product_id on public.wishlists (product_id);
create index if not exists idx_contact_messages_created on public.contact_messages (created_at desc);
