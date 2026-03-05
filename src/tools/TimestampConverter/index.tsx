import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import Paper from '@mui/material/Paper';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useToast } from '@/components/Toast/Toast';

export default function TimestampConverter() {
    const { t } = useTranslation();
    const [now, setNow] = useState(Math.floor(Date.now() / 1000));
    const [tsInput, setTsInput] = useState('');
    const [dateInput, setDateInput] = useState('');
    const [tsResult, setTsResult] = useState('');
    const [dateResult, setDateResult] = useState('');
    const [tz, setTz] = useState('system');
    const { toast } = useToast();

    // 实时时间戳 / Real-time timestamp
    useEffect(() => {
        const id = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
        return () => clearInterval(id);
    }, []);

    const copy = useCallback(async (v: string) => {
        try { await navigator.clipboard.writeText(v); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [toast]);

    const formatDate = useCallback((ts: number) => {
        const d = new Date(ts * 1000);
        if (tz === 'utc') return d.toISOString().replace('T', ' ').replace('Z', ' UTC');
        return d.toLocaleString('zh-CN', { hour12: false });
    }, [tz]);

    // 时间戳→日期 / Timestamp to date
    useEffect(() => {
        if (!tsInput) { setDateResult(''); return; }
        const n = Number(tsInput);
        if (isNaN(n)) { setDateResult(t('tools.timestamp.invalidTs')); return; }
        const ts = tsInput.length > 10 ? Math.floor(n / 1000) : n;
        setDateResult(formatDate(ts));
    }, [tsInput, formatDate]);

    // 日期→时间戳 / Date to timestamp
    useEffect(() => {
        if (!dateInput) { setTsResult(''); return; }
        const d = new Date(dateInput);
        if (isNaN(d.getTime())) { setTsResult(t('tools.timestamp.invalidDate')); return; }
        setTsResult(String(Math.floor(d.getTime() / 1000)));
    }, [dateInput]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AccessTimeIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.timestamp.name')}</Typography>
                        <Typography variant="caption">{t('tools.timestamp.description')}</Typography>
                    </Box>
                </Stack>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                    <Select value={tz} onChange={(e) => setTz(e.target.value)} aria-label={t('tools.timestamp.tzLabel')}>
                        <MenuItem value="system">{t('tools.timestamp.systemTz')}</MenuItem>
                        <MenuItem value="utc">UTC</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* 当前时间戳 */}
                <Paper variant="outlined" sx={{ p: 2.5 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <RefreshIcon sx={{ color: 'primary.main', fontSize: 20, animation: 'spin 2s linear infinite', '@keyframes spin': { '100%': { transform: 'rotate(360deg)' } } }} />
                        <Typography variant="caption" color="text.disabled">{t('tools.timestamp.currentTs')}</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="baseline" spacing={2} sx={{ mt: 1 }}>
                        <Typography variant="h4" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                            {now}
                        </Typography>
                        <Tooltip title={t('tools.timestamp.copyTs')}><IconButton size="small" onClick={() => copy(String(now))}><ContentCopyIcon sx={{ fontSize: 16 }} /></IconButton></Tooltip>
                        <Typography variant="body2" color="text.secondary">{formatDate(now)}</Typography>
                    </Stack>
                </Paper>

                {/* 双向转换 */}
                <Stack direction="row" spacing={3}>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>{t('tools.timestamp.tsToDate')}</Typography>
                        <TextField fullWidth size="small" placeholder={t('tools.timestamp.tsPlaceholder')} value={tsInput}
                            onChange={(e) => setTsInput(e.target.value)} slotProps={{ input: { sx: { fontFamily: 'monospace' } } }} />
                        {dateResult && (
                            <Paper variant="outlined" sx={{ p: 1.5, mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>{dateResult}</Typography>
                                <IconButton size="small" onClick={() => copy(dateResult)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton>
                            </Paper>
                        )}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>{t('tools.timestamp.dateToTs')}</Typography>
                        <TextField fullWidth size="small" type="datetime-local" value={dateInput}
                            onChange={(e) => setDateInput(e.target.value)} />
                        {tsResult && (
                            <Paper variant="outlined" sx={{ p: 1.5, mt: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>{tsResult}</Typography>
                                <IconButton size="small" onClick={() => copy(tsResult)}><ContentCopyIcon sx={{ fontSize: 14 }} /></IconButton>
                            </Paper>
                        )}
                    </Box>
                </Stack>
            </Box>
        </Box>
    );
}
