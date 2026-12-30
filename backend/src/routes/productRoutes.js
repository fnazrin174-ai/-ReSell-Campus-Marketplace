import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getCategoryCounts,
  getMyListings,
  getProduct,
  incrementProductViews,
  listProducts,
  updateProduct,
  updateProductStatus,
} from '../controllers/productController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', listProducts);
router.get('/categories/counts', getCategoryCounts);
router.get('/mine', requireAuth, getMyListings);
router.get('/:id', getProduct);
router.post('/:id/view', incrementProductViews);

router.post('/', requireAuth, createProduct);
router.patch('/:id', requireAuth, updateProduct);
router.patch('/:id/status', requireAuth, updateProductStatus);
router.delete('/:id', requireAuth, deleteProduct);

export default router;
