import { ZodError } from 'zod';
import multer from 'multer';
import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
    },
  });
}

export function errorHandler(err, req, res, _next) {
  if (err instanceof ZodError) {
    const fields = {};
    err.issues.forEach((issue) => {
      const path = issue.path.join('.') || 'body';
      if (!fields[path]) fields[path] = issue.message;
    });
    return res.status(400).json({
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Please check the submitted fields and try again.',
        fields,
      },
    });
  }

  if (err instanceof multer.MulterError) {
    const message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Each uploaded image must be 5 MB or smaller.'
        : err.code === 'LIMIT_FILE_COUNT'
        ? 'You can upload up to 5 images at once.'
        : err.message;
    return res.status(400).json({
      ok: false,
      error: {
        code: err.code,
        message,
      },
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const code = err.code || (statusCode === 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR');

  if (statusCode >= 500 && env.nodeEnv !== 'test') {
    console.error(`[API Error] ${req.method} ${req.originalUrl}:`, err);
  }

  return res.status(statusCode).json({
    ok: false,
    error: {
      code,
      message:
        statusCode >= 500 && env.isProduction
          ? 'An unexpected server error occurred.'
          : err.message || 'An unexpected error occurred.',
      ...(err.details ? { details: err.details } : {}),
    },
  });
}
