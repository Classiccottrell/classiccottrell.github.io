// Pure geometry for the touch controller (roadmap stage 18). No DOM, so it is unit tested for every screen size.
// All numbers are CSS px inside the controller area. Layout idea: a d-pad under the left thumb, a diamond of face
// buttons under the right thumb tilted about 25 degrees so B sits lower-left of A (the thumb's natural roll), and two
// small tilted pills in the middle. Y's slot in the diamond is reserved and not drawn until a move needs it.
export const TILT = (-25 * Math.PI) / 180;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Pure: which of the four directions a thumb offset from the pad centre presses. Dead zone is a fraction of the radius;
// diagonals press two at once, so the 8 directions fall out of four booleans.
export function padDirection(dx, dy, radius, dead = 0.22) {
  const out = { left: false, right: false, up: false, down: false };
  if (Math.hypot(dx, dy) < radius * dead) return out;
  const a = Math.atan2(dy, dx); // 0 = right, +90deg = down (screen y points down)
  const sector = (centre) => Math.abs(Math.atan2(Math.sin(a - centre), Math.cos(a - centre))) <= (3 * Math.PI) / 8;
  out.right = sector(0); out.down = sector(Math.PI / 2); out.left = sector(Math.PI); out.up = sector(-Math.PI / 2);
  return out;
}

// Pure: where everything goes. `hand` 'left' swaps the two clusters. The two pills sit in a bottom row, centred, and the
// clusters hang from just inside the top edge of the area (which, when the controller overlaps the picture, is how far
// the buttons reach into the game window). Overlay modes anchor the clusters low.
// Portrait reserves a row for the pills. The Coastal deck has space for a shorter diamond and full-height pills.
export function touchLayout({ w, h, insets = {}, hand = 'right', mode = 'below' }) {
  const inset = { top: 0, right: 0, bottom: 0, left: 0, ...insets };
  const deck = mode === 'deck';
  const margin = 10, pillW = 68, pillH = deck ? 44 : 28, edge = 6;
  const bottom = h - inset.bottom - margin;
  const pillY = bottom - pillH / 2 - (mode === 'below' || deck ? 0 : 6);
  const pillX = (w + inset.left - inset.right) / 2;
  const pillAngle = deck ? 0 : TILT;
  const select = { cx: pillX - pillW / 2 - 8, cy: pillY, w: pillW, h: pillH, angle: pillAngle };
  const start = { cx: pillX + pillW / 2 + 8, cy: pillY, w: pillW, h: pillH, angle: pillAngle };
  const lefty = hand === 'left';
  if (deck) {
    const clusterBottom = bottom - pillH - 8;
    const padR = Math.min(52, (clusterBottom - inset.top - edge) / 2);
    const faceEdge = lefty ? inset.left + margin : w - inset.right - margin;
    const face = (fromEdge, rise, r) => ({
      cx: faceEdge + (lefty ? fromEdge : -fromEdge),
      cy: clusterBottom - rise,
      r,
    });
    return {
      pad: { cx: lefty ? w - inset.right - margin - padR : inset.left + margin + padR, cy: clusterBottom - padR, r: padR },
      a: face(26, 55, 26), b: face(73, 23, 23), x: face(93, 70, 22),
      select, start,
    };
  }
  const overlay = mode !== 'below';
  const clusterBottom = mode === 'overlay' ? bottom : bottom - pillH - margin + (mode === 'portrait' ? 8 : 0);
  const clusterTop = (overlay ? inset.top : 0) + edge;
  const k = overlay ? 0.8 : 1;                                                    // over the picture the controls are smaller, so more of it shows
  const sizes = (s) => {
    const rA = Math.max(25, clamp(h * 0.16, 28, 38) * s * k);
    const rB = rA * 0.88, R = (rA + rB + 10) / Math.SQRT2;
    return { rA, rB, rX: rB, R, clusterR: R + rA, padR: clamp(h * 0.34, 46, 84) * s * k };
  };
  let s = 1, z = sizes(1);
  const room = clusterBottom - clusterTop;
  if (2 * z.clusterR > room) { s = Math.max(25 / z.rA, room / (2 * z.clusterR)); z = sizes(s); }
  const padR = z.padR;
  // Over the picture both clusters sit in the bottom corners.
  const pad = { cx: lefty ? w - inset.right - margin - padR : inset.left + margin + padR, cy: overlay ? clusterBottom - padR : clusterTop + padR, r: padR };
  const cluster = { cx: lefty ? inset.left + margin + z.clusterR : w - inset.right - margin - z.clusterR, cy: overlay ? clusterBottom - z.clusterR : clusterTop + z.clusterR };
  const at = (angle, r) => ({ cx: cluster.cx + z.R * Math.cos(angle + TILT), cy: cluster.cy + z.R * Math.sin(angle + TILT), r });
  return {
    pad,
    a: at(0, z.rA), b: at(Math.PI / 2, z.rB), x: at(-Math.PI / 2, z.rX), // y would be at(Math.PI, ...): reserved
    select, start,
  };
}
