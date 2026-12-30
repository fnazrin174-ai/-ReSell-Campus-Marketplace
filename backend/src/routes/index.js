import { Router } from 'express';
import authRoutes from './authRoutes.js';
import productRoutes from './productRoutes.js';
import uploadRoutes from './uploadRoutes.js';
import wishlistRoutes from './wishlistRoutes.js';
import contactRoutes from './contactRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/uploads', uploadRoutes);
router.use('/wishlist', wishlistRoutes);
router.use('/contact', contactRoutes);

export default router;
