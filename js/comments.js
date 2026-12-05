(() => {
  const container = document.querySelector('#comments');
  const root = document.documentElement;
  const origin = 'https://giscus.app';
  const client = document.createElement('script');

  client.src = origin + '/client.js';
  client.async = true;
  client.crossOrigin = 'anonymous';
  Object.assign(client.dataset, container.dataset, {
    mapping: 'specific',
    strict: '1',
    reactionsEnabled: '1',
    inputPosition: 'top',
    loading: 'lazy'
  });

  function syncTheme() {
    const theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    client.dataset.theme = theme;
    container.querySelector('.giscus-frame')?.contentWindow?.postMessage({ giscus: { setConfig: { theme } } }, origin);
  }

  syncTheme();
  new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  container.addEventListener('load', syncTheme, true);
  container.after(client);
})();
