import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import TableChartIcon from '@mui/icons-material/TableChart';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

export default function CsvJsonConverter() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:csv-json', '');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'csv2json' | 'json2csv'>('csv2json');
    const { toast } = useToast();

    const convert = useCallback(() => {
        try {
            if (mode === 'csv2json') {
                const lines = input.trim().split('\n').map((l) => l.split(',').map((s) => s.trim()));
                if (lines.length < 2) { setOutput(t('tools.csv-json.needTwoLines')); return; }
                const headers = lines[0];
                const data = lines.slice(1).map((row) => {
                    const obj: Record<string, string> = {};
                    headers.forEach((h, i) => { obj[h] = row[i] ?? ''; });
                    return obj;
                });
                setOutput(JSON.stringify(data, null, 2));
            } else {
                const data = JSON.parse(input);
                if (!Array.isArray(data) || data.length === 0) { setOutput(t('tools.csv-json.needJsonArray')); return; }
                const headers = Object.keys(data[0]);
                const rows = data.map((obj: Record<string, unknown>) => headers.map((h) => String(obj[h] ?? '')).join(','));
                setOutput([headers.join(','), ...rows].join('\n'));
            }
        } catch { setOutput(t('tools.csv-json.convertFailed')); }
    }, [input, mode]);

    const copy = useCallback(async () => {
        try { await navigator.clipboard.writeText(output); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [output, toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TableChartIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.csv-json.name')}</Typography>
                        <Typography variant="caption">{t('tools.csv-json.description')}</Typography>
                    </Box>
                </Stack>
                <ToggleButtonGroup size="small" value={mode} exclusive onChange={(_, v) => v && setMode(v)}>
                    <ToggleButton value="csv2json">CSV → JSON</ToggleButton>
                    <ToggleButton value="json2csv">JSON → CSV</ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.input')}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === 'csv2json' ? 'name,age,email\nAlice,30,a@b.com' : '[{"name":"Alice"}]'}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.output')}</Typography>
                    <TextField multiline fullWidth value={output} slotProps={{ input: { readOnly: true, sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
            </Box>

            <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Button size="small" variant="contained" onClick={convert}>{t('common.convert')}</Button>
                <Button size="small" variant="outlined" startIcon={<ContentCopyIcon />} onClick={copy} disabled={!output}>{t('common.copy')}</Button>
            </Stack>
        </Box>
    );
}
