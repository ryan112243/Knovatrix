(() => {
  'use strict';
  const manifest = window.KnovatrixPracticeManifest || { chunks: {}, images: {} };
  const origin = 'https://knovatrix-content.yutze0314.workers.dev';
  const chunks = new Map();
  const images = new Map();
  let code = '';
  let promptPromise;

  function askCode() {
    if (code) return Promise.resolve(code);
    if (promptPromise) return promptPromise;
    promptPromise = new Promise((resolve, reject) => {
      const dialog = document.createElement('dialog');
      dialog.className = 'practice-access-dialog';
      const form = document.createElement('form');
      const title = document.createElement('h2');
      title.textContent = '載入練習題';
      const label = document.createElement('label');
      label.textContent = '閱覽碼 ';
      const input = document.createElement('input');
      input.type = 'password'; input.required = true; input.autocomplete = 'off';
      label.append(input);
      const submit = document.createElement('button');
      submit.type = 'submit'; submit.textContent = '繼續';
      const cancel = document.createElement('button');
      cancel.type = 'button'; cancel.textContent = '取消';
      let submitted = false;
      form.append(title, label, submit, cancel);
      dialog.append(form); document.body.append(dialog);
      form.onsubmit = event => {
        event.preventDefault();
        submitted = true;
        code = input.value.trim();
        dialog.close();
        resolve(code);
      };
      cancel.onclick = () => dialog.close();
      dialog.onclose = () => {
        dialog.remove();
        if (!submitted) {
          const error = new Error('已取消載入。');
          error.cancelled = true;
          reject(error);
        }
      };
      dialog.showModal(); input.focus();
    }).finally(() => { promptPromise = null; });
    return promptPromise;
  }
  async function fetchFile(id, access) {
    if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(id || '')) {
      throw new Error('教材尚未完成設定。');
    }
    const response = await fetch(origin + '/api/files/' + id, {
      headers: { Authorization: 'Bearer ' + access }, credentials: 'omit',
      cache: 'no-store', redirect: 'error',
    });
    if (response.status === 401) {
      const error = new Error('閱覽碼無效，請重新輸入。');
      error.auth = true;
      throw error;
    }
    if (!response.ok) throw new Error('題庫暫時無法取得（' + response.status + '）。');
    return response;
  }
  async function authorized(action) {
    let access = await askCode();
    try { return await action(access); }
    catch (error) {
      if (!error.auth) throw error;
      code = '';
      chunks.clear();
      access = await askCode();
      try { return await action(access); }
      catch (retryError) {
        if (retryError.auth) { code = ''; chunks.clear(); }
        throw retryError;
      }
    }
  }
  function getChunk(hash, access) {
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new Error('題庫索引無效。');
    if (!chunks.has(hash)) {
      const promise = fetchFile(manifest.chunks[hash], access).then(r => r.json()).then(list => {
        if (!Array.isArray(list)) throw new Error('題庫格式無效。');
        return new Map(list.map(q => [q.id, q]));
      }).catch(error => { chunks.delete(hash); throw error; });
      chunks.set(hash, promise);
    }
    return chunks.get(hash);
  }
  async function getQuestions(questions) {
    if (!questions.some(q => q._protectedChunk)) return questions;
    return authorized(async access => {
      const hashes = [...new Set(questions.map(q => q._protectedChunk).filter(Boolean))];
      const maps = new Map(await Promise.all(hashes.map(async hash => [hash, await getChunk(hash, access)])));
      return questions.map(q => {
        if (!q._protectedChunk) return q;
        const full = maps.get(q._protectedChunk)?.get(q.id);
        if (!full) throw new Error('找不到指定題目。');
        return full;
      });
    });
  }
  function hasImage(path) { return Object.hasOwn(manifest.images || {}, path); }
  function hydrateImages(root) {
    for (const img of root.querySelectorAll('img[data-protected-image]')) {
      const path = img.dataset.protectedImage;
      if (!hasImage(path) || !code) continue;
      if (!images.has(path)) {
        const promise = fetchFile(manifest.images[path], code).then(r => r.blob())
          .then(blob => {
            const ext = path.split('.').pop().toLowerCase();
            const type = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
            return URL.createObjectURL(new Blob([blob], { type }));
          })
          .catch(error => { images.delete(path); if (error.auth) code = ''; throw error; });
        images.set(path, promise);
      }
      images.get(path).then(url => { if (img.isConnected) img.src = url; })
        .catch(() => { img.alt = '附圖暫時無法載入'; });
    }
  }
  window.addEventListener('pagehide', () => {
    for (const promise of images.values()) promise.then(URL.revokeObjectURL).catch(() => {});
    images.clear(); chunks.clear(); code = '';
  });
  window.KnovatrixPracticeAccess = Object.freeze({ getQuestions, hasImage, hydrateImages });
})();
