import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@data/site';

export const GET: APIRoute = () => {
  const lines = SITE_CONFIG.indexable
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_CONFIG.domain}/sitemap-index.xml`,
      ]
    : [
        '# Development Preview Mode — SITE_INDEXABLE is not enabled',
        'User-agent: *',
        'Disallow: /',
        '',
        `# Sitemap (enabled upon launch): ${SITE_CONFIG.domain}/sitemap-index.xml`,
      ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
