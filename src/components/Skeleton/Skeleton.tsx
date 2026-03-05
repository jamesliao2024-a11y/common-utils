import MuiSkeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

/**
 * 骨架屏组件（透传 MUI Skeleton）
 * Skeleton component — thin wrapper over MUI Skeleton
 */
export default function Skeleton({ lines = 3 }: { lines?: number }) {
    return (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {Array.from({ length: lines }, (_, i) => (
                <MuiSkeleton key={i} variant="rounded" height={i === 0 ? 48 : 24} animation="wave" />
            ))}
        </Box>
    );
}
