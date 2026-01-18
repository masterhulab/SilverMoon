import { defineSiteConfig } from "@/config/defaults";

export const siteConfig = defineSiteConfig({
	title: "Masterhu Blog",
	subtitle: "OpenBMC · Linux · U-Boot · UEFI",
	description:
		"专注于嵌入式系统与底层固件研发的技术笔记，涵盖 OpenBMC、Linux 内核与驱动、U-Boot 移植及 UEFI 固件开发实践。",
	keywords: ["OpenBMC", "Linux Kernel", "U-Boot", "UEFI", "Embedded", "Yocto"],
	siteUrl: "https://www.blog.masterhu.com.cn",
	startYear: 2025,
	profile: {
		name: "Masterhu",
		bio: "Embedded Systems & Firmware Engineer. Focus on OpenBMC, Linux, U-Boot & UEFI.",
		location: "China",
		socials: [
			{ name: "GitHub", url: "https://github.com/masterhulab", icon: "github" },
			{ name: "RSS", url: "/rss.xml", icon: "rss" },
		],
	},
	announcement: {
		enable: true,
		title: "站点公告",
		content: "主要记录 OpenBMC、Linux 驱动、U-Boot 与 UEFI 工程实践及问题排查过程。",
	},
	comment: {
		provider: "waline",
		waline: {
			serverURL: "https://waline.vercel.app",
			lang: "zh-CN",
		},
	},
});
