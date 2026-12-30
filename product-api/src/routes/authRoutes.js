import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { authenticate } from '../middlewares/auth.js';
import { registerValidation, handleValidation } from '../middlewares/validators.js';

const router = Router();

router.post('/register', registerValidation, handleValidation, register);
router.post('/login', login);
router.get('/me', authenticate, getMe);

export default router;