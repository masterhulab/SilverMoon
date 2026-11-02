import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { siteConfig } from "@/config/site";
import { getPublishedPosts } from "@/utils/posts";

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return rss({
		title: siteConfig.title,
		description: siteConfig.description,
		site: context.site ?? siteConfig.siteUrl,
		stylesheet: "/rss.xsl",
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.published,
			description: post.data.description || post.data.title,
			link: `/posts/${post.id}/`,
		})),
	});
}
