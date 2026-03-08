import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
	loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		published: z.coerce.date(),
		updated: z.coerce.date().optional(),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		cover: z.string().optional().default(""),
		tags: z
			.array(z.union([z.string(), z.number()]))
			.optional()
			.default([]),
		category: z.string().optional().default("未分类"),
		series: z.string().optional(),
		seriesOrder: z.number().optional(),
		draft: z.boolean().optional().default(false),
		pinned: z.boolean().optional().default(false),
		recommend: z.boolean().optional().default(false),
		lang: z.string().optional().default("zh-CN"),
	}),
});

export const collections = { posts };
