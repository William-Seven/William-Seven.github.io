(() => {
  const button = document.querySelector('.back-to-top');
  const header = document.querySelector('.site-header');
  const wordmark = header.querySelector('.wordmark');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const observer = new IntersectionObserver(([entry]) => {
    button.hidden = entry.isIntersecting;
  });
  observer.observe(header);

  button.addEventListener('click', () => {
    wordmark.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
})();
