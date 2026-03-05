import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useToolStore } from '@/stores/toolStore';
import { getToolsByCategory, findToolById, findCategoryById } from '@/registry/toolRegistry';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListSubheader from '@mui/material/ListSubheader';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import HistoryIcon from '@mui/icons-material/History';

export default function ToolList() {
    const { t } = useTranslation();
    const {
        activeCategory, activeTool, setActiveTool,
        recentTools, favoriteTools, toggleFavorite, addRecent,
    } = useToolStore();
    const navigate = useNavigate();

    const currentCategory = findCategoryById(activeCategory);
    const categoryTools = getToolsByCategory(activeCategory);

    const handleClick = (id: string, cat: string) => {
        setActiveTool(id); addRecent(id); navigate(`/tools/${cat}/${id}`);
    };

    // 仅当前分类最近使用 / Recent in current category only
    const recentInCat = recentTools
        .map(findToolById)
        .filter((t) => t && t.category === activeCategory)
        .slice(0, 3);

    const shownIds = new Set([
        ...recentInCat.map((t) => t?.id),
        ...favoriteTools,
    ]);

    return (
        <Box
            component="nav"
            aria-label="Tool List"
            sx={{
                width: 240, minWidth: 240, bgcolor: 'background.paper',
                borderRight: 1, borderColor: 'divider', overflowY: 'auto',
                display: 'flex', flexDirection: 'column',
            }}
        >
            {/* 分类标题 */}
            <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" color="text.secondary">
                    {currentCategory ? t(`categories.${currentCategory.id}`, currentCategory.name) : t('sidebar.navLabel')}
                </Typography>
            </Box>

            {/* 收藏 */}
            {favoriteTools.length > 0 && (
                <List
                    dense
                    disablePadding
                    subheader={
                        <ListSubheader sx={{ bgcolor: 'transparent', lineHeight: '32px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <StarIcon sx={{ fontSize: 14 }} /> {t('toolList.favorites', 'Favorites')}
                        </ListSubheader>
                    }
                >
                    {favoriteTools.map((id) => {
                        const tool = findToolById(id);
                        if (!tool) return null;
                        return (
                            <ToolItem key={`fav-${id}`} tool={tool} isActive={activeTool === id}
                                isFavorite onClick={() => handleClick(id, tool.category)}
                                onFavToggle={() => toggleFavorite(id)} />
                        );
                    })}
                </List>
            )}

            {/* 最近使用 */}
            {recentInCat.length > 0 && (
                <List
                    dense
                    disablePadding
                    subheader={
                        <ListSubheader sx={{ bgcolor: 'transparent', lineHeight: '32px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <HistoryIcon sx={{ fontSize: 14 }} /> {t('toolList.recent', 'Recent')}
                        </ListSubheader>
                    }
                >
                    {recentInCat.map((tool) => {
                        if (!tool) return null;
                        return (
                            <ToolItem key={`recent-${tool.id}`} tool={tool} isActive={activeTool === tool.id}
                                isFavorite={favoriteTools.includes(tool.id)} onClick={() => handleClick(tool.id, tool.category)}
                                onFavToggle={() => toggleFavorite(tool.id)} />
                        );
                    })}
                </List>
            )}

            {shownIds.size > 0 && <Divider sx={{ mx: 2 }} />}

            {/* 全部工具（去重） */}
            <List
                dense
                disablePadding
                subheader={
                    <ListSubheader sx={{ bgcolor: 'transparent', lineHeight: '32px' }}>
                        {currentCategory?.name}
                    </ListSubheader>
                }
                sx={{ flex: 1 }}
            >
                {categoryTools
                    .filter((t) => !shownIds.has(t.id))
                    .map((tool) => (
                        <ToolItem key={tool.id} tool={tool} isActive={activeTool === tool.id}
                            isFavorite={favoriteTools.includes(tool.id)} onClick={() => handleClick(tool.id, tool.category)}
                            onFavToggle={() => toggleFavorite(tool.id)} />
                    ))}
            </List>
        </Box>
    );
}

function ToolItem({ tool, isActive, isFavorite, onClick, onFavToggle }: {
    tool: { id: string; name: string; description: string };
    isActive: boolean; isFavorite: boolean;
    onClick: () => void; onFavToggle: () => void;
}) {
    const { t } = useTranslation();
    return (
        <ListItemButton selected={isActive} onClick={onClick} sx={{ mx: 1, mb: 0.5, py: 0.75 }}>
            <ListItemText
                primary={t(`tools.${tool.id}.name`, tool.name)}
                secondary={t(`tools.${tool.id}.description`, tool.description)}
                primaryTypographyProps={{ variant: 'body2', fontWeight: 500, noWrap: true }}
                secondaryTypographyProps={{ variant: 'caption', noWrap: true }}
            />
            <ListItemIcon sx={{ minWidth: 0, ml: 1 }}>
                <IconButton
                    size="small"
                    onClick={(e) => { e.stopPropagation(); onFavToggle(); }}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    sx={{
                        opacity: isFavorite ? 1 : 0,
                        '.MuiListItemButton-root:hover &': { opacity: isFavorite ? 1 : 0.5 },
                        color: isFavorite ? 'warning.main' : 'text.disabled',
                    }}
                >
                    {isFavorite ? <StarIcon sx={{ fontSize: 16 }} /> : <StarBorderIcon sx={{ fontSize: 16 }} />}
                </IconButton>
            </ListItemIcon>
        </ListItemButton>
    );
}
