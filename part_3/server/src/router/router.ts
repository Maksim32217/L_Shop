code
TypeScript
download
content_copy
expand_less
import { authMiddleware } from '../middleware/auth.middleware';
import { getBasket, addToBasket } from '../controllers/basket/basket.controller';

// ...
router.get('/basket', authMiddleware, getBasket);
router.post('/basket', authMiddleware, addToBasket);
// ...