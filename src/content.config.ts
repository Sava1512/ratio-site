import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    device: z.string(),
    deviceSlug: z.string(),
    revision: z.string(),
    task: z.string(),
    format: z.enum(['очно · спб', 'удалённо · рф']),
    duration: z.string(),
    cost: z.string(),
    partsNote: z.string().default('Запчасти учитываются отдельно'),
    date: z.string(),
    photoSlot: z.string(),
    isTemplate: z.boolean().default(true),
    initialState: z.string(),
    diagnostics: z.string(),
    workDone: z.array(z.string()),
    result: z.string(),
    relatedServices: z.array(z.string()).default([])
  })
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.string(),
    readTime: z.string(),
    devices: z.array(z.string())
  })
});

export const collections = { journal, knowledge };
