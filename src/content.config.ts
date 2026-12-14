import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const jurnal = defineCollection({
  loader: glob({ base: './src/content/jurnal', pattern: '*.md' }),
  schema: z.object({
    judul: z.string().trim().min(1),
    tanggal: z.union([
      z.string().date(),
      z.date().transform((tanggal) => tanggal.toISOString().slice(0, 10)),
    ]),
    pekan: z.number().int().positive(),
    topik: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).min(1),
    ringkasan: z.string().trim().min(1),
    demo: z.boolean().default(false),
  }),
});

export const collections = { jurnal };
