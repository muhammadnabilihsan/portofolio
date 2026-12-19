import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/works' }),
  schema: z.object({
    slugId: z.string(),
    locale: z.enum(['en', 'id']),
    title: z.string(),
    shortTitle: z.string(),
    category: z.string(),
    year: z.string(),
    order: z.number(),
    role: z.string(),
    summary: z.string(),
    coverImage: z.string(),
    coverAlt: z.string(),
    techStack: z.array(z.string()),
    liveUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),
    impactBadge: z.string().optional(),
    demoAnchor: z.string().optional(),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { works };
