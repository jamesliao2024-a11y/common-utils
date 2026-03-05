import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 工具导航状态 Store
 * Tool navigation state store
 */
interface ToolStore {
    /** 当前选中分类 / Active category ID */
    activeCategory: string;
    /** 当前选中工具 / Active tool ID */
    activeTool: string | null;
    /** 最近使用（最多 5 个） / Recently used (max 5) */
    recentTools: string[];
    /** 收藏列表 / Favorites */
    favoriteTools: string[];
    /** 左二栏折叠状态 / Sidebar collapse state */
    sidebarCollapsed: boolean;

    /** 设置当前分类 / Set active category */
    setActiveCategory: (id: string) => void;
    /** 设置当前工具 / Set active tool */
    setActiveTool: (id: string) => void;
    /** 记录最近使用 / Add to recent tools */
    addRecent: (toolId: string) => void;
    /** 切换收藏 / Toggle favorite */
    toggleFavorite: (toolId: string) => void;
    /** 切换侧边栏 / Toggle sidebar */
    toggleSidebar: () => void;
}

/** 最近使用最大数量 / Max recent tools count */
const MAX_RECENT = 5;

export const useToolStore = create<ToolStore>()(
    persist(
        (set) => ({
            activeCategory: 'format',
            activeTool: 'json',
            recentTools: [],
            favoriteTools: [],
            sidebarCollapsed: false,

            setActiveCategory: (id) =>
                set({ activeCategory: id }),

            setActiveTool: (id) =>
                set({ activeTool: id }),

            // 添加最近使用，去重 + 限制数量
            // Add recent tool, dedupe + limit count
            // Time: O(N) Space: O(1) N=MAX_RECENT
            addRecent: (toolId) =>
                set((state) => {
                    const filtered = state.recentTools.filter((t) => t !== toolId);
                    return {
                        recentTools: [toolId, ...filtered].slice(0, MAX_RECENT),
                    };
                }),

            // 切换收藏状态（添加/移除）
            // Toggle favorite (add/remove)
            // Time: O(N) Space: O(1)
            toggleFavorite: (toolId) =>
                set((state) => {
                    const exists = state.favoriteTools.includes(toolId);
                    return {
                        favoriteTools: exists
                            ? state.favoriteTools.filter((t) => t !== toolId)
                            : [...state.favoriteTools, toolId],
                    };
                }),

            toggleSidebar: () =>
                set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
        }),
        {
            name: 'devtoolkit:tool-store',
            partialize: (state) => ({
                recentTools: state.recentTools,
                favoriteTools: state.favoriteTools,
            }),
        },
    ),
);
