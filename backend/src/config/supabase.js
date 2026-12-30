import { createClient } from '@supabase/supabase-js';
import { env, isServiceRoleConfigured, isSupabaseConfigured } from './env.js';
import { AppError } from '../utils/errors.js';

let cachedPublicClient = null;
let cachedAdminClient = null;

export function assertSupabaseConfigured() {
  if (!isSupabaseConfigured()) {
    throw new AppError(
      'Supabase is not configured yet. Add SUPABASE_URL and SUPABASE_ANON_KEY to backend/.env.',
      503,
      'SUPABASE_NOT_CONFIGURED'
    );
  }
}

export function getPublicClient() {
  assertSupabaseConfigured();
  if (!cachedPublicClient) {
    cachedPublicClient = createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedPublicClient;
}

export function getUserClient(accessToken) {
  assertSupabaseConfigured();
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: accessToken
      ? {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      : undefined,
  });
}

export function getAdminClient() {
  assertSupabaseConfigured();
  if (!isServiceRoleConfigured()) {
    throw new AppError(
      'SUPABASE_SERVICE_ROLE_KEY is missing in backend/.env.',
      503,
      'SUPABASE_ADMIN_NOT_CONFIGURED'
    );
  }
  if (!cachedAdminClient) {
    cachedAdminClient = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedAdminClient;
}
