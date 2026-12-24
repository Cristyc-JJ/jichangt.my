/**
 * Submit all site URLs from dist/sitemap.xml to IndexNow (api.indexnow.org).
 * Usage: node scripts/submit-indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangt.my';
const KEY = '1954b49fe47d4a67babc3bfdcd5bfae2';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const sitemapPath = path.resolve(process.cwd(), 'dist', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('[IndexNow] dist/sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];

if (urlList.length === 0) {
  console.error('[IndexNow] No URLs found in dist/sitemap.xml.');
  process.exit(1);
}

console.log(`[IndexNow] Submitting ${urlList.length} URLs for ${HOST}...`);
console.log(`[IndexNow] Key location: ${KEY_LOCATION}`);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

const body = await res.text();
console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}`);
if (body) console.log(`[IndexNow] Response: ${body}`);

if (!res.ok) {
  process.exit(1);
}
console.log('[IndexNow] Submission succeeded.');
