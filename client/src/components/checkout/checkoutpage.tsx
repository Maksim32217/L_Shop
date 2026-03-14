import React, { useState } from 'react';

export const CheckoutPage = () => {
    const [form, setForm] = useState({ country: '', town: '', street: '', houseNumber: '', phone: '', email: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const response = await fetch('http://localhost:5000/api/delivery', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                address: { country: form.country, town: form.town, street: form.street, houseNumber: form.houseNumber },
                phone: form.phone,
                email: form.email,
                paymentMethod: 'card' 
            }),
            credentials: 'include'
        });

        if (response.ok) {
            alert('Заказ успешно оформлен');
        } else {
            alert('Ошибка при оформлении');
        }
    };

    return (
        <div>
            <h2>Оформление доставки</h2>
            
            <form data-delivery onSubmit={handleSubmit}>
                <input name="country" placeholder="Страна" onChange={e => setForm({...form, country: e.target.value})} required />
                <input name="town" placeholder="Город" onChange={e => setForm({...form, town: e.target.value})} required />
                <input name="street" placeholder="Улица" onChange={e => setForm({...form, street: e.target.value})} required />
                <input name="houseNumber" placeholder="Дом" onChange={e => setForm({...form, houseNumber: e.target.value})} required />
                <input name="phone" placeholder="Телефон" onChange={e => setForm({...form, phone: e.target.value})} required />
                <input name="email" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} required />
                
                <button type="submit">Оформить заказ</button>
            </form>
        </div>
    );
};