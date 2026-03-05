import { Suspense, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary';
import { useToolStore } from '@/stores/toolStore';
import { findToolById } from '@/registry/toolRegistry';

/**
 * 右侧工具内容区域 / Right-side tool content area
 * 根据 URL 参数加载对应工具组件
 * ErrorBoundary 防止单个工具崩溃导致整个应用白屏
 */
export default function ToolContent() {
    const { t } = useTranslation();
    const { category, toolId } = useParams<{ category: string; toolId: string }>();
    const { setActiveCategory, setActiveTool, addRecent } = useToolStore();

    const tool = toolId ? findToolById(toolId) : null;

    useEffect(() => {
        if (category) setActiveCategory(category);
        if (toolId) { setActiveTool(toolId); addRecent(toolId); }
    }, [category, toolId, setActiveCategory, setActiveTool, addRecent]);

    return (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* key={toolId} 确保切换工具时 ErrorBoundary 自动重置 */}
            {/* key={toolId} ensures ErrorBoundary resets on tool switch */}
            <ErrorBoundary key={toolId}>
                <Suspense fallback={<ContentSkeleton />}>
                    {tool?.component ? (
                        <tool.component />
                    ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, color: 'text.disabled' }}>
                            {t('common.selectTool')}
                        </Box>
                    )}
                </Suspense>
            </ErrorBoundary>
        </Box>
    );
}

function ContentSkeleton() {
    return (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Skeleton variant="rounded" height={48} />
            <Skeleton variant="rounded" height={300} />
            <Skeleton variant="rounded" height={48} />
        </Box>
    );
}
