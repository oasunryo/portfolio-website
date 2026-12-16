const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function walkHtml(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const files = [
  path.join(ROOT, 'index.html'),
  path.join(ROOT, '404.html'),
  path.join(ROOT, 'biz', 'index.html'),
  ...walkHtml(path.join(ROOT, 'ko')),
  ...walkHtml(path.join(ROOT, 'en')),
  ...walkHtml(path.join(ROOT, 'biz', 'ko')),
  ...walkHtml(path.join(ROOT, 'biz', 'en'))
].filter(f => fs.existsSync(f));

const errors = [];

for (const hf of files) {
  const rel = path.relative(ROOT, hf);
  const dir = path.dirname(hf);
  const html = fs.readFileSync(hf, 'utf8');
  const htmlNoCode = html
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/data-search-content="[^"]*"/gi, '');

  // 1. Unresolved template placeholders outside code blocks
  const tplMatch = htmlNoCode.match(/\{\{[a-zA-Z0-9_]+\}\}/g);
  if (tplMatch) {
    errors.push(`[UNRESOLVED_TPL] ${rel}: ${tplMatch.join(', ')}`);
  }

  // 2. Broken local href / src outside code/script blocks
  for (const attr of ['href', 'src']) {
    const re = new RegExp(`${attr}=["']([^"']+)["']`, 'g');
    let m;
    while ((m = re.exec(htmlNoCode)) !== null) {
      const val = m[1];
      if (!val || /^(https?:|mailto:|tel:|#|javascript:|data:)/.test(val) || val.includes('${')) continue;
      const clean = val.split('?')[0].split('#')[0];
      if (!clean) continue;
      const target = clean.startsWith('/')
        ? path.join(ROOT, clean.slice(1))
        : path.resolve(dir, clean);
      if (!fs.existsSync(target)) {
        errors.push(`[BROKEN_${attr.toUpperCase()}] ${rel} -> ${val}`);
      }
    }
  }

  // 3. Cross-track header leak check
  const headerM = html.match(/<header[\s\S]*?<\/header>/i);
  if (headerM) {
    const h = headerM[0];
    if ((rel.startsWith('ko/') || rel.startsWith('en/')) && h.includes('biz/')) {
      errors.push(`[CROSS_TRACK_LEAK] ${rel} root header links to biz/`);
    }
    if (rel.startsWith('biz/ko/') || rel.startsWith('biz/en/')) {
      const hRe = /href=["']([^"']+)["']/g;
      let hm;
      while ((hm = hRe.exec(h)) !== null) {
        if (!hm[1].includes('biz/') && !hm[1].startsWith('http')) {
          errors.push(`[CROSS_TRACK_LEAK] ${rel} biz header missing biz/: ${hm[1]}`);
        }
      }
    }
  }

  // 4. Raw markdown ** leak inside article body
  const bodyM = html.match(/<div class="article-body-content">([\s\S]*?)<\/div>\s*<\/div>/);
  if (bodyM) {
    const bodyClean = bodyM[1].replace(/<code[\s\S]*?<\/code>/gi, '');
    if (bodyClean.includes('**')) {
      errors.push(`[RAW_MARKDOWN_BOLD] ${rel}`);
    }
  }

  // 5. Recommendation targets existence
  const recM = html.match(/const recommended = (\[.*?\]);/);
  if (recM) {
    const recs = JSON.parse(recM[1]);
    for (const r of recs) {
      const recTarget = path.resolve(dir, '..', r.slug, 'index.html');
      if (!fs.existsSync(recTarget)) {
        errors.push(`[BROKEN_RECOMMENDATION] ${rel} -> ${r.slug}`);
      }
    }
  }
}

// 6. Sitemap must not leak /biz/
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/biz/')) {
  errors.push('[SITEMAP_LEAK] sitemap.xml contains /biz/');
}

// 7. Secret & API Key Leak Gate across all HTML and data JSON files
const secretRe = /\b(AIzaSy[0-9A-Za-z_-]{33}|ghp_[0-9A-Za-z]{36}|sk-[0-9A-Za-z]{32,})\b/;
for (const hf of files) {
  const txt = fs.readFileSync(hf, 'utf8');
  if (secretRe.test(txt)) {
    errors.push(`[SECRET_LEAK] ${path.relative(ROOT, hf)}`);
  }
}

// 8. Worklog NDA Structure & Factual Schema Gate
const worklogPath = path.join(ROOT, 'data', 'worklog.json');
if (fs.existsSync(worklogPath)) {
  const wl = JSON.parse(fs.readFileSync(worklogPath, 'utf8'));
  if (!wl.meta || !wl.meta.ndaNotice || !wl.meta.ndaNotice.ko || !wl.meta.ndaNotice.en) {
    errors.push('[NDA_BANNER_MISSING] data/worklog.json missing ndaNotice');
  }
  for (const log of (wl.logs || [])) {
    if (!log.ko || !log.en || !log.date || !log.tag) {
      errors.push(`[WORKLOG_SCHEMA] Incomplete log entry on ${log.date || 'unknown'}`);
    }
  }
}

console.log(`Audited ${files.length} HTML files + NDA/Secret gates.`);
if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} errors:\n` + errors.slice(0, 30).join('\n'));
  process.exit(1);
} else {
  console.log('AUDIT PASSED: 0 broken links/images, 0 cross-track leaks, 0 markdown leaks, 0 broken recommendations.');
}
