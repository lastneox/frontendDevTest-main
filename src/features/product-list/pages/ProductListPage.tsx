import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import type { Product } from '../models/Product';
import {useDebounced} from "../../../shared/useDebounced";
import './ProductListPage.css';

export default function PLP() {
    const [products, setProducts] = useState<Product[]>([]);
    const [term, setTerm] = useState('');        // input controlado
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const debouncedTerm = useDebounced(term, 200);

    useEffect(() => {
        let active = true;
        const load = async () => {
            setLoading(true);
            try {
                const data = await getProducts();
                if (active) setProducts(data);
            } catch (e: any) {
                if (active) setError(e.message || String(e));
            } finally {
                if (active) setLoading(false);
            }
        };
        load();
        return () => {
            active = false;
        };
    }, []);

    // Filtrado en tiempo real por brand/model (case-insensitive)
    const filtered = useMemo(() => {
        const q = debouncedTerm.trim().toLowerCase();
        if (!q) return products;
        return products.filter(p =>
            (p.brand ?? '').toLowerCase().includes(q) ||
            (p.model ?? '').toLowerCase().includes(q)
        );
    }, [products, debouncedTerm]);

    if (loading) return <main className="plp"><p>Cargando productos…</p></main>;
    if (error)   return <main className="plp"><p role="alert">Error: {error}</p></main>;

    return (
        <main className="plp">
            {/* Barra de búsqueda: input controlado */}
            <div className="plp__search">
                <label htmlFor="search">
                    Buscar por marca o modelo:
                </label>
                <input
                    id="search"
                    type="text"
                    placeholder="Ej. Samsung, iPhone, Pixel…"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', marginTop: 6 }}
                />
            </div>

            {/* Grid responsive, máx. 4 por fila */}
            <section className="plp__grid" aria-live="polite">
                {filtered.length === 0 && (
                    <p>No hay resultados para “{term}”.</p>
                )}

                {filtered.map((p) => (
                    <article key={p.id} className="plp__card">
                        <Link to={`/product/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            {p.imgUrl && (
                                <img
                                    className="plp__image"
                                    src={p.imgUrl}
                                    alt={`${p.brand} ${p.model}`}
                                    loading="lazy"
                                />
                            )}
                            <h3 className="plp__title">{p.brand} {p.model}</h3>
                            <div className="plp__price">{Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(p.price)}</div>
                            <div style={{ marginTop: 8, color: '#0070f3' }}>Ver detalles →</div>
                        </Link>
                    </article>
                ))}
            </section>
        </main>
    );
}
