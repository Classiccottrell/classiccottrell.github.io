import { drawText, textWidth } from './font.js';
import { PAL } from './pal.js';
import { FERRY_CUTS } from './ferry-study.js';

function rect(ctx, ink, x, y, w = 1, h = 1) {
  ctx.fillStyle = PAL[ink];
  ctx.fillRect(x, y, w, h);
}

// Thin pools break into short, offset arcs as drops hit the lit planks.
function quay(ctx, tick) {
  const swell = Math.sin(tick / 24);
  for (const [x, y] of [[83, 71], [175, 79], [233, 79], [302, 42]]) {
    const reach = Math.round((1 + swell) * (x === 83 ? 9 : 4));
    rect(ctx, 24, x - reach, y, reach * 2 + 1);
    rect(ctx, 14, x - 2, y, 5);
    rect(ctx, 31, x, y - 2, 1, 5);
  }
  for (const [x, y, phase] of [[97, 135, 0], [181, 142, 28], [251, 151, 10], [88, 160, 21], [124, 171, 6], [298, 162, 32]]) {
    const age = (tick + phase) % 39;
    const r = 1 + Math.floor(age / 3);
    const ink = age < 10 ? 14 : age < 20 ? 25 : 7;
    if (age < 5) rect(ctx, 13, x, y - 2, 1, 3);
    if (age < 28) {
      rect(ctx, ink, x - r, y, 3);
      rect(ctx, ink, x + r, y, 2);
      rect(ctx, ink, x - (r >> 1), y + (r >> 2), r);
    }
  }
}

// Follow the painted upper lid, then carry the reflected lamp up onto the steel.
function stare(ctx, tick) {
  const close = Math.max(0, Math.min(1, (14 - tick) / 6));
  if (close > 0) {
    for (let x = 164; x < 189; x++) {
      const dx = x - 164;
      const y = Math.round(76 - dx * .39);
      const depth = Math.round(close * Math.min(9, dx + 2, 27 - dx));
      rect(ctx, 7, x, y, 1, depth);
      rect(ctx, 0, x, y + depth, 1, 2);
    }
  } else {
    const catchLight = Math.max(0, 8 - Math.abs(tick - 24));
    rect(ctx, 12, 170, 69, 3, 2);
    rect(ctx, 31, 171, 69);
    if (catchLight) rect(ctx, 14, 171 - catchLight, 69, catchLight * 2);
    if (tick >= 29 && tick < 51) {
      const x = 126 + (tick - 29) * 4;
      const y = Math.round(7 + (204 - x) ** 2 / 335);
      rect(ctx, 25, x - 3, y + 1, 6);
      rect(ctx, 15, x, y, 5);
      rect(ctx, 31, x + 2, y - 1, 1, 3);
    }
  }
}

function rush(ctx, width, height, tick) {
  // The hand moves left. Its wake runs behind it at two speeds and trails into the reveal.
  const tail = Math.max(0, tick - 18);
  for (let i = 0; i < 22; i++) {
    const y = (47 * i + 11) % height;
    if (y > height * .34 && y < height * .68) continue;
    const len = 14 + (i * 51) % 96 - tail * 6;
    if (len < 3) continue;
    const x = width - (i * 179 + tick * (16 + i % 3 * 4)) % (width + 150);
    rect(ctx, i % 3 ? 17 : 7, x, y, len, i % 4 ? 1 : 2);
    rect(ctx, i % 3 ? 20 : 11, x, y, len >> 2);
  }
}

function rain(ctx, width, height, tick) {
  for (let i = 0; i < width / 12; i++) {
    const depth = i % 3;
    const y = (61 * i + tick * (3 + depth)) % (height + 20) - 14;
    const x = (i * 139 + width - Math.floor(y / 4)) % width;
    for (let j = 0; j <= depth; j++) rect(ctx, [16, 1, 17][depth], x - j, y + j * 4, 1, 4);
  }
}

function caption(ctx, reveal, x, y, tick) {
  if (tick < 6) return;
  const [salutation, ...name] = reveal.name.toUpperCase().split(' ');
  const title = name.join(' ');
  const settle = Math.max(0, 14 - tick);
  ctx.save();
  ctx.translate(x + settle, y);
  drawText(ctx, salutation, 0, 0, PAL[3]);
  rect(ctx, 24, 26, 6, textWidth(title) * 2 - 28);
  ctx.save();
  ctx.scale(2, 2);
  drawText(ctx, title, 1, 7, PAL[7]);
  drawText(ctx, title, 0, 6, PAL[28]);
  ctx.restore();
  if (tick >= 19) {
    const split = reveal.line.lastIndexOf(' ', 15);
    drawText(ctx, reveal.line.slice(0, split), 0, 43, PAL[31]);
    drawText(ctx, reveal.line.slice(split + 1), 0, 55, PAL[31]);
  }
  ctx.restore();
}

