import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Slider from '@mui/material/Slider';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useToast } from '@/components/Toast/Toast';

/**
 * UUID v4 生成 / Generate UUID v4
 * Time: O(1) Space: O(1)
 */
function generateUUIDv4(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
}

/**
 * ULID 生成（简化版） / Generate ULID (simplified)
 * Time: O(1) Space: O(1)
 */
function generateULID(): string {
    const CHARS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
    const ts = Date.now();
    let encoded = '';
    let t = ts;
    for (let i = 0; i < 10; i++) { encoded = CHARS[t % 32] + encoded; t = Math.floor(t / 32); }
    for (let i = 0; i < 16; i++) { encoded += CHARS[Math.floor(Math.random() * 32)]; }
    return encoded;
}

export default function UuidGenerator() {
    const { t } = useTranslation();
    const [mode, setMode] = useState<'uuid' | 'ulid'>('uuid');
    const [count, setCount] = useState(5);
    const [results, setResults] = useState<string[]>([]);
    const { toast } = useToast();

    const generate = useCallback(() => {
        const fn = mode === 'uuid' ? generateUUIDv4 : generateULID;
        setResults(Array.from({ length: count }, fn));
    }, [mode, count]);

    const copyAll = useCallback(async () => {
        try { await navigator.clipboard.writeText(results.join('\n')); toast(t('common.copiedAll')); }
        catch { toast(t('common.copyFailed'), 'error'); }
    }, [results, toast]);

    const copySingle = useCallback(async (v: string) => {
        try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <FingerprintIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.uuid.name')}</Typography>
                        <Typography variant="caption">{t('tools.uuid.descLong')}</Typography>
                    </Box>
                </Stack>
                <ToggleButtonGroup size="small" value={mode} exclusive onChange={(_, v) => v && setMode(v)}>
                    <ToggleButton value="uuid">UUID v4</ToggleButton>
                    <ToggleButton value="ulid">ULID</ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Stack direction="row" alignItems="center" spacing={3}>
                    <Typography variant="body2" sx={{ minWidth: 60 }}>数量：{count}</Typography>
                    <Slider value={count} onChange={(_, v) => setCount(v as number)} min={1} max={50} step={1} sx={{ flex: 1, maxWidth: 300 }} />
                    <Button variant="contained" startIcon={<RefreshIcon />} onClick={generate}>{t('common.generate')}</Button>
                    <Button variant="outlined" startIcon={<ContentCopyIcon />} onClick={copyAll} disabled={results.length === 0}>{t('common.copyAll')}</Button>
                </Stack>

                <Stack spacing={0.75}>
                    {results.map((r, i) => (
                        <Paper key={i} variant="outlined" sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>{r}</Typography>
                            <Tooltip title={t('common.copy')}><IconButton size="small" onClick={() => copySingle(r)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
