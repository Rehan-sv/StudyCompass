// Serves the site locally with no dependencies.
//   npm run dev            serves public/ on http://localhost:8080
//   npm run preview        serves dist/ (run npm run build first)
//   PORT=3000 npm run dev  picks another port
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, process.argv[2] || 'public');
const port = Number(process.env.PORT) || 8080;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml',
};
const clean = { '/login': 'StudyCompass-login.html', '/app': 'StudyCompass-app.html', '/demo': 'StudyCompass-prototype.html', '/cover': 'StudyCompass-cover-scroll.html' };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (clean[p]) p = '/' + clean[p];
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(dir, path.normalize(p));
  if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) {
      fs.readFile(path.join(dir, '404.html'), (e2, page) => {
        res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(e2 ? 'Not found' : page);
      });
      return;
    }
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
  });
}).listen(port, () => console.log(`StudyCompass running at http://localhost:${port}  (serving ${path.relative(root, dir)}/)`));
