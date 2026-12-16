import { drawParallax } from '../engine/parallax.js';
import { GROUND_Y } from '../engine/placeholder.js';
import { PAL } from '../engine/pal.js';

const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const maskTiles = new Map();
const buffers = new WeakMap();
export function transitionProgress(cameraX, { start, end }) {
  return Math.max(0, Math.min(1, (cameraX - start) / (end - start)));
}
export function environmentProgress(cameraX, stage, override = null) {
  if (override === stage.environments[0].id) return 0;
  if (override === stage.environments[1].id) return 1;
  return transitionProgress(cameraX, stage.transition);
}
// The scenery advances in world space, with the sky arriving before distant
// landmarks, then near scenery, then the walking surface. One camera position
// never replaces the entire screen at once.
export function elementProgress(worldX, { start, end, offsets, widths }, layer = 0) {
  const span = end - start;
  // Each plane has its own location in the world. The new sky arrives first;
  // landmarks, shoreline and decking follow as the player walks into them.
  const offset = (offsets || [0, 0.25, 0.50, 0.75])[layer] ?? 0.75;
  const width = (widths || [0.22, 0.07, 0.07, 0.22])[layer] ?? 0.22;
  return Math.max(0, Math.min(1, (worldX - (start + span * offset)) / (span * width)));
}
export function ditherUsesSecond(x, y, progress) {
  return BAYER[((y & 3) << 2) | (x & 3)] < Math.round(progress * 16);
}

