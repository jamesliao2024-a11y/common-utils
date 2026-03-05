import { createTheme } from '@mui/material/styles';

/**
 * Material UI 浅色主题 — Discord Light Mode 风格
 * Material UI light theme — Discord Light Mode inspired palette
 */
const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#5865F2',
            light: '#7983F5',
            dark: '#4752C4',
        },
        secondary: {
            main: '#43B581',
        },
        error: {
            main: '#DA373C',
        },
        warning: {
            main: '#E67E22',
        },
        success: {
            main: '#2DC770',
        },
        background: {
            default: '#ffffff',
            paper: '#f2f3f5',
        },
        text: {
            primary: '#2e3338',
            secondary: '#4f5660',
            disabled: '#80848e',
        },
        divider: '#e3e5e8',
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 14,
        h6: { fontWeight: 600 },
        subtitle2: { fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' },
        body2: { fontSize: '0.875rem' },
        caption: { fontSize: '0.75rem', color: '#80848e' },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    overflow: 'hidden',
                    height: '100vh',
                },
                '#root': {
                    height: '100vh',
                },
                // 自定义滚动条（浅色） / Custom scrollbar (light)
                '::-webkit-scrollbar': {
                    width: '8px',
                    height: '8px',
                },
                '::-webkit-scrollbar-track': {
                    background: 'transparent',
                },
                '::-webkit-scrollbar-thumb': {
                    backgroundColor: '#c4c9ce',
                    borderRadius: '4px',
                },
                '::-webkit-scrollbar-thumb:hover': {
                    backgroundColor: '#a0a5ab',
                },
                '::selection': {
                    backgroundColor: 'rgba(88, 101, 242, 0.2)',
                },
                'code, pre, .mono': {
                    fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace',
                },
            },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { textTransform: 'none', fontWeight: 600 },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: { borderRadius: 8 },
            },
        },
        MuiPaper: {
            defaultProps: { elevation: 0 },
        },
        MuiTooltip: {
            defaultProps: {
                arrow: true,
                placement: 'right' as const,
            },
            styleOverrides: {
                tooltip: {
                    backgroundColor: '#1e1f22',
                    fontSize: '0.8125rem',
                    padding: '6px 12px',
                },
                arrow: {
                    color: '#1e1f22',
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#ffffff',
                    backgroundImage: 'none',
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                    '&.Mui-selected': {
                        backgroundColor: 'rgba(88, 101, 242, 0.08)',
                        '&:hover': { backgroundColor: 'rgba(88, 101, 242, 0.12)' },
                    },
                },
            },
        },
    },
});

export default lightTheme;
