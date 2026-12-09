import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleBaseSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum([
    '机场推荐与排行',
    '机场选购指南',
    '套餐与计费',
    '客户端教程',
    '网络技术百科',
    '故障排查',
    'AI与流媒体',
    '机场评测方法',
    '套餐与选购',
  ]),
  tags: z.array(z.string()),
  publishedAt: z.string(),
  updatedAt: z.string(),
  verifiedAt: z.string().optional(),
  readingTime: z.string(),
  featured: z.boolean().default(false),
  keywords: z.array(z.string()).default([]),
  mainKeyword: z.string().optional(),
  searchIntent: z.string().optional(),
  answerFirst: z.string().optional(),
  dataStatus: z.string().default('资料按当前公开技术文档与本站数据库核对'),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleBaseSchema,
});

const pillars = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pillars' }),
  schema: articleBaseSchema.extend({
    routePath: z.string(), // e.g. 'recommend/2026-airport-ranking'
  }),
});

const brandDossiers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brand-dossiers' }),
  schema: z.object({
    brandSlug: z.string(),
    title: z.string(),
    updatedAt: z.string(),
    verifiedStatus: z.string(),
  }),
});

export const collections = { articles, pillars, brandDossiers };
