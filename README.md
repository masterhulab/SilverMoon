<div align="center">

# 🌙 SilverMoon

基于 Astro 5、Tailwind CSS v4、Expressive Code 与 Pagefind 构建的技术博客主题与知识库底座，面向 OpenBMC、Linux 内核与驱动、U-Boot、UEFI 等系统工程写作。

简体中文 | [English](./README.en.md)

[![CI](https://github.com/masterhulab/SilverMoon/actions/workflows/ci.yml/badge.svg)](https://github.com/masterhulab/SilverMoon/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/masterhulab/SilverMoon?include_prereleases&style=flat-square)](https://github.com/masterhulab/SilverMoon/releases)
[![Astro 5](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind-10B981?style=flat-square)](https://pagefind.app/)
[![License: MIT](https://img.shields.io/github/license/masterhulab/SilverMoon?style=flat-square)](./LICENSE)

</div>

## 核心特性

- **视觉与主题**：基于 OKLCH `--hue` 变量的亮/暗双模式与实时调色盘，支持三种 Banner 模式（`image` / `minimal` / `none`）、可选双图交叉淡入与防闪烁初始化。
- **多视图与导航**：桌面端双栏与移动端抽屉导航，支持列表 / 网格 / 紧凑三视图持久化；`专题` 下拉与专题页按文章 `series` 自动聚合排序。
- **沉浸阅读与极客效率**：阅读进度条、圆形滚动进度返回顶部、**专注阅读模式（`F`）**、章节锚点一键复制 Toast、智能**相关文章推荐**、开发者快捷键速查面板（`?`）与年度写作热力图。
- **技术写作管线**：Expressive Code（支持 `c` / `dts` / `dtsi` / `bb` / `bbappend` / `kconfig` / `bash`、行号与代码块折叠）、KaTeX 公式、Mermaid 亮/暗主题自适应图表、Admonition 提示块、GitHub 仓库卡片、PhotoSwipe 灯箱及中英文混排字数统计。
- **全文检索与归档**：内置 Pagefind 构建期分片索引，提供 `Ctrl+K` 搜索弹窗与独立 `/search/` 筛选页，完整覆盖 `/archive/`、`/categories/`、`/tags/`、`/series/`、`/friends/`、`/guestbook/`、`/about/` 与带 XSL 样式表的 `/rss.xml`。
- **双仓同步与扩展边界**：主题默认配置与个人覆盖分离，支持无侵入样式与组件插槽，内置 `zh-CN` / `en` 双语界面字典。

## 快速开始

需要 **Node.js 22+** 与 **pnpm 10+**。

```bash
git clone https://github.com/masterhulab/SilverMoon.git
cd SilverMoon
pnpm install
pnpm dev
```

常用命令：

```bash
pnpm dev        # 启动开发服务器
pnpm lint       # Biome 格式与静态规则检查
pnpm check      # Astro 与 TypeScript 类型检查
pnpm build      # 构建静态站点并生成 Pagefind 索引
pnpm verify     # 校验产物完整性、断链、undefined 泄漏与 LF 换行
pnpm preview    # 本地预览构建产物
pnpm new-post "文章标题"
```

## 双仓同步与扩展约定

推荐将 **SilverMoon** 作为上游主题仓（`upstream`），个人博客仓库作为下游（`origin`）。日常只需维护以下扩展入口，即可平滑合并主题更新：

| 用途 | 路径 | 说明 |
| :--- | :--- | :--- |
| 站点覆盖配置 | `src/config/site.ts` | 通过 `defineSiteConfig({...})` 仅覆盖差异字段，其余继承 `src/config/defaults.ts` |
| 友情链接 | `src/config/friends.ts` | 独立维护友链列表 |
| 界面语言 | `src/config/site.ts` (`lang`) | 设为 `"zh-CN"` 或 `"en"` 自动切换 `src/config/ui.ts` 全站文案 |
| 样式微调 | `src/styles/custom.css` | 全局最后加载的自定义样式覆盖文件 |
| 组件扩展插槽 | `src/components/custom/` | `HeadExtra.astro`（统计脚本）、`SidebarExtra.astro`（侧边栏挂件）、`PostFooterExtra.astro`（文末附加内容） |
| 文章与配图 | `src/content/posts/` | 文章正文；批量截图建议托管至 Cloudflare R2 或对象存储并用外链引入，避免仓库体积膨胀 |

在个人博客仓关联并同步上游更新：

```bash
git remote add upstream https://github.com/masterhulab/SilverMoon.git
git fetch upstream
git merge upstream/master
```

## 目录结构

```text
.
├── public/                 # 静态资源、Favicon 与 RSS XSL 样式表
├── scripts/new-post.mjs    # 新建文章脚手架
└── src/
    ├── components/
    │   ├── common/         # 分页、统一评论组件（Waline / Twikoo / Giscus）
    │   ├── custom/         # 用户无侵入扩展插槽
    │   ├── layout/         # Banner、Footer、Sidebar、SEO Meta、返回顶部
    │   ├── navbar/         # 桌面导航栏、移动端抽屉、主题切换器
    │   ├── post/           # 文章卡片、TOC 目录、系列导航、灯箱与 Mermaid 初始化
    │   └── widgets/        # 侧边栏卡片与 Pagefind 搜索弹窗
    ├── config/             # defaults.ts / site.ts / friends.ts / ui.ts
    ├── content/posts/      # Markdown / MDX 技术文章目录
    ├── layouts/            # BaseLayout / MainGridLayout / PostLayout
    ├── pages/              # 首页、归档、分类、标签、专题、搜索、RSS 与功能页
    ├── plugins/            # Remark / Rehype 扩展插件
    └── styles/             # Tailwind Tokens、效果样式、Prose 排版与 custom.css
```

## 部署

内置 `wrangler.jsonc` 与 `.github/workflows/ci.yml`。连接 Cloudflare Pages 时按如下参数配置：

- **Production branch**：`master`
- **Build command**：`pnpm build`
- **Build output directory**：`dist`
- **Environment variable**：`NODE_VERSION=22`

## 变更记录与协议

- 详细版本记录见 [CHANGELOG.md](./CHANGELOG.md)
- 基于 [MIT License](./LICENSE) 开源
