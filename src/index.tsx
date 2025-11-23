import React from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './app/router';

import { CartProvider } from './shared/cart/CartContext';


const container = document.getElementById('root');
const root = createRoot(container!);

root.render(<AppRouter />);
// createRoot(document.getElementById('root')!).render(<AppRouter />);

createRoot(document.getElementById('root')!).render(
    <CartProvider>
        <AppRouter />
    </CartProvider>
);
