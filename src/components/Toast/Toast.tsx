import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import type { AlertColor } from '@mui/material/Alert';

interface SnackbarCtx {
    toast: (message: string, severity?: AlertColor) => void;
}

const Ctx = createContext<SnackbarCtx>({ toast: () => { } });

export function useToast() { return useContext(Ctx); }

/**
 * MUI Snackbar 封装 / MUI Snackbar provider
 */
export function SnackbarProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const [msg, setMsg] = useState('');
    const [severity, setSeverity] = useState<AlertColor>('success');

    const toast = useCallback((message: string, sev: AlertColor = 'success') => {
        setMsg(message); setSeverity(sev); setOpen(true);
    }, []);

    return (
        <Ctx.Provider value={{ toast }}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={2500}
                onClose={() => setOpen(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={() => setOpen(false)} severity={severity} variant="filled" sx={{ width: '100%' }}>
                    {msg}
                </Alert>
            </Snackbar>
        </Ctx.Provider>
    );
}
