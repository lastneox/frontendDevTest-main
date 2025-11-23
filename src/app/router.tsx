import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PLP from '../features/product-list/pages/ProductListPage';
import PDP from '../features/product-details/pages/ProductDetailsPage';
import Header from '../shared/Header';
import React from "react";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                {/* Ruta principal: listado de productos */}
                <Route path="/" element={<PLP />} />

                {/* Ruta detalle de producto: /product/:id */}
                <Route path="/product/:id" element={<PDP />} />
            </Routes>
        </BrowserRouter>
    );
}