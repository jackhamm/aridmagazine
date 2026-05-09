import { defineCollection, z, reference } from 'astro:content';
import { glob } from 'astro/loaders';

const issues = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/issues' }),
  schema: z.object({
    title: z.string(),
    number: z.number(),
    season: z.string(),
    pubDate: z.coerce.date(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    tagline: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const poems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/poems' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    issue: reference('issues').optional(),
    pubDate: z.coerce.date(),
    note: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const prose = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prose' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    kind: z.enum(['essay', 'fiction', 'review', 'dispatch']).default('essay'),
    issue: reference('issues').optional(),
    pubDate: z.coerce.date(),
    dek: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/photos' }),
  schema: z.object({
    title: z.string(),
    photographer: z.string(),
    issue: reference('issues').optional(),
    pubDate: z.coerce.date(),
    src: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    alt: z.string(),
    caption: z.string().optional(),
    location: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { issues, poems, prose, photos };
