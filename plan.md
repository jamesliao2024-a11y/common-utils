# 项目需求文档 (PRD): DevToolkit (Discord Style)

> **文档版本:** v2.0 | **更新日期:** 2026-03-04 | **状态:** 开发就绪

---

## 1. 项目概述

* **项目名称**: DevToolkit
* **项目目标**: 打造一个类 Discord 体验的、极简且高效的纯前端开发者工具箱。
* **目标用户**: 软件工程师、数据分析师、UI/UX 设计师。
* **核心理念**: 快速启动、离线可用、极致的暗黑模式审美。
* **平台支持**: 桌面端优先（≥ 1024px），平板端自适应（768–1024px），移动端最小可用（< 768px）。
* **语言支持**: 首期仅中文界面；架构层面预留 i18n 能力（文案集中管理于 `locales/` 目录），Phase 3 扩展中英双语。

---

## 2. 界面与交互 (UI/UX)

### 2.1 视觉风格

深度参考 Discord 暗黑模式，采用**唯一暗色主题**（不提供亮色模式切换）。

### 2.2 Design Token 色板体系

所有色值通过 CSS 变量 / Tailwind extend 统一管理，**严禁硬编码**。

| Token 名称 | 色值 | 用途 |
|---|---|---|
| `--bg-primary` | `#36393f` | 右侧主区域背景 |
| `--bg-secondary` | `#2f3136` | 左二栏工具列表背景 |
| `--bg-tertiary` | `#202225` | 左一栏分类侧边栏背景 |
| `--bg-input` | `#40444b` | 输入框 / 编辑器背景 |
| `--bg-hover` | `#3c3f45` | 列表项 Hover 态 |
| `--bg-active` | `#393c43` | 列表项 Active / 选中态 |
| `--bg-overlay` | `rgba(0,0,0,0.6)` | 弹窗遮罩 |
| `--divider` | `#2e3035` | 分割线 |
| `--text-primary` | `#dcddde` | 主文字（对比度 ≥ 4.5:1 ✅） |
| `--text-secondary` | `#96989d` | 次要 / 描述文字 |
| `--text-muted` | `#72767d` | 禁用态 / 占位符 |
| `--accent` | `#5865F2` | 主色 (Blurple)，按钮 / 高亮 |
| `--accent-hover` | `#4752C4` | 主色 Hover 态 |
| `--success` | `#43B581` | 成功提示 |
| `--warning` | `#FAA61A` | 警告提示 |
| `--danger` | `#F04747` | 错误 / 删除操作 |

**代码高亮色（Monaco Editor 自定义主题）:**

| Token | 色值 | 用途 |
|---|---|---|
| `--code-keyword` | `#C678DD` | 关键字 |
| `--code-string` | `#98C379` | 字符串 |
| `--code-number` | `#D19A66` | 数字 |
| `--code-comment` | `#5C6370` | 注释 |
| `--code-property` | `#E06C75` | 属性名 |

**圆角规范:** 统一使用 `8px`（按钮、卡片）和 `12px`（弹窗、大面板）。

### 2.3 三栏布局

| 栏位 | 宽度 | 内容 |
|---|---|---|
| **左一栏 (Category)** | 72px 固定 | 图标形式的工具分类（格式化、加密、转换等），Tooltip 显示分类名 |
| **左二栏 (Tool List)** | 240px 固定 | 当前分类下的具体工具列表，支持点击切换，显示工具名 + 简短描述 |
| **右侧主区域 (Workspace)** | 弹性填充 | 具体工具的操作面板 |

### 2.4 响应式策略

| 断点 | 行为 |
|---|---|
| `≥ 1024px` (桌面) | 完整三栏布局 |
| `768–1023px` (平板) | 左一栏保留，左二栏折叠为抽屉（点击分类图标展开覆盖在 Workspace 上方） |
| `< 768px` (手机) | 双栏均折叠，顶部 Hamburger 菜单唤出分类 → 工具列表全屏抽屉，选择后返回 Workspace |

### 2.5 全局搜索 (Spotlight Search)

