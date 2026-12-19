// Rebuilds the 3D cover and the login portal from src/cover into public/.
// Both pages are single self-contained HTML files: three.js and main.js are bundled inline.
//
//   npm install
//   npm run build:cover
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src', 'cover');
const out = path.join(root, 'public');

const result = await build({
  entryPoints: [path.join(src, 'main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  write: false,
  legalComments: 'none',
  // three.js is MIT licensed: keep its notice in the shipped pages.
  banner: { js: '/*! three.js 0.187.0 | MIT License | Copyright (c) 2010-2026 three.js authors | https://github.com/mrdoob/three.js/blob/dev/LICENSE */' },
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

for (const [template, page] of [
  ['template.html', 'StudyCompass-cover-scroll.html'],
  ['login.html', 'StudyCompass-login.html'],
]) {
  const html = fs.readFileSync(path.join(src, template), 'utf8');
  if (!html.includes('/*APP*/')) throw new Error(`${template} is missing the /*APP*/ placeholder`);
  const page_html = html.replace('/*APP*/', () => js);
  fs.writeFileSync(path.join(out, page), page_html);
  console.log(`public/${page}  ${(page_html.length / 1024).toFixed(0)} KB`);
}
