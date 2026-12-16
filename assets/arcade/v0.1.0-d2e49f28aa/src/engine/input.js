// Pure key -> action map. Standard game keys: WASD or arrows move, Space or J attack, L, C or K dodge,
// Enter or E is the one Action key (start, doors, room objects, menus).
// `up` and `down` are depth movement; they only count once a stage with depth turns them on (setVertical).
export function actionFor(key) {
  switch (key) {
    case 'ArrowLeft': case 'a': case 'A': return 'left';
    case 'ArrowRight': case 'd': case 'D': return 'right';
    case 'ArrowUp': case 'w': case 'W': return 'up';
    case 'ArrowDown': case 's': case 'S': return 'down';
    case 'Enter': case 'e': case 'E': return 'action';
    case 'Escape': return 'escape';
    case ' ': case 'Spacebar': case 'j': case 'J': return 'attack';
    case 'z': case 'Z': return 'jump';
    case 'k': case 'K': case 'l': case 'L': case 'c': case 'C': return 'dodge';
    case 'f': case 'F': return 'skip';
    default: return null;
  }
}

// X = attack alias. Kept out of actionFor so the legacy actionFor('x') === null contract holds.
const resolve = (key) => actionFor(key) ?? (key === 'x' || key === 'X' ? 'attack' : null);
const isSpace = key => key === ' ' || key === 'Spacebar';

// Listeners attach ONLY to `el` (focusable canvas), never window. `el` may be null (tests).
export function createInput(el, { onTakeover } = {}) {
  const real = new Set(), scripted = new Set();
  const realPressed = new Set(), scriptedPressed = new Set();
  const touches=new Set(),touchPressed=new Set();
  let vertical = false; // up/down are ignored (and the arrow keys left to scroll the page) until a depth stage turns them on

  function press(set, edges, action) {
    if (!set.has(action)) edges.add(action);
    set.add(action);
  }
  function takeover() {
    if (scriptedActive) { cancelScripted(); onTakeover?.(); }
  }
  let scriptedActive = false;

  function cancelScripted() { scripted.clear(); scriptedPressed.clear(); scriptedActive = false; }

  function onKeyDown(e) {
    takeover();
    const a = resolve(e.key);
    if (!a) return;
    if ((a === 'up' || a === 'down') && !vertical) return;
    e.preventDefault();
    if (a === 'escape') { el.blur(); return; }
    if (e.repeat) return;
    press(real, realPressed, a);
    // Space shares Attack with J/X. Track its own edge even when another binding is down.
    if (isSpace(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing) {
      press(real, realPressed, 'space');
    }
  }
  function onKeyUp(e) {
    const a = resolve(e.key);
    if (!a) return;
    real.delete(a);
    if (isSpace(e.key)) real.delete('space');
    if ((a === 'up' || a === 'down') && !vertical) return;
    e.preventDefault();
  }
  function onPointerDown() { takeover(); el.focus({ preventScroll: true }); }
  function releaseAll() { real.clear();realPressed.clear();touches.clear();touchPressed.clear(); }

  if (el) {
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('keyup', onKeyUp);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('blur', releaseAll);
  }

  return {
    held: (a) => real.has(a) || scripted.has(a) || touches.has(a),
    pressed: (a) => realPressed.has(a) || scriptedPressed.has(a) || touchPressed.has(a),
    entranceSkipPressed: (spaceReady = true) => (spaceReady && realPressed.has('space')) || touchPressed.has('action'),
    endFrame() { realPressed.clear(); scriptedPressed.clear();touchPressed.clear(); },
    touch(action,down){
      if(!['left','right','up','down','attack','dodge','action','skip'].includes(action))return;
      if((action==='up'||action==='down')&&!vertical)return;
      if(down){takeover();press(touches,touchPressed,action);}else touches.delete(action);
    },
    // Scripted injection (attract demo). key uses same names as KeyboardEvent.key.
    feed(key, down) {
      const a = resolve(key);
      if (!a || a === 'escape') return;
      scriptedActive = true;
      if (down) press(scripted, scriptedPressed, a); else scripted.delete(a);
    },
    setVertical(on) { vertical = !!on; if (!vertical) for (const a of ['up', 'down']) { real.delete(a); touches.delete(a); } },
    cancelScripted,
    releaseAll,
    destroy() {
      releaseAll();cancelScripted();
      if (!el) return;
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('keyup', onKeyUp);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('blur', releaseAll);
    },
  };
}