* **唤起方式**: `Cmd + K` (Mac) / `Ctrl + K` (Windows)
* **搜索范围**: 工具名（权重 1.0）+ 工具描述（权重 0.5）+ 分类名（权重 0.3）
* **匹配算法**: 模糊匹配（Fuzzy Search），按得分降序排列，匹配字符高亮显示
* **结果展示**: 每条结果显示工具图标 + 工具名 + 所属分类，最多展示 10 条
* **键盘交互**: `↑ / ↓` 导航结果 → `Enter` 打开选中工具 → `Esc` 关闭弹窗
* **空状态**: 显示 "未找到匹配的工具" + 建议文案

### 2.6 加载态与空状态设计

| 场景 | 处理方式 |
|---|---|
| Monaco 编辑器加载中 | 骨架屏 (Skeleton)，带脉冲动画 |
| Monaco 编辑器加载失败 | 降级为 `<textarea>` + 错误提示 Banner |
| 工具切换 | 零延迟（懒加载 chunk 应 < 50KB，Suspense fallback 显示 Skeleton） |
| 全局搜索无结果 | 空状态插图 + "未找到匹配的工具" |
| localStorage 满 | Toast 警告 "存储空间已满，旧数据将被自动清理"，自动清理最早的 3 条记录 |
| PWA 新版本可用 | 底部 Snackbar 提示 "新版本可用，点击刷新" |

### 2.7 无障碍 (Accessibility)

* **键盘导航**: 所有交互元素支持 `Tab` / `Shift+Tab` 焦点切换，`Enter` 触发操作
* **ARIA 标签**: 侧边栏 `role="navigation"`，工具面板 `role="main"`，搜索弹窗 `role="dialog"`
* **色彩对比度**: 主文字 `#dcddde` 在 `#36393f` 上对比度 7.5:1（WCAG AAA ✅）
* **焦点指示器**: 所有可聚焦元素有 `2px solid var(--accent)` 聚焦环

---

## 3. 路由设计

采用 React Router v6，支持浏览器前进/后退和 URL 直接分享（深度链接）。

```
/                            → 重定向到最近使用的工具，首次访问默认 /tools/format/json
/tools/:category             → 某分类下的工具列表（展示该分类第一个工具）
/tools/:category/:toolId     → 具体工具面板
```

**分类 (Category) 路径映射:**

| 分类 ID | 显示名 | 图标 | 引入阶段 |
|---------|--------|------|----------|
| `format` | 格式化 | `Braces` | Phase 1 |
| `encode` | 编解码 | `Lock` | Phase 1 |
| `time` | 时间工具 | `Clock` | Phase 1 |
| `code` | 代码实验室 | `Code` | Phase 1 |
| `convert` | 转换 | `ArrowLeftRight` | Phase 2 |
| `text` | 文本处理 | `TextCursorInput` | Phase 3 |
| `generate` | 生成器 | `Sparkles` | Phase 3 |
| `network` | 网络 / DevOps | `Globe` | Phase 4 |
| `visual` | 可视化 | `BarChart3` | Phase 4 |

---

## 4. 功能需求 (Functional Requirements)

### 4.1 核心工具集 (Phase 1 — MVP)

#### 4.1.1 JSON 处理器 (`/tools/format/json`)

| 属性 | 定义 |
|---|---|
| **输入来源** | ① 手动输入/粘贴 ② 文件拖拽（`.json` 文件） |
| **最大输入** | 1MB（超出提示 "文件过大，建议使用本地编辑器"） |
| **核心功能** | 格式化 (Prettify)、压缩 (Minify)、语法校验 |
| **缩进选项** | 2 空格 / 4 空格 / Tab（默认 2 空格） |
| **错误提示** | 左侧行号标红 + 行内波浪线 + 底部错误详情面板（行号 + 错误描述），点击跳转到错误行 |
| **输出操作** | 一键复制到剪贴板（成功 Toast "已复制"）、下载为 `.json` 文件 |
| **快捷键** | `Cmd+Shift+F` 格式化 / `Cmd+Shift+M` 压缩 / `Cmd+C` 复制全部 |
| **编辑器** | Monaco Editor，自定义 Discord 暗色主题 |

#### 4.1.2 Base64 编解码 (`/tools/encode/base64`)

