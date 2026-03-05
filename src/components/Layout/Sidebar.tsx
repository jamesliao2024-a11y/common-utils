import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';

import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import BuildIcon from '@mui/icons-material/Build';
import DataObjectIcon from '@mui/icons-material/DataObject';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ScheduleIcon from '@mui/icons-material/Schedule';
import TerminalIcon from '@mui/icons-material/Terminal';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import TranslateIcon from '@mui/icons-material/Translate';
import type { SvgIconComponent } from '@mui/icons-material';
import { categories, getToolsByCategory } from '@/registry/toolRegistry';
import { useToolStore } from '@/stores/toolStore';
import { useSearchStore } from '@/stores/searchStore';
import { usePreferencesStore } from '@/stores/preferencesStore';

/**
 * 分类图标映射 / Category icon mapping
 */
const CATEGORY_ICONS: Record<string, SvgIconComponent> = {
    Braces: DataObjectIcon,
    Lock: VpnKeyIcon,
    SwapHoriz: SwapHorizIcon,
    Clock: ScheduleIcon,
    Code: TerminalIcon,
    TextFields: TextFieldsIcon,
    AutoAwesome: AutoAwesomeIcon,
};

/**
 * 分类左边框颜色 / Category accent colors
 */
const CATEGORY_COLORS: Record<string, string> = {
    format: '#5865F2',
    encode: '#43B581',
    convert: '#FAA61A',
    time: '#E06C75',
    code: '#C678DD',
    text: '#D19A66',
    generate: '#56B6C2',
};

/**
 * 左侧侧边栏组件：支持二级分类 + 语言/主题切换
 * Left sidebar with two-level categories + language/theme toggles
 */
