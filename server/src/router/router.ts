import { Router } from 'express';
import { register, login, checkAuth } from '../controllers/users/user.controller';
// Импортируем мидлвар для защиты будущих роутов
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// --- Роуты авторизации (Публичные) ---
router.post('/register', register);
router.post('/login', login);
router.get('/auth/check', checkAuth);


export default router; 