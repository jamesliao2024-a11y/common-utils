import { useNavigate } from 'react-router-dom';
import { useToolStore } from '@/stores/toolStore';
import { categories, getToolsByCategory } from '@/registry/toolRegistry';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import DataObjectIcon from '@mui/icons-material/DataObject';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ScheduleIcon from '@mui/icons-material/Schedule';
import TerminalIcon from '@mui/icons-material/Terminal';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import type { SvgIconComponent } from '@mui/icons-material';

/**
 * MUI 图标映射 / MUI icon mapping
 */
const iconMap: Record<string, SvgIconComponent> = {
    Braces: DataObjectIcon,
    Lock: VpnKeyIcon,
    SwapHoriz: SwapHorizIcon,
    Clock: ScheduleIcon,
    Code: TerminalIcon,
    TextFields: TextFieldsIcon,
    AutoAwesome: AutoAwesomeIcon,
};

export default function CategoryBar() {
    const { activeCategory, setActiveCategory, setActiveTool } = useToolStore();
    const navigate = useNavigate();

    const handleClick = (categoryId: string) => {
        setActiveCategory(categoryId);
        const tools = getToolsByCategory(categoryId);
        if (tools.length > 0) {
            setActiveTool(tools[0].id);
            navigate(`/tools/${categoryId}/${tools[0].id}`);
        }
    };

    return (
        <Box
            component="nav"
            aria-label="工具分类"
            sx={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                width: 72, minWidth: 72, bgcolor: '#202225', py: 2, gap: 1,
                overflowY: 'auto',
                '&::-webkit-scrollbar': { display: 'none' },
            }}
        >
            {/* Logo */}
            <IconButton
                onClick={() => handleClick('format')}
                aria-label="DevToolkit 首页"
                sx={{
                    width: 48, height: 48, borderRadius: 2, bgcolor: 'primary.main', color: '#fff',
                    mb: 2, '&:hover': { bgcolor: 'primary.dark', borderRadius: 4 },
                }}
            >
                <DataObjectIcon />
            </IconButton>

            <Divider sx={{ width: 32, mb: 1 }} />

            {categories.map((cat) => {
                const Icon = iconMap[cat.icon] ?? DataObjectIcon;
                const isActive = activeCategory === cat.id;
                return (
                    <Tooltip key={cat.id} title={cat.name}>
                        <IconButton
                            onClick={() => handleClick(cat.id)}
                            aria-label={cat.name}
                            aria-current={isActive ? 'page' : undefined}
                            sx={{
                                width: 48, height: 48,
                                borderRadius: isActive ? 4 : 2,
                                bgcolor: isActive ? 'primary.main' : '#393c43',
                                color: isActive ? '#fff' : 'text.secondary',
                                transition: 'all 0.2s',
                                '&:hover': {
                                    bgcolor: isActive ? 'primary.dark' : '#3c3f45',
                                    color: 'text.primary',
                                    borderRadius: 4,
                                },
                            }}
                        >
                            <Icon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                );
            })}
        </Box>
    );
}
