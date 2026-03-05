import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const COLORS = ['#5865F2', '#43B581', '#FAA61A', '#F04747', '#C678DD', '#D19A66'];

interface MatchInfo { index: number; match: string; start: number; groups: string[]; }

export default function RegexTester() {
    const { t } = useTranslation();
    const [pattern, setPattern] = useLocalStorage('input:regex-pattern', '');
    const [flags, setFlags] = useState(['g']);
    const [testText, setTestText] = useLocalStorage('input:regex-text', '');
    const [matches, setMatches] = useState<MatchInfo[]>([]);
    const [error, setError] = useState<string | null>(null);
    const flagStr = flags.join('');

    useEffect(() => {
        if (!pattern || !testText) { setMatches([]); setError(null); return; }
        const timer = setTimeout(() => {
            try {
                const re = new RegExp(pattern, flagStr);
                const found: MatchInfo[] = [];
                let m: RegExpExecArray | null;
                let count = 0;
                while ((m = re.exec(testText)) !== null && count < 100) {
                    found.push({ index: count, match: m[0], start: m.index, groups: m.slice(1) });
                    count++;
                    if (!re.global) break;
                    if (m[0].length === 0) re.lastIndex++;
                }
                setMatches(found); setError(null);
            } catch (e) { setError(e instanceof Error ? e.message : t('tools.regex.invalidRegex')); setMatches([]); }
        }, 200);
        return () => clearTimeout(timer);
    }, [pattern, flagStr, testText]);

    const highlighted = useMemo(() => {
        if (!testText || matches.length === 0) return testText;
        const parts: React.ReactNode[] = [];
        let last = 0;
        matches.forEach((m, i) => {
            if (m.start > last) parts.push(<span key={`t-${i}`}>{testText.slice(last, m.start)}</span>);
            parts.push(
                <Box component="mark" key={`m-${i}`} sx={{
                    bgcolor: COLORS[i % COLORS.length] + '40', borderBottom: `2px solid ${COLORS[i % COLORS.length]}`,
                    color: 'inherit', borderRadius: '2px', px: '1px',
                }}>{m.match}</Box>
            );
            last = m.start + m.match.length;
        });
        if (last < testText.length) parts.push(<span key="tail">{testText.slice(last)}</span>);
        return parts;
    }, [testText, matches]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <ManageSearchIcon sx={{ color: '#fff' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.regex.name')}</Typography>
                    <Typography variant="caption">{t('tools.regex.description')}</Typography>
                </Box>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* 正则输入行 */}
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <TextField fullWidth size="small" value={pattern} onChange={(e) => setPattern(e.target.value)}
                        placeholder={t('tools.regex.patternPlaceholder')}
                        slotProps={{ input: { sx: { fontFamily: 'monospace' }, startAdornment: <Typography sx={{ pr: 0.5, color: 'text.disabled', fontFamily: 'monospace' }}>/</Typography>, endAdornment: <Typography sx={{ pl: 0.5, color: 'text.disabled', fontFamily: 'monospace' }}>/{flagStr}</Typography> } }}
                    />
                    <ToggleButtonGroup size="small" value={flags} onChange={(_, v) => setFlags(v)}>
                        {['g', 'i', 'm'].map((f) => (
                            <ToggleButton key={f} value={f} sx={{ fontFamily: 'monospace', fontWeight: 700, width: 36 }}>{f}</ToggleButton>
                        ))}
                    </ToggleButtonGroup>
                </Stack>
                {error && <Typography variant="body2" color="error">{error}</Typography>}

                {/* 测试文本区 + 高亮 */}
                <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>{t('tools.regex.testText')}</Typography>
                    <Box sx={{ position: 'relative' }}>
                        <Box sx={{
                            position: 'absolute', inset: 0, p: 2, fontSize: 13, fontFamily: 'monospace',
                            lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                            pointerEvents: 'none', overflow: 'auto', color: 'text.primary',
                        }}>{highlighted}</Box>
                        <TextField multiline fullWidth rows={6} value={testText} onChange={(e) => setTestText(e.target.value)}
                            placeholder={t('tools.regex.testPlaceholder')}
                            sx={{ '& textarea': { color: 'transparent', caretColor: 'text.primary', fontFamily: 'monospace', fontSize: 13, lineHeight: 1.7 } }} />
                    </Box>
                </Box>

                {/* 匹配详情 */}
                {matches.length > 0 && (
                    <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>匹配结果 ({matches.length} 个)</Typography>
                        <Stack spacing={0.75} sx={{ maxHeight: 200, overflow: 'auto' }}>
                            {matches.map((m) => (
                                <Paper key={m.index} variant="outlined" sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Chip label={`#${m.index + 1}`} size="small" variant="outlined" sx={{ fontFamily: 'monospace' }} />
                                    <Typography variant="body2" sx={{ fontFamily: 'monospace', flex: 1, borderLeft: `3px solid ${COLORS[m.index % COLORS.length]}`, pl: 1 }}>
                                        {m.match}
                                    </Typography>
                                    <Typography variant="caption" color="text.disabled">pos: {m.start}</Typography>
                                    {m.groups.length > 0 && <Chip label={`组: ${m.groups.join(', ')}`} size="small" color="primary" variant="outlined" />}
                                </Paper>
                            ))}
                        </Stack>
                    </Box>
                )}
            </Box>
        </Box>
    );
}
