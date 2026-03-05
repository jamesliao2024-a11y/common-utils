import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import DescriptionIcon from '@mui/icons-material/Description';
import { useLocalStorage } from '@/hooks/useLocalStorage';

/** 简易 Markdown → HTML（无外部依赖） / Minimal Markdown to HTML */
function md2html(md: string): string {
    return md
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code style="background:#40444b;padding:2px 6px;border-radius:4px;font-size:0.9em">$1</code>')
        .replace(/^\- (.+)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
        .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
        .replace(/\n{2,}/g, '<br/><br/>')
        .replace(/\n/g, '<br/>');
}

export default function MarkdownPreview() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:markdown', '# Hello Markdown\n\n**粗体** 和 *斜体* 文本\n\n- 列表项 1\n- 列表项 2\n\n`代码片段`');

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <DescriptionIcon sx={{ color: '#fff' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.markdown.name')}</Typography>
                    <Typography variant="caption">{t('tools.markdown.description')}</Typography>
                </Box>
            </Stack>

            <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'divider' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled' }}>{t('tools.markdown.inputLabel')}</Typography>
                    <TextField multiline fullWidth value={input} onChange={(e) => setInput(e.target.value)}
                        slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: 13 } } }}
                        sx={{ flex: 1, '& .MuiInputBase-root': { height: '100%', alignItems: 'flex-start' } }} />
                </Box>
                <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
                    <Typography variant="caption" sx={{ mb: 1, color: 'text.disabled', display: 'block' }}>{t('tools.markdown.previewLabel')}</Typography>
                    <Box sx={{ '& h1': { fontSize: '1.8rem', mb: 1 }, '& h2': { fontSize: '1.4rem', mb: 1 }, '& h3': { fontSize: '1.1rem', mb: 1 }, '& ul': { pl: 3 }, '& code': { fontSize: '0.9em' }, lineHeight: 1.8 }}
                        dangerouslySetInnerHTML={{ __html: md2html(input) }} />
                </Box>
            </Box>
        </Box>
    );
}