| 属性 | 定义 |
|---|---|
| **布局** | 左右双面板：左侧输入 ↔ 右侧输出 |
| **方向** | 编码 / 解码（Toggle 切换，默认编码） |
| **输入来源** | 手动输入/粘贴 |
| **最大输入** | 500KB |
| **实时转换** | 输入后实时编解码（防抖 300ms） |
| **错误处理** | 解码非法 Base64 字符串时红色提示 "非合法的 Base64 编码" |
| **输出操作** | 一键复制 |

#### 4.1.3 URL 编解码 (`/tools/encode/url`)

| 属性 | 定义 |
|---|---|
| **布局** | 同 Base64，左右双面板 |
| **方向** | 编码 / 解码 Toggle |
| **输入来源** | 手动输入/粘贴 |
| **实时转换** | 输入后实时编解码（防抖 300ms） |
| **输出操作** | 一键复制 |

#### 4.1.4 哈希生成器 (`/tools/encode/hash`)

| 属性 | 定义 |
|---|---|
| **支持算法** | MD5、SHA-1、SHA-256、SHA-512（多选 Checkbox，默认 MD5 + SHA-256） |
| **输入来源** | 手动输入/粘贴 |
| **输出格式** | 每种算法一行，标签 + 哈希值，右侧独立复制按钮 |
| **实时计算** | 输入后实时生成（防抖 300ms） |
| **大小写** | 小写输出（提供大写切换 Toggle） |

#### 4.1.5 时间戳转换 (`/tools/time/timestamp`)

| 属性 | 定义 |
|---|---|
| **功能** | Unix 时间戳 ↔ 可读时间互转 |
| **时区** | 默认系统时区，提供时区选择下拉（UTC / UTC+8 / 系统时区等常用时区） |
| **当前时间** | 实时显示当前时间戳（自动刷新，每秒更新） |
| **输入格式** | 秒级 / 毫秒级自动识别 |
| **输出格式** | `YYYY-MM-DD HH:mm:ss` + 相对时间（如 "3 小时前"） |

#### 4.1.6 正则表达式测试 (`/tools/code/regex`)

| 属性 | 定义 |
|---|---|
| **布局** | 上方正则输入 + 标志位（g/i/m）Checkbox + 下方测试文本区 |
| **高亮** | 匹配内容高亮（不同捕获组使用不同颜色） |
| **匹配详情** | 底部展示匹配列表：序号 + 匹配内容 + 起始位置 + 捕获组 |
| **错误处理** | 非法正则表达式实时红色提示 |
| **实时匹配** | 输入后实时匹配（防抖 200ms） |

#### 4.1.7 JWT 解码器 (`/tools/code/jwt`)

| 属性 | 定义 |
|---|---|
| **输入** | 粘贴 JWT Token |
| **输出** | Header / Payload 分区展示（JSON 格式化 + 语法高亮） |
| **过期检测** | 自动检测 `exp` 字段，显示是否过期 + 剩余/已过期时间 |
| **安全提示** | 页面顶部 Banner："此工具仅在浏览器本地运行，不会上传您的 Token" |
| **错误处理** | 非法 JWT 格式红色提示 "非合法的 JWT Token" |

### 4.2 增强功能

* **最近使用 (Recently Used)**: 自动记录用户最近点击的 **5** 个工具，展示在左二栏顶部 "最近使用" 区域。
* **收藏功能**: 用户可点击工具名称旁的星标图标，将常用工具固定到左二栏 "收藏" 区域（位于 "最近使用" 下方）。
* **离线访问 (PWA)**: 详见 §7.3。
* **本地存储**: 每个工具的输入内容自动保存到 `localStorage`，刷新页面不丢失数据。详见 §5.2。

### 4.3 Phase 2 工具集（优先级排序）

