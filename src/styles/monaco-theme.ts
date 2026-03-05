import type { editor } from 'monaco-editor';

/**
 * Monaco Editor 暗色主题（Discord 风格）
 * Monaco Editor dark theme — Discord palette
 */
export const monacoDiscordTheme: editor.IStandaloneThemeData = {
    base: 'vs-dark',
    inherit: true,
    rules: [
        { token: 'comment', foreground: '5C6370', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'C678DD' },
        { token: 'string', foreground: '98C379' },
        { token: 'number', foreground: 'D19A66' },
        { token: 'type', foreground: 'E5C07B' },
        { token: 'delimiter', foreground: 'ABB2BF' },
        { token: 'key', foreground: 'E06C75' },
        { token: 'string.key.json', foreground: 'E06C75' },
        { token: 'string.value.json', foreground: '98C379' },
    ],
    colors: {
        'editor.background': '#2f3136',
        'editor.foreground': '#dcddde',
        'editor.lineHighlightBackground': '#36393f',
        'editorCursor.foreground': '#5865F2',
        'editor.selectionBackground': 'rgba(88, 101, 242, 0.3)',
        'editorLineNumber.foreground': '#72767d',
        'editorLineNumber.activeForeground': '#dcddde',
        'editor.inactiveSelectionBackground': 'rgba(88, 101, 242, 0.15)',
    },
};
