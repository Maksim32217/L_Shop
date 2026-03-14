code
TypeScript
download
content_copy
expand_less
import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth.middleware'; // Тип из модуля авторизации
import { getBasketByUserId, saveAllBaskets } from '../../services/basket/basket.service';
import fs from 'fs/promises';
import path from 'path';

const FILE_PATH = path.join(__dirname, '../../../database/basket.json');

export const getBasket = async (req: AuthRequest, res: Response) => {
    const basket = await getBasketByUserId(req.userId!);
    res.json(basket || { userId: req.userId, basket: [] });
};

export const addToBasket = async (req: AuthRequest, res: Response) => {
    const { product } = req.body;
    const data = await fs.readFile(FILE_PATH, 'utf-8');
    let allBaskets: any[] = JSON.parse(data); // Используем any только для чтения файла БД
    
    let userBasket = allBaskets.find(b => b.userId == req.userId);

    if (!userBasket) {
        userBasket = { userId: req.userId, basket: [] };
        allBaskets.push(userBasket);
    }

    const item = userBasket.basket.find((i: any) => i.products.id == product.id);
    if (item) {
        item.count += 1;
    } else {
        userBasket.basket.push({ count: 1, products: product });
    }

    await saveAllBaskets(allBaskets);
    res.json(userBasket);
};
