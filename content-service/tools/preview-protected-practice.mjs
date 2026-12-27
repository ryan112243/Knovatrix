// Local-only preview of the staged practice build. No Cloudflare requests.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const practice = path.join(path.dirname(service), 'practice-site');
const stage = path.join(service, '.migration', 'practice');
const plan = JSON.parse(await readFile(path.join(stage, 'plan.json'), 'utf8'));
const idFor = hash => [hash.slice(0, 8), hash.slice(8, 12), hash.slice(12, 16),
  hash.slice(16, 20), hash.slice(20, 32)].join('-');
const chunks = Object.fromEntries(plan.chunks.map(x => [x.hash, idFor(x.hash)]));
const images = Object.fromEntries(plan.images.map(x => [x.path, idFor(x.hash)]));
const resources = new Map([
  ...plan.chunks.map(x => [idFor(x.hash), path.join(stage, x.file)]),
  ...plan.images.map(x => [idFor(x.hash), path.join(practice, x.path)]),
]);
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
};
http.createServer(async (request, response) => {
  try {
    if (request.headers.host !== '127.0.0.1:8789') { response.writeHead(403).end(); return; }
    if (request.method !== 'GET') { response.writeHead(405).end(); return; }
    const url = new URL(request.url, 'http://127.0.0.1:8789');
    const match = /^\/api\/files\/([a-f0-9-]{36})$/.exec(url.pathname);
    if (match) {
      if (request.headers.authorization !== 'Bearer preview-only') { response.writeHead(401).end(); return; }
      const file = resources.get(match[1]);
      if (!file) { response.writeHead(404).end(); return; }
      response.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' })
        .end(await readFile(file)); return;
    }
    if (!url.pathname.startsWith('/Knovatrix-Practice/')) { response.writeHead(404).end(); return; }
    const relative = decodeURIComponent(url.pathname.slice('/Knovatrix-Practice/'.length)) || 'index.html';
    if (relative.split(/[\\/]/).some(part => !part || part.startsWith('.')) || relative.includes('\\')) {
      response.writeHead(404).end(); return;
    }
    let content, type = mime[path.extname(relative).toLowerCase()];
    if (!type) { response.writeHead(404).end(); return; }
    if (relative === 'protected-practice-manifest.js') {
      content = 'window.KnovatrixPracticeManifest = ' + JSON.stringify({ chunks, images }) + ';';
    } else if (['protected-practice.js', 'protected-practice.css'].includes(relative)) {
      content = await readFile(path.join(service, 'practice', relative), 'utf8');
      if (relative.endsWith('.js')) content = content.replace(
        "'https://knovatrix-content.yutze0314.workers.dev'", 'location.origin');
    } else if (['app.js', 'index.html', 'data/questions.json'].includes(relative)) {
      content = await readFile(path.join(stage, 'public', relative), 'utf8');
      if (relative === 'index.html') content = content.replace(/<script async src="https:\/\/www\.googletagmanager\.com[^"]*"><\/script>/, '');
    } else if (relative === 'ads.js') {
      content = 'window.KnovatrixAds = { mount() {} };';
    } else {
      if (Object.hasOwn(images, relative)) { response.writeHead(404).end(); return; }
      const file = path.resolve(practice, relative);
      if (!file.startsWith(path.resolve(practice) + path.sep)) { response.writeHead(404).end(); return; }
      content = await readFile(file);
    }
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(content);
  } catch { response.writeHead(404).end(); }
}).listen(8789, '127.0.0.1', () => {
  console.log('Local practice preview http://127.0.0.1:8789/Knovatrix-Practice/ (code: preview-only)');
});
