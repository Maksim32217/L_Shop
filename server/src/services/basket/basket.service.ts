code
TypeScript
download
content_copy
expand_less
import fs from 'fs/promises';
import path from 'path';
import { Basket, BasketProduct } from '../../constants/types';

const FILE_PATH = path.join(__dirname, '../../../database/basket.json');

export const getBasketByUserId = async (userId: string | number): Promise<Basket | undefined> => {
    const data = await fs.readFile(FILE_PATH, 'utf-8');
    const allBaskets: Basket[] = JSON.parse(data);
    return allBaskets.find(b => b.userId == userId);
};

export const saveAllBaskets = async (baskets: Basket[]): Promise<void> => {
    await fs.writeFile(FILE_PATH, JSON.stringify(baskets, null, 2), 'utf-8');
};