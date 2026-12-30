import { getPublicClient, getUserClient } from '../config/supabase.js';
import { AppError } from '../utils/errors.js';

function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token || null;
}

export function createAuthMiddleware({ authClientFactory = getPublicClient } = {}) {
  async function requireAuth(req, _res, next) {
    try {
      const token = extractBearerToken(req);
      if (!token) {
        return next(new AppError('Authentication required. Please log in.', 401, 'UNAUTHORIZED'));
      }

      const supabase = authClientFactory();
      const { data, error } = await supabase.auth.getUser(token);

      if (error || !data?.user) {
        return next(new AppError('Invalid or expired session token.', 401, 'INVALID_TOKEN'));
      }

      req.user = data.user;
      req.accessToken = token;
      req.supabase = getUserClient(token);
      return next();
    } catch (err) {
      return next(err);
    }
  }

  async function optionalAuth(req, _res, next) {
    try {
      const token = extractBearerToken(req);
      if (!token) return next();

      const supabase = authClientFactory();
      const { data, error } = await supabase.auth.getUser(token);
      if (!error && data?.user) {
        req.user = data.user;
        req.accessToken = token;
        req.supabase = getUserClient(token);
      }
      return next();
    } catch {
      return next();
    }
  }

  return { requireAuth, optionalAuth };
}

export const { requireAuth, optionalAuth } = createAuthMiddleware();
