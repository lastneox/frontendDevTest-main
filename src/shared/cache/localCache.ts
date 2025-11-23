const NAMESPACE = 'mini-shop';
const VERSION = 'v1'; // cambia si rompes el formato del cache
const DEFAULT_TTL_MS = 60 * 60 * 1000; // 1 hora

export type CacheEntry<T> = {
    timestamp: number;
    ttl: number;
    version: string;
    data: T;
};

function makeKey(key: string) {
    return `${NAMESPACE}:${VERSION}:${key}`;
}

export function setCache<T>(key: string, data: T, ttlMs = DEFAULT_TTL_MS) {
    const entry: CacheEntry<T> = {
        timestamp: Date.now(),
        ttl: ttlMs,
        version: VERSION,
        data,
    };
    localStorage.setItem(makeKey(key), JSON.stringify(entry));
}

export function getCache<T>(key: string): T | null {
    try {
        const raw = localStorage.getItem(makeKey(key));
        if (!raw) return null;
        const entry = JSON.parse(raw) as CacheEntry<T>;

        // Si cambia la versión, invalida
        if (entry.version !== VERSION) return null;

        const age = Date.now() - entry.timestamp;
        const expired = age > entry.ttl;
        if (expired) return null;

        return entry.data;
    } catch {
        return null;
    }
}

export function getCacheWithMeta<T>(key: string): { data: T | null; isExpired: boolean } {
    try {
        const raw = localStorage.getItem(makeKey(key));
        if (!raw) return { data: null, isExpired: false };

        const entry = JSON.parse(raw) as CacheEntry<T>;
        const versionMismatch = entry.version !== VERSION;
        const age = Date.now() - entry.timestamp;
        const expired = age > entry.ttl || versionMismatch;

        return { data: expired ? null : entry.data, isExpired: expired };
    } catch {
        return { data: null, isExpired: false };
    }
}

export function clearCache(key?: string) {
    if (!key) {
        // limpiar todo lo del namespace
        Object.keys(localStorage)
            .filter(k => k.startsWith(`${NAMESPACE}:`))
            .forEach(k => localStorage.removeItem(k));
        return;
    }
    localStorage.removeItem(makeKey(key));
}