function maskTile(level) {
  if (maskTiles.has(level)) return maskTiles.get(level);
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 4;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#000';
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (BAYER[y * 4 + x] < level) ctx.fillRect(x, y, 1, 1);
  maskTiles.set(level, canvas);
  return canvas;
}
function bufferFor(ctx, width, height) {
  let state = buffers.get(ctx);
  if (!state || state.canvas.width !== width || state.canvas.height !== height) {
    const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
    const b = canvas.getContext('2d'); b.imageSmoothingEnabled = false;
    const first = document.createElement('canvas'); first.width = width; first.height = height;
    const f = first.getContext('2d'); f.imageSmoothingEnabled = false;
    const mask = document.createElement('canvas'); mask.width = width; mask.height = height;
    state = { canvas, b, first, f, mask, m: mask.getContext('2d'), patterns: new Map() };
    buffers.set(ctx, state);
  }
  return state;
}
// A cached 4x4 binary-alpha tile masks the second environment. This avoids a
// full-frame pixel readback during the transition and keeps palette colours exact.
export function drawDithered(ctx, width, height, progress, drawSecond) {
  if (progress <= 0) return;
  if (progress >= 1) { drawSecond(ctx); return; }
  const level = Math.round(progress * 16);
  const { canvas, b, patterns } = bufferFor(ctx, width, height);
  b.clearRect(0, 0, width, height);
  drawSecond(b);
  if (!patterns.has(level)) patterns.set(level, b.createPattern(maskTile(level), 'repeat'));
  b.globalCompositeOperation = 'destination-in';
  b.fillStyle = patterns.get(level);
  b.fillRect(0, 0, width, height);
  b.globalCompositeOperation = 'source-over';
  ctx.drawImage(canvas, 0, 0);
}
export function drawProgressive(ctx, width, height, stage, cameraX, layer, worldPerPixel, drawFirst, drawSecond) {
  const reveal = x => elementProgress(x, stage.transition, layer);
  // Buildings arrive first along the horizon. The roofs and upper branches
  // follow at uneven setbacks, so the edge doesn't form a vertical curtain.
  const setback = layer === 1 || layer === 2 ? 22 : 0;
  if (reveal(cameraX + width * worldPerPixel + setback) <= 0) { drawFirst(ctx); return; }
  if (reveal(cameraX - setback) >= 1) { drawSecond(ctx); return; }
  const { canvas, b, first, f, mask, m, patterns } = bufferFor(ctx, width, height);
  b.clearRect(0, 0, width, height);
  f.clearRect(0, 0, width, height);
  drawFirst(f);
  drawSecond(b);
  m.clearRect(0, 0, width, height);
  const pixelScroll = Math.floor(cameraX / worldPerPixel);
  const offset = ((pixelScroll % 4) + 4) % 4;
  const bandHeight = setback ? 8 : height;
  m.save();
  m.translate(-offset, 0);
  for (let y = 0; y < height; y += bandHeight) {
    const profile = setback ? Math.round(setback * Math.cos((y - 110) / 33)) : 0;
    for (let x = 0; x < width + offset; x += 4) {
      const level = Math.round(reveal(cameraX + (x - offset + 2) * worldPerPixel + profile) * 16);
      if (level === 0) continue;
      if (!patterns.has(level) && level !== 16) patterns.set(level, b.createPattern(maskTile(level), 'repeat'));
      m.fillStyle = level === 16 ? '#000' : patterns.get(level);
      m.fillRect(x, y, 4, bandHeight);
    }
  }
  m.restore();
  b.globalCompositeOperation = 'destination-in';
  b.drawImage(mask, 0, 0);
  b.globalCompositeOperation = 'source-over';
  f.globalCompositeOperation = 'destination-out';
  f.drawImage(mask, 0, 0);
  f.globalCompositeOperation = 'source-over';
  ctx.drawImage(first, 0, 0);
  ctx.drawImage(canvas, 0, 0);
}
// Clip both materials in the destination transform. The pier is drawn at
// 2x, so a world-sized scratch canvas would discard three of every four
// source pixels. Complementary clips also preserve holes in either tile.
function drawJoint(ctx, width, top, bottom, joint, cameraX, scale, drawFirst, drawSecond) {
  // Keep the staircase in the boards' coordinates through half-unit camera steps.
  // The portrait strip already scrolls in integer display pixels.
  const origin = scale === 1 ? joint : (joint - cameraX) * scale;
  const scroll = scale === 1 ? cameraX : 0;
  const edge = y => Math.round(origin + (y - GROUND_Y) * .35) - scroll;
  for (let side = 0; side < 2; side++) {
    ctx.save();
    ctx.beginPath();
    for (let y = top; y < bottom; y++) {
      const x = Math.max(0, Math.min(width, edge(y)));
      if (side && x < width) ctx.rect(x, y, width - x, 1);
      if (!side && x > 0) ctx.rect(0, y, x, 1);
    }
    ctx.clip();
    if (side) drawSecond(ctx);
    else drawFirst(ctx);
    ctx.restore();
  }
  ctx.save();
  for (let y = top; y < bottom; y++) {
    const x = edge(y);
    if (x >= width || x + 5 * scale <= 0) continue;
    const station = Math.floor((y - GROUND_Y) / scale);
    ctx.fillStyle = PAL[0]; ctx.fillRect(x, y, 5 * scale, 1);
    ctx.fillStyle = PAL[1]; ctx.fillRect(x + scale, y, 3 * scale, 1);
    ctx.fillStyle = station % 9 === 0 ? PAL[2] : PAL[29];
    ctx.fillRect(x + 2 * scale, y, scale, 1);
  }
  ctx.restore();
}

