import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PaletteIcon from '@mui/icons-material/Palette';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

function hexToRgb(hex: string) {
    const m = hex.replace('#', '').match(/.{2}/g);
    if (!m || m.length < 3) return null;
    return { r: parseInt(m[0], 16), g: parseInt(m[1], 16), b: parseInt(m[2], 16) };
}

function rgbToHsl(r: number, g: number, b: number) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorConverter() {
    const { t } = useTranslation();
    const [hexInput, setHexInput] = useLocalStorage('input:color-hex', '#5865F2');
    const [rgb, setRgb] = useState('');
    const [hsl, setHsl] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        const c = hexToRgb(hexInput);
        if (!c) { setRgb(t('tools.color.invalid')); setHsl(t('tools.color.invalid')); return; }
        setRgb(`rgb(${c.r}, ${c.g}, ${c.b})`);
        const h = rgbToHsl(c.r, c.g, c.b);
        setHsl(`hsl(${h.h}, ${h.s}%, ${h.l}%)`);
    }, [hexInput]);

    const copy = useCallback(async (v: string) => {
        try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <PaletteIcon sx={{ color: '#fff' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.color.name')}</Typography>
                    <Typography variant="caption">{t('tools.color.description')}</Typography>
                </Box>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* 颜色预览 */}
                <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <Box sx={{ width: 120, height: 120, borderRadius: 3, bgcolor: hexInput, border: '2px solid', borderColor: 'divider' }} />
                    <Box sx={{ flex: 1 }}>
                        <input type="color" value={hexInput.length === 7 ? hexInput : '#000000'}
                            onChange={(e) => setHexInput(e.target.value)}
                            style={{ width: 48, height: 48, border: 'none', padding: 0, cursor: 'pointer', background: 'transparent' }} />
                    </Box>
                </Box>

                <TextField fullWidth label="HEX" value={hexInput} onChange={(e) => setHexInput(e.target.value)}
                    slotProps={{ input: { sx: { fontFamily: 'monospace' } } }} />

                {[{ label: 'RGB', val: rgb }, { label: 'HSL', val: hsl }].map(({ label, val }) => (
                    <Paper key={label} variant="outlined" sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                            <Typography variant="caption" color="text.disabled">{label}</Typography>
                            <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>{val}</Typography>
                        </Box>
                        <Tooltip title={t('common.copy')}><IconButton size="small" onClick={() => copy(val)}><ContentCopyIcon sx={{ fontSize: 16 }} /></IconButton></Tooltip>
                    </Paper>
                ))}
            </Box>
        </Box>
    );
}
