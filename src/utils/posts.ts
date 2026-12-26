import { type CollectionEntry, getCollection } from "astro:content";

export type PostEntry = CollectionEntry<"posts">;

export interface TaxonomyCount {
	name: string;
	count: number;
}

export interface ArchiveGroup {
	year: number;
	posts: PostEntry[];
}

const CJK_RE = /[\u4e00-\u9fff\u3400-\u4dbf]/g;

export function countPostWords(body?: string): number {
	if (!body) return 0;
	const clean = body
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/`[^`]*`/g, " ")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[#>*_~|-]+/g, " ");
	const cjkCount = (clean.match(CJK_RE) || []).length;
	const latinText = clean.replace(CJK_RE, " ").trim();
	const latinCount = latinText ? latinText.split(/\s+/).filter(Boolean).length : 0;
	return cjkCount + latinCount;
}

export function formatWordCount(total: number): string {
	if (total >= 10000) {
		return `${(total / 10000).toFixed(1)}w`;
	}
	if (total >= 1000) {
		return `${(total / 1000).toFixed(1)}k`;
	}
	return String(total);
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
	const allPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	return allPosts.sort((a, b) => {
		if (a.data.pinned !== b.data.pinned) {
			return a.data.pinned ? -1 : 1;
		}
		return b.data.published.getTime() - a.data.published.getTime();
	});
}

export function getPostCover(post: PostEntry): string {
	return post.data.image || post.data.cover || "";
}

export function getPostTags(post: PostEntry): string[] {
	return (post.data.tags ?? []).map((t) => String(t));
}

export function getCategoryCounts(posts: PostEntry[]): TaxonomyCount[] {
	const map = new Map<string, number>();
	for (const post of posts) {
		const cat = post.data.category || "未分类";
		map.set(cat, (map.get(cat) ?? 0) + 1);
	}
	return Array.from(map.entries())
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
}

export function getTagCounts(posts: PostEntry[]): TaxonomyCount[] {
	const map = new Map<string, number>();
	for (const post of posts) {
		for (const tag of getPostTags(post)) {
			map.set(tag, (map.get(tag) ?? 0) + 1);
		}
	}
	return Array.from(map.entries())
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
}

export function getSeriesList(posts: PostEntry[]): TaxonomyCount[] {
	const map = new Map<string, number>();
	for (const post of posts) {
		if (post.data.series) {
			map.set(post.data.series, (map.get(post.data.series) ?? 0) + 1);
		}
	}
	return Array.from(map.entries())
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
}

export function getSeriesPosts(posts: PostEntry[], seriesName: string): PostEntry[] {
	return posts
		.filter((p) => p.data.series === seriesName)
		.sort((a, b) => {
			const oa = a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
			const ob = b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
			if (oa !== ob) return oa - ob;
			return a.data.published.getTime() - b.data.published.getTime();
		});
}

export function getArchiveGroups(posts: PostEntry[]): ArchiveGroup[] {
	const map = new Map<number, PostEntry[]>();
	const sorted = [...posts].sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
	for (const post of sorted) {
		const year = post.data.published.getFullYear();
		const list = map.get(year) ?? [];
		list.push(post);
		map.set(year, list);
	}
	return Array.from(map.entries())
		.map(([year, items]) => ({ year, posts: items }))
		.sort((a, b) => b.year - a.year);
}

export function getPrevNextPosts(
	posts: PostEntry[],
	currentId: string,
): { prev: PostEntry | null; next: PostEntry | null } {
	const chrono = [...posts].sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
	const idx = chrono.findIndex((p) => p.id === currentId);
	if (idx === -1) return { prev: null, next: null };
	return {
		prev: idx > 0 ? chrono[idx - 1] : null,
		next: idx < chrono.length - 1 ? chrono[idx + 1] : null,
	};
}

export function getRelatedPosts(allPosts: PostEntry[], current: PostEntry, limit = 3): PostEntry[] {
	const currentTags = new Set(getPostTags(current).map((t) => t.toLowerCase()));
	const scored = allPosts
		.filter((p) => p.id !== current.id)
		.map((candidate) => {
			let score = 0;
			if (current.data.series && candidate.data.series === current.data.series) {
				score += 5;
			}
			if (current.data.category && candidate.data.category === current.data.category) {
				score += 3;
			}
			for (const tag of getPostTags(candidate)) {
				if (currentTags.has(tag.toLowerCase())) {
					score += 2;
				}
			}
			return { post: candidate, score };
		})
		.sort((a, b) => {
			if (b.score !== a.score) return b.score - a.score;
			return b.post.data.published.getTime() - a.post.data.published.getTime();
		});

	return scored.slice(0, limit).map((item) => item.post);
}
