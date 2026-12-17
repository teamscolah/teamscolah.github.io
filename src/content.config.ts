import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogSchema = ({ image }: SchemaContext) =>
	z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: image(),
		heroAlt: z.string(),
		heroCredit: z.string(),
		tags: z.array(z.string()),
		seoDescription: z.string().max(160).optional(),
		keywords: z.array(z.string()).optional(),
	});

const blogFrom = (base: string) =>
	defineCollection({ loader: glob({ base, pattern: '**/*.{md,mdx}' }), schema: blogSchema });

export const collections = {
	blog: blogFrom('./src/content/blog'),
	blogFr: blogFrom('./src/content/blog-fr'),
	blogPt: blogFrom('./src/content/blog-pt'),
};