| 优先级 | 工具名 | 分类 | 路由 |
|--------|--------|------|------|
| P0 | UUID / ULID 生成器 | 格式化 | `/tools/format/uuid` |
| P0 | 颜色转换器 (HEX ↔ RGB ↔ HSL) | 转换 | `/tools/convert/color` |
| P1 | Markdown 实时预览 | 格式化 | `/tools/format/markdown` |
| P1 | 文本 Diff 对比 | 代码实验室 | `/tools/code/diff` |
| P1 | CSV ↔ JSON 转换 | 转换 | `/tools/convert/csv-json` |
| P2 | HTML 实体编解码 | 编解码 | `/tools/encode/html-entity` |
| P2 | 二维码生成器 | 格式化 | `/tools/format/qrcode` |
| P2 | Cron 表达式解析 | 时间工具 | `/tools/time/cron` |
| P3 | Lorem Ipsum 生成器 | 格式化 | `/tools/format/lorem` |
| P3 | 进制转换器 (2/8/10/16) | 转换 | `/tools/convert/radix` |

> **注:** Phase 2 引入新分类 `convert`（转换），图标使用 `ArrowLeftRight`。

### 4.4 Phase 3 工具集 — 高频刚需（优先级排序）

Phase 3 引入两个新分类：`text`（文本处理）和 `generate`（生成器）。

#### 转换类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | JSON ↔ YAML 互转 | `/tools/convert/json-yaml` | 极高频场景，配置文件转换 |
| P0 | JSON → TypeScript Interface | `/tools/convert/json-to-ts` | 前端开发者刚需 |
| P1 | JSON → Go Struct | `/tools/convert/json-to-go` | 后端开发者刚需 |
| P1 | JSON → Java POJO | `/tools/convert/json-to-java` | 后端开发者刚需 |
| P1 | JSON ↔ XML 互转 | `/tools/convert/json-xml` | 跨系统集成常用 |
| P2 | 大小写转换 | `/tools/convert/case` | camelCase ↔ snake_case ↔ PascalCase ↔ kebab-case |
| P2 | 单位转换器 | `/tools/convert/unit` | px ↔ rem, 字节 KB ↔ MB ↔ GB |
| P2 | Markdown ↔ HTML 互转 | `/tools/convert/md-html` | 博客 / 文档系统常用 |
| P3 | 图片 → Base64 Data URL | `/tools/convert/img-base64` | 文件拖拽上传 → Base64 字符串 |
| P3 | SVG → CSS / Data URL | `/tools/convert/svg-inline` | 内联 SVG 优化 |

#### 文本处理类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | 字符串统计 | `/tools/text/stats` | 字数 / 字符数 / 行数 / 单词数 / 字节数 |
| P1 | 文本去重 | `/tools/text/dedupe` | 多行文本去除重复行 |
| P1 | 文本排序 | `/tools/text/sort` | 按字母 / 数字 / 长度排序，支持去重 |
| P2 | 文本提取 | `/tools/text/extract` | 从文本中提取所有 URL / Email / IP 地址 |
| P2 | 批量替换 | `/tools/text/replace` | 查找替换（支持正则） |
| P3 | 中英文排版 | `/tools/text/pangu` | 自动在中英文之间添加空格 |
| P3 | Slugify | `/tools/text/slugify` | 文本 → URL-friendly slug |

#### 编解码 / 加密类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | Unicode 编解码 | `/tools/encode/unicode` | `\u4f60\u597d` ↔ `你好` |
| P1 | HMAC 签名生成 | `/tools/encode/hmac` | HMAC-SHA256 等签名计算 |
| P1 | bcrypt 哈希 | `/tools/encode/bcrypt` | 密码哈希生成 + 校验比对 |
| P2 | AES 加解密 | `/tools/encode/aes` | 对称加密/解密（Key + IV 输入） |

#### 生成器类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | 随机密码生成 | `/tools/generate/password` | 可配长度 / 字符集 / 排除混淆字符 |
| P1 | Mock 数据生成 | `/tools/generate/mock` | Faker.js —— 假姓名 / 邮箱 / 地址 / 电话 |
| P2 | 随机字符串生成 | `/tools/generate/random-string` | 指定长度 + 字符集（hex / alpha / num） |
| P3 | 占位图生成 | `/tools/generate/placeholder-img` | 指定尺寸 / 颜色 / 文字 → 下载 PNG |

