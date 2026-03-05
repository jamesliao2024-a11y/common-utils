import { useState, useCallback } from 'react';
import { getStorage, setStorage } from '@/utils/storageHelper';

/**
 * 类型安全的 localStorage Hook
 * Type-safe localStorage hook
 *
 * @param key - 存储键名 / Storage key
 * @param defaultValue - 默认值 / Default value
 * @returns [值, 设置函数] / [value, setter]
 */
export function useLocalStorage<T>(
    key: string,
    defaultValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
    const [storedValue, setStoredValue] = useState<T>(() =>
        getStorage(key, defaultValue),
    );

    const setValue = useCallback(
        (value: T | ((prev: T) => T)) => {
            const newValue =
                value instanceof Function ? value(storedValue) : value;
            setStoredValue(newValue);
            setStorage(key, newValue);
        },
        [key, storedValue],
    );

    return [storedValue, setValue];
}
