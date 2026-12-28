(() => {
  'use strict';
  const manifest = window.KnovatrixPracticeManifest || { chunks: {}, images: {} };
  const origin = 'https://knovatrix-content.yutze0314.workers.dev';
  const chunks = new Map();
  const images = new Map();
  async function fetchFile(id) {
    if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(id || '')) {
      throw new Error('教材尚未完成設定。');
    }
    const response = await fetch(origin + '/public/files/' + id, {
      credentials: 'omit', cache: 'no-store', redirect: 'error',
    });
    if (!response.ok) throw new Error('題庫暫時無法取得（' + response.status + '）。');
    return response;
  }
  function getChunk(hash) {
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new Error('題庫索引無效。');
    if (!chunks.has(hash)) {
      const promise = fetchFile(manifest.chunks[hash]).then(r => r.json()).then(list => {
        if (!Array.isArray(list)) throw new Error('題庫格式無效。');
        return new Map(list.map(q => [q.id, q]));
      }).catch(error => { chunks.delete(hash); throw error; });
      chunks.set(hash, promise);
    }
    return chunks.get(hash);
  }
  async function getQuestions(questions) {
    if (!questions.some(q => q._protectedChunk)) return questions;
    return (async () => {
      const hashes = [...new Set(questions.map(q => q._protectedChunk).filter(Boolean))];
      const maps = new Map(await Promise.all(hashes.map(async hash => [hash, await getChunk(hash)])));
      return questions.map(q => {
        if (!q._protectedChunk) return q;
        const full = maps.get(q._protectedChunk)?.get(q.id);
        if (!full) throw new Error('找不到指定題目。');
        return full;
      });
    })();
  }
  function hasImage(path) { return Object.hasOwn(manifest.images || {}, path); }
  function hydrateImages(root) {
    for (const img of root.querySelectorAll('img[data-protected-image]')) {
      const path = img.dataset.protectedImage;
      if (!hasImage(path)) continue;
      if (!images.has(path)) {
        const promise = fetchFile(manifest.images[path]).then(r => r.blob())
          .then(blob => {
            const ext = path.split('.').pop().toLowerCase();
            const type = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
            return URL.createObjectURL(new Blob([blob], { type }));
          })
          .catch(error => { images.delete(path); throw error; });
        images.set(path, promise);
      }
      images.get(path).then(url => { if (img.isConnected) img.src = url; })
        .catch(() => { img.alt = '附圖暫時無法載入'; });
    }
  }
  window.addEventListener('pagehide', () => {
    for (const promise of images.values()) promise.then(URL.revokeObjectURL).catch(() => {});
    images.clear(); chunks.clear();
  });
  window.KnovatrixPracticeAccess = Object.freeze({ getQuestions, hasImage, hydrateImages });
})();
