export interface UiStrings {
	search: string;
	searchAria: string;
	searchShortcutTitle: string;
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
	hueReset: string;
	themeLight: string;
	themeDark: string;
	themeSystem: string;
	allPosts: string;
	emptyPosts: string;
	pinned: string;
	minutesUnit: string;
	wordsUnit: string;
	publishedAt: string;
	updatedAt: string;
	seriesPrefix: string;
	seriesCountUnit: string;
	prevPost: string;
	nextPost: string;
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
	guestbookTitle: string;
	guestbookSubtitle: string;
	aboutTitle: string;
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
}

const UI_DICTIONARIES: Record<"zh-CN" | "en", UiStrings> = {
	"zh-CN": {
		search: "搜索",
		searchAria: "搜索文章",
		searchShortcutTitle: "搜索 (Ctrl+K)",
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
		hueReset: "恢复默认",
		themeLight: "亮色模式",
		themeDark: "暗色模式",
		themeSystem: "跟随系统",
		allPosts: "全部文章",
		emptyPosts: "暂无已发布的文章。",
		pinned: "置顶",
		minutesUnit: "分钟",
		wordsUnit: "字",
		publishedAt: "发布于",
		updatedAt: "更新于",
		seriesPrefix: "专题：",
		seriesCountUnit: "篇",
		prevPost: "上一篇",
		nextPost: "下一篇",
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
		copyLink: "复制链接",
		copied: "已复制",
		author: "作者",
		publishDate: "发布时间",
		licenseLabel: "许可协议",
		commentsTitle: "评论交流",
		commentLoadFailed: "评论组件加载失败，请检查网络或配置。",
		searchModalPlaceholder: "搜索文章标题、OpenBMC、Linux、U-Boot...",
		searchModalHint: "输入关键词开始搜索（按 Esc 关闭）",
		searchPageTitle: "搜索",
		searchPageSubtitle: "基于 Pagefind 的全站静态检索",
		searchPagePlaceholder: "输入关键词，如 OpenBMC、DTS、U-Boot...",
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
		friendsSubtitle: "技术社区与同行站点",
		guestbookTitle: "留言板",
		guestbookSubtitle: "欢迎交流嵌入式开发与技术问题",
		aboutTitle: "关于",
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
	},
	en: {
		search: "Search",
		searchAria: "Search posts",
		searchShortcutTitle: "Search (Ctrl+K)",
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
		hueReset: "Reset to default",
		themeLight: "Light mode",
		themeDark: "Dark mode",
		themeSystem: "System theme",
		allPosts: "All Posts",
		emptyPosts: "No published posts yet.",
		pinned: "Pinned",
		minutesUnit: "min read",
		wordsUnit: "words",
		publishedAt: "Published",
		updatedAt: "Updated",
		seriesPrefix: "Series: ",
		seriesCountUnit: "posts",
		prevPost: "Previous",
		nextPost: "Next",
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
		copyLink: "Copy link",
		copied: "Copied",
		author: "Author",
		publishDate: "Published",
		licenseLabel: "License",
		commentsTitle: "Comments",
		commentLoadFailed: "Failed to load comments. Please check your network or configuration.",
		searchModalPlaceholder: "Search titles, OpenBMC, Linux, U-Boot...",
		searchModalHint: "Type keywords to search (press Esc to close)",
		searchPageTitle: "Search",
		searchPageSubtitle: "Static full-text search powered by Pagefind",
		searchPagePlaceholder: "Enter keywords such as OpenBMC, DTS, U-Boot...",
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
		friendsSubtitle: "Engineering communities and fellow blogs",
		guestbookTitle: "Guestbook",
		guestbookSubtitle: "Feel free to leave a note or ask technical questions",
		aboutTitle: "About",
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
	},
};

export function getUi(lang = "zh-CN"): UiStrings {
	return lang.toLowerCase().startsWith("zh") ? UI_DICTIONARIES["zh-CN"] : UI_DICTIONARIES.en;
}
