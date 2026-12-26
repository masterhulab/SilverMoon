export interface FocusCardItem {
	title: string;
	desc: string;
	icon: "cpu" | "layers" | "terminal";
}

export interface UiStrings {
	navHome: string;
	navSeries: string;
	navArchive: string;
	navSearch: string;
	navFriends: string;
	navGuestbook: string;
	navAbout: string;
	search: string;
	searchAria: string;
	searchShortcutTitle: string;
	searchShortcutNav: string;
	searchShortcutOpen: string;
	searchShortcutClose: string;
	searchQuickHint: string;
	backToTop: string;
	openMenu: string;
	closeMenu: string;
	mobileNavAria: string;
	mainNavAria: string;
	tocTitle: string;
	openToc: string;
	closeToc: string;
	layoutList: string;
	layoutGrid: string;
	layoutCompact: string;
	themeToggleAria: string;
	hueToggleAria: string;
	hueTitle: string;
	huePresets: string;
	hueReset: string;
	themeLight: string;
	themeDark: string;
	themeSystem: string;
	allPosts: string;
	viewAll: string;
	readMore: string;
	emptyPosts: string;
	pinned: string;
	minutesUnit: string;
	wordsUnit: string;
	publishedAt: string;
	updatedAt: string;
	seriesPrefix: string;
	seriesCountUnit: string;
	backToSeries: string;
	chapterPrefix: string;
	latestPostPrefix: string;
	prevPost: string;
	nextPost: string;
	postNavAria: string;
	prevPage: string;
	nextPage: string;
	paginationAria: string;
	categories: string;
	tags: string;
	series: string;
	siteStats: string;
	statsPosts: string;
	statsSeries: string;
	statsTaxonomy: string;
	statsRunningDays: string;
	statsTotalWords: string;
	copyLink: string;
	copied: string;
	author: string;
	publishDate: string;
	licenseLabel: string;
	commentsTitle: string;
	commentLoadFailed: string;
	searchModalPlaceholder: string;
	searchModalHint: string;
	searchPageTitle: string;
	searchPageSubtitle: string;
	searchPagePlaceholder: string;
	searchQuickFilter: string;
	searchPageHint: string;
	searchLoading: string;
	searchNoResult: string;
	searchDevHint: string;
	searchFoundPrefix: string;
	searchFoundSuffix: string;
	archiveTitle: string;
	archiveSubtitlePrefix: string;
	archiveSubtitleSuffix: string;
	archiveEmpty: string;
	friendsTitle: string;
	friendsSubtitle: string;
	friendsApplyTitle: string;
	friendsApplyDesc: string;
	friendsApplyAction: string;
	guestbookTitle: string;
	guestbookSubtitle: string;
	guestbookIntro: string;
	guestbookTemplateTitle: string;
	copyTemplate: string;
	aboutTitle: string;
	aboutHeroTitle: string;
	aboutHeroBody: string;
	aboutFocusTitle: string;
	aboutStackTitle: string;
	aboutStackDesc: string;
	aboutFocusCards: FocusCardItem[];
	aboutGithubBtn: string;
	aboutRssBtn: string;
	seriesPageTitle: string;
	seriesPageSubtitle: string;
	seriesViewChapters: string;
	seriesEmpty: string;
	notFoundTitle: string;
	notFoundSubtitle: string;
	notFoundDesc: string;
	backHome: string;
	viewArchive: string;
	categoryTitlePrefix: string;
	tagTitlePrefix: string;
	seriesTitlePrefix: string;
	countPrefix: string;
	countSuffix: string;
	seriesOrderedSuffix: string;
	pagePrefix: string;
	pageSuffix: string;
	relatedPostsTitle: string;
	zenModeEnable: string;
	zenModeExit: string;
	anchorCopied: string;
	shortcutsTitle: string;
	shortcutsBtnLabel: string;
	shortcutsOpenSearch: string;
	shortcutsToggleTheme: string;
	shortcutsToggleZen: string;
	shortcutsBackTop: string;
	shortcutsShowHelp: string;
	shortcutsCloseModal: string;
	heatmapTitle: string;
	heatmapLess: string;
	heatmapMore: string;
	heatmapTooltipUnit: string;
}

