import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';
import DataObjectIcon from '@mui/icons-material/DataObject';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DownloadIcon from '@mui/icons-material/Download';
import CompressIcon from '@mui/icons-material/Compress';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import Editor from '@monaco-editor/react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';
import { monacoDiscordTheme } from '@/styles/monaco-theme';
import { monacoLightTheme } from '@/styles/monaco-light-theme';

export default function JsonFormatter() {
    const { t } = useTranslation();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const editorThemeName = isDark ? 'discord-dark' : 'discord-light';
    const [input, setInput] = useLocalStorage('input:json', '');
    const [output, setOutput] = useState('');
    const [indent, setIndent] = useState(2);
    const [status, setStatus] = useState<'valid' | 'invalid' | null>(null);
    const { toast } = useToast();

    const handleFormat = useCallback(() => {
        try {
            const parsed = JSON.parse(input);
            setOutput(JSON.stringify(parsed, null, indent));
            setStatus('valid');
        } catch {
            setStatus('invalid');
            toast(t('common.invalidJsonMsg'), 'error');
        }
    }, [input, indent, toast, t]);

    const handleMinify = useCallback(() => {
        try {
            setOutput(JSON.stringify(JSON.parse(input)));
            setStatus('valid');
        } catch {
            setStatus('invalid');
            toast(t('common.invalidJsonMsg'), 'error');
        }
    }, [input, toast, t]);

    const handleCopy = useCallback(async () => {
        try { await navigator.clipboard.writeText(output); toast(t('common.copiedToClipboard')); }
        catch { toast(t('common.copyFailed'), 'error'); }
    }, [output, toast, t]);

    const handleDownload = useCallback(() => {
        const blob = new Blob([output], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
        a.download = 'formatted.json'; a.click(); URL.revokeObjectURL(a.href);
    }, [output]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <DataObjectIcon sx={{ color: '#fff' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.json.name')}</Typography>
                        <Typography variant="caption">{t('tools.json.descLong')}</Typography>
                    </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="caption">{t('common.indent')}</Typography>
                    <ButtonGroup size="small">
                        {[2, 4].map((n) => (
                            <Button key={n} variant={indent === n ? 'contained' : 'outlined'} onClick={() => setIndent(n)}>
                                {n} {t('common.spaces')}
                            </Button>
                        ))}
                        <Button variant={indent === 0 ? 'contained' : 'outlined'} onClick={() => setIndent(0)}>Tab</Button>
                    </ButtonGroup>
                </Stack>
            </Stack>

            {/* 双面板编辑器 / Dual-panel editors */}
            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                {/* 输入面板 / Input panel */}
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ px: 2, py: 0.75, borderBottom: 1, borderColor: 'divider', color: 'text.disabled' }}>
                        {t('common.rawInput')}　　　{t('common.characters')}: {input.length}
                    </Typography>
                    <Box sx={{ flex: 1 }}>
                        <Editor height="100%" defaultLanguage="json" value={input}
                            onChange={(v) => setInput(v ?? '')}
                            beforeMount={(m) => {
                                m.editor.defineTheme('discord-dark', monacoDiscordTheme);
                                m.editor.defineTheme('discord-light', monacoLightTheme);
                            }}
                            theme={editorThemeName}
                            options={{ minimap: { enabled: false }, fontSize: 13, wordWrap: 'on', lineNumbers: 'on', scrollBeyondLastLine: false }}
                        />
                    </Box>
                </Box>

                {/* 输出面板 / Output panel */}
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 0.75, borderBottom: 1, borderColor: 'divider' }}>
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>{t('common.formattedOutput')}</Typography>
                        {status && (
                            <Chip label={status === 'valid' ? t('common.validJson') : t('common.invalidJson')} size="small" color={status === 'valid' ? 'success' : 'error'} variant="outlined" />
                        )}
                    </Stack>
                    <Box sx={{ flex: 1 }}>
                        <Editor height="100%" defaultLanguage="json" value={output}
                            theme={editorThemeName}
                            options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, wordWrap: 'on', lineNumbers: 'on', scrollBeyondLastLine: false }}
                        />
                    </Box>
                </Box>
            </Box>

            {/* 底部操作栏 / Bottom action bar */}
            <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Tooltip title={t('common.clear')}><IconButton size="small" onClick={() => { setInput(''); setOutput(''); setStatus(null); }}><DeleteOutlineIcon fontSize="small" /></IconButton></Tooltip>
                <Tooltip title={t('common.download')}><IconButton size="small" onClick={handleDownload} disabled={!output}><DownloadIcon fontSize="small" /></IconButton></Tooltip>
                <Tooltip title={t('common.copy')}><IconButton size="small" onClick={handleCopy} disabled={!output}><ContentCopyIcon fontSize="small" /></IconButton></Tooltip>
                <Button size="small" variant="outlined" startIcon={<CompressIcon />} onClick={handleMinify}>{t('common.compress')}</Button>
                <Button size="small" variant="contained" startIcon={<AutoFixHighIcon />} onClick={handleFormat}>{t('common.format')}</Button>
            </Stack>
        </Box>
    );
}
