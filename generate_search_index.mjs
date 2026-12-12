// Builds /assets/data/search-index.json for the homepage tool search.
// Source of truth = sitemap.xml (indexable pages only). Re-run after adding pages:
//   node generate_search_index.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const SECTIONS = { review: 'Review', compare: 'Comparison', alternatives: 'Alternatives', best: 'Best list', category: 'Category' };
const sitemap = readFileSync('sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>https:\/\/rankertoolai\.com\/([a-z-]+)\/([^<]+?)\/?<\/loc>/g)];

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const seen = new Set();
const out = [];

for (const [, section, slug] of urls) {
  if (!SECTIONS[section] || slug.includes('/')) continue;
  const file = `${section}/${slug}/index.html`;
  const url = `/${section}/${slug}/`;
  if (seen.has(url) || !existsSync(file)) continue;
  seen.add(url);
  const html = readFileSync(file, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;
  const m = html.match(/<title>([^<]+)/i);
  if (!m) continue;
  let title = decode(m[1]).replace(/\s*[|—–-]\s*RankerToolAI\s*$/i, '');
  const item = { t: title, c: SECTIONS[section], u: url };
  if (section === 'review') {
    const name = title.split(/\s+Review\b/i)[0].trim();
    if (name && name.length < title.length) item.n = name;
    const r = html.match(/"ratingValue"\s*:\s*"?([0-9.]+)/);
    if (r && parseFloat(r[1]) > 5) item.s = r[1];
  }
  out.push(item);
}

const order = Object.values(SECTIONS);
out.sort((a, b) => order.indexOf(a.c) - order.indexOf(b.c) || a.t.localeCompare(b.t));
mkdirSync('assets/data', { recursive: true });
writeFileSync('assets/data/search-index.json', JSON.stringify(out));
console.log(`search-index.json: ${out.length} pages`, Object.fromEntries(order.map((c) => [c, out.filter((x) => x.c === c).length])));
