import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@data/site';

export const GET: APIRoute = async () => {
  const [articles, pillars] = await Promise.all([
    getCollection('articles'),
    getCollection('pillars'),
  ]);

  const combined = [
    ...pillars.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.publishedAt),
      link: `/${p.data.routePath}/`,
      categories: [p.data.category, ...p.data.tags],
    })),
    ...articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.publishedAt),
      link: `/articles/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE_CONFIG.name} ${SITE_CONFIG.englishName}`,
    description: SITE_CONFIG.description,
    site: SITE_CONFIG.domain,
    items: combined,
    customData: `<language>${SITE_CONFIG.language}</language>`,
  });
};
