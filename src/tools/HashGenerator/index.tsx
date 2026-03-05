import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Switch from '@mui/material/Switch';
import Paper from '@mui/material/Paper';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import CryptoJS from 'crypto-js';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

const ALGOS = [
    { id: 'md5', label: 'MD5', fn: CryptoJS.MD5 },
    { id: 'sha1', label: 'SHA-1', fn: CryptoJS.SHA1 },
    { id: 'sha256', label: 'SHA-256', fn: CryptoJS.SHA256 },
    { id: 'sha512', label: 'SHA-512', fn: CryptoJS.SHA512 },
] as const;

export default function HashGenerator() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:hash', '');
    const [selected, setSelected] = useState(new Set(['md5', 'sha256']));
    const [upper, setUpper] = useState(false);
    const [results, setResults] = useState<Record<string, string>>({});
    const { toast } = useToast();

    useEffect(() => {
        if (!input) { setResults({}); return; }
        const t = setTimeout(() => {
            const r: Record<string, string> = {};
            ALGOS.forEach((a) => { if (selected.has(a.id)) r[a.id] = a.fn(input).toString(); });
            setResults(r);
        }, 150);
        return () => clearTimeout(t);
    }, [input, selected]);

    const toggle = (id: string) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
    const copy = async (v: string) => { try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); } };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <FingerprintIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.hash.name')}</Typography>
                        <Typography variant="caption">{t('tools.hash.descLong')}</Typography>
                    </Box>
                </Stack>
                <FormControlLabel control={<Switch checked={upper} onChange={(_, v) => setUpper(v)} size="small" />} label={t('common.uppercase')} />
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormGroup row>
                    {ALGOS.map((a) => (
                        <FormControlLabel key={a.id} control={<Checkbox checked={selected.has(a.id)} onChange={() => toggle(a.id)} size="small" />} label={a.label} />
                    ))}
                </FormGroup>

                <TextField multiline rows={4} fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                    placeholder={t('tools.hash.inputPlaceholder')} slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }} />

                {Object.entries(results).length > 0 && (
                    <Stack spacing={1.5}>
                        {ALGOS.filter((a) => results[a.id]).map((a) => (
                            <Paper key={a.id} variant="outlined" sx={{ p: 2 }}>
                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                    <Typography variant="caption" color="text.disabled" sx={{ fontWeight: 600, minWidth: 60 }}>{a.label}</Typography>
                                    <Tooltip title={t('common.copy')}>
                                        <IconButton size="small" onClick={() => copy(upper ? results[a.id].toUpperCase() : results[a.id])}>
                                            <ContentCopyIcon sx={{ fontSize: 16 }} />
                                        </IconButton>
                                    </Tooltip>
                                </Stack>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all', mt: 0.5 }}>
                                    {upper ? results[a.id].toUpperCase() : results[a.id]}
                                </Typography>
                            </Paper>
                        ))}
                    </Stack>
                )}
            </Box>
        </Box>
    );
}
