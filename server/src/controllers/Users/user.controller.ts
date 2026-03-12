import { Request, Response } from 'express';
import { getDbUsers, saveDbUsers } from '../../services/users/user.service';
import { User } from '../../constants/types';

const COOKIE_MAX_AGE = 10 * 60 * 1000; // 10 минут

export const register = async (req: Request, res: Response): Promise<void> => {
    const { name, email, phone, password } = req.body;
    const users = await getDbUsers();
    
    const existingUser = users.find(u => u.email === email || (phone && u.phone === phone));
    if (existingUser) {
        res.status(400).json({ message: 'Пользователь уже существует' });
        return;
    }

    const newUser: User = { id: Date.now().toString(), name, email, phone, password };
    users.push(newUser);
    await saveDbUsers(users);

    res.cookie('userId', newUser.id, { httpOnly: true, maxAge: COOKIE_MAX_AGE });
    res.status(201).json({ message: 'Регистрация успешна', user: newUser });
};

export const login = async (req: Request, res: Response): Promise<void> => {
    const { loginOrEmail, password } = req.body;
    const users = await getDbUsers();
    
    const user = users.find(u => 
        (u.email === loginOrEmail || u.phone === loginOrEmail || u.name === loginOrEmail) && 
        u.password === password
    );

    if (!user) {
        res.status(401).json({ message: 'Неверные данные для входа' });
        return;
    }

    res.cookie('userId', user.id, { httpOnly: true, maxAge: COOKIE_MAX_AGE });
    res.status(200).json({ message: 'Вход выполнен', user });
};

export const checkAuth = async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.cookies;
    if (!userId) {
        res.status(401).json({ message: 'Не авторизован' });
        return;
    }
    const users = await getDbUsers();
    const user = users.find(u => u.id === userId);
    if (!user) {
        res.status(401).json({ message: 'Пользователь не найден' });
        return;
    }
    res.status(200).json({ user });
};