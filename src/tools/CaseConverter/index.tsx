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
import TextRotationNoneIcon from '@mui/icons-material/TextRotationNone';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

const CASES = [
    { id: 'camel', label: 'camelCase', fn: (s: string) => words(s).map((w, i) => i === 0 ? w.toLowerCase() : cap(w)).join('') },
    { id: 'pascal', label: 'PascalCase', fn: (s: string) => words(s).map(cap).join('') },
    { id: 'snake', label: 'snake_case', fn: (s: string) => words(s).map((w) => w.toLowerCase()).join('_') },
    { id: 'kebab', label: 'kebab-case', fn: (s: string) => words(s).map((w) => w.toLowerCase()).join('-') },
    { id: 'upper', label: 'UPPER_CASE', fn: (s: string) => words(s).map((w) => w.toUpperCase()).join('_') },
    { id: 'dot', label: 'dot.case', fn: (s: string) => words(s).map((w) => w.toLowerCase()).join('.') },
];

function words(s: string): string[] {
    return s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_\-.\s]+/g, ' ').trim().split(/\s+/).filter(Boolean);
}
function cap(w: string): string { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }

export default function CaseConverter() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:case', '');
    const [results, setResults] = useState<Record<string, string>>({});
    const { toast } = useToast();

    useEffect(() => {
        if (!input.trim()) { setResults({}); return; }
        const r: Record<string, string> = {};
        CASES.forEach((c) => { r[c.id] = c.fn(input); });
        setResults(r);
    }, [input]);

    const copy = async (v: string) => { try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); } };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <TextRotationNoneIcon sx={{ color: '#fff' }} />
                </Box>
                <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.case.name')}</Typography><Typography variant="caption">{t('tools.case.description')}</Typography></Box>
            </Stack>
            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField fullWidth label={t('tools.case.inputLabel')} value={input} onChange={(e) => setInput(e.target.value)}
                    placeholder={t('tools.case.inputPlaceholder')} slotProps={{ input: { sx: { fontFamily: 'monospace' } } }} />
                <Stack spacing={1}>
                    {CASES.map((c) => (
                        <Paper key={c.id} variant="outlined" sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="caption" color="text.disabled">{c.label}</Typography>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>{results[c.id] ?? '—'}</Typography>
                            </Box>
                            <Tooltip title={t('common.copy')}><IconButton size="small" onClick={() => copy(results[c.id] ?? '')} disabled={!results[c.id]}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton></Tooltip>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
