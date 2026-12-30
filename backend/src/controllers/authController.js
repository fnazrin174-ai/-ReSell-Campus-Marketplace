import { env } from '../config/env.js';
import { getPublicClient, getUserClient } from '../config/supabase.js';
import { AppError, asyncHandler } from '../utils/errors.js';
import { serializeProfile } from '../utils/serializers.js';
import {
  forgotPasswordSchema,
  loginSchema,
  refreshSchema,
  resetPasswordSchema,
  signupSchema,
  updateProfileSchema,
} from '../utils/validators.js';

async function fetchProfile(supabase, userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) return null;
  return serializeProfile(data);
}

export const signup = asyncHandler(async (req, res) => {
  const input = signupSchema.parse(req.body);
  const supabase = getPublicClient();

  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        name: input.name,
        campus_year: input.campusYear,
        department: input.department,
      },
    },
  });

  if (error) {
    const status = error.message.toLowerCase().includes('already') ? 409 : 400;
    throw new AppError(error.message, status, 'SIGNUP_FAILED');
  }

  let profile = null;
  if (data.session?.access_token && data.user?.id) {
    const userClient = getUserClient(data.session.access_token);
    await userClient
      .from('profiles')
      .update({
        name: input.name,
        campus_year: input.campusYear,
        department: input.department,
        dorm: input.dorm || '',
        phone: input.phone || '',
      })
      .eq('id', data.user.id);
    profile = await fetchProfile(userClient, data.user.id);
  }

  res.status(201).json({
    ok: true,
    requiresEmailConfirmation: !data.session,
    user: profile || {
      id: data.user?.id,
      email: data.user?.email,
      name: input.name,
      campusYear: input.campusYear,
      department: input.department,
      verified: false,
      rating: 5.0,
    },
    session: data.session
      ? {
          accessToken: data.session.access_token,
          refreshToken: data.session.refresh_token,
          expiresAt: data.session.expires_at,
        }
      : null,
  });
});

export const login = asyncHandler(async (req, res) => {
  const input = loginSchema.parse(req.body);
  const supabase = getPublicClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });

  if (error || !data.session || !data.user) {
    throw new AppError(
      error?.message || 'Invalid email or password.',
      401,
      'INVALID_CREDENTIALS'
    );
  }

  const userClient = getUserClient(data.session.access_token);
  const profile = await fetchProfile(userClient, data.user.id);

  res.json({
    ok: true,
    user: profile || {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || data.user.email.split('@')[0],
    },
    session: {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at,
    },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = refreshSchema.parse(req.body);
  const supabase = getPublicClient();

  const { data, error } = await supabase.auth.refreshSession({
    refresh_token: refreshToken,
  });

  if (error || !data.session) {
    throw new AppError('Could not refresh session. Please log in again.', 401, 'REFRESH_FAILED');
  }

  res.json({
    ok: true,
    session: {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at,
    },
  });
});

export const logout = asyncHandler(async (req, res) => {
  if (req.supabase) {
    await req.supabase.auth.signOut().catch(() => {});
  }
  res.json({ ok: true, message: 'Signed out successfully.' });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const input = forgotPasswordSchema.parse(req.body);
  const supabase = getPublicClient();

  const redirectTo =
    input.redirectTo || `${env.allowedOrigins[0] || 'http://localhost:5173'}/reset-password`;

  const { error } = await supabase.auth.resetPasswordForEmail(input.email, {
    redirectTo,
  });

  if (error) {
    throw new AppError(error.message, 400, 'RESET_REQUEST_FAILED');
  }

  // Always return a generic confirmation to avoid account enumeration
  res.json({
    ok: true,
    message: 'If an account matches that email, a password reset link has been sent.',
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { password } = resetPasswordSchema.parse(req.body);
  const { error } = await req.supabase.auth.updateUser({ password });
  if (error) {
    throw new AppError(error.message, 400, 'PASSWORD_UPDATE_FAILED');
  }
  res.json({ ok: true, message: 'Password updated successfully.' });
});

export const getMe = asyncHandler(async (req, res) => {
  const profile = await fetchProfile(req.supabase, req.user.id);
  if (!profile) {
    throw new AppError('Profile not found.', 404, 'PROFILE_NOT_FOUND');
  }
  res.json({ ok: true, user: profile });
});

export const updateMe = asyncHandler(async (req, res) => {
  const input = updateProfileSchema.parse(req.body);

  const patch = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.campusYear !== undefined) patch.campus_year = input.campusYear;
  if (input.department !== undefined) patch.department = input.department;
  if (input.dorm !== undefined) patch.dorm = input.dorm;
  if (input.phone !== undefined) patch.phone = input.phone;
  if (input.bio !== undefined) patch.bio = input.bio;

  const { data, error } = await req.supabase
    .from('profiles')
    .update(patch)
    .eq('id', req.user.id)
    .select('*')
    .single();

  if (error) {
    throw new AppError(error.message, 400, 'PROFILE_UPDATE_FAILED');
  }

  res.json({ ok: true, user: serializeProfile(data) });
});
