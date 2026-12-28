(() => {
  'use strict';
  const manifest = window.KnovatrixProtectedContent || { notes: {}, files: {} };
  const origin = typeof KNOVATRIX_CONTENT_ORIGIN === 'string' ? KNOVATRIX_CONTENT_ORIGIN : '';
  const root = new URL('.', document.currentScript.src);
  const validId = value => typeof value === 'string' &&
    /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(value);
  if (!origin) return;

  const noteActions = new Map();
  const loaded = new Set();
  const slots = {
    'elementary-gifted': {
      '數學': 'elementaryMathNotes', '自然科學': 'elementaryScienceNotes',
      '小學科展與生活探究': 'elementaryExhibitionNotes',
    },
    junior: {
      '數學': 'juniorMathNotes', '生物': 'juniorBiologyNotes',
      '理化': 'juniorPhysicsChemistryNotes', '地球科學': 'juniorEarthScienceNotes',
    },
    'junior-gifted': {
      '資優數學主題': 'juniorGiftedMathNotes', '資優自然主題': 'juniorGiftedScienceNotes',
      '科學班實驗實作': 'juniorGiftedLabNotes',
    },
    'senior-gifted': {
      '高中數學競賽高階理論': 'seniorGiftedMathAdvancedNotes',
      '高中自然科學高階特訓': 'seniorGiftedScienceAdvancedNotes',
    },
  };
  function noteContainer(level, subject) {
    if (level === 'senior') return window.seniorGeneralNotes?.[subject];
    const name = slots[level]?.[subject];
    return name ? window[name] : null;
  }
  function fileUrl(id) {
    if (!validId(id)) throw new Error('檔案識別碼無效');
    return new URL('/public/files/' + id, origin).href;
  }
  async function getFile(id) {
    const response = await fetch(fileUrl(id), { credentials: 'omit', cache: 'no-store', redirect: 'error' });
    if (!response.ok) throw new Error('教材暫時無法取得（' + response.status + '）。');
    return response;
  }
  function sanitizeNote(value) {
    const input = document.createElement('template');
    input.innerHTML = value;
    const output = document.createElement('div');
    const allowed = new Set(['B', 'STRONG', 'SUB', 'SUP', 'SPAN', 'BR', 'EM', 'I']);
    function copy(node, parent) {
      if (node.nodeType === Node.TEXT_NODE) {
        parent.append(document.createTextNode(node.textContent));
      } else if (node.nodeType === Node.ELEMENT_NODE && allowed.has(node.tagName)) {
        const element = document.createElement(node.tagName.toLowerCase());
        if (node.tagName === 'SPAN' && node.className === 'math-vector') element.className = 'math-vector';
        for (const child of node.childNodes) copy(child, element);
        parent.append(element);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        for (const child of node.childNodes) copy(child, parent);
      }
    }
    for (const child of input.content.childNodes) copy(child, output);
    return output.innerHTML;
  }
  async function openProtected(action) {
    try { await action(); } catch (error) { window.alert(error.message || '無法載入教材。'); }
  }
  function wrapPanel(name, level) {
    const original = window[name];
    if (typeof original !== 'function') return;
    window[name] = function(subject, topic) {
      const key = JSON.stringify([level, subject, topic]);
      const id = manifest.notes?.[key];
      if (!validId(id)) return original.apply(this, arguments);
      const container = noteContainer(level, subject);
      if (!container || !Object.hasOwn(container, topic)) return original.apply(this, arguments);
      if (loaded.has(key)) return original.apply(this, arguments);
      noteActions.set(key, async () => {
        const response = await getFile(id);
        const notes = await response.json();
        if (!Array.isArray(notes) || !notes.every(item => typeof item === 'string')) {
          throw new Error('教材格式無效。');
        }
        container[topic] = notes.map(sanitizeNote);
        loaded.add(key);
        if (typeof window.render === 'function') window.render({ preserveScroll: true });
      });
      return '<div class="tab-panel protected-note-panel"><p>點選即可載入本單元學習重點。</p>' +
        '<button type="button" data-protected-note="' + encodeURIComponent(key) + '">開啟學習重點</button></div>';
    };
  }
  for (const [name, level] of [
    ['elementaryNotesPanel', 'elementary-gifted'], ['juniorNotesPanel', 'junior'],
    ['juniorGiftedNotesPanel', 'junior-gifted'], ['seniorNotesPanel', 'senior'],
    ['seniorGiftedNotesPanel', 'senior-gifted'],
  ]) wrapPanel(name, level);

  function mappedFile(anchor) {
    let url;
    try { url = new URL(anchor.href, location.href); } catch { return null; }
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return null;
    let relative;
    try { relative = decodeURIComponent(url.pathname.slice(root.pathname.length)); }
    catch { return null; }
    const entry = manifest.files?.[relative];
    return validId(entry) ? { id: entry, name: relative.split('/').pop() } : null;
  }
  function handleClick(event) {
    const button = event.target.closest?.('[data-protected-note]');
    if (button && event.type === 'click') {
      event.preventDefault();
      let key;
      try { key = decodeURIComponent(button.dataset.protectedNote); } catch { return; }
      const action = noteActions.get(key);
      if (action) void openProtected(action);
      return;
    }
  }
  function rewriteLinks(rootNode) {
    const anchors = rootNode.matches?.('a[href]') ? [rootNode] : [];
    anchors.push(...(rootNode.querySelectorAll?.('a[href]') || []));
    for (const anchor of anchors) {
      const file = mappedFile(anchor);
      if (file) anchor.href = fileUrl(file.id);
      else {
        let url;
        try { url = new URL(anchor.href, location.href); } catch { continue; }
        if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname + 'files/')) continue;
        if (!/\.(pdf|png|jpe?g|webp|gif|txt)$/i.test(url.pathname)) continue;
      }
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.removeAttribute('download');
    }
  }
  rewriteLinks(document);
  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType === Node.ELEMENT_NODE) rewriteLinks(node);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('click', handleClick, true);
  document.addEventListener('auxclick', handleClick, true);
  if (Object.keys(manifest.notes || {}).length && typeof window.render === 'function') {
    window.render({ preserveScroll: true });
  }
})();