#### 代码 / 开发类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | SQL 格式化 | `/tools/code/sql-format` | SQL 语句美化（多方言支持） |
| P0 | cURL → 代码 | `/tools/code/curl-to-code` | cURL 命令转 Python / JS / Go 代码 |
| P1 | JSON Path 查询 | `/tools/code/jsonpath` | 对 JSON 执行 JSONPath 表达式 |
| P1 | 代码片段截图 | `/tools/code/carbon` | 代码 → 美化 PNG 截图（类 Carbon） |
| P2 | .env 编辑器 | `/tools/code/env-editor` | 高亮编辑 `.env` 文件，检查重复键 |
| P2 | 代码行数统计 | `/tools/code/loc` | 粘贴代码 → 统计行数 / 字符数 / 空行 |

### 4.5 Phase 4 工具集 — 进阶扩展

Phase 4 引入两个新分类：`network`（网络/DevOps）和 `visual`（可视化）。

#### 网络 / DevOps 类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | URL 解析器 | `/tools/network/url-parser` | 拆解 URL → protocol / host / path / query / fragment |
| P0 | HTTP 状态码速查 | `/tools/network/http-status` | 状态码 → 含义 + 使用建议 |
| P1 | IP 地址解析 | `/tools/network/ip-parser` | IPv4/IPv6 格式校验 + 二进制展开 |
| P1 | CIDR 计算器 | `/tools/network/cidr` | 子网掩码 / 可用 IP 范围计算 |
| P1 | User-Agent 解析 | `/tools/network/ua-parser` | UA 字符串 → 浏览器 / OS / 设备 |
| P2 | MIME Type 速查 | `/tools/network/mime` | 文件扩展名 ↔ MIME Type |
| P2 | API 请求构造器 | `/tools/network/api-client` | 轻量版 Postman（纯前端，仅 CORS API） |

#### 可视化 / 数学类

| 优先级 | 工具名 | 路由 | 说明 |
|--------|--------|------|------|
| P0 | JSON 树形可视化 | `/tools/visual/json-tree` | JSON → 可交互的树形 / 脑图展开 |
| P1 | ASCII 表格生成 | `/tools/visual/ascii-table` | 数据 → Markdown / ASCII 表格 |
| P1 | Mermaid 图表预览 | `/tools/visual/mermaid` | Mermaid 语法 → 实时图表渲染 |
| P2 | 数学公式渲染 | `/tools/visual/latex` | LaTeX → KaTeX 可视化公式 |
| P2 | 字节可视化 | `/tools/visual/byte-format` | `1073741824` → `1 GB` 人类可读格式 |

#### 其他补充

| 优先级 | 工具名 | 分类 | 路由 | 说明 |
|--------|--------|------|------|------|
| P1 | RSA 密钥生成 | 编解码 | `/tools/encode/rsa-keygen` | 生成 RSA 公私钥对 |
| P2 | 证书解析 | 编解码 | `/tools/encode/cert-parser` | PEM/X.509 证书内容查看 |
| P1 | XML 格式化 | 格式化 | `/tools/format/xml` | XML 格式化 + 压缩 + 语法校验 |
| P1 | YAML 格式化 | 格式化 | `/tools/format/yaml` | YAML 格式化 + 语法校验 |
| P2 | TOML 格式化 | 格式化 | `/tools/format/toml` | TOML 格式化 + 语法校验 |
| P2 | HTML/CSS/JS 格式化 | 代码实验室 | `/tools/code/prettier` | Prettier 在线版 |
| P1 | 日期差值计算 | 时间工具 | `/tools/time/date-diff` | 两个日期之间差多少天/小时 |
| P2 | 时区转换器 | 时间工具 | `/tools/time/timezone` | 多个时区同时显示同一时刻 |
| P2 | 随机颜色生成 | 生成器 | `/tools/generate/random-color` | 随机调色板，支持色彩和谐规则 |
| P3 | Favicon 生成 | 生成器 | `/tools/generate/favicon` | 从文字/Emoji 生成多尺寸 favicon |
| P3 | JSON → SQL DDL | 转换 | `/tools/convert/json-to-ddl` | JSON Schema → CREATE TABLE 语句 |

---

## 5. 状态管理 (Zustand)

### 5.1 Store 结构定义

