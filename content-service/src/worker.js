import adminPage from './admin.html';

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const PREFIX = 'file:';
const CATEGORIES = ['學習重點', '題目', '詳解', '其他'];
const SITE_ORIGIN = 'https://ryan112243.github.io';
const ROBOTS = { 'X-Robots-Tag': 'noindex, nofollow, noarchive, noai, noimageai' };
const TRAINING_BOT = /GPTBot|CCBot|ClaudeBot|Bytespider|Google-Extended/i;
function fileType(name = '') {
  const extension = name.split('.').pop().toLowerCase();
  return ({ pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
    webp: 'image/webp', gif: 'image/gif', txt: 'text/plain; charset=utf-8' })[extension] || 'application/octet-stream';
}

function json(data, status = 200, headers = {}) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

async function matchesToken(request, expected) {
  const supplied = request.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!supplied || !expected || expected.length < 32) return false;
  const encoder = new TextEncoder();
  const hashes = await Promise.all([supplied, expected].map(value =>
    crypto.subtle.digest('SHA-256', encoder.encode(value))
  ));
  const first = new Uint8Array(hashes[0]);
  const second = new Uint8Array(hashes[1]);
  let difference = 0;
  for (let index = 0; index < first.length; index++) difference |= first[index] ^ second[index];
  return difference === 0;
}

function corsHeaders(request) {
  if (request.headers.get('Origin') !== SITE_ORIGIN) return {};
  return {
    'Access-Control-Allow-Origin': SITE_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization',
    Vary: 'Origin',
  };
}

async function listFiles(env, url, headers, publicOnly = false) {
  const cursor = url.searchParams.get('cursor') || undefined;
  const page = await env.CONTENT.list({ prefix: PREFIX, limit: 100, cursor });
  return json({
    files: page.keys.filter(({ metadata }) => !publicOnly || metadata?.visibility === 'public')
      .map(({ name, metadata }) => ({ id: name.slice(PREFIX.length), ...metadata })),
    cursor: page.list_complete ? null : page.cursor,
  }, 200, headers);
}

async function uploadFile(request, env, url) {
  const name = (url.searchParams.get('name') || '').trim();
  const category = url.searchParams.get('category');
  const size = Number(request.headers.get('Content-Length'));
  if (!name || name.length > 120 || /[\r\n\x00-\x1f]/.test(name) || !CATEGORIES.includes(category)) {
    return json({ error: '檔名或分類無效' }, 400);
  }
  if (!Number.isFinite(size) || size <= 0 || size > MAX_FILE_BYTES) {
    return json({ error: '檔案須介於 1 位元組至 20 MiB' }, 413);
  }
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength !== size) return json({ error: '檔案長度不符' }, 400);
  const id = crypto.randomUUID();
  const visibility = url.searchParams.get('visibility') === 'public' ? 'public' : 'private';
  const metadata = { name, category, size, visibility, createdAt: new Date().toISOString() };
  await env.CONTENT.put(PREFIX + id, bytes, { metadata });
  return json({ id, ...metadata }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = corsHeaders(request);
    const path = url.pathname;

    if (path === '/robots.txt' && request.method === 'GET') {
      return new Response('User-agent: *\nDisallow: /public/\nDisallow: /api/\nDisallow: /admin\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    if ((path === '/admin' || path === '/reader') && request.method === 'GET') {
      return new Response(adminPage, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
    if (request.method === 'OPTIONS' && (path.startsWith('/api/') || path.startsWith('/public/'))) {
      return new Response(null, { status: 204, headers });
    }
    const adminRoute = path === '/admin/files' || /^\/admin\/files\/[a-f0-9-]{36}(\/(publish|unpublish))?$/.test(path);
    const readerRoute = path === '/api/files' || /^\/api\/files\/[a-f0-9-]{36}$/.test(path);
    const publicRoute = path === '/public/files' || /^\/public\/files\/[a-f0-9-]{36}$/.test(path);
    if (!adminRoute && !readerRoute && !publicRoute) return json({ error: '找不到頁面' }, 404);
    if (publicRoute) {
      Object.assign(headers, ROBOTS);
      if (TRAINING_BOT.test(request.headers.get('User-Agent') || '')) {
        return json({ error: '此爬蟲無法存取教材' }, 403, headers);
      }
    }

    if (!publicRoute && (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 32 ||
        (readerRoute && (!env.READER_TOKEN || env.READER_TOKEN.length < 32 || env.ADMIN_TOKEN === env.READER_TOKEN)))) {
      return json({ error: '服務尚未完成存取碼設定' }, 503, headers);
    }

    if (env.RATE_LIMITER) {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const { success } = await env.RATE_LIMITER.limit({ key: ip });
      if (!success) return json({ error: '請求過於頻繁，請稍後再試' }, 429, headers);
    }
    if (!publicRoute && !await matchesToken(request, adminRoute ? env.ADMIN_TOKEN : env.READER_TOKEN)) {
      return json({ error: '需要有效的存取碼' }, 401, headers);
    }
    try {
      if (request.method === 'GET' && (path === '/admin/files' || path === '/api/files' || path === '/public/files')) {
        return await listFiles(env, url, headers, publicRoute);
      }
      if (path === '/admin/files' && request.method === 'POST') return await uploadFile(request, env, url);
      const visibilityChange = path.match(/^\/admin\/files\/([a-f0-9-]{36})\/(publish|unpublish)$/);
      if (visibilityChange && request.method === 'POST') {
        const key = PREFIX + visibilityChange[1];
        const file = await env.CONTENT.getWithMetadata(key, 'arrayBuffer');
        if (!file.value) return json({ error: '找不到檔案' }, 404, headers);
        const metadata = { ...file.metadata, visibility: visibilityChange[2] === 'publish' ? 'public' : 'private' };
        await env.CONTENT.put(key, file.value, { metadata });
        return json({ id: visibilityChange[1], ...metadata }, 200, headers);
      }
      if (request.method === 'GET' && (path.startsWith('/api/files/') || path.startsWith('/admin/files/') || path.startsWith('/public/files/'))) {
        const id = path.split('/').pop();
        const file = await env.CONTENT.getWithMetadata(PREFIX + id, 'arrayBuffer');
        if (!file.value || (publicRoute && file.metadata?.visibility !== 'public')) return json({ error: '找不到檔案' }, 404, headers);
        return new Response(file.value, {
          headers: {
            ...headers,
            'Content-Type': fileType(file.metadata?.name),
            'Content-Disposition': (publicRoute && fileType(file.metadata?.name) !== 'application/octet-stream' ? 'inline' : 'attachment') +
              "; filename*=UTF-8''" + encodeURIComponent(file.metadata?.name || id),
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Content-Visibility': file.metadata?.visibility === 'public' ? 'public' : 'private',
            'Content-Security-Policy': "default-src 'none'",
          },
        });
      }
      return json({ error: '不支援的操作' }, 405, headers);
    } catch {
      return json({ error: '儲存服務暫時無法使用，請稍後重試' }, 503, headers);
    }
  },
};
