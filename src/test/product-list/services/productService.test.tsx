
import { getProducts } from '../../../features/product-list/services/productService';
import { setCache } from '../../../shared/cache/localCache';

beforeEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
    // Aseguramos que fetch exista para poder espiar
    globalThis.fetch = jest.fn();
});

test('usa cache si existe y está vigente (no llama a fetch)', async () => {
    const cached = [
        { id: '1', brand: 'Brand A', model: 'X', price: 100, imgUrl: '' },
        { id: '2', brand: 'Brand B', model: 'Y', price: 200, imgUrl: '' },
    ];
    setCache('products:list', cached, 60 * 60 * 1000);

    const fetchSpy = jest.spyOn(globalThis, 'fetch');

    const data = await getProducts();
    expect(data).toEqual(cached);
    expect(fetchSpy).not.toHaveBeenCalled();
});

test('si no hay cache, llama a GET /api/product y guarda cache', async () => {
    const apiResponse = [
        { id: '3', brand: 'Brand C', model: 'Z', price: 300, image: '' },
    ];

    globalThis.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => apiResponse,
    } as any);

    const data = await getProducts();
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/product');
    expect(data).toEqual([
        { id: '3', brand: 'Brand C', model: 'Z', price: 300, imgUrl: '' },
    ])

    const keys = Object.keys(localStorage).filter(k => k.includes('products:list'));
    expect(keys.length).toBeGreaterThan(0);
});

test('si el cache está expirado, revalida (llama al API)', async () => {
    const payload = {
        timestamp: Date.now() - (2 * 60 * 60 * 1000),
        ttl: 60 * 60 * 1000,
        version: 'v1',
        data: [{ id: '1', brand: 'Old', model: 'Old', price: 1, imgUrl: '' }],
    };
    localStorage.setItem('mini-shop:v1:products:list', JSON.stringify(payload));

    globalThis.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [{ id: '10', brand: 'New', model: 'Model', price: 999 }],
    } as any);

    const data = await getProducts();
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/product');
    expect(data[0].brand).toBe('New');
});
