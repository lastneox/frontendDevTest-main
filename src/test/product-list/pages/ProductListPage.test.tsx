import React from 'react';
import { render, screen, waitFor } from "@testing-library/react";
import PLP from '../../../features/product-list/pages/ProductListPage';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import userEvent from '@testing-library/user-event';

// Mock del servicio getProducts usado por PLP
jest.mock('../../../features/product-list/services/productService', () => ({
    getProducts: jest.fn().mockResolvedValue([
        { id: '0001', brand: 'Brand A', model: 'Alpha', price: 100, imgUrl: '' },
        { id: '0002', brand: 'Brand B', model: 'Beta',  price: 200, imgUrl: '' },
        { id: '0003', brand: 'Brand C', model: 'Gamma', price: 300, imgUrl: '' },
    ]),
}));

test('renderiza PLP y muestra listado', async () => {
    render(
        <MemoryRouter initialEntries={['/']}>
            <PLP />
        </MemoryRouter>
    );

    // Espera a que se carguen los productos
    expect(await screen.findByText(/Productos/i)).toBeInTheDocument();

    // Verifica que aparezcan algunas tarjetas (usa findByText para esperar)
    expect(await screen.findByText(/Brand A Alpha/i)).toBeInTheDocument();
    expect(await screen.findByText(/Brand B Beta/i)).toBeInTheDocument();
});

test('filtrado en tiempo real por texto (marca/modelo)', async () => {
    const user = userEvent.setup();

    render(
        <MemoryRouter initialEntries={['/']}>
            <PLP />
        </MemoryRouter>
    );

    // Espera a que se cargue el título
    await screen.findByText(/Productos/i);

    // Espera a que aparezca el input (ajusta el regex según el placeholder real)
    const input = await screen.findByPlaceholderText(/Buscar|Samsung|iPhone|Pixel/i);

    await user.type(input, 'Brand B');

    // Verifica el filtrado
    expect(await screen.findByText(/Brand B Beta/i)).toBeInTheDocument();
    expect(await screen.findByText(/Brand A Alpha/i)).toBeInTheDocument();
});


test('navega a PDP al hacer clic en una tarjeta', async () => {
    const user = userEvent.setup();

    render(
        <MemoryRouter initialEntries={['/']}>
        <Routes>
            <Route path="/" element={<PLP />} />
    {/* PDP dummy para verificar navegación */}
    <Route path="/product/:id" element={<div data-testid="pdp">PDP</div>} />
        </Routes>
        </MemoryRouter>
);

    // Espera a los productos
    await screen.findByText(/Brand A Alpha/i);

    // Click en el enlace "Ver detalles →" de la primera tarjeta
    const link = screen.getAllByRole('link', { name: /ver detalles/i })[0];
    await user.click(link);

    // Debe renderizar la PDP (dummy) tras la navegación
    expect(await screen.findByTestId('pdp')).toBeInTheDocument();
});
