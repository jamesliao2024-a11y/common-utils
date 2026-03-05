import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import { SnackbarProvider } from '@/components/Toast/Toast';
import Sidebar from '@/components/Layout/Sidebar';
import ToolContent from '@/components/Layout/ToolContent';
import SearchDialog from '@/components/SearchDialog/SearchDialog';

/**
 * 应用主布局：左侧分类侧边栏 + 右侧工具内容
 * Main layout: left sidebar with categories + right tool content
 */
export default function App() {
    return (
        <SnackbarProvider>
            <BrowserRouter>
                <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
                    {/* 左侧分类侧边栏 / Left category sidebar */}
                    <Sidebar />

                    {/* 右侧工具内容区 / Right tool content area */}
                    <Box sx={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
                        <Routes>
                            <Route path="/tools/:category/:toolId" element={<ToolContent />} />
                            <Route path="*" element={<Navigate to="/tools/format/json" replace />} />
                        </Routes>
                    </Box>
                </Box>
                <SearchDialog />
            </BrowserRouter>
        </SnackbarProvider>
    );
}