// The original illustrations stay on an integer grid. Wide screens hold the hero on
// the left, portrait stacks the confrontation below him. The ink cut is pixel-stepped.
function gutter(ctx, portrait, split, w, h) {
  ctx.beginPath();
  const span = portrait ? w : h;
  for (let i = 0; i < span; i += 4) {
    const edge = split + Math.floor((span / 2 - i) / (portrait ? 16 : 6));
    const bar = (offset, width) => portrait ? [i, edge + offset, 4, width] : [edge + offset, i, width, 4];
    rect(ctx, 0, ...bar(-5, 8));
    rect(ctx, 25, ...bar(-3, 1));
    ctx.rect(...bar(0, portrait ? h : w));
  }
  ctx.clip();
}

export function drawFerryEntrance(ctx, art, w, h, shot, tick, reduced, showSkip) {
  const { shots, reveal } = art;
  const t = reduced ? 60 : tick - FERRY_CUTS[shot];
  const clock = reduced ? 0 : tick;
  const portrait = h > 180;
  const advance = shot === 2 ? Math.round(112 * (1 - t / 24) ** 3) : 0;
  const opening = Math.min(w > 660 ? 600 : 300, Math.round(w * .58));
  const closeup = w < 628 ? Math.max(w - 299, 80) : Math.round(w * .45);
  const split = portrait ? h - 168 : w <= 320 ? 0 : shot ? closeup : opening;
  const vistaScale = Math.ceil((portrait || !split ? w : split + 16) / 320);
  ctx.save();
  ctx.fillStyle = PAL[0]; ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(0, vistaScale === 1 ? 0 : 90 - 91 * vistaScale);
  ctx.scale(vistaScale, vistaScale);
  ctx.drawImage(shots[0], 0, 0);
  quay(ctx, clock);
  ctx.restore();

  if (split || shot !== 0) {
    ctx.save();
    if (split) gutter(ctx, portrait, split, w, h);
    rect(ctx, 0, 0, 0, w, h);
    const left = portrait ? 0 : split;
    const top = portrait ? h - 180 : 0;
    const pane = w - left;
    // First glimpse only his pauldron and the lantern. Keep the masked face for the cut.
    const scale = shot ? Math.ceil(pane / 320) : Math.max(2, Math.ceil(pane / 126));
    let x = w - 320 * scale;
    let y = top + (scale === 1 ? 0 : 90 - [67, 77, 91, 59][shot] * scale);
    if (shot === 0) y += 6 - Math.floor(t / 8);
    if (shot === 1) x = Math.max(x, left + Math.round(pane * .52) - 169 * scale - Math.floor(t / 10));
    if (shot === 2) {
      // The dash cuts across the close-up, keeping the illustration under the moving edge.
      if (advance) {
        ctx.drawImage(shots[1], left + Math.round(pane * .52) - 169 * scale - 7,
          top + (scale === 1 ? 0 : 90 - 77 * scale), 320 * scale, 180 * scale);
        gutter(ctx, false, left + advance, w, h);
      }
      x = Math.max(x, left + advance - 14);
    }
    if (shot === 3) x = left + (scale === 1 ? 0 : Math.round(pane * .64) - 193 * scale);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.drawImage(shots[shot || 3], 0, 0);
    if (shot === 1) stare(ctx, t);
    if (shot === 3) {
      rect(ctx, 14, 192, 46, 2);
      if (t >= 23 && t < 51) {
        const dx = t - 23;
        const sy = 116 - Math.round(1.2 * dx - dx * dx * .016);
        rect(ctx, 25, 205 + dx, sy, 5);
        rect(ctx, 14, 209 + dx, sy - 1, 2);
      }
    }
    ctx.restore();
    if (shot === 2 || (shot === 3 && t < 10)) {
      ctx.translate(0, top);
      rush(ctx, w, 180, shot === 2 ? t : t + 24);
    }
    ctx.restore();
  }
  if (!reduced && shot !== 2) rain(ctx, w, h, clock);
  if (shot === 3) caption(ctx, reveal, portrait || !split ? 10 : split + 18, h - 129, t);
  if (showSkip) {
    const x = w - 105;
    rect(ctx, 0, x - 4, h - 21, 102, 16);
    rect(ctx, 3, x, h - 19, 41, 12);
    drawText(ctx, 'SPACE', x + 3, h - 19, PAL[0]);
    drawText(ctx, 'TO SKIP', x + 46, h - 19, PAL[3]);
  }
  ctx.restore();
}
