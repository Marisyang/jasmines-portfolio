(() => {
  const PROXIMITY = 260;
  let pointer = { x: -10000, y: -10000, active: false };
  let frame = 0;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const enhance = (button) => {
    if (button.dataset.specularReady === '1') return;
    button.dataset.specularReady = '1';
    button.classList.add('specular-button');
    button.style.setProperty('--sb-x', '50%');
    button.style.setProperty('--sb-y', '50%');
    button.style.setProperty('--sb-strength', '.22');
  };

  const enhanceAll = () => document.querySelectorAll('button:not([data-specular-ready="1"])').forEach(enhance);

  const render = () => {
    frame = 0;
    document.querySelectorAll('.specular-button').forEach((button) => {
      if (button.disabled) return;
      const rect = button.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const inside = pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
      const x = clamp(pointer.x, rect.left, rect.right);
      const y = clamp(pointer.y, rect.top, rect.bottom);
      const dx = pointer.x - x;
      const dy = pointer.y - y;
      const distance = Math.hypot(dx, dy);
      const near = pointer.active ? Math.max(0, 1 - distance / PROXIMITY) : 0;
      const strength = inside ? 1 : 0.22 + near * 0.78;
      button.style.setProperty('--sb-x', (x - rect.left).toFixed(1) + 'px');
      button.style.setProperty('--sb-y', (y - rect.top).toFixed(1) + 'px');
      button.style.setProperty('--sb-strength', strength.toFixed(3));
    });
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

  document.addEventListener('pointermove', (event) => {
    pointer = { x: event.clientX, y: event.clientY, active: true };
    schedule();
  }, { passive: true });

  document.addEventListener('pointerdown', (event) => {
    pointer = { x: event.clientX, y: event.clientY, active: true };
    const button = event.target.closest?.('button');
    if (button && !button.disabled) button.classList.add('is-specular-pressed');
    schedule();
  }, { passive: true });

  const release = () => {
    pointer.active = false;
    document.querySelectorAll('.is-specular-pressed').forEach((button) => button.classList.remove('is-specular-pressed'));
    schedule();
  };
  document.addEventListener('pointerup', release, { passive: true });
  document.addEventListener('pointercancel', release, { passive: true });
  document.documentElement.addEventListener('pointerleave', release);

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });

  const observer = new MutationObserver(() => { enhanceAll(); schedule(); });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { enhanceAll(); schedule(); });
  else { enhanceAll(); schedule(); }
})();
