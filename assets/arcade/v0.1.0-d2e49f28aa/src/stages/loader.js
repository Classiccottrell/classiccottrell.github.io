// Validate stage data without a DOM. URLs remain relative to the exported runtime root.
import { validateLife } from './life.js';
const id = v => typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v);
const finite = v => typeof v === 'number' && Number.isFinite(v);
const source = v => typeof v === 'string' && (v.startsWith('art/') || v.startsWith('generated:')) && !v.includes('..');
const validOffsets = v => v === undefined || Array.isArray(v) && v.length === 4 &&
  v.every((n, i) => finite(n) && n >= 0 && n <= 1 && (!i || n >= v[i-1]));
const validWidths = (v, offsets) => v === undefined || Array.isArray(v) && v.length === 4 &&
  v.every((n, i) => finite(n) && n > 0 && n <= 1 - (offsets?.[i] ?? [0, .25, .5, .75][i]));
export class StageError extends Error {
  constructor(errors) { super(`Invalid stage: ${errors.join('; ')}`); this.name = 'StageError'; this.errors = errors; }
}
export function loadStage(j) {
  const errors = [];
  if (!j || typeof j !== 'object' || Array.isArray(j)) throw new StageError(['stage must be an object']);
  if (!id(j.id)) errors.push('id');
  if (typeof j.name !== 'string' || !j.name.trim()) errors.push('name');
  if (!finite(j.worldWidth) || j.worldWidth < 320) errors.push('worldWidth');
  const multi = j.transitions !== undefined;
  if (!Array.isArray(j.environments) || (multi ? j.environments.length < 2 : j.environments.length !== 2)) errors.push('environments must contain two entries or a scenery route');
  else for (const [i, env] of j.environments.entries()) {
    if (!id(env?.id)) errors.push(`environments[${i}].id`);
    if (!Array.isArray(env?.layers)) errors.push(`environments[${i}].layers`);
    else for (const [k, layer] of env.layers.entries()) {
      if (!source(layer?.source) || !finite(layer.scrollFactor) || !finite(layer.ambientDrift) || !['repeat','stretch','panorama','sun'].includes(layer.tiling) || (layer.phase !== undefined && ![0,1,2].includes(layer.phase)) || (layer.offset !== undefined && !finite(layer.offset))) errors.push(`environments[${i}].layers[${k}]`);
    }
    if (!source(env?.ground)) errors.push(`environments[${i}].ground`);
    if (env?.portraitFloor !== undefined && !source(env.portraitFloor)) errors.push(`environments[${i}].portraitFloor`);
  }
  if (Array.isArray(j.environments) && j.environments.length >= 2 &&
      j.environments.every(env => Array.isArray(env?.layers)) &&
      j.environments.slice(1).some(env => j.environments[0].layers.length !== env.layers.length ||
       j.environments[0].layers.some((layer, i) => layer.phase !== env.layers[i].phase)))
    errors.push('environment layer phases must align');
  if (!finite(j.transition?.start) || !finite(j.transition?.end) || j.transition.start < 0 || j.transition.end <= j.transition.start || j.transition.end > j.worldWidth || !Array.isArray(j.transition.seamTiles)) errors.push('transition');
  else for (const [i, tile] of j.transition.seamTiles.entries()) if (!source(tile?.source) || !finite(tile.x) || !finite(tile.width) || tile.width <= 0) errors.push(`transition.seamTiles[${i}]`);
  if (!validOffsets(j.transition?.offsets)) errors.push('transition.offsets');
  if (!validWidths(j.transition?.widths, j.transition?.offsets)) errors.push('transition.widths');
  if (multi && (!Array.isArray(j.transitions) || j.transitions.length !== j.environments?.length - 1 ||
      j.transitions.some((range, i) => !finite(range?.start) || !finite(range?.end) ||
        range.start < (i ? j.transitions[i-1].end : 0) || range.end <= range.start || range.end > j.worldWidth ||
        !validOffsets(range.offsets) || !validWidths(range.widths, range.offsets)))) {
    errors.push('transitions');
  }
  if (j.openingX !== undefined && (!finite(j.openingX) || j.openingX < 8 || j.openingX >= j.worldWidth)) errors.push('openingX');
  if (j.depth !== null && (!finite(j.depth?.min) || !finite(j.depth?.max) || j.depth.max <= j.depth.min)) errors.push('depth');
  if (!Array.isArray(j.waves) || !j.waves.length) errors.push('waves');
  else for (const [i, wave] of j.waves.entries()) {
    if (!id(wave?.id) || !finite(wave.at) || wave.at < 0 || wave.at > j.worldWidth || !Array.isArray(wave.enemies) || !wave.enemies.length ||
        (wave.environment && !(Array.isArray(j.environments) && j.environments.some(e=>e?.id===wave.environment)))) errors.push(`waves[${i}]`);
    if (wave?.reinforcements !== undefined && (!Array.isArray(wave.reinforcements) ||
        wave.reinforcements.some(enemies => !Array.isArray(enemies) || !enemies.length ||
          enemies.some(enemy => !id(enemy?.type) || !['left','right'].includes(enemy.side))))) {
      errors.push(`waves[${i}].reinforcements`);
    }
  }
  if (!validateLife(j.life,Array.isArray(j.environments) ? j.environments.map(env=>env?.id) : [])) errors.push('life');
  if (typeof j.musicCue !== 'string' || !j.musicCue) errors.push('musicCue');
  if (!['lap','next-stage'].includes(j.exit?.kind) || !finite(j.exit?.x)) errors.push('exit');
  const shore = j.exit?.shore;
  if (shore !== undefined && (j.exit.kind !== 'lap' || !finite(shore?.start) || !finite(shore?.end) ||
      shore.start < (Array.isArray(j.transitions) ? j.transitions.at(-1)?.end : j.transition?.end) ||
      shore.end <= shore.start || shore.end > j.worldWidth)) {
    errors.push('exit.shore');
  }
  if (errors.length) throw new StageError(errors);
  return j;
}
export async function fetchStage(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`stage fetch failed: ${response.status}`);
  return loadStage(await response.json());
}
