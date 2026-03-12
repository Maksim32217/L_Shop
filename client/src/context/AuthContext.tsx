import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types/index';

interface AuthContextType {
    isAuth: boolean;
    user: User | null;
    loginUser: (user: User) => void;
    logoutUser: () => void;
}

export const AuthContext = createContext<AuthContextType>({
    isAuth: false,
    user: null,
    loginUser: () => {},
    logoutUser: () => {}
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuth, setIsAuth] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/auth/check', { 
            credentials: 'include' 
        })
            .then(res => {
                if (res.ok) return res.json();
                throw new Error('Not authorized');
            })
            .then(data => {
                setIsAuth(true);
                setUser(data.user);
            })
            .catch(() => {
                setIsAuth(false);
                setUser(null);
            });
    }, []);

    const loginUser = (userData: User) => {
        setIsAuth(true);
        setUser(userData);
    };

    const logoutUser = () => {
        setIsAuth(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ isAuth, user, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};