```typescript
// ============================
// toolStore — 工具导航状态
// Tool navigation state
// ============================
interface ToolStore {
  activeCategory: string;          // 当前选中分类 / Active category ID
  activeTool: string | null;       // 当前选中工具 / Active tool ID
  recentTools: string[];           // 最近使用（最多 5 个） / Recently used (max 5)
  favoriteTools: string[];         // 收藏列表 / Favorites
  sidebarCollapsed: boolean;       // 左二栏折叠状态 / Sidebar collapse state

  setActiveCategory: (id: string) => void;
  setActiveTool: (id: string) => void;
  addRecent: (toolId: string) => void;
  toggleFavorite: (toolId: string) => void;
  toggleSidebar: () => void;
}

// ============================
// searchStore — 全局搜索状态
// Global search state
// ============================
interface SearchStore {
  isOpen: boolean;                 // 搜索弹窗打开状态 / Dialog open
  query: string;                   // 搜索关键词 / Search query
  results: ToolMeta[];             // 搜索结果 / Filtered results
  selectedIndex: number;           // 键盘选中索引 / Keyboard selection index

  open: () => void;
  close: () => void;
  setQuery: (q: string) => void;
  moveSelection: (direction: 'up' | 'down') => void;
  confirmSelection: () => void;
}

// ============================
// ToolMeta — 工具元数据
// Tool metadata (registry)
// ============================
interface ToolMeta {
  id: string;                      // e.g. 'json'
  name: string;                    // 显示名称 / Display name
  description: string;             // 简短描述 / Short description
  category: string;                // 分类 ID / Category ID
  icon: string;                    // Lucide 图标名 / Lucide icon name
  keywords: string[];              // 搜索关键词 / Search keywords
  component: () => Promise<any>;   // 懒加载组件 / React.lazy import
}
```

### 5.2 持久化策略

| 数据 | 存储 Key | 说明 |
|---|---|---|
| 收藏列表 | `devtoolkit:favorites` | `string[]`，JSON 序列化 |
| 最近使用 | `devtoolkit:recent` | `string[]`，最多 5 条 |
| 每个工具的输入 | `devtoolkit:input:{toolId}` | 字符串，最大 200KB/条 |
| 用户偏好设置 | `devtoolkit:preferences` | `{ indentSize: number, hashCase: 'lower' \| 'upper', ... }` |

**数据迁移:** 所有 localStorage 数据附带 `_v` 版本号字段。版本升级时在应用启动阶段执行 migration 逻辑，不兼容时自动清理旧数据。

**容量保护:** 每次写入前检测 `localStorage` 剩余空间（通过 try-catch 捕获 `QuotaExceededError`）。空间不足时按 FIFO 自动清理 `devtoolkit:input:*` 中最早的记录，并 Toast 提示用户。

---

## 6. 项目结构

```
src/
├── components/              # 通用 UI 组件 (PascalCase)
│   ├── Layout/              # 三栏布局壳
│   │   ├── CategoryBar.tsx  # 左一栏分类图标
│   │   ├── ToolList.tsx     # 左二栏工具列表
│   │   └── Workspace.tsx    # 右侧主面板容器
│   ├── SearchDialog/        # 全局搜索弹窗
│   ├── Toast/               # Toast 通知组件
│   └── Skeleton/            # 骨架屏组件
├── tools/                   # 每个工具一个文件夹（懒加载入口）
│   ├── JsonFormatter/
│   │   ├── index.tsx        # 组件入口
│   │   └── useJsonFormatter.ts  # 工具逻辑 Hook
│   ├── Base64Codec/
│   ├── UrlCodec/
│   ├── HashGenerator/
│   ├── TimestampConverter/
│   ├── RegexTester/
│   └── JwtDecoder/
├── hooks/                   # 自定义 Hooks
│   ├── useLocalStorage.ts
│   └── useKeyboardShortcut.ts
├── stores/                  # Zustand stores
│   ├── toolStore.ts
│   └── searchStore.ts
├── registry/                # 工具注册表（元数据 + 懒加载映射）
│   └── toolRegistry.ts
├── styles/                  # 全局样式
│   ├── index.css            # CSS 变量 (Design Tokens) + 全局 reset
│   └── monaco-theme.ts      # Monaco Editor 自定义主题
├── locales/                 # i18n 文案（预留）
│   └── zh-CN.json
├── utils/                   # 纯函数工具
│   ├── fuzzySearch.ts       # 模糊搜索算法
│   └── storageHelper.ts     # localStorage 封装（含容量检测）
├── App.tsx                  # 根组件 + 路由
└── main.tsx                 # 入口文件 + PWA 注册
```

