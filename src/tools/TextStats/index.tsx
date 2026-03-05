import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function TextStats() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:text-stats', '');
    const [stats, setStats] = useState({ chars: 0, charsNoSpace: 0, words: 0, lines: 0, bytes: 0, sentences: 0 });

    useEffect(() => {
        const s = input;
        setStats({
            chars: s.length,
            charsNoSpace: s.replace(/\s/g, '').length,
            words: s.trim() ? s.trim().split(/\s+/).length : 0,
            lines: s ? s.split('\n').length : 0,
            bytes: new Blob([s]).size,
            sentences: s.trim() ? (s.match(/[。！？.!?]+/g) ?? []).length || (s.trim() ? 1 : 0) : 0,
        });
    }, [input]);

    const items = [
        { label: t('tools.text-stats.chars'), val: stats.chars },
        { label: t('tools.text-stats.charsNoSpace'), val: stats.charsNoSpace },
        { label: t('tools.text-stats.words'), val: stats.words },
        { label: t('tools.text-stats.lines'), val: stats.lines },
        { label: t('tools.text-stats.sentences'), val: stats.sentences },
        { label: t('tools.text-stats.bytes'), val: stats.bytes },
    ];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <AnalyticsIcon sx={{ color: '#fff' }} />
                </Box>
                <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.text-stats.name')}</Typography><Typography variant="caption">{t('tools.text-stats.description')}</Typography></Box>
            </Stack>
            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
                    {items.map((i) => (
                        <Paper key={i.label} variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>{i.val.toLocaleString()}</Typography>
                            <Typography variant="caption" color="text.disabled">{i.label}</Typography>
                        </Paper>
                    ))}
                </Box>
                <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                    placeholder={t('tools.text-stats.placeholder')} rows={12}
                    slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }} />
            </Box>
        </Box>
    );
}
