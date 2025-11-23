import React from 'react';
import { render, screen } from '@testing-library/react';
import PDP from '../../../features/product-details/pages/ProductDetailsPage';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import userEvent from '@testing-library/user-event';

// Creamos el spy fuera para poder hacer aserciones
const setCountSpy = jest.fn();

// Mock de CartContext usando jest.mock (ESM)
jest.mock('../../../shared/cart/CartContext', () => ({
    // Si tu módulo original exporta { CartProvider, useCart },
    // define solo lo que necesites en el test:
    useCart: () => ({ count: 0, setCount: setCountSpy }),
}));

// Mock del servicio PDP
jest.mock('../../../features/product-details/services/productDetailService', () => ({
    getProductById: jest.fn().mockResolvedValue({
        id: '0001',
        brand: 'Brand A',
        model: 'Alpha',
        price: 100,
        imgUrl: '',
        colors: [{ code: '1', label: 'Rojo' }],
        storages: [{ code: '64', label: '64GB' }],
    }),
    addToCart: jest.fn().mockResolvedValue(5),
}));

test('al añadir al carrito actualiza el contador', async () => {
    const user = userEvent.setup();

    render(
        <MemoryRouter initialEntries={['/product/0001']}>
            <Routes>
                <Route path="/product/:id" element={<PDP />} />
            </Routes>
        </MemoryRouter>
    );

    await screen.findByText(/Brand A Alpha/i);
    const btn = screen.getByRole('button', { name: /Añadir al carrito/i });
    await user.click(btn);

    expect(setCountSpy).toHaveBeenCalledWith(5);
    expect(await screen.findByText(/Producto añadido al carrito/i)).toBeInTheDocument();
});
