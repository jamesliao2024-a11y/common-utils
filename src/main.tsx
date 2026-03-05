import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import darkTheme from './styles/theme';
import lightTheme from './styles/lightTheme';
import { usePreferencesStore } from './stores/preferencesStore';
import App from './App';
import './i18n';
import './styles/index.css';

/**
 * 主题包装器：根据偏好 store 动态切换主题
 * Theme wrapper: dynamically switches theme based on preferences
 */
function ThemedApp() {
    const mode = usePreferencesStore((s) => s.mode);
    const theme = mode === 'dark' ? darkTheme : lightTheme;

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    );
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Suspense fallback={null}>
            <ThemedApp />
        </Suspense>
    </StrictMode>,
);
