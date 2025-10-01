class CacheService {

    private cache: Map<string, any> = new Map();

    public get(key: string): any {
        return this.cache.get(key);
    }

    public set(key: string, value: any): void {
        this.cache.set(key, value);
    }

    public clear(): void {
        this.cache.clear();
    }

    public clearKey(key: string): void {
        this.cache.delete(key);
    }
}

export const cacheService = new CacheService();
