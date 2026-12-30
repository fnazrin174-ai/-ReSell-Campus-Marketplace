-- ReSell — Campus Marketplace
-- Migration 003: Supabase Storage Bucket & Access Policies for Product Images

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880, -- 5 MB max per file
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read access for listing photos
drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read"
  on storage.objects
  for select
  using (bucket_id = 'product-images');

-- Authenticated users can upload only inside their own folder: <user_id>/<filename>
drop policy if exists "product_images_auth_insert_own" on storage.objects;
create policy "product_images_auth_insert_own"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated users can update only their own files
drop policy if exists "product_images_auth_update_own" on storage.objects;
create policy "product_images_auth_update_own"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated users can delete only their own files
drop policy if exists "product_images_auth_delete_own" on storage.objects;
create policy "product_images_auth_delete_own"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
