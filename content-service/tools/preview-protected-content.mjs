// Local-only preview. Run the two preparation scripts first.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const plan = JSON.parse(await readFile(path.join(stage, 'plan.json'), 'utf8'));
const filePlan = JSON.parse(await readFile(path.join(stage, 'file-plan.json'), 'utf8'));
const idFor = hash => [hash.slice(0, 8), hash.slice(8, 12), hash.slice(12, 16),
  hash.slice(16, 20), hash.slice(20, 32)].join('-');
const notes = Object.fromEntries(Object.entries(plan.entries).map(([key, hash]) => [key, idFor(hash)]));
const resources = new Map(plan.hashes.map(hash => [idFor(hash), path.join(stage, 'notes', hash + '.json')]));
const sample = filePlan.files.find(file => file.uploadable);
const files = {};
if (sample) {
  const id = idFor(sample.sha256);
  files[sample.path] = id;
  resources.set(id, path.join(root, sample.path));
}
const manifest = 'window.KnovatrixProtectedContent = ' + JSON.stringify({ notes, files }) + ';';
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.docx': 'application/octet-stream',
  '.odt': 'application/octet-stream', '.xlsx': 'application/octet-stream', '.pptx': 'application/octet-stream',
};
const server = http.createServer(async (request, response) => {
  try {
    if (request.headers.host !== '127.0.0.1:8788') { response.writeHead(403).end(); return; }
    if (request.method !== 'GET') { response.writeHead(405).end(); return; }
    const url = new URL(request.url, 'http://127.0.0.1:8788');
    const match = /^\/api\/files\/([a-f0-9-]{36})$/.exec(url.pathname);
    if (match) {
      if (request.headers.authorization !== 'Bearer preview-only') {
        response.writeHead(401).end(); return;
      }
      const file = resources.get(match[1]);
      if (!file) { response.writeHead(404).end(); return; }
      response.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' });
      response.end(await readFile(file)); return;
    }
    if (!url.pathname.startsWith('/Knovatrix/')) { response.writeHead(404).end(); return; }
    const relative = decodeURIComponent(url.pathname.slice('/Knovatrix/'.length)) || 'index.html';
    if (relative.split(/[\\/]/).some(part => !part || part.startsWith('.')) ||
        relative.startsWith('content-service/') || relative.includes('\\')) {
      response.writeHead(404).end(); return;
    }
    if (relative === 'protected-content-manifest.js') {
      response.writeHead(200, { 'Content-Type': mime['.js'] }).end(manifest); return;
    }
    if (relative === 'content-service-link.js') {
      response.writeHead(200, { 'Content-Type': mime['.js'] })
        .end('const KNOVATRIX_CONTENT_ORIGIN = location.origin;'); return;
    }
    const base = ['curriculum-data.js', 'science-class-lab-notes.js'].includes(relative)
      ? path.join(stage, 'public') : root;
    if (Object.hasOwn(files, relative)) { response.writeHead(404).end(); return; }
    const file = path.resolve(base, relative);
    if (!file.startsWith(path.resolve(base) + path.sep)) { response.writeHead(404).end(); return; }
    const type = mime[path.extname(file).toLowerCase()];
    if (!type) { response.writeHead(404).end(); return; }
    const bytes = await readFile(file);
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(bytes);
  } catch { response.writeHead(404).end(); }
});
server.listen(8788, '127.0.0.1', () => {
  console.log('Local preview http://127.0.0.1:8788/Knovatrix/ (code: preview-only)');
});
