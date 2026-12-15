// Day (solid color canvas) or Night. The choice is saved in this browser.
(() => {
  const root = document.documentElement, key = 've-mode';
  let night = false;
  try { night = localStorage.getItem(key) === 'night' } catch {}
  function paint() {
    root.dataset.theme = night ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && document.body) {
      meta.content = getComputedStyle(document.body).backgroundColor;
    }
    const sw = document.getElementById('mode-switch');
    if (sw) {
      sw.setAttribute('aria-checked', String(night));
      sw.querySelector('.knob').textContent = night ? '🌙' : '☀️';
    }
  }
  paint();
  addEventListener('DOMContentLoaded', () => {
    paint();
    document.getElementById('mode-switch')?.addEventListener('click', () => {
      night = !night;
      try { localStorage.setItem(key, night ? 'night' : 'day') } catch {}
      paint();
    });
    // Keep the browser bar in step with the screen color.
    new MutationObserver(() => requestAnimationFrame(paint))
      .observe(document.querySelector('main') || document.body, {subtree: true, attributes: true, attributeFilter: ['hidden']});
  });
})();