export function drawMaterialProgressive(ctx, width, height, stage, cameraX, worldPerPixel, top, bottom, drawFirst, drawSecond) {
  const reveal = x => elementProgress(x, stage.transition, 3);
  if (reveal(cameraX + width * worldPerPixel) <= 0) { drawFirst(ctx); return; }
  if (reveal(cameraX) >= 1) { drawSecond(ctx); return; }
  const { start, end, offsets, widths } = stage.transition;
  if (widths) {
    const joint = start + (end - start) * ((offsets?.[3] ?? .75) + widths[3] / 2);
    return drawJoint(ctx, width, top, bottom, joint, cameraX, 1 / worldPerPixel, drawFirst, drawSecond);
  }
  // Other surfaces change in staggered, plank-sized world patches.
  const cellWorld = 8, cellHeight = worldPerPixel === 1 ? 4 : 8;
  const { canvas, b, first, f, mask, m } = bufferFor(ctx, width, height);
  b.clearRect(0, 0, width, height); f.clearRect(0, 0, width, height);
  drawFirst(f); drawSecond(b); m.clearRect(0, 0, width, height);
  m.fillStyle = '#000';
  const firstCell = Math.floor(cameraX / cellWorld);
  const lastCell = Math.ceil((cameraX + width * worldPerPixel) / cellWorld);
  for (let cell = firstCell; cell <= lastCell; cell++) {
    const screenX = Math.floor((cell * cellWorld - cameraX) / worldPerPixel);
    const screenWidth = Math.ceil(cellWorld / worldPerPixel);
    const progress = reveal(cell * cellWorld + cellWorld / 2);
    if (progress <= 0) continue;
    for (let y = top; y < bottom; y += cellHeight) {
      const row = Math.floor((y - top) / cellHeight);
      const texture = (((cell * 73 + row * 137 + (cell * row) * 19) >>> 0) % 97) / 97;
      if (progress > texture) m.fillRect(screenX, y, screenWidth, Math.min(cellHeight, bottom - y));
    }
  }
  b.globalCompositeOperation = 'destination-in'; b.drawImage(mask, 0, 0); b.globalCompositeOperation = 'source-over';
  f.globalCompositeOperation = 'destination-out'; f.drawImage(mask, 0, 0); f.globalCompositeOperation = 'source-over';
  ctx.drawImage(first, 0, 0); ctx.drawImage(canvas, 0, 0);
}
// Clip in world space when a wide view spans more than one scenery change.
// Every slice uses the same camera and tiling origin, including at its edges.
export function drawScenerySlices(ctx, stage, cameraX, unitsPerPixel, width, height, drawPair) {
  if (!stage.transitions) { drawPair(stage, 0); return; }
  const ranges = stage.transitions;
  for (let i = 0; i < ranges.length; i++) {
    const left = i ? Math.max(0, Math.floor((ranges[i - 1].end - cameraX) / unitsPerPixel)) : 0;
    const right = i === ranges.length - 1 ? width :
      Math.min(width, Math.floor((ranges[i].end - cameraX) / unitsPerPixel));
    if (right <= left) continue;
    const pair = { transition: ranges[i], environments: stage.environments.slice(i, i + 2) };
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, 0, right - left, height);
    ctx.clip();
    drawPair(pair, i);
    ctx.restore();
  }
}

function drawBackdropPair(ctx, environments, stage, i, cameraX, time, width, height, scrollBase) {
  for (let layer = 0; layer < environments[i].layers.length; layer++) {
    const phase = stage.environments[0].layers[layer].phase ?? Math.min(layer, 2);
    const from = environments[i].layers[layer], to = environments[i + 1].layers[layer];
    const scroll = (cameraX + scrollBase) * 2;
    if (from.source === to.source && from.factor === to.factor && from.ambient === to.ambient &&
        from.fit === to.fit && from.y === to.y && from.density === to.density && from.offset === to.offset) {
      drawParallax(ctx, [from], scroll, time, width);
      continue;
    }
    drawProgressive(ctx, width, height, stage, cameraX, phase, 0.5,
      dest => drawParallax(dest, [from], scroll, time, width),
      dest => drawParallax(dest, [to], scroll, time, width));
  }
}
export function drawStageBackdrop(ctx, environments, stage, cameraX, time, width, height = 180, override = null, scrollBase = 0) {
  drawScenerySlices(ctx, stage, cameraX, .5, width, height, (pair, index) =>
    drawBackdropPair(ctx, environments, pair, index, cameraX, time, width, height, scrollBase));
}
// Stage 23 can supply authored seam tile images; the renderer clips them to their
// world positions and leaves the existing floor generator untouched elsewhere.
export function drawGroundSeams(ctx, tiles, images, cameraX, viewWidth) {
  for (const tile of tiles) {
    const image = images.get(tile.source);
    if (!image) continue;
    const x = tile.x - cameraX;
    if (x + tile.width < 0 || x > viewWidth) continue;
    ctx.drawImage(image, x, tile.y || 0, tile.width, tile.height || image.height);
  }
}