---

## 7. 技术架构 (Technical Architecture)

### 7.1 技术选型

| 模块 | 推荐技术 | 版本 | 理由 |
|---|---|---|---|
| **框架** | React + TypeScript | 18.x | 行业标准，强类型保证代码质量 |
| **构建工具** | Vite | 6.x | 极速热更新，构建产物小 |
| **样式方案** | Tailwind CSS | **v4** | 新版 CSS-first 配置，原生 CSS 变量集成更好 |
| **状态管理** | Zustand | 5.x | 轻量，内置 `persist` 中间件处理 localStorage |
| **编辑器组件** | Monaco Editor | — | VS Code 同款引擎，完美 JSON/代码编辑体验 |
| **图标库** | Lucide React | — | 风格清爽，与 Discord 线性图标风格一致 |
| **路由** | React Router | v6 | SPA 路由标准，支持 `lazy()` 懒加载 |
| **PWA** | Vite PWA Plugin | — | 零配置 Service Worker 生成 |
| **测试** | Vitest + Testing Library | — | 与 Vite 深度集成，零配置 |

### 7.2 Tailwind CSS v4 配置要点

```css
/* src/styles/index.css */
@import "tailwindcss";

@theme {
  --color-bg-primary: #36393f;
  --color-bg-secondary: #2f3136;
  --color-bg-tertiary: #202225;
  --color-bg-input: #40444b;
  --color-bg-hover: #3c3f45;
  --color-accent: #5865F2;
  --color-accent-hover: #4752C4;
  --color-text-primary: #dcddde;
  --color-text-secondary: #96989d;
  --color-text-muted: #72767d;
  --color-success: #43B581;
  --color-warning: #FAA61A;
  --color-danger: #F04747;
  --color-divider: #2e3035;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

> Tailwind v4 使用 CSS-first 配置，不再需要 `tailwind.config.js`。暗色模式为唯一主题，无需配置 `darkMode`。

### 7.3 PWA 策略

| 配置项 | 方案 |
|---|---|
| **Service Worker 策略** | `CacheFirst`（核心静态资源），`NetworkFirst`（可选的后续版本检测） |
| **预缓存范围** | 所有 JS/CSS chunk + HTML 入口 + Monaco Editor worker 文件 |
| **运行时缓存** | 无外部 API 调用，不需要运行时缓存策略 |
| **更新检测** | `registerType: 'prompt'`，检测到新 SW 时弹出 Snackbar 提示刷新 |
| **Manifest** | 应用名 "DevToolkit"，主题色 `#202225`，背景色 `#36393f`，图标 192/512px |

---

## 8. 非功能需求 (Non-functional Requirements)

### 8.1 性能

| 指标 | 目标值 |
|---|---|
| 首屏 LCP | < 1.5s |
| 工具切换 | < 100ms（懒加载 chunk < 50KB） |
| 全局搜索响应 | < 16ms（60fps 内完成模糊匹配） |
| 生产构建体积 | 首屏 < 200KB (gzip)，Monaco 按需加载 |

### 8.2 安全性

* **零数据上传**: 严禁将用户输入的任何数据（JWT、密码、代码等）上传到任何服务器。所有逻辑必须在浏览器本地完成。
* **CSP**: 配置 Content-Security-Policy，禁止外部脚本注入。
* **依赖安全**: 生产依赖最小化，定期 `npm audit`。

### 8.3 代码分割

```typescript
// 路由懒加载示例 / Route lazy loading example
// Time: O(1) Space: O(1)
const JsonFormatter = React.lazy(
  () => import('./tools/JsonFormatter')
);
```

每个工具使用 `React.lazy` + `Suspense` 按需加载，确保首屏仅加载布局壳和当前工具。

---

## 9. 测试策略

