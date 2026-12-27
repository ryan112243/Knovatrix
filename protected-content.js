(() => {
  'use strict';
  const manifest = window.KnovatrixProtectedContent || { notes: {}, files: {} };
  const origin = typeof KNOVATRIX_CONTENT_ORIGIN === 'string' ? KNOVATRIX_CONTENT_ORIGIN : '';
  const root = new URL('.', document.currentScript.src);
  const validId = value => typeof value === 'string' &&
    /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(value);
  if (!origin) return;

  let token = '';
  let pending = null;
  let dialog;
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
  async function getFile(id, code) {
    if (!validId(id)) throw new Error('檔案識別碼無效');
    const response = await fetch(new URL('/api/files/' + id, origin), {
      headers: { Authorization: 'Bearer ' + code },
      credentials: 'omit', cache: 'no-store', redirect: 'error',
    });
    if (response.status === 401) {
      const error = new Error('閱覽碼無效，請重新輸入。');
      error.auth = true;
      throw error;
    }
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
  function ensureDialog() {
    if (dialog) return;
    dialog = document.createElement('dialog');
    dialog.className = 'protected-access-dialog';
    const form = document.createElement('form');
    const heading = document.createElement('h2');
    heading.textContent = '開啟受保護教材';
    const label = document.createElement('label');
    label.textContent = '閱覽碼 ';
    const input = document.createElement('input');
    input.type = 'password';
    input.autocomplete = 'off';
    input.required = true;
    label.append(input);
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.textContent = '開啟教材';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = '取消';
    cancel.onclick = () => dialog.close();
    form.append(heading, label, message, submit, cancel);
    dialog.append(form);
    document.body.append(dialog);
    dialog.addEventListener('close', () => {
      pending = null;
      input.value = '';
      message.textContent = '';
    });
    form.onsubmit = async event => {
      event.preventDefault();
      if (!pending) return;
      const candidate = input.value.trim();
      const action = pending;
      submit.disabled = true;
      cancel.disabled = true;
      try {
        await action(candidate);
        token = candidate;
        dialog.close();
      } catch (error) {
        message.textContent = error.message || '無法取得教材，請稍後再試。';
      } finally {
        submit.disabled = false;
        cancel.disabled = false;
      }
    };
  }
  async function openProtected(action) {
    if (token) {
      try { await action(token); return; }
      catch (error) {
        if (!error.auth) { window.alert(error.message); return; }
        token = '';
      }
    }
    ensureDialog();
    pending = action;
    dialog.querySelector('[role="status"]').textContent = '';
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('input').focus();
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
      noteActions.set(key, async code => {
        const response = await getFile(id, code);
        const notes = await response.json();
        if (!Array.isArray(notes) || !notes.every(item => typeof item === 'string')) {
          throw new Error('教材格式無效。');
        }
        container[topic] = notes.map(sanitizeNote);
        loaded.add(key);
        if (typeof window.render === 'function') window.render({ preserveScroll: true });
      });
      return '<div class="tab-panel protected-note-panel"><p>此單元重點需輸入閱覽碼。</p>' +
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
    const anchor = event.target.closest?.('a[href]');
    const file = anchor && mappedFile(anchor);
    if (!file) return;
    event.preventDefault();
    void openProtected(async code => {
      const response = await getFile(file.id, code);
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
    });
  }
  document.addEventListener('click', handleClick, true);
  document.addEventListener('auxclick', handleClick, true);
  if (Object.keys(manifest.notes || {}).length && typeof window.render === 'function') {
    window.render({ preserveScroll: true });
  }
})();
