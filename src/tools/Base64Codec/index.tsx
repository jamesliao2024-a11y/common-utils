import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import EnhancedEncryptionIcon from '@mui/icons-material/EnhancedEncryption';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

export default function Base64Codec() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:base64', '');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const { toast } = useToast();

    useEffect(() => {
        if (!input) { setOutput(''); return; }
        const timer = setTimeout(() => {
            try {
                setOutput(mode === 'encode' ? btoa(unescape(encodeURIComponent(input))) : decodeURIComponent(escape(atob(input))));
            } catch { setOutput(t('common.conversionFailed')); }
        }, 200);
        return () => clearTimeout(timer);
    }, [input, mode]);

    const handleSwap = useCallback(() => { setInput(output); }, [output, setInput]);
    const handleCopy = useCallback(async () => {
        try { await navigator.clipboard.writeText(output); toast(t('common.copied')); }
        catch { toast(t('common.copyFailed'), 'error'); }
    }, [output, toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <EnhancedEncryptionIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.base64.name')}</Typography>
                        <Typography variant="caption">{t('tools.base64.description')}</Typography>
                    </Box>
                </Stack>
                <ToggleButtonGroup size="small" value={mode} exclusive onChange={(_, v) => v && setMode(v)}>
                    <ToggleButton value="encode">{t('common.encode')}</ToggleButton>
                    <ToggleButton value="decode">{t('common.decode')}</ToggleButton>
                </ToggleButtonGroup>
            </Stack>

            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('tools.base64.inputLabel', { count: input.length })}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                        placeholder={t('tools.base64.inputPlaceholder')} slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', px: 0.5 }}>
                    <Tooltip title={t('common.swap')}><IconButton onClick={handleSwap}><SwapHorizIcon /></IconButton></Tooltip>
                </Box>

                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('tools.base64.outputLabel')}</Typography>
                    <TextField multiline fullWidth value={output} slotProps={{ input: { readOnly: true, sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        placeholder={t('common.outputWillShow')}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
            </Box>

            <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Button size="small" variant="outlined" onClick={() => { setInput(''); setOutput(''); }}>{t('common.clear')}</Button>
                <Button size="small" variant="contained" startIcon={<ContentCopyIcon />} onClick={handleCopy} disabled={!output}>{t('common.copyResult')}</Button>
            </Stack>
        </Box>
    );
}
