import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORT_BRANDS } from '@data/brands/index';
import { SITE_CONFIG } from '@data/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = async () => {
  const [articles, pillars] = await Promise.all([
    getCollection('articles'),
    getCollection('pillars'),
  ]);

  const today = SITE_CONFIG.updatedAt;

  const staticPages: SitemapEntry[] = [
    { path: '/', lastmod: today, changefreq: 'daily', priority: '1.0' },
    { path: '/recommendations/', lastmod: today, changefreq: 'daily', priority: '0.9' },
    { path: '/brands/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/compare/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/clients/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/network/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/troubleshooting/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/articles/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/search/', lastmod: today, changefreq: 'monthly', priority: '0.5' },
    { path: '/about/', lastmod: today, changefreq: 'monthly', priority: '0.5' },
    { path: '/guide/', lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { path: '/privacy/', lastmod: today, changefreq: 'monthly', priority: '0.4' },
    { path: '/changelog/', lastmod: today, changefreq: 'weekly', priority: '0.5' },
  ];

  const brandPages: SitemapEntry[] = AIRPORT_BRANDS.map((b) => ({
    path: `/brands/${b.slug}/`,
    lastmod: b.lastVerified || today,
    changefreq: 'weekly',
    priority: b.rank <= 3 ? '0.9' : '0.8',
  }));

  const pillarPages: SitemapEntry[] = pillars.map((p) => ({
    path: `/${p.data.routePath}/`,
    lastmod: p.data.updatedAt || today,
    changefreq: 'weekly',
    priority: '0.9',
  }));

  const articlePages: SitemapEntry[] = articles.map((a) => ({
    path: `/articles/${a.id}/`,
    lastmod: a.data.updatedAt || today,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const entries = [...staticPages, ...pillarPages, ...brandPages, ...articlePages];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((item) => {
      const loc = new URL(item.path, SITE_CONFIG.domain).toString();
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${item.lastmod}</lastmod>`,
        `    <changefreq>${item.changefreq}</changefreq>`,
        `    <priority>${item.priority}</priority>`,
        '  </url>',
      ].join('\n');
    }),
    '</urlset>',
  ].join('\n');

  return new Response(xml + '\n', {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
