import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { tagSlug } from './lib/posts';

const blog = defineCollection({
  loader: glob({ pattern: '**/de.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    tags: z.array(z.string().refine((tag) => tagSlug(tag).length > 0, 'Ein Thema muss Buchstaben oder Zahlen enthalten.')).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
