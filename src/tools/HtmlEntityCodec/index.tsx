import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CodeIcon from '@mui/icons-material/Code';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const REVERSE = Object.fromEntries(Object.entries(ENTITIES).map(([k, v]) => [v, k]));

function htmlEncode(s: string): string { return s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c); }
function htmlDecode(s: string): string { return s.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, (m) => REVERSE[m] ?? m); }

export default function HtmlEntityCodec() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:html-entity', '');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const { toast } = useToast();

    useEffect(() => {
        if (!input) { setOutput(''); return; }
        const t = setTimeout(() => { setOutput(mode === 'encode' ? htmlEncode(input) : htmlDecode(input)); }, 150);
        return () => clearTimeout(t);
    }, [input, mode]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CodeIcon sx={{ color: '#fff' }} /></Box>
                    <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.html-entity.name')}</Typography><Typography variant="caption">{t('tools.html-entity.description')}</Typography></Box>
                </Stack>
                <ToggleButtonGroup size="small" value={mode} exclusive onChange={(_, v) => v && setMode(v)}><ToggleButton value="encode">{t('common.encode')}</ToggleButton><ToggleButton value="decode">{t('common.decode')}</ToggleButton></ToggleButtonGroup>
            </Stack>
            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.input')}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('tools.html-entity.inputPlaceholder')}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }} sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.output')}</Typography>
                    <TextField multiline fullWidth value={output} slotProps={{ input: { readOnly: true, sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
            </Box>
            <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Button size="small" variant="outlined" onClick={() => { setInput(''); setOutput(''); }}>{t('common.clear')}</Button>
                <Button size="small" variant="contained" startIcon={<ContentCopyIcon />} onClick={async () => { try { await navigator.clipboard.writeText(output); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); } }} disabled={!output}>{t('common.copy')}</Button>
            </Stack>
        </Box>
    );
}
