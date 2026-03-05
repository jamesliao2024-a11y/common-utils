import { useEffect, useCallback } from 'react';

/**
 * 全局键盘快捷键 Hook
 * Global keyboard shortcut hook
 *
 * 自动适配 Mac (Cmd) / Windows (Ctrl)
 * Auto-adapts Mac (Cmd) / Windows (Ctrl)
 *
 * @param key - 按键 / Key (e.g. 'k', 'f')
 * @param callback - 触发回调 / Callback
 * @param options - 选项 / Options
 */
export function useKeyboardShortcut(
    key: string,
    callback: (e: KeyboardEvent) => void,
    options: {
        /** 是否需要 Cmd/Ctrl / Require Cmd/Ctrl */
        ctrlOrCmd?: boolean;
        /** 是否需要 Shift / Require Shift */
        shift?: boolean;
        /** 是否阻止默认行为 / Prevent default */
        preventDefault?: boolean;
    } = {},
): void {
    const { ctrlOrCmd = false, shift = false, preventDefault = true } = options;

    const handler = useCallback(
        (e: KeyboardEvent) => {
            const isMac = navigator.platform.toUpperCase().includes('MAC');
            const modKey = isMac ? e.metaKey : e.ctrlKey;

            if (ctrlOrCmd && !modKey) return;
            if (shift && !e.shiftKey) return;
            if (e.key.toLowerCase() !== key.toLowerCase()) return;

            if (preventDefault) {
                e.preventDefault();
                e.stopPropagation();
            }

            callback(e);
        },
        [key, callback, ctrlOrCmd, shift, preventDefault],
    );

    useEffect(() => {
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [handler]);
}
