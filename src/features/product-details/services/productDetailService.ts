import type { ProductDetail, ProductOption } from '../models/ProductDetail';
import { getCache, setCache } from '../../../shared/cache/localCache';

const TTL_MS = 60 * 60 * 1000;
const detailKey = (id: string) => `product:detail:${id}`;

function mapDetail(raw: any): ProductDetail {
    const rawColors = raw?.options?.colors ?? raw?.colors ?? [];
    const rawStorages = raw?.options?.storages ?? raw?.storages ?? raw?.storage ?? [];

    const toOptions = (arr: any[]): ProductOption[] =>
        (arr ?? []).map((o) => ({
            code: String(o?.code ?? o?.value ?? o?.id ?? o),
            label: String(o?.name ?? o?.label ?? o?.text ?? o),
        }));

    return {
        id: String(raw.id),
        brand: raw.brand ?? raw.manufacturer ?? '',
        model: raw.model ?? '',
        price: Number(raw.price ?? 0),
        imgUrl: raw.imgUrl ?? raw.image ?? raw.photo ?? undefined,
        cpu: raw.cpu ?? raw.processor,
        ram: raw.ram,
        os: raw.os ?? raw.operatingSystem,
        displayResolution: raw.displayResolution ?? raw.screenResolution,
        battery: raw.battery ?? raw.batteryCapacity,
        cameras: raw.cameras ?? raw.camera,
        dimensions: raw.dimensions,
        weight: raw.weight,
        colors: toOptions(rawColors),
        storages: toOptions(rawStorages),
    };
}

export async function getProductById(id: string): Promise<ProductDetail> {
    const cached = getCache<ProductDetail>(detailKey(id));
    if (cached) return cached;

    const res = await fetch(`/api/product/${id}`);
    if (!res.ok) throw new Error(`GET /api/product/${id} failed: ${res.status}`);
    const json = await res.json();
    const detail = mapDetail(json);

    setCache(detailKey(id), detail, TTL_MS);
    return detail;
}

export async function addToCart(payload: { id: string; colorCode: string; storageCode: string }): Promise<number> {
    const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`POST /api/cart failed: ${res.status}`);
    const json = await res.json(); // { count: number }
    return Number(json?.count ?? 0);
}