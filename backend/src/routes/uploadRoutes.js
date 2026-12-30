import { Router } from 'express';
import {
  deleteProductImage,
  uploadMiddleware,
  uploadProductImages,
} from '../controllers/uploadController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post(
  '/images',
  requireAuth,
  uploadMiddleware.array('images', 5),
  uploadProductImages
);
router.delete('/images', requireAuth, deleteProductImage);

export default router;
