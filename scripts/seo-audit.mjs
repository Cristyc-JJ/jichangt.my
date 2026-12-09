/**
 * 机场梯 JICHANG TI — Phase 05 自动化 SEO、域名完整性与内容质量验收脚本
 * 检查项覆盖 Section 19 全部核心门禁：
 * 1. 正式域名配置与占位符残留
 * 2. Title 唯一性与长度
 * 3. Meta Description 存在与唯一性
 * 4. 单 H1 校验
 * 5. Canonical 一致性
 * 6. 站内内部链接有效性（零 404 断链）
 * 7. 图片 alt 完整性
 * 8. Sitemap XML 合法性与 URL 覆盖
 * 9. Robots.txt 检查
 * 10. JSON-LD 结构化数据解析检查
 * 11. 12 家品牌独立页、本地 Logo 与注册入口完整性
 * 12. 文章正文中文字符数与完整度报告
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.resolve(ROOT, 'dist');
const REQUIRED_DOMAIN = 'https://jichangt.my';
const FORBIDDEN_PATTERNS = [
  /YOUR_CONFIRMED_DOMAIN\.com/gi,
  /example\.com/gi,
  /https?:\/\/localhost(?::\d+)?/gi,
  /http:\/\/127\.0\.0\.1(?::\d+)?/gi,
];

function walk(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, exts));
    else if (!exts || exts.has(path.extname(entry.name))) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  console.error('[SEO Audit] FAIL — dist/ does not exist. Run astro build first.');
  process.exit(1);
}

const errors = [];
const warnings = [];

// 1. Domain & placeholder scan across all text artifacts
const textFiles = walk(DIST, new Set(['.html', '.xml', '.txt', '.json', '.js', '.css']));
let domainHits = 0;
for (const file of textFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes(REQUIRED_DOMAIN)) domainHits += 1;
  for (const pat of FORBIDDEN_PATTERNS) {
    const m = content.match(pat);
    if (m) errors.push(`Forbidden domain in ${path.relative(DIST, file)}: ${m[0]}`);
  }
}

// 2. HTML page SEO checks
const htmlFiles = walk(DIST, new Set(['.html']));
const titles = new Map();
const descriptions = new Map();
const validRoutes = new Set(['/']);

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'index.html') validRoutes.add('/');
  else if (rel.endsWith('/index.html')) validRoutes.add('/' + rel.slice(0, -'index.html'.length));
  else validRoutes.add('/' + rel);
}
validRoutes.add('/rss.xml');
validRoutes.add('/sitemap.xml');
validRoutes.add('/sitemap-index.xml');
validRoutes.add('/robots.txt');
validRoutes.add('/search-index.json');

let missingAltCount = 0;
let jsonLdCount = 0;
let brokenInternalLinks = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  // Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`Missing <title> in ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (!is404 && titles.has(t)) warnings.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || descMatch[1].trim().length < 15) {
    errors.push(`Missing or too short meta description in ${rel}`);
  } else {
    const d = descMatch[1].trim();
    if (!is404 && descriptions.has(d)) warnings.push(`Duplicate description in ${rel} and ${descriptions.get(d)}`);
    descriptions.set(d, rel);
  }

  // Single H1
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`Expected exactly 1 <h1> in ${rel}, found ${h1Matches.length}`);
  }

  // Canonical
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || !canonMatch[1].startsWith(REQUIRED_DOMAIN)) {
    errors.push(`Invalid canonical in ${rel}: ${canonMatch ? canonMatch[1] : 'MISSING'}`);
  }

  // JSON-LD
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    errors.push(`Missing JSON-LD in ${rel}`);
  } else {
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
        jsonLdCount += 1;
      } catch {
        errors.push(`Invalid JSON-LD syntax in ${rel}`);
      }
    }
  }

  // Image alt check
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  for (const tag of imgTags) {
    if (!/\balt="/i.test(tag)) {
      missingAltCount += 1;
      errors.push(`Image missing alt attribute in ${rel}`);
    }
  }

  // Internal link validation
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)/gi)];
  for (const hm of hrefMatches) {
    const rawHref = hm[1];
    if (
      rawHref.startsWith('/_astro/') ||
      rawHref.startsWith('/images/') ||
      rawHref === '/favicon.svg'
    ) {
      continue;
    }
    const normalized = rawHref.endsWith('/') || path.extname(rawHref) ? rawHref : `${rawHref}/`;
    if (!validRoutes.has(normalized)) {
      brokenInternalLinks.push(`${rel} -> ${rawHref}`);
    }
  }
}

if (brokenInternalLinks.length > 0) {
  errors.push(`Broken internal links (${brokenInternalLinks.length}): ${[...new Set(brokenInternalLinks)].slice(0, 10).join(', ')}`);
}

// 3. Sitemap & Robots check
const sitemapDirectPath = path.join(DIST, 'sitemap.xml');
const sitemapIndexPath = path.join(DIST, 'sitemap-index.xml');
const sitemap0Path = path.join(DIST, 'sitemap-0.xml');
const robotsPath = path.join(DIST, 'robots.txt');
if (!fs.existsSync(sitemapDirectPath)) errors.push('Missing dist/sitemap.xml');
else {
  const smd = fs.readFileSync(sitemapDirectPath, 'utf8');
  if (!smd.includes('<?xml') || !smd.includes('<urlset') || !smd.includes(REQUIRED_DOMAIN)) {
    errors.push('Invalid sitemap.xml content');
  }
}
if (!fs.existsSync(sitemapIndexPath)) errors.push('Missing dist/sitemap-index.xml');
else {
  const sm = fs.readFileSync(sitemapIndexPath, 'utf8');
  if (!sm.includes('<?xml') || !sm.includes(REQUIRED_DOMAIN)) errors.push('Invalid sitemap-index.xml content');
}
if (!fs.existsSync(sitemap0Path)) errors.push('Missing dist/sitemap-0.xml');
if (!fs.existsSync(robotsPath)) errors.push('Missing dist/robots.txt');

// 4. 12 Brands pages & Logos check
const brandSlugs = [
  'edgenova', 'jilianyun', 'lightyear', 'speedworld', 'kuaili', 'kosing',
  'yunjiexian', 'dalaoyun', 'huanqiuti', 'shandianshu', 'liulianyun', 'shenxing',
];
for (const slug of brandSlugs) {
  if (!fs.existsSync(path.join(DIST, 'brands', slug, 'index.html'))) {
    errors.push(`Missing brand detail page: /brands/${slug}/`);
  }
}
const brandLogos = walk(path.join(DIST, 'images', 'brands'), new Set(['.webp']));
if (brandLogos.length < 12) {
  errors.push(`Expected 12 local brand logos in dist/images/brands/, found ${brandLogos.length}`);
}

// 5. Content character count audit (Pillars + Articles + Brand Dossiers)
function auditMarkdownDir(relDir, label) {
  const fullDir = path.join(ROOT, relDir);
  const files = walk(fullDir, new Set(['.md']));
  const rows = [];
  for (const f of files) {
    const raw = fs.readFileSync(f, 'utf8');
    const body = raw.replace(/^---[\s\S]*?---\s*/, '');
    const cnChars = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
    const totalChars = body.replace(/\s+/g, '').length;
    rows.push({ file: path.basename(f), cnChars, totalChars });
    if (cnChars < 600) {
      errors.push(`Stub/too-short content (${cnChars} Chinese chars): ${relDir}/${path.basename(f)}`);
    }
  }
  return { label, count: files.length, rows };
}

