import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import i18n from '@/i18n';

/**
 * 主题与语言偏好 Store
 * Theme & locale preferences store
 */
interface PreferencesStore {
    /** 主题模式 / Theme mode */
    mode: 'light' | 'dark';
    /** 语言 / Locale */
    locale: 'zh-CN' | 'en';
    /** 切换主题 / Toggle theme */
    toggleTheme: () => void;
    /** 设置语言 / Set locale */
    setLocale: (locale: 'zh-CN' | 'en') => void;
}

/**
 * Zustand store + persist 中间件
 * Zustand store + persist middleware
 *
 * Time: O(1) Space: O(1)
 */
export const usePreferencesStore = create<PreferencesStore>()(
    persist(
        (set) => ({
            mode: 'dark',
            locale: 'zh-CN',
            toggleTheme: () =>
                set((state) => ({
                    mode: state.mode === 'dark' ? 'light' : 'dark',
                })),
            setLocale: (locale) => {
                i18n.changeLanguage(locale);
                set({ locale });
            },
        }),
        {
            name: 'devtoolkit:preferences',
            // 仅持久化 mode 和 locale / Only persist mode and locale
            partialize: (state) => ({
                mode: state.mode,
                locale: state.locale,
            }),
        },
    ),
);

// 初始化时同步 i18n 语言 / Initialize i18n language on startup
const { locale } = usePreferencesStore.getState();
i18n.changeLanguage(locale);
