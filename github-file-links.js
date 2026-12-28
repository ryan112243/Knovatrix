(() => {
  'use strict';
  const siteRoot = new URL('.', document.currentScript.src);
  const filesPath = siteRoot.pathname + 'files/';
  function updateLinks(root) {
    const links = root.matches?.('a[href]') ? [root] : [];
    links.push(...(root.querySelectorAll?.('a[href]') || []));
    for (const link of links) {
      let url;
      try { url = new URL(link.href, location.href); } catch { continue; }
      if (url.origin !== siteRoot.origin || !url.pathname.startsWith(filesPath)) continue;
      if (!/\.(pdf|png|jpe?g|webp|gif|txt)$/i.test(url.pathname)) continue;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('download');
    }
  }
  updateLinks(document);
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) updateLinks(node);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
