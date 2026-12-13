# Silvermoon

基于 Astro 5、Tailwind CSS v4、Expressive Code 与 Pagefind 构建的技术博客主题与个人知识库底座，面向 OpenBMC、Linux 内核与驱动、U-Boot、UEFI 等系统工程场景。

## 核心特性

- **视觉与主题**：基于 OKLCH `--hue` 变量的亮/暗双模式与实时调色盘，支持可选双图 Banner（`banner.image` / `banner.darkImage`）交叉淡入与防闪烁加载。
- **多视图与导航**：桌面端双栏 + 移动端抽屉，支持列表 / 网格 / 紧凑三视图持久化；`专题` 导航与专题卡片按文章 `series` 自动聚合。
- **技术写作管线**：Expressive Code（支持 `c` / `dts` / `dtsi` / `bb` / `bbappend` / `kconfig` / `bash`、行号与折叠）、KaTeX 公式、Mermaid 亮/暗自适应图表、Admonition 提示块、GitHub 仓库卡片、PhotoSwipe 图片灯箱与中英文混排字数统计。
- **全文检索与索引**：内置 Pagefind 构建期分片索引，支持 `Ctrl+K` 搜索弹窗与独立 `/search/` 筛选页，提供 `/archive/`、`/categories/`、`/tags/`、`/series/`、`/friends/`、`/guestbook/`、`/about/` 与带 XSL 样式表的 `/rss.xml`。
- **双仓同步与扩展边界**：主题默认配置与个人覆盖分离、无侵入样式与组件插槽，内置 `zh-CN` / `en` 双语 UI 字典。

## 双仓同步与扩展约定

推荐将 **Silvermoon 主题仓** 作为 `upstream`，个人博客仓作为 `origin`。个人博客仓仅维护以下独占目录与扩展入口，即可无冲突合并主题更新：

| 用途 | 路径 | 说明 |
| :--- | :--- | :--- |
| 站点覆盖配置 | `src/config/site.ts` | 通过 `defineSiteConfig({...})` 仅覆盖差异字段，其余继承 `src/config/defaults.ts` |
| 友情链接 | `src/config/friends.ts` | 独立维护友链列表 |
| 界面语言 | `src/config/site.ts` (`lang`) | 设为 `"zh-CN"` 或 `"en"` 自动切换 `src/config/ui.ts` 全站文案 |
| 样式微调 | `src/styles/custom.css` | 全局最后加载的自定义样式覆盖文件 |
| 组件扩展插槽 | `src/components/custom/` | `HeadExtra.astro`（统计脚本）、`SidebarExtra.astro`（侧边栏挂件）、`PostFooterExtra.astro`（文末打赏/说明） |
| 文章与配图 | `src/content/posts/` | 文章正文；大量截图建议托管至 Cloudflare R2 / 对象存储并用外链引入，避免 Git 仓库膨胀 |

## 本地开发

```bash
pnpm install
pnpm dev        # 启动开发服务器
pnpm lint       # Biome 格式与静态检查
pnpm check      # Astro 与 TypeScript 类型检查
pnpm build      # 构建静态站点并生成 Pagefind 索引
pnpm preview    # 本地预览构建产物
pnpm new-post "文章标题"
```

## 部署

内置 `wrangler.jsonc` 与 `.github/workflows/ci.yml`。在 Cloudflare Pages 连接仓库时，构建命令设为 `pnpm build`，输出目录设为 `dist`，环境变量设置 `NODE_VERSION=22`。

## License

[MIT](./LICENSE)
