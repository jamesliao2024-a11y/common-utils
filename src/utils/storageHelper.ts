/** localStorage key 前缀 / localStorage key prefix */
const PREFIX = 'devtoolkit';

/** 数据版本 / Data version */
const DATA_VERSION = 1;

/**
 * 构建存储 Key
 * Build storage key
 *
 * @param key - 键名 / Key name
 * @returns 完整 key / Full key
 */
function buildKey(key: string): string {
    return `${PREFIX}:${key}`;
}

/**
 * 安全读取 localStorage
 * Safely read from localStorage
 *
 * Time: O(1) Space: O(1)
 *
 * @param key - 键名 / Key name
 * @param defaultValue - 默认值 / Default value
 * @returns 存储值或默认值 / Stored value or default
 */
export function getStorage<T>(key: string, defaultValue: T): T {
    try {
        const raw = localStorage.getItem(buildKey(key));
        if (raw === null) return defaultValue;
        const parsed = JSON.parse(raw);
        // 版本检查 / Version check
        if (parsed._v !== undefined && parsed._v !== DATA_VERSION) {
            localStorage.removeItem(buildKey(key));
            return defaultValue;
        }
        return parsed.data ?? defaultValue;
    } catch {
        return defaultValue;
    }
}

/**
 * 安全写入 localStorage（含容量保护）
 * Safely write to localStorage with quota protection
 *
 * Time: O(1) Space: O(1)
 *
 * @param key - 键名 / Key name
 * @param value - 存储值 / Value to store
 * @returns 是否成功 / Whether successful
 */
export function setStorage<T>(key: string, value: T): boolean {
    try {
        const payload = JSON.stringify({ _v: DATA_VERSION, data: value });
        localStorage.setItem(buildKey(key), payload);
        return true;
    } catch (e) {
        // QuotaExceededError — 自动清理最早的输入数据
        // QuotaExceededError — auto-clean oldest input data
        if (e instanceof DOMException && e.name === 'QuotaExceededError') {
            cleanOldestInputs(3);
            // 重试一次 / Retry once
            try {
                const payload = JSON.stringify({ _v: DATA_VERSION, data: value });
                localStorage.setItem(buildKey(key), payload);
                return true;
            } catch {
                return false;
            }
        }
        return false;
    }
}

/**
 * 删除 localStorage 项
 * Remove localStorage item
 *
 * @param key - 键名 / Key name
 */
export function removeStorage(key: string): void {
    localStorage.removeItem(buildKey(key));
}

/**
 * FIFO 清理最早的输入记录
 * FIFO clean oldest input records
 *
 * Time: O(K) K=localStorage 项数
 * Space: O(K)
 *
 * @param count - 清理数量 / Number to clean
 */
function cleanOldestInputs(count: number): void {
    const inputPrefix = buildKey('input:');
    const inputKeys: string[] = [];

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(inputPrefix)) {
            inputKeys.push(key);
        }
    }

    // 按 key 名排序（假设较早的 key 排序靠前）
    // Sort by key name (assuming earlier keys sort first)
    inputKeys.sort();

    const toRemove = inputKeys.slice(0, count);
    for (const key of toRemove) {
        localStorage.removeItem(key);
    }
}
