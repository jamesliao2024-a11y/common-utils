import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Alert from '@mui/material/Alert';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ShieldIcon from '@mui/icons-material/Shield';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

export default function JwtDecoder() {
    const { t: tr } = useTranslation();
    const [input, setInput] = useLocalStorage('input:jwt', '');
    const [header, setHeader] = useState('');
    const [payload, setPayload] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [expInfo, setExpInfo] = useState<{ expired: boolean; text: string } | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (!input.trim()) { setHeader(''); setPayload(''); setError(null); setExpInfo(null); return; }
        const timer = setTimeout(() => {
            try {
                const parts = input.trim().split('.');
                if (parts.length !== 3) throw new Error('非合法的 JWT Token（应包含 3 部分）');
                const decodeB64 = (s: string) => {
                    const padding = '='.repeat((4 - (s.length % 4)) % 4);
                    const b64 = (s + padding).replace(/-/g, '+').replace(/_/g, '/');
                    return decodeURIComponent(Array.from(atob(b64), (c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''));
                };
                const h = JSON.parse(decodeB64(parts[0]));
                const p = JSON.parse(decodeB64(parts[1]));
                setHeader(JSON.stringify(h, null, 2)); setPayload(JSON.stringify(p, null, 2)); setError(null);
                if (p.exp) {
                    const diff = p.exp * 1000 - Date.now();
                    if (diff <= 0) { const hrs = Math.floor(Math.abs(diff) / 3600000); setExpInfo({ expired: true, text: `已过期 ${hrs > 0 ? hrs + ' 小时' : Math.floor(Math.abs(diff) / 60000) + ' 分钟'}` }); }
                    else { const hrs = Math.floor(diff / 3600000); setExpInfo({ expired: false, text: `${hrs > 0 ? hrs + ' 小时' : Math.floor(diff / 60000) + ' 分钟'}后过期` }); }
                } else { setExpInfo(null); }
            } catch (e) { setError(e instanceof Error ? e.message : '非合法的 JWT Token'); setHeader(''); setPayload(''); setExpInfo(null); }
        }, 300);
        return () => clearTimeout(timer);
    }, [input]);

    const copy = useCallback(async (t: string) => {
        try { await navigator.clipboard.writeText(t); toast(tr('common.copied')); } catch { toast(tr('common.copyFailed'), 'error'); }
    }, [toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* 安全提示 */}
            <Alert severity="info" icon={<ShieldIcon />} sx={{ borderRadius: 0 }}>
                {tr('tools.jwt.securityTip')}
            </Alert>

            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{tr('tools.jwt.name')}</Typography>
                        <Typography variant="caption">{tr('tools.jwt.description')}</Typography>
                    </Box>
                </Stack>
                {expInfo && (
                    <Chip
                        icon={expInfo.expired ? <CancelIcon /> : <CheckCircleIcon />}
                        label={expInfo.text}
                        color={expInfo.expired ? 'error' : 'success'}
                        variant="outlined"
                        size="small"
                    />
                )}
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField multiline rows={3} fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                    label={tr('tools.jwt.tokenLabel')} placeholder={tr('tools.jwt.tokenPlaceholder')}
                    slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }} />

                {error && <Alert severity="error">{error}</Alert>}

                {(header || payload) && (
                    <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
                        <Box sx={{ flex: 1 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                                <Typography variant="subtitle2">Header</Typography>
                                <Tooltip title={tr('common.copy')}><IconButton size="small" onClick={() => copy(header)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                            </Stack>
                            <Paper variant="outlined" sx={{ p: 2, fontFamily: 'monospace', fontSize: 13, whiteSpace: 'pre-wrap', wordBreak: 'break-all', overflow: 'auto' }}>
                                {header}
                            </Paper>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                                <Typography variant="subtitle2">Payload</Typography>
                                <Tooltip title={tr('common.copy')}><IconButton size="small" onClick={() => copy(payload)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                            </Stack>
                            <Paper variant="outlined" sx={{ p: 2, fontFamily: 'monospace', fontSize: 13, whiteSpace: 'pre-wrap', wordBreak: 'break-all', overflow: 'auto' }}>
                                {payload}
                            </Paper>
                        </Box>
                    </Stack>
                )}
            </Box>
        </Box>
    );
}
