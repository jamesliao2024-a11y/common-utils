import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Stack from '@mui/material/Stack';
import SearchIcon from '@mui/icons-material/Search';
import BuildIcon from '@mui/icons-material/Build';
import HistoryIcon from '@mui/icons-material/History';
import { useToolStore } from '@/stores/toolStore';
import { useSearchStore } from '@/stores/searchStore';
import { categories, tools, getToolsByCategory, findToolById } from '@/registry/toolRegistry';

/**
 * 分类左边框颜色 / Category left border colors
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
 * 首页仪表盘布局（参考锤子在线工具网风格）
 * Dashboard layout — card grid style
 */
export default function Dashboard() {
    const { recentTools, setActiveCategory, setActiveTool, addRecent } = useToolStore();
    const { open: openSearch } = useSearchStore();
    const navigate = useNavigate();

    const handleToolClick = (toolId: string, category: string) => {
        setActiveCategory(category);
        setActiveTool(toolId);
        addRecent(toolId);
        navigate(`/tools/${category}/${toolId}`);
    };

    return (
        <Box sx={{ minHeight: '100vh' }}>
            {/* 顶部导航 / Top navbar */}
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: 'background.paper',
                    borderBottom: 1,
                    borderColor: 'divider',
                }}
            >
                <Toolbar>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1 }}>
                        <BuildIcon sx={{ color: 'primary.main' }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                            DevToolkit
                        </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                        开发者工具箱
                    </Typography>
                </Toolbar>
            </AppBar>

            {/* Hero 区域 / Hero section */}
            <Box sx={{ textAlign: 'center', py: 6, px: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                    {tools.length} 个在线小工具
                </Typography>

                {/* 搜索框 / Search bar */}
                <Box
                    sx={{ maxWidth: 560, mx: 'auto', mb: 3, cursor: 'pointer' }}
                    onClick={() => openSearch()}
                >
                    <TextField
                        fullWidth
                        placeholder="搜索一下"
                        slotProps={{
                            input: {
                                readOnly: true,
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <SearchIcon color="primary" />
                                    </InputAdornment>
                                ),
                                sx: {
                                    borderRadius: 2,
                                    bgcolor: 'background.paper',
                                    cursor: 'pointer',
                                    '&:hover': { borderColor: 'primary.main' },
                                },
                            },
                        }}
                    />
                </Box>

                {/* 最近使用 / Recently used */}
                {recentTools.length > 0 && (
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} flexWrap="wrap">
                        <HistoryIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                        <Typography variant="body2" color="text.secondary">
                            您最近使用了：
                        </Typography>
                        {recentTools.slice(0, 5).map((id) => {
                            const tool = findToolById(id);
                            if (!tool) return null;
                            return (
                                <Chip
                                    key={id}
                                    label={tool.name}
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                    clickable
                                    onClick={() => handleToolClick(tool.id, tool.category)}
                                    sx={{ fontWeight: 500 }}
                                />
                            );
                        })}
                    </Stack>
                )}
            </Box>

            {/* 分类卡片网格 / Category card grid */}
            <Container maxWidth="lg" sx={{ pb: 6 }}>
                {categories.map((cat) => {
                    const catTools = getToolsByCategory(cat.id);
                    if (catTools.length === 0) return null;
                    const borderColor = CATEGORY_COLORS[cat.id] ?? '#5865F2';

                    return (
                        <Box key={cat.id} sx={{ mb: 4 }}>
                            {/* 分类标题 / Category header */}
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                                <Box sx={{ width: 4, height: 24, borderRadius: 2, bgcolor: borderColor }} />
                                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem', color: borderColor }}>
                                    {cat.name}
                                </Typography>
                            </Stack>

                            {/* 工具卡片 / Tool cards */}
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        sm: 'repeat(2, 1fr)',
                                        md: 'repeat(3, 1fr)',
                                        lg: 'repeat(4, 1fr)',
                                    },
                                    gap: 1.5,
                                }}
                            >
                                {catTools.map((tool) => (
                                    <Paper
                                        key={tool.id}
                                        variant="outlined"
                                        onClick={() => handleToolClick(tool.id, tool.category)}
                                        sx={{
                                            px: 2.5,
                                            py: 1.5,
                                            cursor: 'pointer',
                                            borderRadius: 2,
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            '&:hover': {
                                                borderColor,
                                                bgcolor: borderColor + '12',
                                                transform: 'translateY(-1px)',
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontWeight: 500,
                                                textAlign: 'center',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                            }}
                                        >
                                            {tool.name}
                                        </Typography>
                                    </Paper>
                                ))}
                            </Box>
                        </Box>
                    );
                })}
            </Container>
        </Box>
    );
}
