code
Tsx
download
content_copy
expand_less
import React, { useEffect, useState } from 'react';
import { BasketProduct } from '../../types';

export const BasketPage = () => {
    const [items, setItems] = useState<BasketProduct[]>([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/basket', { credentials: 'include' })
            .then(res => res.json())
            .then(data => setItems(data.basket));
    }, []);

    return (
        <div className="basket-container">
            <h2>Ваша корзина</h2>
            {items.map(item => (
                <div key={item.products.id} className="basket-item">
                    {/* ТЕСТОВЫЕ АТРИБУТЫ */}
                    <span data-title="basket">{item.products.title}</span>
                    
                    <button onClick={() => { /* логика уменьшения */ }}>-</button>
                    <span>{item.count}</span>
                    <button onClick={() => { /* логика увеличения */ }}>+</button>

                    <span data-price="basket">
                        {item.products.price * item.count} руб.
                    </span>
                    
                    <button>Удалить</button>
                </div>
            ))}
        </div>
    );
};