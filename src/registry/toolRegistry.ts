import { lazy } from 'react';

/**
 * 工具元数据接口
 * Tool metadata interface
 */
export interface ToolMeta {
    /** 工具唯一标识 / Unique tool ID */
    id: string;
    /** 显示名称 / Display name */
    name: string;
    /** 简短描述 / Short description */
    description: string;
    /** 分类 ID / Category ID */
    category: string;
    /** MUI 图标名（用于注册表索引） / MUI icon name (registry index) */
    icon: string;
    /** 搜索关键词 / Search keywords */
    keywords: string[];
    /** 懒加载组件 / Lazy-loaded component */
    component: React.LazyExoticComponent<React.ComponentType>;
}

/**
 * 分类元数据接口
 * Category metadata interface
 */
export interface CategoryMeta {
    /** 分类 ID / Category ID */
    id: string;
    /** 显示名称 / Display name */
    name: string;
    /** MUI 图标名（用于 CategoryBar 映射） / MUI icon name */
    icon: string;
}

/**
 * Phase 1 + Phase 2 分类列表
 * Phase 1 + Phase 2 category list
 */
export const categories: CategoryMeta[] = [
    { id: 'format', name: '格式化', icon: 'Braces' },
    { id: 'encode', name: '编解码', icon: 'Lock' },
    { id: 'convert', name: '转换', icon: 'SwapHoriz' },
    { id: 'time', name: '时间工具', icon: 'Clock' },
    { id: 'code', name: '代码实验室', icon: 'Code' },
    { id: 'text', name: '文本处理', icon: 'TextFields' },
    { id: 'generate', name: '生成器', icon: 'AutoAwesome' },
];

/**
 * 完整工具注册表
 * Full tool registry (Phase 1 + Phase 2)
 *
 * Time: O(1) 查找 / O(1) lookup (Map-based)
 * Space: O(N) N=工具数量 / N=number of tools
 */
