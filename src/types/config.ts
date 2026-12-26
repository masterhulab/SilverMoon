export type ThemeMode = "light" | "dark" | "system";
export type PostLayoutMode = "list" | "grid" | "compact";
export type BannerMode = "image" | "minimal" | "none";
export type CommentProvider = "none" | "waline" | "twikoo" | "giscus";

export type DeepPartial<T> = {
	[K in keyof T]?: T[K] extends Array<infer U>
		? U[]
		: T[K] extends object
			? DeepPartial<T[K]>
			: T[K];
};

export interface NavItem {
	name: string;
	url: string;
	external?: boolean;
	children?: NavItem[];
}

export interface SocialLink {
	name: string;
	url: string;
	icon: "github" | "mail" | "rss" | "globe";
}

export interface FriendLink {
	name: string;
	url: string;
	avatar: string;
	description: string;
}

export interface SiteConfig {
	title: string;
	subtitle: string;
	description: string;
	keywords: string[];
	siteUrl: string;
	lang: string;
	startYear: number;
	theme: {
		defaultHue: number;
		defaultMode: ThemeMode;
		defaultLayout: PostLayoutMode;
	};
	banner: {
		enable: boolean;
		mode: BannerMode;
		image: string;
		darkImage?: string;
		homeHeight: string;
		pageHeight: string;
		waves: boolean;
	};
	profile: {
		name: string;
		avatar: string;
		bio: string;
		location: string;
		socials: SocialLink[];
	};
	announcement: {
		enable: boolean;
		title: string;
		content: string;
	};
	nav: NavItem[];
	license: {
		enable: boolean;
		name: string;
		url: string;
	};
	comment: {
		provider: CommentProvider;
		waline?: {
			serverURL: string;
			lang?: string;
		};
		twikoo?: {
			envId: string;
			lang?: string;
		};
		giscus?: {
			repo: string;
			repoId: string;
			category: string;
			categoryId: string;
			mapping?: string;
			lang?: string;
		};
	};
	friends?: FriendLink[];
}
