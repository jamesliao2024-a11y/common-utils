import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import SortByAlphaIcon from '@mui/icons-material/SortByAlpha';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

export default function TextSort() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:text-sort', '');
    const [output, setOutput] = useState('');
    const { toast } = useToast();

    const process = useCallback((mode: 'asc' | 'desc' | 'dedupe' | 'shuffle' | 'reverse') => {
        const lines = input.split('\n').filter((l) => l.trim());
        let result: string[];
        switch (mode) {
            case 'asc': result = [...lines].sort((a, b) => a.localeCompare(b, 'zh-CN')); break;
            case 'desc': result = [...lines].sort((a, b) => b.localeCompare(a, 'zh-CN')); break;
            case 'dedupe': result = [...new Set(lines)]; break;
            case 'shuffle': result = [...lines].sort(() => Math.random() - 0.5); break;
            case 'reverse': result = [...lines].reverse(); break;
            default: result = lines;
        }
        setOutput(result.join('\n'));
    }, [input]);

    const copy = useCallback(async () => {
        try { await navigator.clipboard.writeText(output); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [output, toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <SortByAlphaIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.text-sort.name')}</Typography><Typography variant="caption">{t('tools.text-sort.description')}</Typography></Box>
                </Stack>
                <ButtonGroup size="small">
                    <Button onClick={() => process('asc')}>{t('tools.text-sort.asc')}</Button>
                    <Button onClick={() => process('desc')}>{t('tools.text-sort.desc')}</Button>
                    <Button onClick={() => process('dedupe')}>{t('tools.text-sort.dedupe')}</Button>
                    <Button onClick={() => process('shuffle')}>{t('tools.text-sort.shuffle')}</Button>
                    <Button onClick={() => process('reverse')}>{t('tools.text-sort.reverse')}</Button>
                </ButtonGroup>
            </Stack>
            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('tools.text-sort.inputLabel')}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('tools.text-sort.inputPlaceholder')}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>输出（{output.split('\n').filter(Boolean).length} 行）</Typography>
                    <TextField multiline fullWidth value={output} slotProps={{ input: { readOnly: true, sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
            </Box>
            <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Button size="small" variant="outlined" onClick={() => { setInput(''); setOutput(''); }}>{t('common.clear')}</Button>
                <Button size="small" variant="contained" startIcon={<ContentCopyIcon />} onClick={copy} disabled={!output}>{t('common.copy')}</Button>
            </Stack>
        </Box>
    );
}
