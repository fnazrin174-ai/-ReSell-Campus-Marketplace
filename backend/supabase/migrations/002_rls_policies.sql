-- ReSell — Campus Marketplace
-- Migration 002: Row Level Security (RLS) Policies

-- Enable RLS on every public table
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.wishlists enable row level security;
alter table public.contact_messages enable row level security;

-- ============================================================================
-- PROFILES POLICIES
-- Public can read non-sensitive seller info; users can only update their own row.
-- Note: Direct client queries should avoid selecting phone/email publicly;
-- the Express API explicitly allowlists safe seller columns on product responses.
-- ============================================================================
drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public"
  on public.profiles
  for select
  using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ============================================================================
-- PRODUCTS POLICIES
-- Anyone can browse listings; only authenticated owners can insert/update/delete.
-- ============================================================================
drop policy if exists "products_select_public" on public.products;
create policy "products_select_public"
  on public.products
  for select
  using (true);

drop policy if exists "products_insert_own" on public.products;
create policy "products_insert_own"
  on public.products
  for insert
  to authenticated
  with check (auth.uid() = seller_id);

drop policy if exists "products_update_own" on public.products;
create policy "products_update_own"
  on public.products
  for update
  to authenticated
  using (auth.uid() = seller_id)
  with check (auth.uid() = seller_id);

drop policy if exists "products_delete_own" on public.products;
create policy "products_delete_own"
  on public.products
  for delete
  to authenticated
  using (auth.uid() = seller_id);

-- ============================================================================
-- WISHLISTS POLICIES
-- Users can strictly view, insert, and delete only their own wishlist entries.
-- ============================================================================
drop policy if exists "wishlists_select_own" on public.wishlists;
create policy "wishlists_select_own"
  on public.wishlists
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "wishlists_insert_own" on public.wishlists;
create policy "wishlists_insert_own"
  on public.wishlists
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "wishlists_delete_own" on public.wishlists;
create policy "wishlists_delete_own"
  on public.wishlists
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- ============================================================================
-- CONTACT MESSAGES POLICIES
-- Anyone (anon or authenticated) can submit a support message;
-- reading/updating/deleting messages is restricted to service_role (backend admin).
-- ============================================================================
drop policy if exists "contact_messages_insert_public" on public.contact_messages;
create policy "contact_messages_insert_public"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (user_id is null or auth.uid() = user_id);
