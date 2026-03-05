import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import PasswordIcon from '@mui/icons-material/Password';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useToast } from '@/components/Toast/Toast';

const CHARSETS = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

function generatePassword(length: number, opts: Record<string, boolean>): string {
    let chars = '';
    if (opts.lower) chars += CHARSETS.lower;
    if (opts.upper) chars += CHARSETS.upper;
    if (opts.digits) chars += CHARSETS.digits;
    if (opts.symbols) chars += CHARSETS.symbols;
    if (!chars) chars = CHARSETS.lower + CHARSETS.digits;
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    return Array.from(arr, (v) => chars[v % chars.length]).join('');
}

export default function PasswordGenerator() {
    const { t } = useTranslation();
    const [length, setLength] = useState(16);
    const [opts, setOpts] = useState({ lower: true, upper: true, digits: true, symbols: true });
    const [passwords, setPasswords] = useState<string[]>([]);
    const { toast } = useToast();

    const generate = useCallback(() => {
        setPasswords(Array.from({ length: 5 }, () => generatePassword(length, opts)));
    }, [length, opts]);

    const copy = useCallback(async (v: string) => {
        try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [toast]);

    const toggle = (key: string) => setOpts((o) => ({ ...o, [key]: !o[key as keyof typeof o] }));

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <PasswordIcon sx={{ color: '#fff' }} />
                </Box>
                <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.password.name')}</Typography><Typography variant="caption">{t('tools.password.description')}</Typography></Box>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Stack direction="row" alignItems="center" spacing={3}>
                    <Typography variant="body2" sx={{ minWidth: 80 }}>长度：{length}</Typography>
                    <Slider value={length} onChange={(_, v) => setLength(v as number)} min={4} max={128} step={1} sx={{ flex: 1, maxWidth: 400 }} />
                </Stack>
                <Stack direction="row" spacing={2}>
                    <FormControlLabel control={<Checkbox checked={opts.lower} onChange={() => toggle('lower')} size="small" />} label={t('tools.password.lower')} />
                    <FormControlLabel control={<Checkbox checked={opts.upper} onChange={() => toggle('upper')} size="small" />} label={t('tools.password.upper')} />
                    <FormControlLabel control={<Checkbox checked={opts.digits} onChange={() => toggle('digits')} size="small" />} label={t('tools.password.digits')} />
                    <FormControlLabel control={<Checkbox checked={opts.symbols} onChange={() => toggle('symbols')} size="small" />} label={t('tools.password.symbols')} />
                </Stack>
                <Button variant="contained" startIcon={<RefreshIcon />} onClick={generate} sx={{ alignSelf: 'flex-start' }}>{t('tools.password.generateN')}</Button>

                <Stack spacing={0.75}>
                    {passwords.map((p, i) => (
                        <Paper key={i} variant="outlined" sx={{ px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{p}</Typography>
                            <Tooltip title={t('common.copy')}><IconButton size="small" onClick={() => copy(p)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
