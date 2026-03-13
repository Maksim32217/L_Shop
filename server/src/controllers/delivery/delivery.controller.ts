import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth.middleware';
import fs from 'fs/promises';
import path from 'path';

const BASKET_FILE = path.join(__dirname, '../../../database/basket.json');
const DELIVERY_FILE = path.join(__dirname, '../../../database/delivery.json');

export const createDelivery = async (req: AuthRequest, res: Response) => {
    const { address, phone, email, paymentMethod } = req.body;
    const userId = req.userId;

    const basketsData = await fs.readFile(BASKET_FILE, 'utf-8');
    let allBaskets: any[] = JSON.parse(basketsData);
    
    const userBasketIndex = allBaskets.findIndex(b => b.userId == userId);

    if (userBasketIndex === -1 || allBaskets[userBasketIndex].basket.length === 0) {
        return res.status(400).json({ message: 'Корзина пуста' });
    }

    const newOrder = {
        id: Date.now(),
        userId,
        address,
        phone,
        email,
        paymentMethod,
        items: allBaskets[userBasketIndex].basket,
        createdAt: new Date()
    };

    const deliveryData = await fs.readFile(DELIVERY_FILE, 'utf-8');
    const allDeliveries = JSON.parse(deliveryData);
    allDeliveries.push(newOrder);
    await fs.writeFile(DELIVERY_FILE, JSON.stringify(allDeliveries, null, 2));

    allBaskets[userBasketIndex].basket = []; 
    await fs.writeFile(BASKET_FILE, JSON.stringify(allBaskets, null, 2));

    res.status(201).json({ message: 'Заказ оформлен!' });
};