export const tools: ToolMeta[] = [
    // ===== Phase 1 — 格式化 =====
    {
        id: 'json',
        name: 'JSON 处理器',
        description: '格式化、压缩、校验 JSON 数据',
        category: 'format',
        icon: 'DataObject',
        keywords: ['json', 'format', 'prettify', 'minify', 'validate', '格式化', '压缩', '校验'],
        component: lazy(() => import('@/tools/JsonFormatter')),
    },
    // ===== Phase 2 — 格式化 =====
    {
        id: 'uuid',
        name: 'UUID / ULID 生成器',
        description: '批量生成 UUID v4 与 ULID',
        category: 'format',
        icon: 'Fingerprint',
        keywords: ['uuid', 'ulid', 'guid', 'unique', 'id', '唯一标识'],
        component: lazy(() => import('@/tools/UuidGenerator')),
    },
    {
        id: 'markdown',
        name: 'Markdown 预览',
        description: 'Markdown 实时编辑与预览',
        category: 'format',
        icon: 'Description',
        keywords: ['markdown', 'md', 'preview', '预览', '编辑'],
        component: lazy(() => import('@/tools/MarkdownPreview')),
    },
    {
        id: 'qrcode',
        name: '二维码生成器',
        description: '文本或链接生成二维码',
        category: 'format',
        icon: 'QrCode2',
        keywords: ['qrcode', 'qr', '二维码', '扫码'],
        component: lazy(() => import('@/tools/QrcodeGenerator')),
    },
    // ===== Phase 1 — 编解码 =====
    {
        id: 'base64',
        name: 'Base64 编解码',
        description: 'Base64 编码与解码转换',
        category: 'encode',
        icon: 'EnhancedEncryption',
        keywords: ['base64', 'encode', 'decode', '编码', '解码'],
        component: lazy(() => import('@/tools/Base64Codec')),
    },
    {
        id: 'url',
        name: 'URL 编解码',
        description: 'URL 编码与解码转换',
        category: 'encode',
        icon: 'Link',
        keywords: ['url', 'encode', 'decode', 'percent', 'encodeuri', '编码', '解码'],
        component: lazy(() => import('@/tools/UrlCodec')),
    },
    {
        id: 'hash',
        name: '哈希生成器',
        description: 'MD5、SHA-1、SHA-256、SHA-512 哈希计算',
        category: 'encode',
        icon: 'Fingerprint',
        keywords: ['hash', 'md5', 'sha', 'sha256', 'sha512', '哈希', '摘要'],
        component: lazy(() => import('@/tools/HashGenerator')),
    },
    {
        id: 'unicode',
        name: 'Unicode 编解码',
        description: '\\u4f60\\u597d ↔ 你好',
        category: 'encode',
        icon: 'Translate',
        keywords: ['unicode', '编码', '解码', '转义'],
        component: lazy(() => import('@/tools/UnicodeCodec')),
    },
    {
        id: 'html-entity',
        name: 'HTML 实体编解码',
        description: 'HTML 实体字符转换',
        category: 'encode',
        icon: 'Code',
        keywords: ['html', 'entity', '实体', '编码', '转义', '&amp;'],
        component: lazy(() => import('@/tools/HtmlEntityCodec')),
    },
    // ===== Phase 2 — 转换 =====
    {
        id: 'color',
        name: '颜色转换器',
        description: 'HEX ↔ RGB ↔ HSL 颜色互转',
        category: 'convert',
        icon: 'Palette',
        keywords: ['color', 'hex', 'rgb', 'hsl', '颜色', '色值'],
        component: lazy(() => import('@/tools/ColorConverter')),
    },
    {
        id: 'csv-json',
        name: 'CSV ↔ JSON',
        description: 'CSV 与 JSON 格式互转',
        category: 'convert',
        icon: 'TableChart',
        keywords: ['csv', 'json', 'table', '表格', '转换'],
        component: lazy(() => import('@/tools/CsvJsonConverter')),
    },
    {
        id: 'radix',
        name: '进制转换器',
        description: '2 / 8 / 10 / 16 进制互转',
        category: 'convert',
        icon: 'Calculate',
        keywords: ['radix', 'binary', 'octal', 'hex', 'decimal', '进制', '二进制', '十六进制'],
        component: lazy(() => import('@/tools/RadixConverter')),
    },
    {
        id: 'case',
        name: '大小写转换',
        description: 'camelCase ↔ snake_case ↔ PascalCase',
        category: 'convert',
        icon: 'TextRotationNone',
        keywords: ['case', 'camel', 'snake', 'pascal', 'kebab', '大小写'],
        component: lazy(() => import('@/tools/CaseConverter')),
    },
    // ===== Phase 1 — 时间工具 =====
    {
        id: 'timestamp',
        name: '时间戳转换',
        description: 'Unix 时间戳与可读时间互转',
        category: 'time',
        icon: 'AccessTime',
        keywords: ['timestamp', 'unix', 'time', 'date', '时间戳', '日期'],
        component: lazy(() => import('@/tools/TimestampConverter')),
    },
    // ===== Phase 1 — 代码实验室 =====
    {
        id: 'regex',
        name: '正则表达式测试',
        description: '正则表达式实时匹配与调试',
        category: 'code',
        icon: 'ManageSearch',
        keywords: ['regex', 'regexp', 'regular', 'expression', 'match', '正则', '匹配'],
        component: lazy(() => import('@/tools/RegexTester')),
    },
    {
        id: 'jwt',
        name: 'JWT 解码器',
        description: '解码并查看 JWT Token 内容',
        category: 'code',
        icon: 'Shield',
        keywords: ['jwt', 'token', 'decode', 'json web token', '令牌', '解码'],
        component: lazy(() => import('@/tools/JwtDecoder')),
    },
    {
        id: 'diff',
        name: '文本 Diff 对比',
        description: '对比两段文本的差异',
        category: 'code',
        icon: 'Compare',
        keywords: ['diff', 'compare', '对比', '差异', '比较'],
        component: lazy(() => import('@/tools/TextDiff')),
    },
    // ===== Phase 2 — 文本处理 =====
    {
        id: 'text-stats',
        name: '字符串统计',
        description: '字数 / 字符数 / 行数 / 字节数',
        category: 'text',
        icon: 'Analytics',
        keywords: ['count', 'char', 'word', 'line', 'byte', '统计', '字数'],
        component: lazy(() => import('@/tools/TextStats')),
    },
    {
        id: 'text-sort',
        name: '文本排序与去重',
        description: '多行文本排序、去重、洗牌',
        category: 'text',
        icon: 'SortByAlpha',
        keywords: ['sort', 'dedupe', 'unique', 'shuffle', '排序', '去重'],
        component: lazy(() => import('@/tools/TextSort')),
    },
    // ===== Phase 2 — 生成器 =====
    {
        id: 'password',
        name: '随机密码生成',
        description: '可配长度、字符集的安全密码',
        category: 'generate',
        icon: 'Password',
        keywords: ['password', 'random', 'generate', '密码', '随机'],
        component: lazy(() => import('@/tools/PasswordGenerator')),
    },
    {
        id: 'lorem',
        name: 'Lorem Ipsum 生成',
        description: '占位文本 / 假文生成',
        category: 'generate',
        icon: 'Notes',
        keywords: ['lorem', 'ipsum', 'placeholder', '占位', '假文'],
        component: lazy(() => import('@/tools/LoremGenerator')),
    },
];

/**
 * 按分类获取工具列表
 * Get tools by category ID
 *
 * Time: O(N) Space: O(K) K=该分类工具数
 */
export function getToolsByCategory(categoryId: string): ToolMeta[] {
    return tools.filter((t) => t.category === categoryId);
}

/**
 * 根据 ID 查找工具
 * Find tool by ID
 *
 * Time: O(N) Space: O(1)
 */
export function findToolById(toolId: string): ToolMeta | undefined {
    return tools.find((t) => t.id === toolId);
}

/**
 * 根据分类 ID 查找分类
 * Find category by ID
 *
 * Time: O(N) Space: O(1)
 */
export function findCategoryById(categoryId: string): CategoryMeta | undefined {
    return categories.find((c) => c.id === categoryId);
}
