// Edge arrows: during a fight, a steady arrow at the left or right edge of the picture for each side that has enemies
// still off screen (they walk in from the edges, and on a phone the touch controls cover the bottom corners).
// No blinking, so it is the same under reduced motion.
import { drawText, textWidth } from '../engine/font.js';

// Pure: how many living enemies are past each edge of the view. cam and viewW are in world units.
export function offscreenCounts(enemies, cam, viewW, margin = 2) {
  let left = 0, right = 0;
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    if (e.x < cam - margin) left++; else if (e.x > cam + viewW + margin) right++;
  }
  return { left, right };
}

// An arrow of crisp rows, pointing outward: tip at the edge. `grow` fattens it for the outline.
function arrow(ctx, side, y, grow = 0) {
  for (let r = -6 - grow; r <= 6 + grow; r++) {
    const w = 7 - Math.abs(r) + grow * 2;
    if (w > 0) ctx.fillRect(side === 'left' ? 2 - grow : ctx.canvas.width - 2 - w + grow, y + r, w, 1);
  }
}

export function drawEdgeArrows(ctx, counts, W, y = 108) {
  for (const side of ['left', 'right']) {
    const n = counts[side];
    if (!n) continue;
    ctx.fillStyle = '#19232D'; arrow(ctx, side, y, 1);
    ctx.fillStyle = '#FFD400'; arrow(ctx, side, y);
    if (n > 1) {
      const s = String(n), x = side === 'left' ? 13 : W - 13 - textWidth(s);
      drawText(ctx, s, x + 1, y - 3, '#19232D'); drawText(ctx, s, x, y - 4, '#FFD400');
    }
  }
}