| 类型 | 工具 | 覆盖范围 |
|---|---|---|
| **单元测试** | Vitest | 所有 `utils/` 纯函数 + 各工具核心逻辑（编解码、格式化等） |
| **组件测试** | Vitest + Testing Library | 关键交互组件（SearchDialog、收藏切换、工具切换） |
| **E2E 测试** | Playwright | 核心用户流程：打开工具 → 输入 → 获取结果 → 复制 |
| **性能基准** | Lighthouse CI | 每次 PR 自动跑分，LCP < 1.5s / Accessibility ≥ 90 / Best Practices 100 |

```bash
# 测试命令 / Test commands
npm run test          # Vitest 单元 + 组件测试
npm run test:e2e      # Playwright E2E
npm run test:perf     # Lighthouse CI
```

---

## 10. 部署方案

| 配置项 | 方案 |
|---|---|
| **部署平台** | Vercel（纯前端免费额度充足，全球 CDN） |
| **CI/CD** | GitHub Actions → `main` 分支推送自动部署 |
| **预览环境** | 每个 PR 自动生成 Preview URL（Vercel 内置） |
| **自定义域名** | 预留，Phase 3 配置 |
| **构建命令** | `npm run build`（Vite 生产构建） |
| **输出目录** | `dist/` |

---

## 11. 路线图 (Roadmap)

### Phase 1 — MVP（预计 2 周）

* [x] 三栏布局基础框架 + 路由系统
* [ ] JSON 处理器（Monaco Editor + 语法校验）
* [ ] Base64 / URL 编解码器
* [ ] 哈希生成器
* [ ] 时间戳转换器
* [ ] 全局搜索弹窗 (Spotlight Search)
* [ ] PWA 基础配置
* [ ] localStorage 持久化

### Phase 2 — 基础工具扩展（预计 3 周）

* [ ] 正则表达式测试器、JWT 解码器
* [ ] UUID/ULID 生成器、颜色转换器
* [ ] Markdown 预览、Diff 对比、CSV ↔ JSON
* [ ] HTML 实体编解码、二维码、Cron 解析
* [ ] 进制转换器、Lorem Ipsum
* [ ] 收藏 + 最近使用功能

### Phase 3 — 品质打磨 + v1.0 发布（预计 1 周）

* [ ] Monaco Editor 自定义 Discord 主题精调
* [ ] 无障碍 (Accessibility) 全面审查
* [ ] i18n 中英双语支持
* [ ] Lighthouse CI 集成 + 性能优化
* [ ] 自定义域名 + SEO meta 标签
* [ ] **发布 v1.0**

### Phase 4 — 高频刚需工具（预计 4 周）

* [ ] JSON ↔ YAML、JSON → TS/Go/Java、JSON ↔ XML（转换类 P0-P1）
* [ ] 大小写转换、Markdown ↔ HTML、图片 → Base64（转换类 P2-P3）
* [ ] SQL 格式化、cURL → 代码、JSON Path、代码截图（代码类 P0-P1）
* [ ] Unicode 编解码、HMAC、bcrypt、AES（加密类）
* [ ] 随机密码生成、Mock 数据生成（生成器类）
* [ ] 字符串统计、文本去重、文本排序、文本提取（文本处理类）
* [ ] 新增分类：`text`（文本处理）、`generate`（生成器）

### Phase 5 — 进阶扩展（预计 3 周）

* [ ] URL 解析器、HTTP 状态码速查、IP 解析、CIDR 计算器（网络类）
* [ ] User-Agent 解析、MIME 速查、API 请求构造器（网络类）
* [ ] JSON 树形可视化、ASCII 表格、Mermaid 预览（可视化类）
* [ ] XML/YAML/TOML 格式化、HTML/CSS/JS 格式化
* [ ] RSA 密钥生成、证书解析
* [ ] 日期差值计算、时区转换器
* [ ] 随机颜色、Favicon 生成、JSON → SQL DDL
* [ ] 新增分类：`network`（网络/DevOps）、`visual`（可视化）

---

> **工具总计:** Phase 1（7 个）+ Phase 2（10 个）+ Phase 4（约 30 个）+ Phase 5（约 20 个）= **67 个工具**
