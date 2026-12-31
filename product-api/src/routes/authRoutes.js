import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { register, login, getMe } from '../controllers/authController.js';
import { authenticate } from '../middlewares/auth.js';
import { registerValidation, handleValidation } from '../middlewares/validators.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,        // 15 minutes
  limit: 5,                        // 5 échecs maximum
  skipSuccessfulRequests: true,    // les connexions réussies ne comptent pas
  message: { error: 'Too many attempts, try again later' }
});

router.post('/register', registerValidation, handleValidation, register);
router.post('/login', loginLimiter, login);
router.get('/me', authenticate, getMe);

export default router;