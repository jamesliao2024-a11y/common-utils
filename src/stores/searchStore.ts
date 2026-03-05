import { create } from 'zustand';
import type { ToolMeta } from '@/registry/toolRegistry';

/**
 * 全局搜索状态 Store
 * Global search state store
 */
interface SearchStore {
    /** 搜索弹窗打开状态 / Dialog open state */
    isOpen: boolean;
    /** 搜索关键词 / Search query */
    query: string;
    /** 搜索结果 / Filtered results */
    results: ToolMeta[];
    /** 键盘选中索引 / Keyboard selection index */
    selectedIndex: number;

    /** 打开搜索 / Open search */
    open: () => void;
    /** 关闭搜索 / Close search */
    close: () => void;
    /** 设置搜索词 / Set query */
    setQuery: (q: string) => void;
    /** 设置搜索结果 / Set results */
    setResults: (results: ToolMeta[]) => void;
    /** 移动选中项 / Move selection */
    moveSelection: (direction: 'up' | 'down') => void;
    /** 重置选中索引 / Reset selection */
    resetSelection: () => void;
}

export const useSearchStore = create<SearchStore>()((set) => ({
    isOpen: false,
    query: '',
    results: [],
    selectedIndex: 0,

    open: () => set({ isOpen: true, query: '', results: [], selectedIndex: 0 }),
    close: () => set({ isOpen: false, query: '', results: [], selectedIndex: 0 }),
    setQuery: (q) => set({ query: q, selectedIndex: 0 }),
    setResults: (results) => set({ results }),
    resetSelection: () => set({ selectedIndex: 0 }),

    // 键盘导航：循环选中
    // Keyboard navigation: circular selection
    // Time: O(1) Space: O(1)
    moveSelection: (direction) =>
        set((state) => {
            const len = state.results.length;
            if (len === 0) return {};
            const next =
                direction === 'down'
                    ? (state.selectedIndex + 1) % len
                    : (state.selectedIndex - 1 + len) % len;
            return { selectedIndex: next };
        }),
}));
