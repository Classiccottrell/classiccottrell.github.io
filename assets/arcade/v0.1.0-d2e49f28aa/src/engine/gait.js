import { DEPTH, HERO } from '../combat/data.js';

// Eight full drawings in the same 40-tick stride as the original six.
const POSE_DISTANCE = HERO.speed * 60 / 12;

export function createGait() {
  let x, z = 0, priorZ = 0, direction = 0;
  let distance = 0, frame = 0, held = false;

  function advance(nextX, state, nextZ = 0, power = false) {
    const dx = nextX - (x ?? nextX), dz = nextZ - z;
    priorZ = z;
    x = nextX;
    z = nextZ;
    // Use the same cadence across lanes. A diagonal counts as one step.
    const travel = Math.max(Math.abs(dx), Math.abs(dz) / DEPTH.zSpeed);
    // A moving opponent can block a single tick. Keep the last drawing
    // through that gap so two short advances never flash the guard between them.
    if (!held && state === 'idle' && !travel && distance >= POSE_DISTANCE) {
      held = true;
      return false;
    }
    held = false;
    if (state !== 'walk' || !travel || travel > 4) {
      distance = frame = direction = 0;
      return false;
    }
    const heading = Math.sign(dx) || 2 * Math.sign(dz);
    if (heading === -direction) distance = frame = 0;
    direction = heading;
    const previous = frame;
    distance += travel;
    frame = Math.floor(distance / POSE_DISTANCE + 1e-8) % 8;
    // Terry holds his knee up one cel longer before the opposite foot lands.
    return frame !== previous && (frame === 0 || frame === (power ? 5 : 4));
  }

  // Interpolate the position between simulation ticks. Each drawing stays
  // whole and changes on the same tick as its footfall.
  function sample(alpha = 1) {
    return direction ? {frame, z:priorZ + (z - priorZ) * alpha} : null;
  }
  return { advance, sample };
}
