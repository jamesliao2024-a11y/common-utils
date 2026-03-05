import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Skeleton from '@mui/material/Skeleton';
import SearchIcon from '@mui/icons-material/Search';
import { useToolStore } from '@/stores/toolStore';
import { useSearchStore } from '@/stores/searchStore';
import { findToolById } from '@/registry/toolRegistry';

export default function Workspace() {
    const { t } = useTranslation();
    const { activeTool } = useToolStore();
    const { open: openSearch } = useSearchStore();
    const tool = activeTool ? findToolById(activeTool) : null;

    return (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* 顶部搜索栏 / Top search bar */}
            <Box sx={{ px: 2, py: 1, borderBottom: 1, borderColor: 'divider' }}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder={t('sidebar.searchPlaceholder')}
                    onClick={() => openSearch()}
                    slotProps={{
                        input: {
                            readOnly: true,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ fontSize: 20, color: 'text.disabled' }} />
                                </InputAdornment>
                            ),
                            sx: {
                                bgcolor: 'background.default', borderRadius: 1, cursor: 'pointer',
                                '& fieldset': { border: 'none' },
                            },
                        },
                    }}
                />
            </Box>

            {/* 工具面板 / Tool panel */}
            <Box sx={{ flex: 1, overflow: 'auto' }}>
                <Suspense fallback={<WorkspaceSkeleton />}>
                    {tool?.component ? <tool.component /> : (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'text.disabled' }}>
                            {t('common.selectTool')}
                        </Box>
                    )}
                </Suspense>
            </Box>
        </Box>
    );
}

function WorkspaceSkeleton() {
    return (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Skeleton variant="rounded" height={48} />
            <Skeleton variant="rounded" height={300} />
            <Skeleton variant="rounded" height={48} />
        </Box>
    );
}
