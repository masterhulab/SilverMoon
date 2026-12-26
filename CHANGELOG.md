# Changelog

## [v1.1.0] - 2026-12-26

### Added
- Configurable `banner.mode` (`"image"` / `"minimal"` / `"none"`), global `Toast` notifications, and one-click section heading anchor copy
- Desktop **Zen Focus Mode** (`F` shortcut + persisted toggle), smart **Related Posts** recommendation engine, and developer **Keyboard Shortcuts** modal (`?` shortcut)
- Pure CSS/HTML **Annual Writing Heatmap** on `/archive/` driven by OKLCH `--primary` tokens
- Automated `pnpm verify` site integrity gate (`scripts/verify-site.mjs`) integrated into GitHub Actions CI

## [v1.0.0] - 2026-12-13

### Added
- Completed SilverMoon theme architecture with `defaults.ts` / `defineSiteConfig()`, standalone `friends.ts`, `custom.css`, `HeadExtra` / `SidebarExtra` / `PostFooterExtra` slots, and `zh-CN` / `en` UI dictionary (`src/config/ui.ts`)
- Optional light/dark dual Banner images (`banner.image` and `banner.darkImage`), MIT `LICENSE`, RSS XSL stylesheet (`public/rss.xsl`), `scripts/new-post.mjs`, and GitHub Actions CI

## [v0.5.0] - 2026-10-25

### Added
- Pagefind `Ctrl+K` `SearchModal` and dedicated `/search/` page with `<mark>` match highlights and race/XSS protection
- `/archive/` timeline, `/categories/`, `/tags/`, `/series/`, `/friends/`, `/guestbook/`, `/about/`, `/404`, `/rss.xml`, and `robots.txt`

## [v0.4.0] - 2026-08-30

### Added
- `PostLayout` and `/posts/[...slug]` route with single `<h1>` semantics
- Interactive `TableOfContents` and mobile `FloatingTOC`, `SeriesNav`, `PostNav`, `LicenseCard`, PhotoSwipe lightbox, and unified `Comment` widget (Waline, Twikoo, Giscus)

## [v0.3.0] - 2026-06-14

### Added
- `WidgetLayout`, `ProfileCard`, `AnnouncementCard`, `SeriesCard`, `CategoriesCard`, `TagsCard`, and `SiteStatsCard`
- `PostCard`, `LayoutSwitch` (list / grid / compact persistence), `Pagination`, and `[...page].astro`

## [v0.2.0] - 2026-04-12

### Added
- Blog content collection schema (`src/content.config.ts`) with `series` support and initial OpenBMC / Linux DTS posts
- Expressive Code (with `dts`/`bb`/`kconfig` aliases), KaTeX, CJK/Latin `remark-reading-time`, `remark-excerpt`, `remark-admonition`, GitHub Alerts, `::github` cards, and Mermaid dark/light sync

## [v0.1.0] - 2026-02-14

### Added
- SilverMoon Astro 5, Tailwind CSS v4, TypeScript strict, and Biome 2.6 project foundation
- OKLCH `--hue` design tokens, anti-FOUC theme initialization, `BaseLayout`, `Navbar`, `MobileDrawer`, `ThemeSwitch`, `Banner`, `Footer`, `BackToTop`, and `MainGridLayout`

[v1.1.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v1.1.0
[v1.0.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v1.0.0
[v0.5.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v0.5.0
[v0.4.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v0.4.0
[v0.3.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v0.3.0
[v0.2.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v0.2.0
[v0.1.0]: https://github.com/masterhulab/SilverMoon/releases/tag/v0.1.0
