import { Router } from 'express';
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  toggleWishlist,
} from '../controllers/wishlistController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', getWishlist);
router.post('/:productId', addToWishlist);
router.post('/:productId/toggle', toggleWishlist);
router.delete('/:productId', removeFromWishlist);

export default router;
