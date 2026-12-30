import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw) =>
  String(raw || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 4000,
  allowedOrigins: parseOrigins(process.env.FRONTEND_URL),
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  storageBucket: process.env.SUPABASE_STORAGE_BUCKET || 'product-images',
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 200,
};

export function isSupabaseConfigured() {
  return Boolean(
    env.supabaseUrl &&
      env.supabaseAnonKey &&
      !env.supabaseUrl.includes('your-project-ref')
  );
}

export function isServiceRoleConfigured() {
  return Boolean(
    isSupabaseConfigured() &&
      env.supabaseServiceRoleKey &&
      !env.supabaseServiceRoleKey.includes('your-supabase-service-role-key')
  );
}