export default function Sidebar() {
    const { t } = useTranslation();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const { activeTool: currentToolId, setActiveCategory, setActiveTool, addRecent } = useToolStore();
    const { open: openSearch } = useSearchStore();
    const { mode, locale, toggleTheme, setLocale } = usePreferencesStore();
    const navigate = useNavigate();

    // 展开状态 / Expanded categories state
    const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
        const init: Record<string, boolean> = {};
        categories.forEach((c) => { init[c.id] = true; });
        return init;
    });

    const toggleCategory = (catId: string) => {
        setExpanded((prev) => ({ ...prev, [catId]: !prev[catId] }));
    };

    const handleToolClick = (toolId: string, categoryId: string) => {
        setActiveCategory(categoryId);
        setActiveTool(toolId);
        addRecent(toolId);
        navigate(`/tools/${categoryId}/${toolId}`);
    };

    // 侧边栏动态色值 / Dynamic sidebar colors
    const sidebarBg = isDark ? '#1e1f22' : '#f2f3f5';
    const hoverBg = isDark ? '#2b2d31' : '#e8e9ec';
    const searchBg = isDark ? '#2b2d31' : '#e3e5e8';
    const searchHoverBg = isDark ? '#313338' : '#d5d7db';

    return (
        <Box
            sx={{
                width: 260,
                minWidth: 260,
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: sidebarBg,
                borderRight: 1,
                borderColor: 'divider',
                overflow: 'hidden',
            }}
        >
            {/* Logo 区域 / Logo area */}
            <Box sx={{ px: 2, py: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <BuildIcon sx={{ color: 'primary.main', fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '1rem' }}>
                    DevToolkit
                </Typography>
            </Box>

            <Divider />

            {/* 搜索框 / Search field */}
            <Box sx={{ px: 1.5, py: 1.5 }}>
                <TextField
                    fullWidth
                    size="small"
                    placeholder={t('sidebar.searchPlaceholder')}
                    onClick={() => openSearch()}
                    slotProps={{
                        input: {
                            readOnly: true,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
                                </InputAdornment>
                            ),
                            sx: {
                                fontSize: 13,
                                cursor: 'pointer',
                                borderRadius: 1.5,
                                bgcolor: searchBg,
                                '&:hover': { bgcolor: searchHoverBg },
                            },
                        },
                    }}
                />
            </Box>

            <Divider />

            {/* 分类列表（二级展开） / Category list with two-level expansion */}
            <List
                sx={{
                    flex: 1,
                    overflow: 'auto',
                    py: 0.5,
                    '&::-webkit-scrollbar': { width: 4 },
                    '&::-webkit-scrollbar-thumb': { bgcolor: isDark ? '#40444b' : '#c4c9ce', borderRadius: 2 },
                }}
                component="nav"
                aria-label={t('sidebar.navLabel')}
            >
                {categories.map((cat) => {
                    const catTools = getToolsByCategory(cat.id);
                    if (catTools.length === 0) return null;
                    const Icon = CATEGORY_ICONS[cat.icon] ?? DataObjectIcon;
                    const accentColor = CATEGORY_COLORS[cat.id] ?? '#5865F2';
                    const isExpanded = expanded[cat.id] ?? true;
                    const hasActiveTool = catTools.some((tool) => tool.id === currentToolId);

                    return (
                        <Box key={cat.id}>
                            {/* 一级分类 / Level 1: Category header */}
                            <ListItemButton
                                onClick={() => toggleCategory(cat.id)}
                                sx={{
                                    py: 0.75,
                                    px: 1.5,
                                    mx: 0.75,
                                    borderRadius: 1,
                                    '&:hover': { bgcolor: hoverBg },
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                    <Icon sx={{ fontSize: 18, color: accentColor }} />
                                </ListItemIcon>
                                <ListItemText
                                    primary={t(`categories.${cat.id}`)}
                                    primaryTypographyProps={{
                                        variant: 'body2',
                                        fontWeight: 600,
                                        fontSize: 13,
                                        color: hasActiveTool ? accentColor : 'text.secondary',
                                    }}
                                />
                                {isExpanded
                                    ? <ExpandMoreIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                                    : <ChevronRightIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                                }
                            </ListItemButton>

                            {/* 二级工具列表 / Level 2: Tool items */}
                            <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                                <List disablePadding>
                                    {catTools.map((tool) => {
                                        const isActive = tool.id === currentToolId;
                                        return (
                                            <ListItemButton
                                                key={tool.id}
                                                onClick={() => handleToolClick(tool.id, cat.id)}
                                                selected={isActive}
                                                sx={{
                                                    py: 0.5,
                                                    pl: 5.5,
                                                    pr: 1.5,
                                                    mx: 0.75,
                                                    borderRadius: 1,
                                                    borderLeft: isActive ? `3px solid ${accentColor}` : '3px solid transparent',
                                                    '&.Mui-selected': {
                                                        bgcolor: accentColor + '18',
                                                        '&:hover': { bgcolor: accentColor + '22' },
                                                    },
                                                    '&:hover': { bgcolor: hoverBg },
                                                }}
                                            >
                                                <ListItemText
                                                    primary={t(`tools.${tool.id}.name`, tool.name)}
                                                    primaryTypographyProps={{
                                                        variant: 'body2',
                                                        fontSize: 13,
                                                        fontWeight: isActive ? 600 : 400,
                                                        color: isActive ? 'text.primary' : 'text.secondary',
                                                    }}
                                                />
                                            </ListItemButton>
                                        );
                                    })}
                                </List>
                            </Collapse>
                        </Box>
                    );
                })}
            </List>

            <Divider />

            {/* 底部控制栏：语言 + 主题切换 / Bottom bar: Language + Theme toggles */}
            <Box sx={{ px: 1.5, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Tooltip title={locale === 'zh-CN' ? 'Switch to English' : '切换到中文'} placement="top">
                    <IconButton
                        size="small"
                        onClick={() => setLocale(locale === 'zh-CN' ? 'en' : 'zh-CN')}
                        sx={{ borderRadius: 1.5 }}
                    >
                        <TranslateIcon sx={{ fontSize: 18 }} />
                        <Typography variant="caption" sx={{ ml: 0.5, fontSize: 11, fontWeight: 600 }}>
                            {locale === 'zh-CN' ? 'EN' : '中'}
                        </Typography>
                    </IconButton>
                </Tooltip>

                <Tooltip title={mode === 'dark' ? t('common.lightTheme') : t('common.darkTheme')} placement="top">
                    <IconButton size="small" onClick={toggleTheme} sx={{ borderRadius: 1.5 }}>
                        {mode === 'dark'
                            ? <LightModeIcon sx={{ fontSize: 18 }} />
                            : <DarkModeIcon sx={{ fontSize: 18 }} />
                        }
                    </IconButton>
                </Tooltip>
            </Box>
        </Box>
    );
}
