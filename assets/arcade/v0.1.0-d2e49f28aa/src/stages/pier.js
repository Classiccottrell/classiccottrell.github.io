import { layerOffset, tilePositions } from '../engine/parallax.js';
import { drawMaterialProgressive, drawScenerySlices } from './transition.js';

export const PIER_Y = 134;
export const PIER_HEIGHT = 32;
const DENSITY = 2;

function tiled(ctx, image, cameraX, viewWidth, y, height) {
  if (!image) return;
  const tileWidth = image.width / DENSITY;
  // Ground scrolls one native pixel per half unit. Portrait is already scaled.
  const scale = y === PIER_Y ? DENSITY : 1;
  const offset = layerOffset(cameraX, scale, tileWidth * scale) / scale;
  for (const x of tilePositions(offset, tileWidth, viewWidth))
    ctx.drawImage(image, x, y, tileWidth, height);
}

// Called inside the 2x world transform; source pixels therefore land at 1x screen pixels.
export function drawPier(ctx, art, stage, cameraX, viewWidth, override = null, scrollBase = 0) {
  if (!art?.every(s => s.ground)) return false;
  drawScenerySlices(ctx, stage, cameraX, 1, viewWidth, 180, (pair, index) =>
    drawMaterialProgressive(ctx, viewWidth, 180, pair, cameraX, 1, PIER_Y, PIER_Y + PIER_HEIGHT,
      dest => tiled(dest, art[index].ground, cameraX + scrollBase, viewWidth, PIER_Y, PIER_HEIGHT),
      dest => tiled(dest, art[index + 1].ground, cameraX + scrollBase, viewWidth, PIER_Y, PIER_HEIGHT)));
  return true;
}

// Portrait space is below the unchanged 180 px gameplay band, drawn before the world zoom.
export function drawPortraitPier(ctx, art, stage, cameraX, width, height, override = null, scrollBase = 0) {
  if (!art?.every(s => s.portrait) || height <= 180) return false;
  drawScenerySlices(ctx, stage, cameraX, .5, width, height, (pair, index) =>
    drawMaterialProgressive(ctx, width, height, pair, cameraX, .5, 180, height,
      dest => tiled(dest, art[index].portrait, (cameraX + scrollBase) * 2, width, 180, 160),
      dest => tiled(dest, art[index + 1].portrait, (cameraX + scrollBase) * 2, width, 180, 160)));
  return true;
}
