// Fills in your GitHub repository and live address everywhere they appear
// (README badges and links, docs, deploy buttons, package.json). Run it once,
// before your first commit, or again any time the address changes.
//
//   node scripts/configure.mjs <github-user>/<repo-name> [live-url]
//
// Examples:
//   node scripts/configure.mjs ada-lovelace/studycompass
//       live address defaults to https://ada-lovelace.github.io/studycompass/
//   node scripts/configure.mjs ada-lovelace/studycompass https://studycompass.app
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [repoArg, urlArg] = process.argv.slice(2);

if (!repoArg || !/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(repoArg)) {
  console.error('Usage: node scripts/configure.mjs <github-user>/<repo-name> [live-url]');
  console.error('Example: node scripts/configure.mjs ada-lovelace/studycompass');
  process.exit(1);
}
const [owner, name] = repoArg.split('/');
let live = urlArg || `https://${owner.toLowerCase()}.github.io/${name}/`;
if (!/^https?:\/\//.test(live)) live = `https://${live}`;
if (!live.endsWith('/')) live += '/';

// Remember the last values so the script can be run again to change them.
const stateFile = path.join(root, '.github', 'repo-config.json');
const prev = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : null;

const files = ['README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'CHANGELOG.md'];
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.endsWith('.md') ? [path.join(dir, d.name)] : []);
const targets = [...files.map((f) => path.join(root, f)).filter((f) => fs.existsSync(f)), ...walk(path.join(root, 'docs'))];

let changed = 0;
for (const file of targets) {
  let s = fs.readFileSync(file, 'utf8');
  const before = s;
  if (prev) {
    s = s.replaceAll(prev.live, '__LIVE_URL__').replaceAll(`github.com/${prev.repo}`, 'github.com/__REPO__')
      .replaceAll(`github.com%2F${prev.owner}%2F${prev.name}`, 'github.com%2F__REPO__').replaceAll(`cd ${prev.name}\n`, 'cd __REPO_NAME__\n');
  }
  s = s.replaceAll('github.com%2F__REPO__', `github.com%2F${owner}%2F${name}`).replaceAll('__LIVE_URL__', live).replaceAll('__REPO_NAME__', name).replaceAll('__REPO__', `${owner}/${name}`);
  if (s !== before) { fs.writeFileSync(file, s); changed++; }
}

const pkgFile = path.join(root, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
pkg.homepage = live;
pkg.repository = { type: 'git', url: `git+https://github.com/${owner}/${name}.git` };
pkg.bugs = { url: `https://github.com/${owner}/${name}/issues` };
fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + '\n');

fs.writeFileSync(stateFile, JSON.stringify({ repo: `${owner}/${name}`, owner, name, live }, null, 2) + '\n');

console.log(`Repository:   https://github.com/${owner}/${name}`);
console.log(`Live address: ${live}`);
console.log(`Updated ${changed} Markdown file(s) and package.json.`);
