import { User } from "@/types";
import { STORAGE_KEYS } from '@/constants/storageKeys';

class StorageService {
    private static instance: StorageService;

    private constructor() { }

    public static getInstance(): StorageService {
        if (!StorageService.instance) {
            StorageService.instance = new StorageService();
        }
        return StorageService.instance;
    }

    public getItem<T>(key: string): T | null {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.warn(`Error getting item from storage: ${error}`);
            return null;
        }
    }

    public setItem<T>(key: string, value: T): void {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn(`Error setting item in storage: ${error}`);
        }
    }

    public removeItem(key: string): void {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn(`Error removing item from storage: ${error}`);
        }
    }

    public clear(): void {
        try {
            localStorage.clear();
        } catch (error) {
            console.warn(`Error clearing storage: ${error}`);
        }
    }

    public getUserId(): any {
        return this.getProfile()?.id || '';
    }

    public getProfile(): any {
        return this.getItem<User>(STORAGE_KEYS.USER_STORAGE_KEY);
    }
}

export const storageService = StorageService.getInstance(); 