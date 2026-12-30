# Supabase Setup Guide — ReSell Campus Marketplace

Follow these steps to connect your Express backend to a live Supabase PostgreSQL database, Auth, and Storage.

## 1. Create a Supabase Project
1. Sign in at https://supabase.com/dashboard and create a new project.
2. Copy these three values from **Project Settings → API**:
   - **Project URL** (`SUPABASE_URL`)
   - **anon / public key** (`SUPABASE_ANON_KEY`)
   - **service_role key** (`SUPABASE_SERVICE_ROLE_KEY`) — *keep this strictly on the backend!*

## 2. Run SQL Migrations
In **SQL Editor**, run the three migration files in exact order:
1. `backend/supabase/migrations/001_initial_schema.sql`
2. `backend/supabase/migrations/002_rls_policies.sql`
3. `backend/supabase/migrations/003_storage_buckets.sql`

This creates:
- Tables: `profiles`, `products`, `wishlists`, `contact_messages`
- Triggers: auto `updated_at`, auto-provision `profiles` on signup, atomic view counter RPC
- Indexes: category/status/price/condition/views, GIN full-text & trigram search
- Row Level Security (RLS) on every table
- Public `product-images` Storage bucket with owner-only write/delete policies (JPEG/PNG/WebP, 5 MB max)

## 3. Configure Auth Redirect URLs
In **Authentication → URL Configuration**:
- Site URL: `https://resell-campus-marketplace.vercel.app`
- Additional Redirect URLs:
  - `http://localhost:5173/reset-password`
  - `https://resell-campus-marketplace.vercel.app/reset-password`

## 4. Configure Backend Environment
Copy `backend/.env.example` to `backend/.env` and fill in your credentials:
```env
NODE_ENV=development
PORT=4000
FRONTEND_URL=http://localhost:5173,https://resell-campus-marketplace.vercel.app
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_STORAGE_BUCKET=product-images
```

## 5. Run Locally
```bash
cd backend
npm install
npm run dev
```
Verify: `GET http://localhost:4000/api/health` returns `"supabaseConfigured": true`.
