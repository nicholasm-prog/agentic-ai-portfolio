import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// The project write-ups live in ../projects/<slug>/case-study.mdx,
// next to each project's README draft, so there is one copy to edit.
const projects = defineCollection({
  loader: glob({
    pattern: '*/case-study.mdx',
    base: '../projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    video: z.string().optional(),
    cover: z.string().optional(),
    stack: z.array(z.string()).default([]),
    flow: z.string().optional(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects };
