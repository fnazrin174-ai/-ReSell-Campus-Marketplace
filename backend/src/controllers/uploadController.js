import crypto from 'node:crypto';
import multer from 'multer';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../utils/errors.js';

const ALLOWED_MIME = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
]);

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB per file
    files: 5,
  },
  fileFilter(_req, file, cb) {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(
        new AppError(
          'Only JPEG, PNG, and WebP images are allowed.',
          400,
          'INVALID_FILE_TYPE'
        )
      );
    }
    return cb(null, true);
  },
});

export const uploadProductImages = asyncHandler(async (req, res) => {
  const files = req.files || [];
  if (!Array.isArray(files) || files.length === 0) {
    throw new AppError('Please attach at least one image file.', 400, 'NO_FILES');
  }

  const uploaded = [];

  for (const file of files) {
    const ext = ALLOWED_MIME.get(file.mimetype) || 'jpg';
    const path = `${req.user.id}/${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await req.supabase.storage
      .from(env.storageBucket)
      .upload(path, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      throw new AppError(uploadError.message, 500, 'IMAGE_UPLOAD_FAILED');
    }

    const { data: publicData } = req.supabase.storage
      .from(env.storageBucket)
      .getPublicUrl(path);

    uploaded.push({
      path,
      url: publicData.publicUrl,
      mimeType: file.mimetype,
      size: file.size,
    });
  }

  res.status(201).json({
    ok: true,
    images: uploaded,
    urls: uploaded.map((item) => item.url),
  });
});

export const deleteProductImage = asyncHandler(async (req, res) => {
  const path = String(req.body?.path || '').trim();
  if (!path) {
    throw new AppError('Image path is required.', 400, 'INVALID_PATH');
  }
  if (!path.startsWith(`${req.user.id}/`) || path.includes('..')) {
    throw new AppError('You can only delete your own uploaded images.', 403, 'FORBIDDEN');
  }

  const { error } = await req.supabase.storage
    .from(env.storageBucket)
    .remove([path]);

  if (error) {
    throw new AppError(error.message, 400, 'IMAGE_DELETE_FAILED');
  }

  res.json({ ok: true, deletedPath: path });
});
