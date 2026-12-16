// Pure wave director. Locks the camera ("arena") while a wave is alive.
import { WAVES, ARENA_PAD } from './data.js';

const DEFAULT_VIEW_W = 320;

export function createWaveDirector({ waves = WAVES, startAt } = {}) {
  const opening = waves[startAt?.index];
  let idx = opening ? startAt.index : 0, active = null, arena = null, skip = false, cleared = idx, inset = 0;
  // Direct boss practice still uses the real spawn, lock, retry and clear events.
  let openingGroup = opening?.boss && startAt.boss ? opening.reinforcements?.length || 0 : 0;
  let group = openingGroup;
  // The arena's side margin: the usual pad plus an inset (a phone held sideways keeps the fight clear of the corner controls),
  // never so large that the arena is narrower than 60 world units.
  const padFor = (viewW) => Math.max(ARENA_PAD, Math.min(ARENA_PAD + inset, (viewW - 60) / 2));
  function spawn(res, wave, camX, viewW) {
    const later = wave.reinforcements || [];
    const enemies = group ? later[group - 1] : wave.enemies;
    active = later.length ? { ...wave, boss: !!wave.boss && group === later.length } : wave;
    const n = { left: 0, right: 0 };
    res.spawns = enemies.map(e => ({
      type: e.type, feedback: e.feedback,
      x: e.side === 'left' ? camX - 16 - 20 * n.left++ : camX + viewW + 16 + 20 * n.right++,
    }));
    res.locked = true;
  }
  const d = {
    get arena() { return arena; },
    get active() { return active; },
    get cleared() { return cleared; },
    get total() { return waves.length; },
    get skip() { return skip; },
    setInset(n) { inset = Math.max(0, n || 0); },
    setSkip(v) { skip = !!v; if (skip) d.abort(); },
    // Drop the running wave without crediting it (skip toggle, hero death). It re-triggers later.
    abort() { active = null; arena = null; group = openingGroup; },
    reset() { idx=0;cleared=0;openingGroup=0;d.abort(); },
    respawnX() { return active ? active.at - 40 : null; },
    resize({heroX,viewW,worldW}){
      const pad=padFor(viewW);
      if(!arena||arena.maxX-arena.minX===viewW-2*pad)return null;
      const camX=Math.max(0,Math.min(worldW-viewW,heroX-viewW/2));
      arena={camX,minX:camX+pad,maxX:camX+viewW-pad};return arena;
    },
    update({ heroX, camX, alive, viewW = DEFAULT_VIEW_W }) {
      const res = { spawns: [], locked: false, cleared: false, flag: null };
      if (skip) return res;
      if (!active) {
        const w = waves[idx];
        if (w && heroX >= w.at) {
          const pad = padFor(viewW);
          arena = { camX, minX: camX + pad, maxX: camX + viewW - pad };
          spawn(res, w, camX, viewW);
        }
      } else if (alive === 0) {
        const wave = waves[idx];
        if (group < (wave.reinforcements?.length || 0)) {
          group++;
          spawn(res, wave, arena.camX, viewW);
          res.reinforced = true;
        } else {
          res.cleared = true; res.flag = active.id;res.boss=!!active.boss;
          cleared++; idx++; openingGroup = 0; d.abort();
        }
      }
      return res;
    },
  };
  return d;
}
