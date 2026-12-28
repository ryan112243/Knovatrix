import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Load the same Worker source with Wrangler's HTML text import substituted.
const source = await readFile(new URL('../src/worker.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../src/admin.html', import.meta.url), 'utf8');
const moduleSource = source.replace("import adminPage from './admin.html';", 'const adminPage = ' + JSON.stringify(html) + ';');
const { default: worker } = await import('data:text/javascript;base64,' + Buffer.from(moduleSource).toString('base64'));

function environment() {
  const items = new Map();
  return {
    ADMIN_TOKEN: 'a'.repeat(40),
    READER_TOKEN: 'r'.repeat(40),
    CONTENT: {
      async put(key, value, { metadata }) { items.set(key, { value, metadata }); },
      async getWithMetadata(key) { return items.get(key) || { value: null }; },
      async list() {
        return {
          keys: [...items].map(([name, item]) => ({ name, metadata: item.metadata })),
          list_complete: true,
        };
      },
    },
    RATE_LIMITER: { async limit() { return { success: true }; } },
  };
}

function request(path, token, options = {}) {
  return new Request('https://example.workers.dev' + path, {
    ...options,
    headers: { ...(token ? { Authorization: 'Bearer ' + token } : {}), ...options.headers },
  });
}

test('private files require the appropriate token and can be uploaded and downloaded', async () => {
  const env = environment();
  assert.equal((await worker.fetch(request('/admin'), env)).status, 200);
  assert.equal((await worker.fetch(request('/api/files'), env)).status, 401);
  assert.equal((await worker.fetch(request('/admin/files', env.READER_TOKEN), env)).status, 401);
  const upload = await worker.fetch(request('/admin/files?name=test.pdf&category=' + encodeURIComponent('題目'), env.ADMIN_TOKEN, {
    method: 'POST', body: 'sample', headers: { 'Content-Length': '6' },
  }), env);
  assert.equal(upload.status, 201);
  const { id } = await upload.json();
  const list = await worker.fetch(request('/api/files', env.READER_TOKEN), env);
  assert.equal((await list.json()).files[0].id, id);
  const download = await worker.fetch(request('/api/files/' + id, env.READER_TOKEN), env);
  assert.equal(await download.text(), 'sample');
  assert.equal((await worker.fetch(request('/api/files/' + id, env.ADMIN_TOKEN), env)).status, 401);
  assert.equal((await worker.fetch(request('/admin/files/' + id, env.ADMIN_TOKEN), env)).status, 200);
});

test('invalid uploads and rate-limited requests are rejected', async () => {
  const env = environment();
  const response = await worker.fetch(request('/admin/files?name=x&category=invalid', env.ADMIN_TOKEN, {
    method: 'POST', body: 'x', headers: { 'Content-Length': '1' },
  }), env);
  assert.equal(response.status, 400);
  env.RATE_LIMITER.limit = async () => ({ success: false });
  assert.equal((await worker.fetch(request('/api/files', env.READER_TOKEN), env)).status, 429);
});

test('CORS is limited to the configured website', async () => {
  const env = environment();
  const allowed = await worker.fetch(request('/api/files', env.READER_TOKEN, {
    headers: { Origin: 'https://ryan112243.github.io' },
  }), env);
  assert.equal(allowed.headers.get('Access-Control-Allow-Origin'), 'https://ryan112243.github.io');
  const other = await worker.fetch(request('/api/files', env.READER_TOKEN, {
    headers: { Origin: 'https://example.org' },
  }), env);
  assert.equal(other.headers.get('Access-Control-Allow-Origin'), null);
});

test('published files open without a token and private files remain unavailable', async () => {
  const env = environment();
  const upload = await worker.fetch(request('/admin/files?name=lesson.pdf&category=' + encodeURIComponent('題目'), env.ADMIN_TOKEN, {
    method: 'POST', body: 'sample', headers: { 'Content-Length': '6' },
  }), env);
  const { id } = await upload.json();
  const publicPath = '/public/files/' + id;
  const adminPath = '/admin/files/' + id;
  assert.equal((await worker.fetch(request(publicPath), env)).status, 404);
  assert.equal((await worker.fetch(request(adminPath + '/publish', null, { method: 'POST' }), env)).status, 401);
  assert.equal((await worker.fetch(request(adminPath + '/publish', env.ADMIN_TOKEN, { method: 'POST' }), env)).status, 200);
  const response = await worker.fetch(request(publicPath), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Content-Type'), 'application/pdf');
  assert.match(response.headers.get('Content-Disposition'), /^inline;/);
  assert.equal(await response.text(), 'sample');
  const list = await worker.fetch(request('/public/files'), env);
  assert.equal((await list.json()).files[0].id, id);
  assert.equal((await worker.fetch(request(publicPath, null, { headers: { 'User-Agent': 'GPTBot/1.0' } }), env)).status, 403);
  assert.equal((await worker.fetch(request(adminPath + '/unpublish', env.ADMIN_TOKEN, { method: 'POST' }), env)).status, 200);
  assert.equal((await worker.fetch(request(publicPath), env)).status, 404);
  assert.equal((await (await worker.fetch(request('/public/files'), env)).json()).files.length, 0);
});
