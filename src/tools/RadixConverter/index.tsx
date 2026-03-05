import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CalculateIcon from '@mui/icons-material/Calculate';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

const BASES = [
    { labelKey: 'tools.radix.binary', radix: 2 },
    { labelKey: 'tools.radix.octal', radix: 8 },
    { labelKey: 'tools.radix.decimal', radix: 10 },
    { labelKey: 'tools.radix.hex', radix: 16 },
];

export default function RadixConverter() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:radix', '');
    const [fromBase, setFromBase] = useState(10);
    const [results, setResults] = useState<Record<number, string>>({});
    const { toast } = useToast();

    useEffect(() => {
        if (!input.trim()) { setResults({}); return; }
        try {
            const n = parseInt(input, fromBase);
            if (isNaN(n)) { setResults({}); return; }
            const r: Record<number, string> = {};
            BASES.forEach((b) => { r[b.radix] = n.toString(b.radix).toUpperCase(); });
            setResults(r);
        } catch { setResults({}); }
    }, [input, fromBase]);

    const copy = async (v: string) => { try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); } };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <CalculateIcon sx={{ color: '#fff' }} />
                </Box>
                <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.radix.name')}</Typography><Typography variant="caption">{t('tools.radix.description')}</Typography></Box>
            </Stack>
            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField fullWidth label={t('tools.radix.inputLabel')} value={input} onChange={(e) => setInput(e.target.value)} slotProps={{ input: { sx: { fontFamily: 'monospace' } } }} />
                    <TextField select label={t('tools.radix.baseLabel')} value={fromBase} onChange={(e) => setFromBase(Number(e.target.value))} sx={{ minWidth: 120 }}
                        slotProps={{ select: { native: true } }}>
                        {BASES.map((b) => <option key={b.radix} value={b.radix}>{t(b.labelKey)}</option>)}
                    </TextField>
                </Stack>
                <Stack spacing={1}>
                    {BASES.map((b) => (
                        <Paper key={b.radix} variant="outlined" sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="caption" color="text.disabled">{t(b.labelKey)}</Typography>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{results[b.radix] ?? '—'}</Typography>
                            </Box>
                            <Tooltip title={t('common.copy')}><IconButton size="small" onClick={() => copy(results[b.radix] ?? '')} disabled={!results[b.radix]}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
