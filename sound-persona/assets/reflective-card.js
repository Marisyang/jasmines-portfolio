(() => {
  const MAX_TILT = 9;
  const enhance = (card) => {
    if (card.dataset.reflectiveReady === '1') return;
    card.dataset.reflectiveReady = '1';
    card.classList.add('reflective-card');
    const persona = card.previousElementSibling?.classList.contains('persona-art') ? card.previousElementSibling : document.querySelector('.result > .persona-art');
    if (persona) persona.remove();
    const details = document.querySelector('.result > .recommendation');
    if (details && !card.contains(details)) {
      details.classList.add('reflective-card__details');
      card.appendChild(details);
    }
    const sheen = document.createElement('span');
    sheen.className = 'reflective-card__sheen';
    sheen.setAttribute('aria-hidden', 'true');
    card.prepend(sheen);
    requestAnimationFrame(() => card.classList.add('is-sweeping'));

    let frame = 0;
    let next = null;
    const render = () => {
      frame = 0;
      if (!next) return;
      const { x, y, active } = next;
      const r = card.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (y - r.top) / r.height));
      card.style.setProperty('--rc-gx', (px * 100).toFixed(2) + '%');
      card.style.setProperty('--rc-gy', (py * 100).toFixed(2) + '%');
      card.style.setProperty('--rc-rx', (-(py - .5) * MAX_TILT).toFixed(2) + 'deg');
      card.style.setProperty('--rc-ry', ((px - .5) * MAX_TILT).toFixed(2) + 'deg');
      card.style.setProperty('--rc-glare', active ? '1' : '.55');
    };
    const schedule = (x, y, active) => {
      next = { x, y, active };
      if (!frame) frame = requestAnimationFrame(render);
    };
    card.addEventListener('pointermove', (event) => schedule(event.clientX, event.clientY, true), { passive: true });
    card.addEventListener('pointerdown', (event) => { card.classList.add('is-reflecting'); schedule(event.clientX, event.clientY, true); }, { passive: true });
    const reset = () => {
      card.classList.remove('is-reflecting');
      card.style.setProperty('--rc-rx', '0deg');
      card.style.setProperty('--rc-ry', '0deg');
      card.style.setProperty('--rc-gx', '50%');
      card.style.setProperty('--rc-gy', '50%');
      card.style.setProperty('--rc-glare', '.55');
    };
    card.addEventListener('pointerleave', reset, { passive: true });
    card.addEventListener('pointerup', reset, { passive: true });
    card.addEventListener('pointercancel', reset, { passive: true });
  };
  const scan = () => document.querySelectorAll('.result-card:not([data-reflective-ready="1"])').forEach(enhance);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
