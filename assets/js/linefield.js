// Drive a single, same-origin HTML export. The drawing owns time and rendering.
(() => {
  const band = document.querySelector('#scenery');
  const art = band.querySelector('.scene-art');
  const studies = [...band.querySelectorAll('[data-study]')];
  const groups = [...band.querySelectorAll('.scene-choices')];
  const choices = [...band.querySelectorAll('.scene-choices button')];
  const slider = band.querySelector('#scene-spin');
  const degrees = band.querySelector('.scene-degrees');
  const [editor, layout] = band.querySelectorAll('.scene-open a');
  const layoutPage = new URL(layout.href);
  const play = band.querySelector('[data-play]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const requested = new URLSearchParams(location.search).get('drawing');
  let choice = choices.find(button => button.dataset.slug === requested) || choices[0];
  let view;
  let drag;
  let visible = false;
  let playing = !reduce.matches;
  let held = false;

  function syncPlayback() {
    play.textContent = playing ? 'Pause' : 'Play';
    if (view) view.dispatchEvent(new view.Event(playing && visible ? 'linefield:play' : 'linefield:pause'));
  }

  function turn(angle) {
    choice.dataset.angle = slider.value = angle;
    degrees.textContent = angle + '°';
    slider.setAttribute('aria-valuetext', angle + ' degrees');
    const spin = '#spin=' + angle + ',0';
    editor.href = choice.dataset.editor + spin;
    layoutPage.searchParams.set('piece', choice.dataset.slug);
    layoutPage.hash = spin;
    layout.href = layoutPage.href;
    if (!view) return;
    view.__LF_BAKED_VALUES__.rotY = angle;
    view.dispatchEvent(new view.Event('linefield:change'));
  }

  // Remember the last selected drawing and its angle in each study.
  function showGroup(button) {
    groups.forEach((group, i) => {
      group.hidden = !group.contains(button);
      studies[i].setAttribute('aria-pressed', !group.hidden);
      if (!group.hidden) {
        for (const item of group.children) item.setAttribute('aria-pressed', item === button);
      }
    });
  }

  function select(button) {
    drag = view = null;
    choice = button;
    showGroup(choice);
    art.setAttribute('aria-label', choice.dataset.description);
    turn(Number(choice.dataset.angle || 0));
    const frame = document.createElement('iframe');
    frame.title = choice.dataset.description;
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      if (!frame.contentDocument || !frame.contentWindow.__LF_BAKED_VALUES__) {
        // A failed export still leaves every editor link available.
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

  function choose(button) {
    if (button === choice) return;
    select(button);
    const url = new URL(location.href);
    url.searchParams.set('drawing', button.dataset.slug);
    history.replaceState(history.state, '', url);
  }
  showGroup(choice);
  for (const study of studies) {
    study.addEventListener('click', () => {
      const group = groups[Number(study.dataset.study)];
      choose(group.querySelector('[aria-pressed="true"]'));
    });
  }
  for (const button of choices) {
    button.addEventListener('click', () => choose(button));
  }
  slider.addEventListener('input', () => turn(Number(slider.value)));
  band.querySelector('[data-front]').addEventListener('click', () => turn(0));
  play.addEventListener('click', () => {
    playing = !playing;
    held = !playing;
    syncPlayback();
  });
  reduce.addEventListener('change', () => {
    playing = !held && !reduce.matches;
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
