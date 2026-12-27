// Public configuration. Never put access codes here.
const KNOVATRIX_CONTENT_ORIGIN = 'https://knovatrix-content.yutze0314.workers.dev';

(() => {
  const link = document.getElementById('protected-content-link');
  if (!link || !KNOVATRIX_CONTENT_ORIGIN) return;
  try {
    const origin = new URL(KNOVATRIX_CONTENT_ORIGIN);
    if (origin.protocol !== 'https:' || origin.username || origin.password) return;
    link.href = new URL('/reader', origin.origin).href;
    link.hidden = false;
  } catch {
    // Keep the link hidden until a valid HTTPS origin is configured.
  }
})();
