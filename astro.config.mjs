import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkDirective from "remark-directive";
import remarkMath from "remark-math";
import { remarkAdmonition } from "./src/plugins/remark-admonition.mjs";
import { remarkExcerpt } from "./src/plugins/remark-excerpt.js";
import { remarkGithubAlerts } from "./src/plugins/remark-github-alerts.mjs";
import { remarkGithubCard } from "./src/plugins/remark-github-card.mjs";
import { remarkMermaid } from "./src/plugins/remark-mermaid.mjs";
import { remarkReadingTime } from "./src/plugins/remark-reading-time.mjs";

export default defineConfig({
	site: "https://www.blog.masterhu.com.cn",
	base: "/",
	trailingSlash: "always",
	integrations: [
		expressiveCode({
			themes: ["github-dark", "github-light"],
			useDarkModeMediaQuery: false,
			themeCssSelector: (theme) => `[data-theme='${theme.name}']`,
			plugins: [pluginCollapsibleSections(), pluginLineNumbers()],
			shiki: {
				langAlias: {
					dts: "c",
					dtsi: "c",
					bb: "python",
					bbappend: "python",
					kconfig: "makefile",
				},
			},
			defaultProps: {
				wrap: false,
				overridesByLang: {
					shellsession: { showLineNumbers: false },
				},
			},
			styleOverrides: {
				borderRadius: "0.75rem",
				codeFontSize: "0.875rem",
				codeFontFamily:
					"'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
			},
		}),
		mdx(),
		sitemap(),
	],
	markdown: {
		remarkPlugins: [
			remarkMath,
			remarkReadingTime,
			remarkExcerpt,
			remarkGithubAlerts,
			remarkDirective,
			remarkAdmonition,
			remarkGithubCard,
			remarkMermaid,
		],
		rehypePlugins: [
			rehypeKatex,
			rehypeSlug,
			[
				rehypeAutolinkHeadings,
				{
					behavior: "append",
					properties: {
						className: ["heading-anchor"],
						"aria-label": "标题锚点",
					},
					content: {
						type: "text",
						value: "#",
					},
				},
			],
		],
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
