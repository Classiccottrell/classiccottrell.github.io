// On a scrolling page, a horizontal drag edits the picture. A vertical
// swipe and a two-finger gesture still belong to the browser.
export function bindScrub(surface, { read, adjust, set }) {
  let drag;
  const horizontal = (x, y) => {
    const dx = Math.abs(x - drag.x);
    return dx >= 8 && dx > Math.abs(y - drag.y);
  };
  function release() {
    if (!drag) return;
    const { id } = drag;
    drag = null;
    if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
  }
  function cancel() {
    if (drag?.moved) set(drag.value);
    release();
  }
  surface.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    drag = {
      id: e.pointerId, touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY,
      value: read(), width: surface.clientWidth, moved: false,
    };
    surface.setPointerCapture(e.pointerId);
  });
  // A native fling after a quick turn can swallow the first tap on the
  // next control. Only suppress it after claiming a one-finger drag.
  surface.addEventListener('touchmove', e => {
    if (!drag?.touch || e.touches.length !== 1 || !e.cancelable) return;
    const point = e.touches[0];
    if (drag.moved || horizontal(point.clientX, point.clientY)) e.preventDefault();
  }, { passive: false });
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (drag.touch && !horizontal(e.clientX, e.clientY)) {
        if (Math.abs(e.clientY - drag.y) >= 8) release();
        return;
      }
      if (!dx) return;
      drag.moved = true;
    }
    const value = dx ? adjust(drag.value, dx, drag.width) : drag.value;
    if (read() !== value) set(value);
  }
  surface.addEventListener('pointermove', move);
  surface.addEventListener('pointerup', e => {
    if (e.pointerId !== drag?.id) return;
    move(e);
    release();
  });
  for (const event of ['pointercancel', 'lostpointercapture']) {
    surface.addEventListener(event, e => { if (e.pointerId === drag?.id) cancel(); });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cancel(); });
  return release;
}
