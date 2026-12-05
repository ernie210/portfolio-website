// Keep the CSS glass surface as a readable fallback. GPU glass is an enhancement.
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 721px)');
  let lens;
  let pending = false;
  async function updateGlass() {
    const enabled = !reducedMotion.matches && desktop.matches;
    if (!enabled) {
      lens?.destroy();
      lens = undefined;
      document.documentElement.removeAttribute('data-glass');
      return;
    }
    if (lens || pending || typeof window.liquidGL !== 'function') return;
    pending = true;
    try {
      // Wait for layout and images before capturing. The navigation alone is glass.
      await document.fonts.ready;
      if (!desktop.matches || reducedMotion.matches) return;
      lens = window.liquidGL({
        target: '.nav-shell', snapshot: 'body', resolution: 1,
        refraction: 0.005, bevelDepth: 0.035, bevelWidth: 0.12,
        frost: 1.2, shadow: false, specular: false, tilt: false,
        reveal: 'none', tint: 'rgba(24, 56, 88, 0.12)', zIndex: 20,
      });
      document.documentElement.dataset.glass = 'enabled';
    } catch (error) {
      console.info('Using the CSS glass surface.', error.message);
    } finally {
      pending = false;
    }
  }
  reducedMotion.addEventListener('change', updateGlass);
  desktop.addEventListener('change', updateGlass);
  if (document.readyState === 'complete') updateGlass();
  else window.addEventListener('load', updateGlass, { once: true });
})();
