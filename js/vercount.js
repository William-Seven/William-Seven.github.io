(async () => {
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical || location.origin !== new URL(canonical.href).origin) return;

  const visitorCookie = 'vercount_uv_' + location.host.replace(/[^a-zA-Z0-9_-]/g, '_');
  const isNewUv = !document.cookie.split(';').some(cookie => cookie.trim() === visitorCookie + '=1');

  try {
    const response = await fetch('https://events.vercount.one/api/v2/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: canonical.href, isNewUv }),
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return;

    const result = await response.json();
    if (result?.status === 'error') return;
    const counts = result?.data ?? result;
    const format = new Intl.NumberFormat(document.documentElement.lang);
    let hasCount = false;

    for (const counter of document.querySelectorAll('[data-visit-count]')) {
      const value = counts?.[counter.dataset.visitCount];
      if (typeof value !== 'number' && !(typeof value === 'string' && /^\d+$/.test(value))) continue;
      const count = Number(value);
      if (!Number.isSafeInteger(count) || count < 0) continue;
      counter.querySelector('span').textContent = format.format(count);
      counter.hidden = false;
      hasCount = true;
    }

    if (isNewUv && hasCount) {
      document.cookie = visitorCookie + '=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
    }
  } catch {
    // Leave unavailable counts hidden, including when a request times out.
  }
})();
