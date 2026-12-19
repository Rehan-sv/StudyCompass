// Checks the site before it ships: every page exists, every local link and
// page-to-page jump points to a real file, and no address placeholder is left
// in a stamped build. Exits with an error on any problem. No dependencies.
//   node scripts/check-site.mjs          checks public/
//   node scripts/check-site.mjs dist     checks dist/ (after npm run build)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const which = process.argv[2] || 'public';
const dir = path.join(root, which);
const problems = [];

const required = [
  'index.html', '404.html',
  'StudyCompass-cover-scroll.html', 'StudyCompass-login.html', 'StudyCompass-app.html', 'StudyCompass-prototype.html',
  'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-image.jpg', 'site.webmanifest',
];
for (const f of required) if (!fs.existsSync(path.join(dir, f))) problems.push(`missing file: ${f}`);

const isLocal = (u) => u && !/^(https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(u) && !u.includes('__SITE_URL__');
for (const name of fs.readdirSync(dir).filter((n) => n.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(dir, name), 'utf8');
  if (!/^<!doctype html>/i.test(html.trimStart())) problems.push(`${name}: does not start with <!doctype html>`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${name}: no <title>`);
  const targets = new Set();
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) if (isLocal(m[1])) targets.add(m[1].split(/[?#]/)[0]);
  for (const m of html.matchAll(/StudyCompass-[a-z-]+\.html/g)) targets.add(m[0]);
  for (const t of targets) {
    if (!t) continue;
    if (!fs.existsSync(path.join(dir, decodeURIComponent(t)))) problems.push(`${name}: links to ${t}, which does not exist`);
  }
  if (which === 'dist' && process.env.SITE_URL && html.includes('__SITE_URL__')) problems.push(`${name}: still has the __SITE_URL__ placeholder`);
}

try { JSON.parse(fs.readFileSync(path.join(dir, 'site.webmanifest'), 'utf8')); } catch (e) { problems.push(`site.webmanifest is not valid JSON: ${e.message}`); }

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) in ${which}/:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ ${which}/ passed: all pages present, all links resolve.`);
