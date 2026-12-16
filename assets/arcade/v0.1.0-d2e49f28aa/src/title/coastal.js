import { PAL } from '../engine/pal.js';
import { drawText, textWidth } from '../engine/font.js';
import { drawLampGlints, coastalLightAt } from '../engine/light.js';
import { CREDIT, WORDMARK } from './sequence.js';
import { drawTitleShine } from './shine.js';

// The approved lettering is baked into three different skies. Flood to its dark
// ink boundary once, retaining the original pixels and the gaps between letters.
function wordmark(image, makeCanvas) {
  const width = Math.min(image.width, 336), height = 90;
  const [plate, ctx] = makeCanvas(width, height);
  ctx.drawImage(image, (width - image.width) / 2, -23);
  const frame = ctx.getImageData(0, 0, width, height);
  const { data } = frame;
  const outside = [];
  function visit(i) {
    const p = i * 4;
    if (!data[p + 3] || (data[p] < 60 && data[p + 2] < 60)) return;
    data[p + 3] = 0;
    outside.push(i);
  }
  visit(0);
  for (let k = 0; k < outside.length; k++) {
    const i = outside[k];
    if (i % width) visit(i - 1);
    if (i % width < width - 1) visit(i + 1);
    visit(i - width);
    visit(i + width);
  }
  // The old cloud edges contain a few isolated specks of dark ink.
  for (let i = 0; i < width * height; i++) {
    if (!data[i * 4 + 3] || data[(i - width) * 4 + 3] || data[(i + width) * 4 + 3]) continue;
    if (!data[(i - 2 * width) * 4 + 3] && !data[(i + 2 * width) * 4 + 3]) data[i * 4 + 3] = 0;
  }
  ctx.putImageData(frame, 0, 0);
  return plate;
}

function sunset(ctx, sky, clouds, width, seconds) {
  // Stay on the dawn section of the continuous sky. The near bank slips past the sun.
  const scale = width > 680 ? 2 : 1;
  const centre = Math.floor(width / 2);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.drawImage(sky, Math.round(centre / scale - 386 + 30 * Math.sin(seconds * .12)), 0);
  ctx.restore();
  for (let row = -62; row <= 62; row++) {
    const r = Math.round(Math.sqrt(62 * 62 - row * row));
    ctx.fillStyle = PAL[row < -37 ? 28 : row < 25 ? 4 : row < 43 ? 26 : 6];
    ctx.fillRect(centre - r, 67 + row, r * 2 + 1, 1);
  }
  const drift = Math.round(34 * Math.sin(seconds * .18));
  ctx.drawImage(clouds, 383, 0, 363, 76, centre - 330 + drift, 40, 363, 76);
  ctx.drawImage(clouds, 0, 0, 379, 74, centre + 43 + drift, 48, 379, 74);
}

function flock(ctx, gull, width, seconds) {
  const travel = (seconds * 32 + width * .23) % (width + 140);
  for (let i = 0; i < 3; i++) {
    const frame = Math.floor(seconds * 6 + i * 1.5) % 4;
    const x = Math.floor(travel) - 32 * i;
    const y = Math.round(8 + 5 * Math.sin(seconds * 1.7 + i) + (i === 1 ? 0 : 5));
    ctx.drawImage(gull, frame * 34, 0, 34, 19, x, y, 34, 19);
  }
}

// Separate the steel bridge from the baked-in reflection. Only the water moves.
function waterfront(panorama, route, makeCanvas) {
  const [rail, bars] = makeCanvas(1280, 27);
  bars.drawImage(panorama, 0, -127);
  const frame = bars.getImageData(0, 0, 1280, 27);
  for (let i = 8 * 1280 * 4; i < frame.data.length; i += 4) {
    if (frame.data[i] !== 25 || frame.data[i + 1] !== 35 || frame.data[i + 2] !== 45) frame.data[i + 3] = 0;
  }
  bars.putImageData(frame, 0, 0);
  const [water, sea] = makeCanvas(1300, 19);
  for (let x = 0; x < 1300; x += 85) sea.drawImage(route, 310, 78, 85, 19, x, 0, 85, 19);
  sea.drawImage(route, 153, 78, 231, 19, 544, 0, 231, 19);
  return { rail, water };
}

function bridge(ctx, { rail, water }, width, seconds) {
  const centre = Math.floor(width / 2);
  const distance = Math.min(175, Math.floor(width * .29));
  const lamps = [{ x:centre - distance, y:112 }, { x:centre + distance, y:112 }];
  for (let y = 0; y < 19; y++) {
    const sway = Math.round(3 * Math.sin(seconds * 2.4 + y));
    ctx.drawImage(water, 650 - centre + sway, y, width, 1, 0, 135 + y, width, 1);
    for (const { x } of lamps) {
      if (y % 3 === 0) continue;
      ctx.fillStyle = PAL[y % 2 ? 24 : 6];
      ctx.fillRect(x - sway - (y % 5), 135 + y, 2 + y % 6, 1);
    }
  }
  for (const {x, y} of lamps) {
    ctx.fillStyle = PAL[0];
    ctx.fillRect(x - 1, y, 3, 17);
    ctx.fillRect(x - 3, y - 4, 7, 9);
    ctx.fillRect(x - 1, y - 6, 3, 2);
    ctx.fillRect(x - 4, y - 4, 9, 1);
  }
  drawLampGlints(ctx, lamps, seconds);
  for (let i = 0; i < 18; i++) {
    const phase = i + seconds * 2;
    const x = Math.round(centre + 46 * Math.sin(i * 17) + 4 * Math.sin(phase));
    const y = 136 + i % 17;
    const size = 5 + Math.round(4 * Math.cos(phase));
    ctx.fillStyle = PAL[Math.abs(centre - x) < 22 ? 28 : 25];
    ctx.fillRect(x, y, size, 1);
  }
  ctx.drawImage(rail, centre - 640, 127);
}