const UI_DICTIONARIES: Record<"zh-CN" | "en", UiStrings> = {
	"zh-CN": {
		navHome: "首页",
		navSeries: "专题",
		navArchive: "归档",
		navSearch: "搜索",
		navFriends: "友链",
		navGuestbook: "留言",
		navAbout: "关于",
		search: "搜索",
		searchAria: "搜索文章",
		searchShortcutTitle: "搜索 (Ctrl+K 或 /)",
		searchShortcutNav: "选择",
		searchShortcutOpen: "打开",
		searchShortcutClose: "关闭",
		searchQuickHint: "快捷检索",
		backToTop: "返回顶部",
		openMenu: "打开菜单",
		closeMenu: "关闭菜单",
		mobileNavAria: "移动端导航",
		mainNavAria: "主导航",
		tocTitle: "文章目录",
		openToc: "打开文章目录",
		closeToc: "关闭目录",
		layoutList: "列表视图",
		layoutGrid: "网格视图",
		layoutCompact: "紧凑视图",
		themeToggleAria: "切换亮暗主题",
		hueToggleAria: "调整主题色",
		hueTitle: "主题色相 (Hue)",
		huePresets: "精选配色",
		hueReset: "恢复默认",
		themeLight: "亮色模式",
		themeDark: "暗色模式",
		themeSystem: "跟随系统",
		allPosts: "全部文章",
		viewAll: "全部",
		readMore: "阅读全文",
		emptyPosts: "暂无已发布的文章。",
		pinned: "置顶",
		minutesUnit: "分钟",
		wordsUnit: "字",
		publishedAt: "发布于",
		updatedAt: "更新于",
		seriesPrefix: "专题：",
		seriesCountUnit: "篇",
		backToSeries: "返回全部专题",
		chapterPrefix: "第 ",
		latestPostPrefix: "最新：",
		prevPost: "上一篇",
		nextPost: "下一篇",
		postNavAria: "上下篇导航",
		prevPage: "上一页",
		nextPage: "下一页",
		paginationAria: "分页导航",
		categories: "分类",
		tags: "标签",
		series: "技术专题",
		siteStats: "站点统计",
		statsPosts: "文章总数",
		statsSeries: "技术专题",
		statsTaxonomy: "分类 / 标签",
		statsRunningDays: "运行天数",
		statsTotalWords: "全站总字数",
		copyLink: "复制链接",
		copied: "已复制",
		author: "作者",
		publishDate: "发布时间",
		licenseLabel: "许可协议",
		commentsTitle: "评论交流",
		commentLoadFailed: "评论组件加载失败，请检查网络或配置。",
		searchModalPlaceholder: "搜索文章标题、OpenBMC、Linux、U-Boot、UEFI...",
		searchModalHint: "输入关键词开始搜索（按 Esc 关闭）",
		searchPageTitle: "搜索",
		searchPageSubtitle: "基于 Pagefind 的全站静态检索",
		searchPagePlaceholder: "输入关键词，如 OpenBMC、DTS、U-Boot、UEFI...",
		searchQuickFilter: "快速筛选：",
		searchPageHint: "输入关键词或点击上方标签进行检索",
		searchLoading: "正在检索...",
		searchNoResult: "未找到匹配的文章。",
		searchDevHint: "搜索索引仅在构建后（pnpm build / preview）可用。",
		searchFoundPrefix: "共找到 ",
		searchFoundSuffix: " 篇匹配文章",
		archiveTitle: "归档",
		archiveSubtitlePrefix: "共 ",
		archiveSubtitleSuffix: " 篇技术记录",
		archiveEmpty: "暂无归档文章。",
		friendsTitle: "友情链接",
		friendsSubtitle: "技术社区、官方文档与同行站点",
		friendsApplyTitle: "申请交换友链",
		friendsApplyDesc: "欢迎嵌入式、系统工程、Linux 内核与开源技术博客交换友链。",
		friendsApplyAction: "前往留言板",
		guestbookTitle: "留言板",
		guestbookSubtitle: "欢迎交流嵌入式开发与技术问题",
		guestbookIntro:
			"如果你对 OpenBMC、Linux 驱动、U-Boot 或 UEFI 相关文章有疑问，或者希望交换友链，欢迎在下方留言。",
		guestbookTemplateTitle: "友链交换格式示例",
		copyTemplate: "复制模板",
		aboutTitle: "关于",
		aboutHeroTitle: "关于作者与站点",
		aboutHeroBody: "记录嵌入式系统与底层固件研发过程中的工程实践、芯片 bring-up 与问题排查笔记。",
		aboutFocusTitle: "关注方向",
		aboutStackTitle: "站点技术栈",
		aboutStackDesc:
			"主题源码与个人内容完全解耦，支持无侵入样式/组件扩展、静态全文检索与亮/暗双模式自适应。",
		aboutFocusCards: [
			{
				title: "OpenBMC",
				desc: "Yocto/BitBake 配方开发、D-Bus 接口、Entity-Manager、Phosphor 服务与 WebUI 定制。",
				icon: "layers",
			},
			{
				title: "Linux 内核与驱动",
				desc: "Device Tree 编写与调试、I2C/SPI/GPIO/PWM/hwmon 子系统与板级 bring-up。",
				icon: "cpu",
			},
			{
				title: "U-Boot 与 UEFI",
				desc: "U-Boot 移植、FDT 调试、UEFI/EDK2 PI 引导阶段与底层固件初始化。",
				icon: "terminal",
			},
		],
		aboutGithubBtn: "访问 GitHub",
		aboutRssBtn: "订阅 RSS",
		seriesPageTitle: "技术专题",
		seriesPageSubtitle: "系统化的底层固件与内核学习路径",
		seriesViewChapters: "点击查看专题目录",
		seriesEmpty: "暂无技术专题。",
		notFoundTitle: "页面未找到",
		notFoundSubtitle: "请求的页面不存在或已移动",
		notFoundDesc: "未找到对应资源，请检查链接或返回首页继续浏览。",
		backHome: "返回首页",
		viewArchive: "查看归档",
		categoryTitlePrefix: "分类：",
		tagTitlePrefix: "标签：",
		seriesTitlePrefix: "专题：",
		countPrefix: "共 ",
		countSuffix: " 篇文章",
		seriesOrderedSuffix: " 篇（按章节顺序排列）",
		pagePrefix: "第 ",
		pageSuffix: " 页",
		relatedPostsTitle: "相关文章",
		zenModeEnable: "专注阅读",
		zenModeExit: "退出专注",
		anchorCopied: "章节链接已复制",
		shortcutsTitle: "快捷键速查",
		shortcutsBtnLabel: "快捷键",
		shortcutsOpenSearch: "打开全局搜索",
		shortcutsToggleTheme: "切换亮 / 暗主题",
		shortcutsToggleZen: "切换专注阅读模式（文章页）",
		shortcutsBackTop: "平滑返回顶部",
		shortcutsShowHelp: "打开 / 关闭此面板",
		shortcutsCloseModal: "关闭弹窗 / 抽屉",
		heatmapTitle: "年度写作活跃度",
		heatmapLess: "少",
		heatmapMore: "多",
		heatmapTooltipUnit: "篇文章",
	},
	en: {
		navHome: "Home",
		navSeries: "Series",
		navArchive: "Archive",
		navSearch: "Search",
		navFriends: "Friends",
		navGuestbook: "Guestbook",
		navAbout: "About",
		search: "Search",
		searchAria: "Search posts",
		searchShortcutTitle: "Search (Ctrl+K or /)",
		searchShortcutNav: "Navigate",
		searchShortcutOpen: "Open",
		searchShortcutClose: "Close",
		searchQuickHint: "Quick filters",
		backToTop: "Back to top",
		openMenu: "Open menu",
		closeMenu: "Close menu",
		mobileNavAria: "Mobile navigation",
		mainNavAria: "Main navigation",
		tocTitle: "Table of Contents",
		openToc: "Open table of contents",
		closeToc: "Close table of contents",
		layoutList: "List view",
		layoutGrid: "Grid view",
		layoutCompact: "Compact view",
		themeToggleAria: "Toggle theme mode",
		hueToggleAria: "Adjust theme hue",
		hueTitle: "Theme Hue",
		huePresets: "Presets",
		hueReset: "Reset to default",
		themeLight: "Light mode",
		themeDark: "Dark mode",
		themeSystem: "System theme",
		allPosts: "All Posts",
		viewAll: "All",
		readMore: "Read more",
		emptyPosts: "No published posts yet.",
		pinned: "Pinned",
		minutesUnit: "min read",
		wordsUnit: "words",
		publishedAt: "Published",
		updatedAt: "Updated",
		seriesPrefix: "Series: ",
		seriesCountUnit: "posts",
		backToSeries: "All Series",
		chapterPrefix: "Ch. ",
		latestPostPrefix: "Latest: ",
		prevPost: "Previous",
		nextPost: "Next",
		postNavAria: "Previous and next post",
		prevPage: "Previous page",
		nextPage: "Next page",
		paginationAria: "Pagination",
		categories: "Categories",
		tags: "Tags",
		series: "Series",
		siteStats: "Site Stats",
		statsPosts: "Posts",
		statsSeries: "Series",
		statsTaxonomy: "Categories / Tags",
		statsRunningDays: "Days Online",
		statsTotalWords: "Total Words",
		copyLink: "Copy link",
		copied: "Copied",
		author: "Author",
		publishDate: "Published",
		licenseLabel: "License",
		commentsTitle: "Comments",
		commentLoadFailed: "Failed to load comments. Please check your network or configuration.",
		searchModalPlaceholder: "Search titles, OpenBMC, Linux, U-Boot, UEFI...",
		searchModalHint: "Type keywords to search (press Esc to close)",
		searchPageTitle: "Search",
		searchPageSubtitle: "Static full-text search powered by Pagefind",
		searchPagePlaceholder: "Enter keywords such as OpenBMC, DTS, U-Boot, UEFI...",
		searchQuickFilter: "Quick filters:",
		searchPageHint: "Enter keywords or select a filter chip above",
		searchLoading: "Searching...",
		searchNoResult: "No matching posts found.",
		searchDevHint: "Search index is available after building (pnpm build / preview).",
		searchFoundPrefix: "Found ",
		searchFoundSuffix: " matching post(s)",
		archiveTitle: "Archive",
		archiveSubtitlePrefix: "",
		archiveSubtitleSuffix: " technical posts in total",
		archiveEmpty: "No archived posts yet.",
		friendsTitle: "Friends",
		friendsSubtitle: "Official docs, communities, and fellow engineering blogs",
		friendsApplyTitle: "Exchange Links",
		friendsApplyDesc:
			"Embedded systems, Linux kernel, firmware, and open-source blogs are welcome.",
		friendsApplyAction: "Go to Guestbook",
		guestbookTitle: "Guestbook",
		guestbookSubtitle: "Feel free to leave a note or ask technical questions",
		guestbookIntro:
			"Have questions about OpenBMC, Linux drivers, U-Boot, or UEFI posts, or want to exchange blog links? Leave a message below.",
		guestbookTemplateTitle: "Friend Link Format",
		copyTemplate: "Copy template",
		aboutTitle: "About",
		aboutHeroTitle: "About Author & Site",
		aboutHeroBody:
			"Engineering notes covering embedded systems, firmware bring-up, debugging workflows, and open-source tooling.",
		aboutFocusTitle: "Focus Areas",
		aboutStackTitle: "Tech Stack",
		aboutStackDesc:
			"Theme core stays decoupled from site overrides with CSS/component hooks, static full-text search, and adaptive light/dark styling.",
		aboutFocusCards: [
			{
				title: "OpenBMC",
				desc: "Yocto/BitBake recipes, D-Bus interfaces, Entity-Manager, Phosphor services, and WebUI customization.",
				icon: "layers",
			},
			{
				title: "Linux Kernel & Drivers",
				desc: "Device Tree authoring, I2C/SPI/GPIO/PWM/hwmon subsystems, and board-level bring-up.",
				icon: "cpu",
			},
			{
				title: "U-Boot & UEFI",
				desc: "U-Boot porting, FDT debugging, UEFI/EDK2 PI boot phases, and low-level firmware initialization.",
				icon: "terminal",
			},
		],
		aboutGithubBtn: "Visit GitHub",
		aboutRssBtn: "Subscribe RSS",
		seriesPageTitle: "Technical Series",
		seriesPageSubtitle: "Structured guides for firmware and kernel engineering",
		seriesViewChapters: "View series chapters",
		seriesEmpty: "No technical series yet.",
		notFoundTitle: "Page Not Found",
		notFoundSubtitle: "The requested page does not exist or has moved",
		notFoundDesc: "The requested resource could not be found. Return home or browse the archive.",
		backHome: "Back to Home",
		viewArchive: "View Archive",
		categoryTitlePrefix: "Category: ",
		tagTitlePrefix: "Tag: ",
		seriesTitlePrefix: "Series: ",
		countPrefix: "",
		countSuffix: " post(s)",
		seriesOrderedSuffix: " post(s) in reading order",
		pagePrefix: "Page ",
		pageSuffix: "",
		relatedPostsTitle: "Related Posts",
		zenModeEnable: "Focus mode",
		zenModeExit: "Exit focus",
		anchorCopied: "Section link copied",
		shortcutsTitle: "Keyboard Shortcuts",
		shortcutsBtnLabel: "Shortcuts",
		shortcutsOpenSearch: "Open global search",
		shortcutsToggleTheme: "Toggle light / dark theme",
		shortcutsToggleZen: "Toggle focus reading mode (posts)",
		shortcutsBackTop: "Scroll smoothly to top",
		shortcutsShowHelp: "Toggle this help dialog",
		shortcutsCloseModal: "Close modal / drawer",
		heatmapTitle: "Writing Activity",
		heatmapLess: "Less",
		heatmapMore: "More",
		heatmapTooltipUnit: "post(s)",
	},
};

export function getUi(lang = "zh-CN"): UiStrings {
	return lang.toLowerCase().startsWith("zh") ? UI_DICTIONARIES["zh-CN"] : UI_DICTIONARIES.en;
}

const DEFAULT_NAV_LABELS: Record<string, { zh: string; key: keyof UiStrings }> = {
	"/": { zh: "首页", key: "navHome" },
	"/series/": { zh: "专题", key: "navSeries" },
	"/archive/": { zh: "归档", key: "navArchive" },
	"/search/": { zh: "搜索", key: "navSearch" },
	"/friends/": { zh: "友链", key: "navFriends" },
	"/guestbook/": { zh: "留言", key: "navGuestbook" },
	"/about/": { zh: "关于", key: "navAbout" },
};

export function resolveNavLabel(url: string, name: string, ui: UiStrings): string {
	const entry = DEFAULT_NAV_LABELS[url];
	if (entry && name === entry.zh) {
		return String(ui[entry.key]);
	}
	return name;
}
