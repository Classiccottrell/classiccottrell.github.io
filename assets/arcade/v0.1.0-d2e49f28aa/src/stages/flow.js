// Stage journey state. A card frames each level; the boss unlocks its exit.
// This module never writes combat state or advances the simulation clock.
const STORAGE_KEY = 'cc-sidescroller:level-reached';

export function readLevelReached(storage = globalThis.localStorage) {
  try {
    const n = Number(storage?.getItem(STORAGE_KEY));
    return Number.isInteger(n) && n > 0 ? n : 1;
  } catch { return 1; }
}
function recordLevel(index, storage) {
  try { storage?.setItem(STORAGE_KEY, String(Math.max(readLevelReached(storage), index + 1))); } catch {}
}
export function createStageFlow(stages, { storage = globalThis.localStorage } = {}) {
  if (!Array.isArray(stages) || !stages.length || stages.some(stage => !stage?.id || !stage?.name)) throw new Error('stage flow needs named stages');
  let index = 0, lap = 1, phase = 'card';
  return {
    get stage() { return stages[index]; },
    get index() { return index; },
    get lap() { return lap; },
    get phase() { return phase; },
    get levelNumber() { return index + 1; },
    get totalLevels() { return stages.length; },
    start() {
      if (phase !== 'card') return false;
      phase = 'play'; recordLevel(index, storage); return true;
    },
    bossCleared() {
      if (phase !== 'play') return false;
      phase = 'exit'; return true;
    },
    crossExit() {
      if (phase !== 'exit') return false;
      phase = 'end-card'; return true;
    },
    continue() {
      if (phase !== 'end-card') return null;
      const previous = index;
      index = (index + 1) % stages.length;
      if (index === 0) lap++;
      phase = 'card';
      return { previous, index, lap, stage: stages[index] };
    },
    reset() { index = 0; lap = 1; phase = 'card'; },
  };
}
