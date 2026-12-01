import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categories } from './lib/categories';

const [firstCategory, ...otherCategories] = categories;

const blogs = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blogs" }),
	schema: z.object({
		title: z.string(),
		url: z.string().url(),
		description: z.string(),
		category: z.string(),
		thumbnail: z.string().optional(),
		tags: z.array(z.string()).default([]),
		publishDate: z.date().optional(),
	}),
});

const notes = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/notes" }),
	schema: z.object({
		title: z.string(),
		publishDate: z.date(),
		category: z.enum([
			firstCategory.name,
			...otherCategories.map(category => category.name),
			// Keep legacy labels valid for older drafts and tooling.
			'Diary',
			'Tech',
			'Local',
			'Knowledge',
			'Jurnal',
		]),
		description: z.string().optional(),
		tags: z.array(z.string()).default([]),
		// SNS共有用のサムネイル（public からのパス）。ない記事はサイト共通の OGP 画像を使う
		cover: z.string().optional(),
		// 本文の最後に出す「この記事のまとめ」（1〜2文）
		takeaway: z.string().optional(),
	}),
});

export const collections = { blogs, notes };
