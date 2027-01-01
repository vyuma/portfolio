import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  // `_` 始まりのファイル（テンプレート等）は公開対象外
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** ほかの場所で先に公開した記事の、初出 */
    source: z.object({
      name: z.string(),
      url: z.string().url(),
      /** true なら、ふだんは url へ転送し、開けないときだけこの控えを見せる（src/worker.ts） */
      redirect: z.boolean().default(false),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
