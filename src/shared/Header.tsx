import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from './cart/CartContext';

export default function Header() {
    // En real: lee el count del carrito (p.ej. desde Context/Store/localStorage)
    const { count } = useCart();
    const { pathname } = useLocation();
    const isHome = pathname === '/';
    const isPdp = pathname.startsWith('/product/');


    return (
        <header style={{ display: 'flex', justifyContent: 'space-between', padding: 16, borderBottom: '1px solid #eee' }}>
            {/* Título enlazando a Home */}
            <div>
                <Link to="/" style={{ textDecoration: 'none', fontWeight: 700 }}>🛍️ Mini Shop</Link>
            </div>

            {/* Breadcrumbs */}
            <nav aria-label="breadcrumbs">
                {isHome && <span>Home</span>}
                {isPdp && (<><Link to="/">Home</Link> <span>/</span> <span>Producto</span></>)}
            </nav>

            {/* Contador del carrito */}
            <div>
                Carrito: <strong>{count}</strong>
            </div>
        </header>
    );
}
