<div align="center">

# 🌙 SilverMoon

A fast, clean Astro 5 technical blog theme built with Tailwind CSS v4, Expressive Code, and Pagefind, tailored for OpenBMC, Linux kernel/driver, U-Boot, and UEFI engineering notes.

[简体中文](./README.md) | English

[![CI](https://github.com/masterhulab/SilverMoon/actions/workflows/ci.yml/badge.svg)](https://github.com/masterhulab/SilverMoon/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/masterhulab/SilverMoon?include_prereleases&style=flat-square)](https://github.com/masterhulab/SilverMoon/releases)
[![Astro 5](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind-10B981?style=flat-square)](https://pagefind.app/)
[![License: MIT](https://img.shields.io/github/license/masterhulab/SilverMoon?style=flat-square)](./LICENSE)

</div>

## Features

- **Visual System**: OKLCH `--hue`-driven light/dark themes with live palette presets, anti-FOUC initialization, configurable Banner modes (`image` / `minimal` / `none`), and optional dual Banner cross-fade (`banner.image` / `banner.darkImage`).
- **Layouts & Navigation**: Responsive two-column desktop layout and mobile drawer with persistent list / grid / compact view modes, plus automatic `series` aggregation in the navbar and `/series/`.
- **Reading & Developer UX**: Top reading progress bar, circular scroll-progress back-to-top, **Zen Focus Mode (`F`)**, section anchor link copy with toast, smart **Related Posts**, keyboard shortcut guide (`?`), and an annual writing heatmap on `/archive/`.
- **Technical Writing Pipeline**: Expressive Code (with `c` / `dts` / `dtsi` / `bb` / `bbappend` / `kconfig` / `bash` highlighting, line numbers, and collapsible sections), KaTeX math, Mermaid diagrams with live theme sync, admonitions, GitHub repo cards, PhotoSwipe lightbox, and CJK + Latin reading-time calculation.
- **Full-Text Search & Feeds**: Build-time Pagefind index powering a `Ctrl+K` quick modal and dedicated `/search/` page, alongside `/archive/`, `/categories/`, `/tags/`, `/series/`, `/friends/`, `/guestbook/`, `/about/`, and XSL-styled `/rss.xml`.
- **Dual-Repo Sync Friendly**: Theme defaults (`defaults.ts`) stay separated from site overrides (`site.ts`), with non-intrusive CSS/component extension hooks and a built-in `zh-CN` / `en` UI dictionary.

## Quick Start

Requires **Node.js 22+** and **pnpm 10+**.

```bash
git clone https://github.com/masterhulab/SilverMoon.git
cd SilverMoon
pnpm install
pnpm dev
```

Available scripts:

```bash
pnpm dev        # Start local dev server
pnpm lint       # Run Biome format & lint checks
pnpm check      # Run Astro & TypeScript checks
pnpm build      # Build static site & generate Pagefind index
pnpm verify     # Verify dist outputs, links, undefined leaks, and LF
pnpm preview    # Preview built output locally
pnpm new-post "Post Title"
```

## Dual-Repo Sync & Customization

Use **SilverMoon** as your `upstream` theme repository and maintain your personal blog in a separate `origin` repository. Keeping customizations within these boundaries minimizes merge conflicts:

| Purpose | Path | Notes |
| :--- | :--- | :--- |
| Site Overrides | `src/config/site.ts` | Override only your custom fields via `defineSiteConfig({...})`; defaults live in `src/config/defaults.ts` |
| Blogroll | `src/config/friends.ts` | Standalone friend links data |
| UI Language | `src/config/site.ts` (`lang`) | Set `"zh-CN"` or `"en"` to switch UI strings via `src/config/ui.ts` |
| Custom Styles | `src/styles/custom.css` | Loaded last globally for safe style overrides |
| Extension Slots | `src/components/custom/` | `HeadExtra.astro` (analytics), `SidebarExtra.astro` (widgets), `PostFooterExtra.astro` (post footer) |
| Posts & Media | `src/content/posts/` | Markdown/MDX posts; host bulk screenshots on Cloudflare R2 or object storage to keep git history lean |

Sync upstream theme updates into your personal blog repo:

```bash
git remote add upstream https://github.com/masterhulab/SilverMoon.git
git fetch upstream
git merge upstream/master
```

## Project Structure

```text
.
├── public/                 # Static assets, favicons, and RSS XSL stylesheet
├── scripts/new-post.mjs    # New post scaffold CLI
└── src/
    ├── components/
    │   ├── common/         # Pagination and unified Comment (Waline / Twikoo / Giscus)
    │   ├── custom/         # Non-intrusive user extension slots
    │   ├── layout/         # Banner, Footer, Sidebar, HeadMeta, BackToTop
    │   ├── navbar/         # Desktop Navbar, MobileDrawer, ThemeSwitch
    │   ├── post/           # PostCard, TOC, SeriesNav, PhotoSwipe, MermaidInit
    │   └── widgets/        # Sidebar cards and Pagefind SearchModal
    ├── config/             # defaults.ts / site.ts / friends.ts / ui.ts
    ├── content/posts/      # Markdown / MDX posts
    ├── layouts/            # BaseLayout / MainGridLayout / PostLayout
    ├── pages/              # Routes, feeds, taxonomy, and utility pages
    ├── plugins/            # Custom Remark / Rehype plugins
    └── styles/             # OKLCH tokens, effects, prose typography, custom.css
```

## Deployment

Includes `wrangler.jsonc` and `.github/workflows/ci.yml`. For Cloudflare Pages:

- **Production branch**: `master`
- **Build command**: `pnpm build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=22`

## Changelog & License

- Release history: [CHANGELOG.md](./CHANGELOG.md)
- Licensed under the [MIT License](./LICENSE)
