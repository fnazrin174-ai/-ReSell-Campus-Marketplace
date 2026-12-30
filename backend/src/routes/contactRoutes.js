import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { submitContactMessage } from '../controllers/contactController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: {
      code: 'CONTACT_RATE_LIMITED',
      message: 'Too many messages sent. Please try again in a few minutes.',
    },
  },
});

router.post('/', contactLimiter, optionalAuth, submitContactMessage);

export default router;
