import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    status: z.enum(['finished', 'fragmented', 'growing']).default('finished'),
    excerpt: z.string(),
    quote: z.string().optional(),
    wordCount: z.string().optional(),
    tags: z.array(z.string()).default([]),
    marginalia: z
      .array(
        z.object({
          id: z.string(),
          tag: z.string(),
          text: z.string(),
        })
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

const cinema = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cinema' }),
  schema: z.object({
    title: z.string(),
    zhTitle: z.string(),
    director: z.string(),
    cinematographer: z.string().optional(),
    composer: z.string().optional(),
    year: z.number(),
    runtime: z.string(),
    aspectRatio: z.string().default('1.66:1 · 35MM'),
    location: z.string().optional(),
    status: z.enum(['watching', 'watched']).default('watched'),
    progress: z.string().optional(),
    rating: z.string().optional(),
    date: z.coerce.date(),
    motifs: z.array(z.string()).default([]),
    palette: z.array(z.string()).default([]),
    summary: z.string(),
    scenes: z
      .array(
        z.object({
          shortLabel: z.string(),
          zhLabel: z.string(),
          code: z.string(),
          subtitleEn: z.string(),
          quote: z.string(),
          c1: z.string(),
          c2: z.string(),
          accent: z.string(),
        })
      )
      .default([]),
    pauseLogs: z
      .array(
        z.object({
          timecode: z.string(),
          tags: z.array(z.string()),
          note: z.string(),
        })
      )
      .default([]),
  }),
});

const thinking = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/thinking' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['model', 'short', 'essay']).default('short'),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    variables: z.array(z.string()).default([]),
    hasInteractiveModel: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, cinema, thinking };
