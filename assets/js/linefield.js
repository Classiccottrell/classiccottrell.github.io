// Drive a single, same-origin HTML export. The drawing owns time and rendering.
(() => {
  const band = document.querySelector('#scenery');
  const art = band.querySelector('.scene-art');
  const choices = [...band.querySelectorAll('.scene-choices button')];
  const slider = band.querySelector('#scene-spin');
  const degrees = band.querySelector('.scene-degrees');
  const editor = band.querySelector('.scene-open a');
  const play = band.querySelector('[data-play]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let choice = choices[0];
  let view;
  let drag;
  let visible = false;
  let playing = !reduce.matches;

  function syncPlayback() {
    play.textContent = playing ? 'Pause' : 'Play';
    if (view) view.dispatchEvent(new view.Event(playing && visible ? 'linefield:play' : 'linefield:pause'));
  }

  function turn(angle) {
    choice.dataset.angle = slider.value = angle;
    degrees.textContent = angle + '°';
    slider.setAttribute('aria-valuetext', angle + ' degrees');
    editor.href = choice.dataset.editor + '#spin=' + angle + ',0';
    if (!view) return;
    view.__LF_BAKED_VALUES__.rotY = angle;
    view.dispatchEvent(new view.Event('linefield:change'));
  }

  function select(button) {
    drag = view = null;
    choice = button;
    choices.forEach(item => item.setAttribute('aria-pressed', item === choice));
    art.setAttribute('aria-label', choice.dataset.description);
    turn(Number(choice.dataset.angle || 0));
    const frame = document.createElement('iframe');
    frame.title = choice.dataset.description;
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      if (!frame.contentDocument || !frame.contentWindow.__LF_BAKED_VALUES__) {
        // A failed export still leaves three working links to the editors.
        band.classList.remove('interactive');
        frame.remove();
        return;
      }
      view = frame.contentWindow;
      syncPlayback();
      turn(Number(slider.value));
    });
    frame.src = choice.dataset.src;
    art.replaceChildren(frame);
  }

  for (const button of choices) {
    button.addEventListener('click', () => { if (button !== choice) select(button); });
  }
  slider.addEventListener('input', () => turn(Number(slider.value)));
  band.querySelector('[data-front]').addEventListener('click', () => turn(0));
  play.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) playing = false;
    // Apply the viewer's pause after the export's own preference listener.
    requestAnimationFrame(syncPlayback);
  });

  // Match linefield's sideways spin, leaving vertical touch scrolling to the page.
  art.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    art.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, angle: Number(slider.value), span: Math.min(1100, Math.max(410, art.clientWidth)) };
  });
  art.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const angle = Math.round(drag.angle + (e.clientX - drag.x) * 360 / drag.span);
    turn(((angle + 180) % 360 + 360) % 360 - 180);
  });
  art.addEventListener('lostpointercapture', () => { drag = null; });
  function cancel() {
    if (!drag) return;
    turn(drag.angle);
    drag = null;
  }
  art.addEventListener('pointercancel', cancel);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cancel(); });
  art.addEventListener('dblclick', () => turn(0));

  band.classList.add('interactive');
  syncPlayback();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !art.firstChild) select(choice);
      else syncPlayback();
    }).observe(art);
  } else {
    visible = true;
    select(choice);
  }
})();
