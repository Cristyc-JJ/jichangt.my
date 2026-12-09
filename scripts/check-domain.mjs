/**
 * 正式域名完整性扫描脚本 (Phase 01 SEO Gate)
 * 禁止出现：YOUR_CONFIRMED_DOMAIN.com、example.com、localhost 等非正式域名残留
 * 确认正式域名 https://jichangt.my 在构建产物中正确输出
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const REQUIRED_DOMAIN = 'https://jichangt.my';
const FORBIDDEN_PATTERNS = [
  /YOUR_CONFIRMED_DOMAIN\.com/gi,
  /example\.com/gi,
  /https?:\/\/localhost(?::\d+)?/gi,
  /http:\/\/127\.0\.0\.1(?::\d+)?/gi,
];

const TEXT_EXTENSIONS = new Set(['.html', '.xml', '.txt', '.json', '.js', '.css']);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('[Domain Check] dist/ directory not found. Run astro build first.');
  process.exit(1);
}

const files = walk(DIST_DIR);
const violations = [];
let domainHits = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes(REQUIRED_DOMAIN)) {
    domainHits += 1;
  }
  for (const pattern of FORBIDDEN_PATTERNS) {
    const matches = content.match(pattern);
    if (matches) {
      violations.push({
        file: path.relative(DIST_DIR, file),
        pattern: pattern.source,
        samples: [...new Set(matches)].slice(0, 3),
      });
    }
  }
}

if (violations.length > 0) {
  console.error('[Domain Check] FAILED — Forbidden domain references found:');
  for (const v of violations) {
    console.error(`  - ${v.file}: matched /${v.pattern}/ -> ${v.samples.join(', ')}`);
  }
  process.exit(1);
}

if (domainHits === 0) {
  console.error(`[Domain Check] FAILED — Required domain ${REQUIRED_DOMAIN} not found in dist/ output.`);
  process.exit(1);
}

console.log(
  `[Domain Check] PASSED — Scanned ${files.length} built files, found ${REQUIRED_DOMAIN} in ${domainHits} files, 0 forbidden domain leaks.`
);
