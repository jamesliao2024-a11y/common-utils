import { createTheme } from '@mui/material/styles';

/**
 * Material UI 暗色主题
 * Material UI dark theme — Discord-inspired palette
 */
const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#5865F2',
            light: '#7983F5',
            dark: '#4752C4',
        },
        secondary: {
            main: '#43B581',
        },
        error: {
            main: '#F04747',
        },
        warning: {
            main: '#FAA61A',
        },
        success: {
            main: '#43B581',
        },
        background: {
            default: '#36393f',
            paper: '#2f3136',
        },
        text: {
            primary: '#dcddde',
            secondary: '#96989d',
            disabled: '#72767d',
        },
        divider: '#2e3035',
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 14,
        h6: { fontWeight: 600 },
        subtitle2: { fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' },
        body2: { fontSize: '0.875rem' },
        caption: { fontSize: '0.75rem', color: '#72767d' },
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
                // 自定义滚动条 / Custom scrollbar
                '::-webkit-scrollbar': {
                    width: '8px',
                    height: '8px',
                },
                '::-webkit-scrollbar-track': {
                    background: 'transparent',
                },
                '::-webkit-scrollbar-thumb': {
                    backgroundColor: '#202225',
                    borderRadius: '4px',
                },
                '::-webkit-scrollbar-thumb:hover': {
                    backgroundColor: '#72767d',
                },
                '::selection': {
                    backgroundColor: 'rgba(88, 101, 242, 0.3)',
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
                    backgroundColor: '#18191c',
                    fontSize: '0.8125rem',
                    padding: '6px 12px',
                },
                arrow: {
                    color: '#18191c',
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#2f3136',
                    backgroundImage: 'none',
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                    '&.Mui-selected': {
                        backgroundColor: '#393c43',
                        '&:hover': { backgroundColor: '#3c3f45' },
                    },
                },
            },
        },
    },
});

export default theme;
