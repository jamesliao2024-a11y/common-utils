import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import CompareIcon from '@mui/icons-material/Compare';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface DiffLine { type: 'same' | 'add' | 'remove'; text: string; }

/** 简单逐行 Diff / Simple line-by-line diff — Time: O(N) Space: O(N) */
function simpleDiff(a: string, b: string): DiffLine[] {
    const linesA = a.split('\n'), linesB = b.split('\n');
    const result: DiffLine[] = [];
    const max = Math.max(linesA.length, linesB.length);
    for (let i = 0; i < max; i++) {
        const la = linesA[i], lb = linesB[i];
        if (la === lb) { result.push({ type: 'same', text: la ?? '' }); }
        else {
            if (la !== undefined) result.push({ type: 'remove', text: la });
            if (lb !== undefined) result.push({ type: 'add', text: lb });
        }
    }
    return result;
}

const COLORS = { same: 'transparent', add: 'rgba(67,181,129,0.15)', remove: 'rgba(240,71,71,0.15)' };
const PREFIXES = { same: '  ', add: '+ ', remove: '- ' };

export default function TextDiff() {
    const { t } = useTranslation();
    const [left, setLeft] = useLocalStorage('input:diff-left', '');
    const [right, setRight] = useLocalStorage('input:diff-right', '');
    const [diff, setDiff] = useState<DiffLine[]>([]);

    const compare = useCallback(() => { setDiff(simpleDiff(left, right)); }, [left, right]);

    const stats = { add: diff.filter((d) => d.type === 'add').length, remove: diff.filter((d) => d.type === 'remove').length };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CompareIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.diff.name')}</Typography><Typography variant="caption">{t('tools.diff.description')}</Typography></Box>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                    {diff.length > 0 && (<><Chip label={`+${stats.add}`} size="small" color="success" variant="outlined" /><Chip label={`-${stats.remove}`} size="small" color="error" variant="outlined" /></>)}
                    <Button variant="contained" size="small" onClick={compare}>{t('common.compare')}</Button>
                </Stack>
            </Stack>

            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.originalText')}</Typography>
                    <TextField multiline fullWidth value={left} onChange={(e) => setLeft(e.target.value)} placeholder={t('tools.diff.originalPlaceholder')}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('tools.diff.modifiedText')}</Typography>
                    <TextField multiline fullWidth value={right} onChange={(e) => setRight(e.target.value)} placeholder={t('tools.diff.modifiedPlaceholder')}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
            </Box>

            {diff.length > 0 && (
                <Paper variant="outlined" sx={{ mx: 2, mb: 2, maxHeight: 250, overflow: 'auto', fontFamily: 'monospace', fontSize: 13, lineHeight: 1.7 }}>
                    {diff.map((d, i) => (
                        <Box key={i} sx={{ px: 2, bgcolor: COLORS[d.type], color: d.type === 'add' ? 'success.main' : d.type === 'remove' ? 'error.main' : 'text.primary' }}>
                            {PREFIXES[d.type]}{d.text}
                        </Box>
                    ))}
                </Paper>
            )}
        </Box>
    );
}
