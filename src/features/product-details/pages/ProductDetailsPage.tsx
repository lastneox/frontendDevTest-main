import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { ProductDetail } from '../models/ProductDetail';
import { getProductById, addToCart } from '../services/productDetailService';
import { useCart } from '../../../shared/cart/CartContext';
import './ProductDetailsPage.css';

export default function PDP() {
    const { id } = useParams<{ id: string }>();
    const { setCount } = useCart();

    const [detail, setDetail] = useState<ProductDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [colorCode, setColorCode] = useState<string>('');
    const [storageCode, setStorageCode] = useState<string>('');
    const [adding, setAdding] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    // Carga del detalle y preselección de opciones
    useEffect(() => {
        let active = true;
        async function load() {
            setLoading(true);
            setError(null);
            setMessage(null);
            try {
                if (!id) throw new Error('Falta el id de producto');
                const d = await getProductById(id);
                if (!active) return;
                setDetail(d);
                // Preseleccionar si solo hay una opción
                setColorCode(d.colors.length === 1 ? d.colors[0].code : '');
                setStorageCode(d.storages.length === 1 ? d.storages[0].code : '');
            } catch (e: any) {
                if (active) setError(e.message ?? String(e));
            } finally {
                if (active) setLoading(false);
            }
        }
        load();
        return () => { active = false; };
    }, [id]);

    async function handleAdd() {
        if (!detail || !id) return;
        if (!colorCode || !storageCode) {
            setMessage('Selecciona color y almacenamiento.');
            return;
        }
        setAdding(true);
        setMessage(null);
        try {
            const count = await addToCart({ id, colorCode, storageCode });
            setCount(count); // Actualiza contador en Header y persiste
            setMessage('Producto añadido al carrito ✅');
        } catch (e: any) {
            setMessage(`Error al añadir: ${e.message ?? String(e)}`);
        } finally {
            setAdding(false);
        }
    }

    if (loading) return <main className="pdp"><p>Cargando detalle…</p></main>;
    if (error)   return <main className="pdp"><p role="alert">Error: {error}</p><Link to="/">← Volver</Link></main>;
    if (!detail) return <main className="pdp"><p>No se encontró el producto.</p><Link to="/">← Volver</Link></main>;

    return (
        <main className="pdp">
            <div className="pdp__columns">
                {/* Columna 1: Imagen */}
                <section>
                    {detail.imgUrl ? (
                        <img className="pdp__image" src={detail.imgUrl} alt={`${detail.brand} ${detail.model}`} />
                    ) : (
                        <div className="pdp__image pdp__image--placeholder">Imagen</div>
                    )}
                </section>

                {/* Columna 2: Descripción + Acciones */}
                <section>
                    <Link to="/">← Volver al listado</Link>
                    <h1 className="pdp__title">{detail.brand} {detail.model}</h1>
                    <p className="pdp__price">
                        {Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(detail.price)}
                    </p>

                    <dl className="pdp__specs">
                        {detail.cpu && (<><dt>CPU</dt><dd>{detail.cpu}</dd></>)}
                        {detail.ram && (<><dt>RAM</dt><dd>{detail.ram}</dd></>)}
                        {detail.os && (<><dt>Sistema Operativo</dt><dd>{detail.os}</dd></>)}
                        {detail.displayResolution && (<><dt>Resolución</dt><dd>{detail.displayResolution}</dd></>)}
                        {detail.battery && (<><dt>Batería</dt><dd>{detail.battery}</dd></>)}
                        {detail.cameras && (<><dt>Cámaras</dt><dd>{detail.cameras}</dd></>)}
                        {detail.dimensions && (<><dt>Dimensiones</dt><dd>{detail.dimensions}</dd></>)}
                        {detail.weight && (<><dt>Peso</dt><dd>{detail.weight}</dd></>)}
                    </dl>

                    {/* Acciones */}
                    <div className="pdp__actions">
                        <div className="pdp__field">
                            <label htmlFor="color">Color</label>
                            <select
                                id="color"
                                value={colorCode}
                                onChange={(e) => setColorCode(e.target.value)}
                            >
                                {detail.colors.length === 0 && <option value="">No disponible</option>}
                                {detail.colors.length > 1 && <option value="">Selecciona color</option>}
                                {detail.colors.map((c) => (
                                    <option key={c.code} value={c.code}>{c.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="pdp__field">
                            <label htmlFor="storage">Almacenamiento</label>
                            <select
                                id="storage"
                                value={storageCode}
                                onChange={(e) => setStorageCode(e.target.value)}
                            >
                                {detail.storages.length === 0 && <option value="">No disponible</option>}
                                {detail.storages.length > 1 && <option value="">Selecciona almacenamiento</option>}
                                {detail.storages.map((s) => (
                                    <option key={s.code} value={s.code}>{s.label}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="button"
                            className="pdp__add"
                            onClick={handleAdd}
                            disabled={adding || !colorCode || !storageCode}
                        >
                            {adding ? 'Añadiendo…' : 'Añadir al carrito'}
                        </button>

                        {message && <p className="pdp__message">{message}</p>}
                    </div>
                </section>
            </div>
        </main>
    );
}
