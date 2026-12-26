import type { DeepPartial, SiteConfig } from "@/types/config";

export const defaultSiteConfig: SiteConfig = {
	title: "SilverMoon",
	subtitle: "Technical Notes & Engineering",
	description:
		"A clean, fast Astro 5 technical blog theme tailored for systems, firmware, and engineering notes.",
	keywords: ["Astro", "SilverMoon", "Technical Blog", "Engineering"],
	siteUrl: "https://example.com",
	lang: "zh-CN",
	startYear: 2026,
	theme: {
		defaultHue: 165,
		defaultMode: "system",
		defaultLayout: "list",
	},
	banner: {
		enable: true,
		mode: "image",
		image: "/assets/images/banner.webp",
		darkImage: "",
		homeHeight: "22rem",
		pageHeight: "14rem",
		waves: true,
	},
	profile: {
		name: "SilverMoon",
		avatar: "/assets/images/avatar.gif",
		bio: "Systems & Firmware Engineering Notes.",
		location: "",
		socials: [{ name: "RSS", url: "/rss.xml", icon: "rss" }],
	},
	announcement: {
		enable: false,
		title: "站点公告",
		content: "",
	},
	nav: [
		{ name: "首页", url: "/" },
		{ name: "专题", url: "/series/" },
		{ name: "归档", url: "/archive/" },
		{ name: "搜索", url: "/search/" },
		{ name: "友链", url: "/friends/" },
		{ name: "留言", url: "/guestbook/" },
		{ name: "关于", url: "/about/" },
	],
	license: {
		enable: true,
		name: "CC BY-NC-SA 4.0",
		url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
	},
	comment: {
		provider: "none",
	},
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge<T>(target: T, source: DeepPartial<T>): T {
	if (!isPlainObject(target) || !isPlainObject(source)) {
		return target;
	}
	const result: Record<string, unknown> = { ...target };
	const sourceObj = source as Record<string, unknown>;
	for (const key of Object.keys(sourceObj)) {
		const srcVal = sourceObj[key];
		if (srcVal === undefined) continue;
		const tgtVal = result[key];
		if (Array.isArray(srcVal)) {
			result[key] = [...srcVal];
		} else if (isPlainObject(srcVal) && isPlainObject(tgtVal)) {
			result[key] = deepMerge(tgtVal, srcVal);
		} else {
			result[key] = srcVal;
		}
	}
	return result as T;
}

export function defineSiteConfig(overrides: DeepPartial<SiteConfig>): SiteConfig {
	return deepMerge(defaultSiteConfig, overrides);
}
