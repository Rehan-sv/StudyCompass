// Copies public/ to dist/ and stamps the live site address into the share tags,
// canonical links, robots.txt and sitemap.xml. No dependencies needed.
//
// The address comes from, in order:
//   SITE_URL                        set it yourself, e.g. https://studycompass.app
//   VERCEL_PROJECT_PRODUCTION_URL   set automatically by Vercel
//   URL                             set automatically by Netlify
//   CF_PAGES_URL                    set automatically by Cloudflare Pages
// With none of these, links stay relative and the site still works.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.join(root, 'public');
const to = path.join(root, 'dist');

function siteUrl() {
  const env = process.env;
  let url = env.SITE_URL
    || (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`)
    || (env.NETLIFY === 'true' && env.URL)
    || env.CF_PAGES_URL
    || '';
  url = url.trim().replace(/\/+$/, '');
  if (url && !/^https?:\/\//.test(url)) url = `https://${url}`;
  return url;
}

const url = siteUrl();
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });

// Without an address, drop the canonical and og:url tags (they must be absolute) and keep the rest relative.
const stamp = (s) => (url
  ? s.replaceAll('__SITE_URL__', url)
  : s.replace(/^<link rel="canonical"[^>]*>\n|^<meta property="og:url"[^>]*>\n/gm, '').replaceAll('__SITE_URL__/', ''));
let stamped = 0;
for (const name of fs.readdirSync(to)) {
  if (!/\.(html|txt|xml|webmanifest)$/.test(name)) continue;
  const file = path.join(to, name);
  const before = fs.readFileSync(file, 'utf8');
  const after = stamp(before);
  if (after !== before) { fs.writeFileSync(file, after); stamped++; }
}

const robots = ['User-agent: *', 'Allow: /'];
if (url) {
  const pages = ['', 'StudyCompass-prototype.html'];
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((p) => `  <url><loc>${url}/${p}</loc><lastmod>${today}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(to, 'sitemap.xml'), sitemap);
  robots.push('', `Sitemap: ${url}/sitemap.xml`);
}
fs.writeFileSync(path.join(to, 'robots.txt'), robots.join('\n') + '\n');

console.log(`dist/ ready  (${stamped} files stamped, site address: ${url || 'none, links left relative'})`);
