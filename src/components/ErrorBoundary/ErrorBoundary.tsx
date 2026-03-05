import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import i18n from '@/i18n';

/**
 * ErrorBoundary 属性接口
 * ErrorBoundary props interface
 */
interface ErrorBoundaryProps {
    /** 子组件 / Children */
    children: ReactNode;
    /** 自定义回退 UI / Custom fallback UI */
    fallback?: ReactNode;
}

/**
 * ErrorBoundary 状态接口
 * ErrorBoundary state interface
 */
interface ErrorBoundaryState {
    /** 是否发生错误 / Whether an error occurred */
    hasError: boolean;
    /** 错误信息 / Error message */
    errorMessage: string;
}

/**
 * 错误边界组件：捕获子组件渲染错误，防止整个应用崩溃
 * Error Boundary: catches child component render errors, prevents full app crash
 *
 * 使用 i18n.t() 直接调用（Class Component 不支持 hooks）
 * Uses i18n.t() direct call (Class Components don't support hooks)
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, errorMessage: '' };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, errorMessage: error.message || i18n.t('error.unknownError') };
    }

    componentDidCatch(error: Error, info: ErrorInfo): void {
        // 错误日志，方便调试 / Error logging for debugging
        console.error('[ErrorBoundary] Component render error:', error);
        console.error('[ErrorBoundary] Component stack:', info.componentStack);
    }

    /**
     * 重置错误状态 / Reset error state
     */
    handleRetry = (): void => {
        this.setState({ hasError: false, errorMessage: '' });
    };

    render(): ReactNode {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 1,
                        gap: 2.5,
                        p: 4,
                    }}
                >
                    <ErrorOutlineIcon
                        sx={{ fontSize: 56, color: 'error.main', opacity: 0.8 }}
                    />
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, color: 'text.primary' }}
                    >
                        {i18n.t('error.loadFailed')}
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{
                            color: 'text.secondary',
                            textAlign: 'center',
                            maxWidth: 400,
                            fontFamily: 'monospace',
                            fontSize: 12,
                            bgcolor: 'background.default',
                            px: 2,
                            py: 1,
                            borderRadius: 1,
                        }}
                    >
                        {this.state.errorMessage}
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        onClick={this.handleRetry}
                        size="small"
                    >
                        {i18n.t('common.retry')}
                    </Button>
                </Box>
            );
        }

        return this.props.children;
    }
}
