(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const precisePointer = window.matchMedia('(any-pointer: fine)');
  const page = document.documentElement;
  const smoothingMs = 140;
  let frame = null;
  let previousTime = null;
  let position = 0;
  let destination = 0;

  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    previousTime = null;
  }

  function animate(time) {
    const elapsed = previousTime === null ? 16 : Math.min(time - previousTime, 50);
    previousTime = time;
    const remaining = destination - position;

    if (Math.abs(remaining) < 1) {
      window.scrollTo({ top: destination, behavior: 'instant' });
      frame = null;
      previousTime = null;
      return;
    }

    position += remaining * (1 - Math.exp(-elapsed / smoothingMs));
    window.scrollTo({ top: position, behavior: 'instant' });
    frame = window.requestAnimationFrame(animate);
  }

  function hasOwnScroll(target) {
    if (!(target instanceof Element)) return false;
    if (target.closest('[role="dialog"], dialog, input, textarea, select, [contenteditable="true"]')) return true;

    for (let element = target; element && element !== document.body && element !== page; element = element.parentElement) {
      if (element.scrollHeight > element.clientHeight && /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY)) {
        return true;
      }
    }
    return false;
  }

  window.addEventListener('wheel', (event) => {
    if (reducedMotion.matches || !precisePointer.matches || !event.cancelable || event.defaultPrevented) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    if (hasOwnScroll(event.target)) return;

    const maxScroll = Math.max(0, page.scrollHeight - page.clientHeight);
    const unit = event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? page.clientHeight : 1;
    const initial = frame === null ? window.scrollY : destination;
    const next = Math.max(0, Math.min(maxScroll, initial + event.deltaY * unit));
    if (frame === null && next === initial) return;

    event.preventDefault();
    destination = next;
    if (frame === null) {
      position = window.scrollY;
      frame = window.requestAnimationFrame(animate);
    }
  }, { passive: false });

  for (const event of ['pointerdown', 'keydown', 'hashchange', 'resize', 'pagehide']) {
    window.addEventListener(event, stop);
  }
  reducedMotion.addEventListener('change', stop);
  precisePointer.addEventListener('change', stop);
})();
