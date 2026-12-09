import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORT_BRANDS } from '@data/brands/index';
import { CLIENT_PROFILES } from '@data/clients/index';
import { DIAGNOSTIC_ISSUES } from '@data/homepage';

export interface SearchDocument {
  title: string;
  description: string;
  category: string;
  tags: string[];
  href: string;
  updatedAt?: string;
}

export const GET: APIRoute = async () => {
  const [articles, pillars] = await Promise.all([
    getCollection('articles'),
    getCollection('pillars'),
  ]);

  const docs: SearchDocument[] = [
    ...AIRPORT_BRANDS.map((b) => ({
      title: `${b.name}（${b.englishName}）· ${b.lineType}`,
      description: `${b.startingPriceLabel}｜${b.startingTrafficLabel}｜${b.description}`,
      category: b.tier === 'flagship' ? '第一主推' : '机场品牌',
      tags: [b.name, b.englishName, b.lineType, b.couponCode, ...b.protocols, ...b.categories],
      href: `/brands/${b.slug}/`,
      updatedAt: b.lastVerified,
    })),
    ...pillars.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      category: `支柱指南 · ${p.data.category}`,
      tags: [...p.data.tags, ...p.data.keywords],
      href: `/${p.data.routePath}/`,
      updatedAt: p.data.updatedAt,
    })),
    ...articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      tags: [...post.data.tags, ...post.data.keywords],
      href: `/articles/${post.id}/`,
      updatedAt: post.data.updatedAt,
    })),
    ...CLIENT_PROFILES.map((c) => ({
      title: `${c.name} 客户端指南`,
      description: c.summary,
      category: '客户端教程',
      tags: [c.name, c.kernel, ...c.platforms],
      href: c.href,
    })),
    ...DIAGNOSTIC_ISSUES.map((d) => ({
      title: d.title,
      description: `${d.symptom}：${d.steps.join('；')}`,
      category: '故障排查',
      tags: [d.code, d.category, d.title],
      href: d.href,
    })),
  ];

  return new Response(JSON.stringify(docs), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
