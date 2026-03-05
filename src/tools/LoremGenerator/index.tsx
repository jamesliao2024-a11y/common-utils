import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Paper from '@mui/material/Paper';
import NotesIcon from '@mui/icons-material/Notes';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useToast } from '@/components/Toast/Toast';

const LOREM_WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');

function generateSentence(wordCount: number): string {
    const words: string[] = [];
    for (let i = 0; i < wordCount; i++) words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    return words.join(' ') + '.';
}

function generateParagraph(sentences: number): string {
    return Array.from({ length: sentences }, () => generateSentence(8 + Math.floor(Math.random() * 8))).join(' ');
}

export default function LoremGenerator() {
    const { t } = useTranslation();
    const [count, setCount] = useState(3);
    const [unit, setUnit] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
    const [output, setOutput] = useState('');
    const { toast } = useToast();

    const generate = useCallback(() => {
        if (unit === 'paragraphs') {
            setOutput(Array.from({ length: count }, () => generateParagraph(4 + Math.floor(Math.random() * 3))).join('\n\n'));
        } else if (unit === 'sentences') {
            setOutput(Array.from({ length: count }, () => generateSentence(8 + Math.floor(Math.random() * 8))).join(' '));
        } else {
            const words: string[] = [];
            for (let i = 0; i < count; i++) words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
            setOutput(words.join(' '));
        }
    }, [count, unit]);

    const copy = useCallback(async () => {
        try { await navigator.clipboard.writeText(output); toast(t('common.copied')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [output, toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <NotesIcon sx={{ color: '#fff' }} />
                </Box>
                <Box><Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.lorem.name')}</Typography><Typography variant="caption">{t('tools.lorem.description')}</Typography></Box>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Stack direction="row" spacing={3} alignItems="center">
                    <Typography variant="body2" sx={{ minWidth: 70 }}>数量：{count}</Typography>
                    <Slider value={count} onChange={(_, v) => setCount(v as number)} min={1} max={20} step={1} sx={{ flex: 1, maxWidth: 300 }} />
                    <ToggleButtonGroup size="small" value={unit} exclusive onChange={(_, v) => v && setUnit(v)}>
                        <ToggleButton value="paragraphs">{t('tools.lorem.paragraphs')}</ToggleButton>
                        <ToggleButton value="sentences">{t('tools.lorem.sentences')}</ToggleButton>
                        <ToggleButton value="words">{t('tools.lorem.words')}</ToggleButton>
                    </ToggleButtonGroup>
                </Stack>

                <Stack direction="row" spacing={1}>
                    <Button variant="contained" onClick={generate}>{t('common.generate')}</Button>
                    <Button variant="outlined" startIcon={<ContentCopyIcon />} onClick={copy} disabled={!output}>{t('common.copy')}</Button>
                </Stack>

                {output && (
                    <Paper variant="outlined" sx={{ p: 2, maxHeight: 400, overflow: 'auto', lineHeight: 1.8 }}>
                        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>{output}</Typography>
                    </Paper>
                )}
            </Box>
        </Box>
    );
}
