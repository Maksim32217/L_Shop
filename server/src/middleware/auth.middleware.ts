import { Request, Response, NextFunction } from 'express';

// Расширяем Request, чтобы добавить туда userId
export interface AuthRequest extends Request {
    userId?: string | number;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
    const { userId } = req.cookies;

    if (!userId) {
        res.status(401).json({ message: 'Не авторизован. Время сессии истекло.' });
        return;
    }

    req.userId = userId;
    next();
};