import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import TranslateIcon from '@mui/icons-material/Translate';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

function unicodeEncode(str: string): string {
    return Array.from(str).map((c) => {
        const code = c.codePointAt(0)!;
        return code > 127 ? `\\u${code.toString(16).padStart(4, '0')}` : c;
    }).join('');
}

function unicodeDecode(str: string): string {
    return str.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

export default function UnicodeCodec() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:unicode', '');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const { toast } = useToast();

    useEffect(() => {
        if (!input) { setOutput(''); return; }
        const timer = setTimeout(() => {
            try { setOutput(mode === 'encode' ? unicodeEncode(input) : unicodeDecode(input)); }
            catch { setOutput(t('common.conversionFailed')); }
        }, 200);
        return () => clearTimeout(timer);
    }, [input, mode]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TranslateIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.unicode.name')}</Typography>
                        <Typography variant="caption">{t('tools.unicode.description')}</Typography>
                    </Box>
                </Stack>
                <ToggleButtonGroup size="small" value={mode} exclusive onChange={(_, v) => v && setMode(v)}>
                    <ToggleButton value="encode">{t('common.encode')}</ToggleButton>
                    <ToggleButton value="decode">{t('common.decode')}</ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('common.input')}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === 'encode' ? '输入中文文本...' : '输入 \\uXXXX 序列...'}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', px: 0.5 }}>
                    <Tooltip title={t('common.swap')}><IconButton onClick={() => setInput(output)}><SwapHorizIcon /></IconButton></Tooltip>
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