function rivals(ctx, width, height, hero, enemies, seconds, reducedMotion, beat) {
  const tall = height >= 264;
  if (!tall && width < 320) return;
  const markWidth = width >= 480 ? 320 : width < 380 ? 196 : 264;
  const inset = tall ? Math.floor(width * .18) : Math.max(36, Math.floor((width - markWidth) * .28));
  const ground = tall ? height - 54 : 169;
  const x = Math.min(inset, Math.floor(width * .22));
  // A single step lands at the same beat as the glint, even in tight crops.
  const travel = Math.max(0, Math.min(34, x - 27));
  const step = Math.max(0, Math.ceil(travel * (1 - beat / 32)));
  const heroX = x - step;
  const guard = beat >= 31 && beat < 65;
  const brace = guard && x >= 42 && beat >= 40 && beat < 55;
  const rivalX = width - x - (guard ? Math.max(0, 39 - x) : 0);
  ctx.fillStyle = PAL[0];
  for (const [cx, radius] of [[heroX, step ? 21 : 25], [rivalX, 35]]) {
    ctx.fillRect(cx - radius, ground + 4, radius * 2, 2);
    ctx.fillRect(cx - radius + 6, ground + 3, radius * 2 - 12, 4);
  }
  ctx.save();
  ctx.scale(2, 2);
  hero.draw(ctx, { x:heroX / 2, y:ground / 2, facing:1, state:step ? 'walk' : 'idle',
    tick:beat, coastal:true, seconds, reducedMotion, rim:coastalLightAt(146) });
  enemies.draw(ctx, { type:'warlord-z-index', state:'idle', x:rivalX / 2,
    ai:guard ? { phase:'windup', t:brace ? 21 : 0 } : { phase:'idle' },
    facing:-1, y:0, t:Math.floor(seconds * 60) }, 0, {
    ground:ground / 2, coastal:true, reducedMotion, rim:coastalLightAt(345),
  });
  ctx.restore();
}

export function createCoastalTitle(art, makeCanvas) {
  const { title, seamImages } = art;
  const layer = name => seamImages.get('art/levels/coastal/' + name + '.png');
  const sky = layer('coastal-sky'), clouds = layer('coastal-clouds'), route = layer('coastal-route');
  if (!sky || !clouds || !route) return null;
  const gull = layer('shore-gull_fly_00');
  const pier = waterfront(title.wide, route, makeCanvas);
  const marks = new Map([title.compact, title.full, title.wide].map(image => [image, wordmark(image, makeCanvas)]));
  let readyAt;
  return (ctx, { width, height, hero, enemies, seconds, reducedMotion, touch, prompt }) => {
    if (reducedMotion) seconds = 0;
    const centre = Math.floor(width / 2);
    const image = width >= 480 ? title.wide : width < (height >= 264 ? 320 : 380) ? title.compact : title.full;
    const mark = marks.get(image);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    sunset(ctx, sky, clouds, width, seconds);
    ctx.drawImage(route, Math.max(0, 259 - centre), 0, width, 95, 0, 32, width, 95);
    bridge(ctx, pier, width, seconds);
    if (gull) flock(ctx, gull, width, seconds);
    const ground = art.pierArt[0].ground;
    for (let x = 0; x < width; x += ground.width) ctx.drawImage(ground, x, 154);
    // Sprite sheets resolve independently. Bring both actors and their
    // contact shadows on together, with the glint cued by the final step.
    const ready = hero && enemies;
    if (ready) readyAt ??= seconds;
    const beat = reducedMotion ? 65 : ready ? Math.round((seconds - readyAt) * 60) : 0;
    if (ready) rivals(ctx, width, height, hero, enemies, seconds, reducedMotion, beat);
    ctx.translate(0, -6);
    ctx.drawImage(mark, centre - mark.width / 2, 23);
    drawTitleShine(ctx, title.shine?.get(image), centre - image.width / 2, (beat + 28) / 60, reducedMotion);
    ctx.restore();

    if (!touch) {
      const x = Math.floor((width - textWidth(prompt)) / 2);
      ctx.fillStyle = PAL[0]; ctx.fillRect(x - 15, 136, textWidth(prompt) + 30, 15);
      drawText(ctx, prompt, x, 138, PAL[28]);
      const nudge = Math.round(Math.sin(3 * seconds));
      for (let i = -3; i <= 3; i++) {
        const gap = 7 + Math.abs(i) + nudge;
        ctx.fillRect(x - gap, 143 + i, 2, 1);
        ctx.fillRect(x + textWidth(prompt) + gap - 2, 143 + i, 2, 1);
      }
    }
    const compact = height < 264 && width >= 320 && width < 364;
    const lines = compact ? [CREDIT.slice(0, -WORDMARK.length).trim(), WORDMARK] : [CREDIT];
    for (const [i, line] of lines.entries()) {
      const x = Math.floor((width - textWidth(line)) / 2);
      const y = compact ? 154 + 12 * i : 162;
      ctx.fillStyle = PAL[0];
      ctx.fillRect(x - 3, y, textWidth(line) + 6, 12);
      drawText(ctx, line, x, y, PAL[23]);
    }
  };
}
