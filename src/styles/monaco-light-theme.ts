import type { editor } from 'monaco-editor';

/**
 * Monaco Editor 亮色主题（Discord Light 风格）
 * Monaco Editor light theme — Discord Light palette
 */
export const monacoLightTheme: editor.IStandaloneThemeData = {
    base: 'vs',
    inherit: true,
    rules: [
        { token: 'comment', foreground: '6A737D', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'AF00DB' },
        { token: 'string', foreground: '0A7E2C' },
        { token: 'number', foreground: 'D16D00' },
        { token: 'type', foreground: 'B58900' },
        { token: 'delimiter', foreground: '383A42' },
        { token: 'key', foreground: 'C41A16' },
        { token: 'string.key.json', foreground: 'C41A16' },
        { token: 'string.value.json', foreground: '0A7E2C' },
    ],
    colors: {
        'editor.background': '#f2f3f5',
        'editor.foreground': '#2e3338',
        'editor.lineHighlightBackground': '#e8e9ec',
        'editorCursor.foreground': '#5865F2',
        'editor.selectionBackground': 'rgba(88, 101, 242, 0.2)',
        'editorLineNumber.foreground': '#80848e',
        'editorLineNumber.activeForeground': '#2e3338',
        'editor.inactiveSelectionBackground': 'rgba(88, 101, 242, 0.1)',
    },
};
