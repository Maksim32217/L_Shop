import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import './Auth.css'; 

export const Auth = () => {
    const { loginUser } = useContext(AuthContext);
    const [isLoginMode, setIsLoginMode] = useState(true);

    const [formData, setFormData] = useState({
        name: '',
        loginOrEmail: '',
        email: '',
        phone: '',
        password: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = isLoginMode ? '/api/login' : '/api/register';
        const body = isLoginMode 
            ? { loginOrEmail: formData.loginOrEmail, password: formData.password }
            : { name: formData.name, email: formData.email, phone: formData.phone, password: formData.password };

        try {
            const response = await fetch(`http://localhost:5000${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
                credentials: 'include' 
            });
            const data = await response.json();
            if (response.ok) {
                alert(isLoginMode ? 'Вход выполнен!' : 'Регистрация успешна!');
                loginUser(data.user);
            } else {
                alert(data.message || 'Ошибка');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Проблемы с подключением к серверу');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>{isLoginMode ? 'Вход' : 'Регистрация'}</h2>
                <form data-registration onSubmit={handleSubmit}>
                    {!isLoginMode && (
                        <>
                            <input name="name" placeholder="Имя" onChange={handleChange} required />
                            <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
                            <input name="phone" placeholder="Телефон" onChange={handleChange} />
                        </>
                    )}
                    {isLoginMode && (
                        <input name="loginOrEmail" placeholder="Логин / Email / Телефон" onChange={handleChange} required />
                    )}
                    <input name="password" type="password" placeholder="Пароль" onChange={handleChange} required />
                    <button type="submit" className="submit-btn">{isLoginMode ? 'Войти' : 'Зарегистрироваться'}</button>
                </form>
                <button className="switch-btn" onClick={() => setIsLoginMode(!isLoginMode)}>
                    {isLoginMode ? 'Нет аккаунта? Зарегистрируйтесь' : 'Уже есть аккаунт? Войти'}
                </button>
            </div>
        </div>
    );
};