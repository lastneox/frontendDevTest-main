import type { Product } from '../models/Product';
import { getCache, setCache } from '../../../shared/cache/localCache';

const CACHE_KEY = 'products:list';
const TTL_MS = 60 * 60 * 1000; // 1 hora

export async function getProducts(): Promise<Product[]> {
    const cached = getCache<Product[]>(CACHE_KEY);
    if (cached) return cached;

    const res = await fetch('/api/product');
    if (!res.ok) throw new Error(`GET /api/product failed: ${res.status}`);
    const json = await res.json();

    const products: Product[] = (json ?? []).map((p: any) => ({
        id: String(p.id),
        brand: p.brand ?? p.manufacturer ?? '',
        model: p.model ?? '',
        price: Number(p.price ?? 0),
        imgUrl: p.imgUrl ?? p.image ?? p.photo ?? undefined,
    }));

    setCache(CACHE_KEY, products, TTL_MS);
    return products;
}
