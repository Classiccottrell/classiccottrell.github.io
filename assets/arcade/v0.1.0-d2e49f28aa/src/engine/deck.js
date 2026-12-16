// Placeholder wide deck for the depth plane (roadmap stage 16): a code-drawn band above the walkway line so there is
// somewhere to walk "up" onto. Final art is a separate, art-direction-gated stage; this only has to read as a floor.
import { PAL } from './pal.js';
import { GROUND_Y } from './placeholder.js';
import { BASE_H, WORLD_ZOOM } from './scale.js';
import { FOOT_DROP } from './hero.js';

// Leave eight native pixels beyond the sole for its shadow. Compress only
// the near boards, keeping the simulation's depth, reach and order intact.
const FRONT = (BASE_H - GROUND_Y - 8) / WORLD_ZOOM - FOOT_DROP;
export function coastalLane(z = 0, depth) {
  if (z <= 2 || !depth || depth.max <= FRONT) return z;
  return 2 + (z - 2) * (FRONT - 2) / (depth.max - 2);
}

// Pure: the deck's rectangle in world units, from just behind the back row down to the walkway line.
export function deckRect(depth, viewW, pad = 6) {
  const top = GROUND_Y + depth.min - pad;
  return { x: 0, y: top, w: viewW, h: GROUND_Y - top };
}

// Drawn inside the world zoom, in world units, scrolling with the camera.
export function drawDeck(ctx, cam, viewW, depth) {
  const r = deckRect(depth, viewW);
  ctx.fillStyle = PAL[1]; ctx.fillRect(r.x, r.y, r.w, r.h);                 // deck boards
  ctx.fillStyle = PAL[0];
  for (let x = -(Math.floor(cam) % 16); x < viewW; x += 16) ctx.fillRect(x, r.y + 2, 1, r.h - 2); // plank joins
  ctx.fillRect(r.x, r.y + Math.round(r.h / 2), r.w, 1);                      // one receding seam
  ctx.fillStyle = PAL[2]; ctx.fillRect(r.x, r.y, r.w, 2);                    // back rail
  ctx.fillStyle = PAL[0];
  for (let x = -(Math.floor(cam) % 32); x < viewW; x += 32) ctx.fillRect(x, r.y - 4, 2, 6); // rail posts
}
