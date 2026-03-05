import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';
import { useSearchStore } from '@/stores/searchStore';
import { useToolStore } from '@/stores/toolStore';
import { fuzzySearch } from '@/utils/fuzzySearch';
import { tools } from '@/registry/toolRegistry';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';

export default function SearchDialog() {
    const { t } = useTranslation();
    const { isOpen, query, results, selectedIndex, open, close, setQuery, setResults, moveSelection } = useSearchStore();
    const { setActiveCategory, setActiveTool, addRecent } = useToolStore();
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);

    useKeyboardShortcut('k', () => { isOpen ? close() : open(); }, { ctrlOrCmd: true });

    useEffect(() => {
        if (query.trim()) { setResults(fuzzySearch(query, tools)); }
        else { setResults([]); }
    }, [query, setResults]);

    useEffect(() => {
        if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
    }, [isOpen]);

    const selectTool = (toolId: string, categoryId: string) => {
        setActiveCategory(categoryId); setActiveTool(toolId); addRecent(toolId);
        navigate(`/tools/${categoryId}/${toolId}`); close();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); moveSelection('down'); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveSelection('up'); }
        else if (e.key === 'Enter' && results[selectedIndex]) {
            const r = results[selectedIndex]; selectTool(r.id, r.category);
        }
    };

    return (
        <Dialog open={isOpen} onClose={close} maxWidth="sm" fullWidth
            slotProps={{ backdrop: { sx: { bgcolor: 'rgba(0,0,0,0.6)' } } }}
        >
            <DialogContent sx={{ p: 0 }}>
                <TextField
                    inputRef={inputRef}
                    fullWidth
                    placeholder={t('sidebar.searchInputPlaceholder')}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                            sx: { '& fieldset': { border: 'none' }, py: 1.5 },
                        },
                    }}
                />

                {results.length > 0 && (
                    <List dense sx={{ maxHeight: 320, overflow: 'auto', borderTop: 1, borderColor: 'divider' }}>
                        {results.map((r, i) => (
                            <ListItemButton
                                key={r.id}
                                selected={i === selectedIndex}
                                onClick={() => selectTool(r.id, r.category)}
                                sx={{ mx: 1, borderRadius: 1 }}
                            >
                                <ListItemText
                                    primary={t(`tools.${r.id}.name`, r.name)}
                                    secondary={t(`tools.${r.id}.description`, r.description)}
                                    primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                                    secondaryTypographyProps={{ variant: 'caption' }}
                                />
                            </ListItemButton>
                        ))}
                    </List>
                )}

                {query.trim() && results.length === 0 && (
                    <Box sx={{ py: 4, textAlign: 'center' }}>
                        <Typography color="text.disabled" variant="body2">
                            {t('sidebar.noResults')}
                        </Typography>
                    </Box>
                )}
            </DialogContent>
        </Dialog>
    );
}
