code
TypeScript
download
content_copy
expand_less
import { Product } from './product'; // тип, созданный ранее

export interface BasketProduct {
    count: number;
    products: Product; // В задании написано, что это тип Product
}

export interface Basket {
    id: number | string;
    userId: number | string; // ID пользователя, чей это список
    basket: BasketProduct[];
}