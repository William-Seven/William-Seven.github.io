(() => {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const lightColor = meta.content;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'william-color-theme';
  let selection;
  let button;
  let label;

  function storedTheme(value) {
    return value === 'light' || value === 'dark' ? value : null;
  }

  try {
    selection = storedTheme(localStorage.getItem(storageKey));
  } catch {
    // The switch still works for this page if browser storage is unavailable.
  }

  function applyTheme() {
    const theme = selection ?? (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    meta.content = dark ? meta.dataset.darkColor : lightColor;
    if (label) label.textContent = dark ? button.dataset.lightLabel : button.dataset.darkLabel;
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      selection = storedTheme(event.newValue);
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('[data-theme-toggle]');
    label = button.querySelector('[data-theme-label]');
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      selection = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, selection);
      } catch {
        // Keep the in-memory choice for the current page.
      }
      applyTheme();
    });
  });
})();
