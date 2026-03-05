import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import DownloadIcon from '@mui/icons-material/Download';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/components/Toast/Toast';

/** QR Code 生成（使用 Canvas + 简单编码） / Generate via QR API fallback */
function generateQRDataUrl(text: string, size: number): string {
    // 使用 Google Charts API 作为简单方案 / Simple fallback using charts API
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&bgcolor=2f3136&color=dcddde`;
}

export default function QrcodeGenerator() {
    const { t } = useTranslation();
    const [input, setInput] = useLocalStorage('input:qrcode', 'https://github.com');
    const [size, setSize] = useState(256);
    const [qrUrl, setQrUrl] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        if (input.trim()) setQrUrl(generateQRDataUrl(input, size));
        else setQrUrl('');
    }, [input, size]);

    const download = useCallback(() => {
        const a = document.createElement('a');
        a.href = qrUrl; a.download = 'qrcode.png'; a.target = '_blank'; a.click();
    }, [qrUrl]);

    const copy = useCallback(async () => {
        try { await navigator.clipboard.writeText(input); toast(t('common.copiedText')); } catch { toast(t('common.copyFailed'), 'error'); }
    }, [input, toast]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" alignItems="center" sx={{ px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5 }}>
                    <QrCode2Icon sx={{ color: '#fff' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>{t('tools.qrcode.name')}</Typography>
                    <Typography variant="caption">{t('tools.qrcode.description')}</Typography>
                </Box>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField fullWidth label={t('tools.qrcode.contentLabel')} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('tools.qrcode.contentPlaceholder')} />

                <Stack direction="row" alignItems="center" spacing={2}>
                    <Typography variant="body2">尺寸：{size}px</Typography>
                    <Slider value={size} onChange={(_, v) => setSize(v as number)} min={128} max={512} step={64} sx={{ maxWidth: 300 }} />
                </Stack>

                {qrUrl && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                        <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: 2, display: 'inline-block' }}>
                            <img src={qrUrl} alt="QR Code" width={size} height={size} style={{ display: 'block' }} />
                        </Box>
                    </Box>
                )}

                <Stack direction="row" spacing={1} justifyContent="center">
                    <Button variant="contained" startIcon={<DownloadIcon />} onClick={download} disabled={!qrUrl}>{t('common.downloadPng')}</Button>
                    <Button variant="outlined" startIcon={<ContentCopyIcon />} onClick={copy}>{t('common.copyText')}</Button>
                </Stack>
            </Box>
        </Box>
    );
}
