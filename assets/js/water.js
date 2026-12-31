// The editor link holds the same composition and camera as the photograph.
// A single sheet keeps scrubbing local. Keep the still and its link on error.
(() => {
  const band = document.querySelector('.water-study');
  if (!band) return;
  const view = band.querySelector('.water-view');
  const melt = band.querySelector('#melt');
  const shadow = band.querySelector('input[type=checkbox]');
  const label = band.querySelector('.water-controls span');
  const edit = band.querySelector('a');
  const payload = edit.hash.slice('#scene='.length).replace(/-/g, '+').replace(/_/g, '/');
  const scene = JSON.parse(atob(payload));
  // Each of the 6 × 7 frames has a small border to prevent sampling its
  // neighbour. The visible region is exactly the size of the opening still.
  const width = 640, height = 400, pad = 8;
  const cellW = width + 2 * pad, cellH = height + 2 * pad;
  const sheet = new Image();
  sheet.draggable = false;

  function show() {
    const n = melt.valueAsNumber;
    const frame = n / 5 + (shadow.checked ? 0 : 21);
    sheet.style.left = -(frame % 6 * cellW + pad) * 100 / width + '%';
    sheet.style.top = -(Math.floor(frame / 6) * cellH + pad) * 100 / height + '%';
    const shape = n < 25 ? 'A suspended drop' : n < 50 ? 'A falling drop'
      : n < 70 ? 'A spreading dome' : 'A shallow pool';
    sheet.alt = shape + ' of water over two stripes on a grey floor, ' +
      (shadow.checked ? 'with' : 'without') + ' a shadow.';
    label.textContent = n + '%';
    melt.setAttribute('aria-valuetext', n + '% melted');
    scene.c.matter.disperse = n / 100;
    scene.v.shadow.enabled = shadow.checked;
    edit.hash = 'scene=' + btoa(JSON.stringify(scene)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  sheet.onload = () => {
    if (sheet.naturalWidth !== cellW * 6 || sheet.naturalHeight !== cellH * 7) return;
    sheet.style.width = sheet.naturalWidth * 100 / width + '%';
    sheet.style.height = sheet.naturalHeight * 100 / height + '%';
    show();
    view.replaceChildren(sheet);
    view.classList.add('ready');
    band.querySelector('.water-controls').hidden = false;
    band.querySelector('.water-guide').hidden = false;
    melt.addEventListener('input', show);
    shadow.addEventListener('change', show);
    window.addEventListener('pageshow', show);

    // Drag from the current pose, letting vertical swipes scroll the page.
    let drag;
    view.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || drag) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, n: melt.valueAsNumber, width: view.clientWidth };
      view.setPointerCapture(e.pointerId);
    });
    view.addEventListener('pointermove', e => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      if (!drag.started && e.pointerType === 'touch') {
        const dy = Math.abs(e.clientY - drag.y);
        if (dy > 6 && dy > Math.abs(dx)) { drag = null; return; }
        if (Math.abs(dx) < 8) return;
        drag.started = true;
      }
      const steps = Math.round(dx * 32 / drag.width);
      const n = Math.max(0, Math.min(100, drag.n + 5 * steps));
      if (n !== melt.valueAsNumber) {
        melt.value = n;
        show();
      }
    });
    view.addEventListener('lostpointercapture', () => { drag = null; });
  };

  const load = () => { sheet.src = view.dataset.src; };
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        watcher.disconnect();
        load();
      }
    }, { rootMargin: '300px' });
    watcher.observe(band);
  } else load();
})();