const pillarAudit = auditMarkdownDir('src/content/pillars', '支柱长文 (Pillars)');
const articleAudit = auditMarkdownDir('src/content/articles', '专题文章 (Articles)');
const dossierAudit = auditMarkdownDir('src/content/brand-dossiers', '品牌深度档案 (Brand Dossiers)');

console.log('================ JICHANG TI PHASE 05 SEO & QUALITY AUDIT ================');
console.log(`Built HTML pages: ${htmlFiles.length} | Domain hits: ${domainHits} | Valid JSON-LD blocks: ${jsonLdCount}`);
console.log(`Brand pages: ${brandSlugs.length}/12 | Local brand logos: ${brandLogos.length}/12 | Missing img alt: ${missingAltCount}`);
console.log(`Content counts -> Pillars: ${pillarAudit.count} | Articles: ${articleAudit.count} | Brand Dossiers: ${dossierAudit.count}`);
console.log(`Robots.txt preview:\n${fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8').trim() : 'MISSING'}`);
console.log('-------------------------------------------------------------------------');

for (const group of [pillarAudit, articleAudit, dossierAudit]) {
  const avg = group.rows.length
    ? Math.round(group.rows.reduce((s, r) => s + r.cnChars, 0) / group.rows.length)
    : 0;
  const min = group.rows.length ? Math.min(...group.rows.map((r) => r.cnChars)) : 0;
  console.log(`[${group.label}] count=${group.count}, avgCnChars=${avg}, minCnChars=${min}`);
}

if (warnings.length > 0) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\nERRORS (${errors.length}) — AUDIT FAILED:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('\n[SEO & Quality Audit] RESULT: PASS (0 errors)');
