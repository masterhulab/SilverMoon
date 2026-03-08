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
