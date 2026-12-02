(() => {
  const sidebar = document.querySelector('.article-toc');
  const details = sidebar.querySelector('details');
  const summary = details.querySelector('summary');
  const compact = window.matchMedia('(max-width: 72rem)');

  function updateLayout() {
    details.open = !compact.matches;
  }

  updateLayout();
  compact.addEventListener('change', updateLayout);

  sidebar.addEventListener('click', event => {
    const link = event.target.closest('nav a');
    if (!link || !compact.matches) return;
    details.open = false;
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', event => {
    if (compact.matches && !sidebar.contains(event.target)) details.open = false;
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && details.open) {
      details.open = false;
      summary.focus({ preventScroll: true });
    }
  });
})();
