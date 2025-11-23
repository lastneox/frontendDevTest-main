import React, { createContext, useContext, useState, ReactNode } from 'react';

type CartContextValue = {
    count: number;
    setCount: (n: number) => void;
};

const CART_COUNT_KEY = 'cartCount';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [count, setCountState] = useState<number>(() => {
        const raw = localStorage.getItem(CART_COUNT_KEY);
        return raw ? Number(raw) : 0;
    });

    const setCount = (n: number) => {
        setCountState(n);
        localStorage.setItem(CART_COUNT_KEY, String(n));
    };

    return (
        <CartContext.Provider value={{ count, setCount }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
    return ctx;
}
