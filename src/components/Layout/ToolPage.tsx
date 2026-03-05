import { Suspense, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BuildIcon from '@mui/icons-material/Build';
import HomeIcon from '@mui/icons-material/Home';
import { useToolStore } from '@/stores/toolStore';
import { findToolById, findCategoryById } from '@/registry/toolRegistry';

/**
 * 工具详情页面 / Tool detail page
 * 从 Dashboard 点击工具卡片后进入
 */
export default function ToolPage() {
    const { t } = useTranslation();
    const { category, toolId } = useParams<{ category: string; toolId: string }>();
    const { setActiveCategory, setActiveTool, addRecent } = useToolStore();
    const navigate = useNavigate();

    const tool = toolId ? findToolById(toolId) : null;
    const cat = category ? findCategoryById(category) : null;

    useEffect(() => {
        if (category) setActiveCategory(category);
        if (toolId) { setActiveTool(toolId); addRecent(toolId); }
    }, [category, toolId, setActiveCategory, setActiveTool, addRecent]);

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* 顶部导航 / Top navbar */}
            <AppBar
                position="sticky"
                elevation={0}
                sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}
            >
                <Toolbar>
                    <IconButton
                        onClick={() => navigate('/')}
                        sx={{ mr: 1 }}
                        aria-label={t('common.backHome')}
                    >
                        <ArrowBackIcon />
                    </IconButton>

                    <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1 }}>
                        <BuildIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                        <Breadcrumbs sx={{ '& .MuiBreadcrumbs-separator': { color: 'text.disabled' } }}>
                            <Link
                                underline="hover"
                                color="text.secondary"
                                sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0.5 }}
                                onClick={() => navigate('/')}
                            >
                                <HomeIcon sx={{ fontSize: 16 }} />
                                {t('common.home')}
                            </Link>
                            {cat && (
                                <Typography color="text.secondary" variant="body2">
                                    {t(`categories.${cat.id}`, cat.name)}
                                </Typography>
                            )}
                            {tool && (
                                <Typography color="text.primary" variant="body2" fontWeight={600}>
                                    {t(`tools.${tool.id}.name`, tool.name)}
                                </Typography>
                            )}
                        </Breadcrumbs>
                    </Stack>
                </Toolbar>
            </AppBar>

            {/* 工具内容 / Tool content */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <Suspense fallback={<ToolPageSkeleton />}>
                    {tool?.component ? (
                        <tool.component />
                    ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, color: 'text.disabled' }}>
                            {t('common.toolNotFound')}
                        </Box>
                    )}
                </Suspense>
            </Box>
        </Box>
    );
}

function ToolPageSkeleton() {
    return (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Skeleton variant="rounded" height={48} />
            <Skeleton variant="rounded" height={300} />
            <Skeleton variant="rounded" height={48} />
        </Box>
    );
}
