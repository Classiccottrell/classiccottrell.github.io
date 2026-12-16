// Cached palette masks. Door glow uses ordered dither. Coastal fighters use
// connected bands matched to the material beneath each highlight.
import { PAL } from './pal.js';
import { BAYER } from '../../art/overworld/tools/gen-util.js';

// Time-of-day tint is a palette choice, not an overlay: which indices carry glow, rim and shadow.
export const TIME_OF_DAY = 'sunset';
export const LIGHTING = {
  sunset: { glow: 26, core: 28, rim: 26, shadow: 0 },
  dusk: { glow: 25, core: 26, rim: 25, shadow: 0 },
};
export const lighting = (tod = TIME_OF_DAY) => LIGHTING[tod] ?? LIGHTING.sunset;

const thr = (x, y) => (BAYER[y & 3][x & 3] + .5) / 16;

// Pure: elliptical dither disc, coverage = level * falloff. Returns Uint8Array(w*h) of 0/1.
export function discMask(w, h, level) {
  const m = new Uint8Array(w * h), cx = (w - 1) / 2, cy = (h - 1) / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = Math.hypot((x - cx) / (w / 2), (y - cy) / (h / 2));
    if (d < 1 && level * Math.pow(1 - d, 1.4) > thr(x, y)) m[y * w + x] = 1;
  }
  return m;
}

// Pure: silhouette rim. alpha = w*h (non-zero = opaque). Lights opaque pixels 2..4 px inside the silhouette edge that faces
// `side` (+1 right, -1 left, 0 overhead). The outline stays clear.
export function silhouetteRim(alpha, w, h, side, level) {
  const m = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!alpha[y * w + x]) continue;
    const dy = side === 0 ? -1 : 0;
    let d = 1, nx = x + side, ny = y + dy;
    while (d < 5 && nx >= 0 && nx < w && ny >= 0 && alpha[ny * w + nx]) {
      d++; nx += side; ny += dy;
    }
    if (d >= 2 && d <= 4 && level * (5 - d) / 3 > thr(x, y)) m[y * w + x] = 1;
  }
  return m;
}

// Quantized bands progress inwards from the lit silhouette. Each row or column
// stays connected, so the reflected light reads as a surface through an animation.
export function lampKeyMask(alpha, w, h, side, strength) {
  const mask = new Uint8Array(w * h);
  const span = Math.round(strength * 1.8);
  for (let line = 0; line < (side ? h : w); line++) {
    let depth = 0;
    for (let step = 0; step < (side ? w : h); step++) {
      const i = side ? line * w + (side > 0 ? w - 1 - step : step) : step * w + line;
      depth = alpha[i] ? depth + 1 : 0;
      if (depth > 1 && depth <= span) mask[i] = depth <= Math.round(span * .55) ? 2 : 1;
    }
  }
  return mask;
}

// Pure: ping-pong breathing index in [0, steps-1]; reduced motion holds the middle level.
export function breathIndex(time, period, steps, reduced = false) {
  if (reduced) return steps >> 1;
  const u = ((time / period) % 1 + 1) % 1, tri = u < .5 ? u * 2 : 2 - u * 2;
  return Math.min(steps - 1, Math.floor(tri * steps));
}

// Pure: low-amplitude flicker index in [0, levels-1]; mostly the middle two, brief excursions by a hash of time bucket.
export function flickerIndex(time, levels, reduced = false, rate = 2) {
  const mid = levels >> 1;
  if (reduced) return mid;
  const k = Math.floor(time * rate);
  const r = (Math.imul(k ^ 0x9E3779B9, 0x85EBCA6B) >>> 0) / 4294967296;
  return r < .12 ? Math.max(0, mid - 1) : r > .88 ? Math.min(levels - 1, mid) : mid;
}

// Browser: paint a 0/1 mask as one palette colour. make(w,h) -> [canvas, ctx].
export function maskCanvas(mask, w, h, colorIndex, make, materialColor = null) {
  const [canvas, g] = make(w, h);
  g.fillStyle = PAL[colorIndex];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x]) {
    if (materialColor) {
      const color = materialColor(y * w + x);
      if (color === null) continue;
      g.fillStyle = PAL[color];
    }
    g.fillRect(x, y, 1, 1);
  }
  return canvas;
}

// Prerendered glow set: `steps` canvases with rising density. Drawn at world scale via draw(), 1 mask px = 0.5 world px.
export function createGlow(make, { w = 96, h = 24, steps = 4, min = .3, max = .75, color = lighting().glow } = {}) {
  const levels = Array.from({ length: steps }, (_, i) => maskCanvas(discMask(w, h, min + (max - min) * i / (steps - 1)), w, h, color, make));
  return {
    w, h, levels,
    draw(ctx, cx, cy, index) { ctx.drawImage(levels[index], cx - w / 4, cy - h / 4, w / 2, h / 2); },
  };
}

// A continuous core grounds the boots; only the narrow outer edge uses dither.
export function shadowMask(w,h) {
  const mask=new Uint8Array(w*h),cx=(w-1)/2,cy=(h-1)/2;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const d=Math.hypot((x-cx)/(w/2),(y-cy)/(h/2));
    if(d<.82 || (d<1 && (1-d)*4>thr(x,y)))mask[y*w+x]=1;
  }
  return mask;
}

export function createShadow(make, { w = 48, h = 6 } = {}) {
  const canvas = maskCanvas(shadowMask(w,h), w, h, lighting().shadow, make);
  return { w, h, draw(ctx, cx, cy) { ctx.drawImage(canvas, cx - w / 4, cy - h / 4, w / 2, h / 2); } };
}

// A firm contact at the boots, then broken reflected shade on the wet boards.
// Keep this on the ground plane when an actor jumps or changes lanes.
export function drawFootShadow(ctx, actor, x, groundY, key, lane = actor.z || 0) {
  const down = actor.state === 'dead' || actor.state === 'knockdown';
  const lift = Math.min(1, Math.abs(actor.y || 0) / 18);
  const stance = actor.spec.id === 'hero' ? 7 : 5;
  const half = Math.round(((down ? 16 : stance) + actor.spec.hurt.w) * (1 - lift * .36));
  const foot = Math.round((groundY + lane) * 2) + 5;
  const cx = Math.round(x * 2);
  const lengths = down ? [.49,.78,.98,1,.95,.81,.52] : [.44,.81,.97,1,.96,.86,.74,.69,.53,.36,.32,.17];
  const shade = key.grade === 'cool' ? [0,16,17,19] : [0,0,29,29];
  for (let row = 0; row < lengths.length; row++) {
    const depth = Math.max(0, (row - 3) / 10);
    const axis = cx - Math.round(key.cast * depth);
    const span = Math.round(half * lengths[row]);
    ctx.fillStyle = PAL[shade[Math.min(3, Math.floor(Math.abs(row - 3) / 2 + lift * 2))]];
    ctx.fillRect((axis - span) / 2, (foot + row - 3) / 2, span, .5);
  }
}

// Perspective compresses the actual soles, trouser cuffs and coat to streaks.
// A few disconnected courses keep the shape of the planks. Never sample a head.
const puddleRows = [
  [7,3,0],[9,5,1],[10,8,-1],[11,11,-2],[13,15,2],[14,21,1],[16,32,-2],
  [18,39,3],[19,47,1],[20,51,0],[22,54,-3],
];
const reflectedTone = new Map(PAL.map((hex, i) => [
  parseInt(hex.slice(1), 16),
  [4,27,28].includes(i) ? 3 : i >= 16 && i <= 23 ? 2 : [2,3,14,15,25,26,31].includes(i) ? 1 : 0,
]));

// One short run list per atlas pose. Use the lighting buffer already in memory.
export function reflectionCache(width, data) {
  const cache = new WeakMap();
  return (frame, anchor) => {
    if (cache.has(frame)) return cache.get(frame);
    const runs = [];
    for (const [row, height, drift] of puddleRows) {
      const y = anchor.y - height;
      if (y < 0 || y >= frame.h) continue;
      const base = ((frame.y + y) * width + frame.x) * 4;
      const palette = row < 13 ? [16,23,21,25] : [16,1,19,27];
      for (let x = 0; x < frame.w; x += 4) {
        let coverage = 0, tone = 0;
        const end = Math.min(x + 4, frame.w);
        for (let v = -1; v <= 1; v++) {
          if (v + y < 0 || v + y >= frame.h) continue;
          for (let j = x; j < end; j++) {
            const i = base + (v * width + j) * 4;
            if (!data[i + 3]) continue;
            coverage++;
            tone = Math.max(tone, reflectedTone.get(data[i] << 16 | data[i+1] << 8 | data[i+2]) ?? 0);
          }
        }
        if (coverage < 4 || (!tone && row > 16)) continue;
        const left = x - anchor.x + drift;
        const colour = palette[tone];
        const prev = runs.at(-1);
        if (prev && prev[0] === row && prev[2] === left && prev[3] === colour) prev[2] += end - x;
        else runs.push([row, left, left + end - x, colour]);
      }
    }
    cache.set(frame, runs);
    return runs;
  };
}

// Crop each brushstroke to the wet grain, leaving bolts and dark joints open.
export function drawReflection(ctx, pools, profile, x, foot, facing) {
  if (!profile) return;
  const cx = Math.round(x * 2), floor = Math.round(foot * 2);
  for (const pool of pools) {
    const at = cx - pool.left;
    if (at < -96 || at >= pool.width + 96) continue;
    for (const [depth, left, right, colour] of profile) {
      const row = floor + depth - pool.top;
      if (row < 0 || row >= pool.height) continue;
      const end = Math.min(pool.width, at + (facing < 0 ? -left : right));
      let u = Math.max(0, at + (facing < 0 ? -right : left));
      while (u < end) {
        if (!pool.pixels[row * pool.width + u]) { u++; continue; }
        const start = u++;
        while (u < end && pool.pixels[row * pool.width + u]) u++;
        if (u - start < 2) continue;
        ctx.fillStyle = PAL[colour];
        ctx.fillRect((pool.left + start) / 2, (floor + depth) / 2, (u - start) / 2, .5);
      }
    }
  }
}

// Lazy per-frame rim cache for a sprite sheet. alphaOf(frame) -> Uint8Array(frame.w*frame.h); canvases built on first use.
export const RIM_LEVELS = [.35, .55, .75, .95];
export function createRimCache(make, alphaOf, color = lighting().rim, materialColor = null) {
  const cache = new Map();
  return (frame, side, index, sourceColor, lampStrength) => {
    const i = Math.max(0, Math.min(RIM_LEVELS.length - 1, index));
    const ambient = lampStrength === undefined;
    const key = `${frame.name}|${side}|${sourceColor ?? "door"}|${i}|${lampStrength ?? "ambient"}`;
    if (!cache.has(key)) {
      const alpha = alphaOf(frame);
      const mask = ambient && sourceColor === undefined ? silhouetteRim(alpha, frame.w, frame.h, side, RIM_LEVELS[i])
        : lampKeyMask(alpha, frame.w, frame.h, side, lampStrength ?? i + 1);
      const tint = sourceColor !== undefined && materialColor
        ? pixel => materialColor(frame, pixel, sourceColor, mask[pixel], ambient) : null;
      if (cache.size >= 96) cache.delete(cache.keys().next().value);
      cache.set(key, maskCanvas(mask, frame.w, frame.h, sourceColor ?? color, make, tint));
    }
    return cache.get(key);
  };
}

// One registration for the painted glass, deck reflection and actor key.
// Window light scatters on the planks but only nearby bulbs light a fighter.
export const SHORE_WIDTH = 2304;
export const SHORE_LIGHTS = [
  {x:33, y:35, radius:12, pool:.51, pendant:true},
  {x:116, y:35, radius:19, pool:.94, key:true},
  {x:596, y:57, radius:10}, {x:630, y:74, radius:8},
  {x:646, y:25, radius:26, beacon:true},
  {x:882, y:74, radius:18, pool:1, key:true},
  {x:1494, y:62, radius:13},
  {x:1753, y:83, radius:23, pool:.53}, {x:1774, y:83, radius:18, pool:.44},
  {x:1789, y:69, radius:21, pool:1.1, key:true},
  {x:1836, y:68, radius:13, pool:.44, pendant:true},
  {x:1885, y:68, radius:13, pool:.5, pendant:true},
  {x:1933, y:68, radius:13, pool:.43, pendant:true},
  {x:1994, y:67, radius:13}, {x:2012, y:84, radius:19, pool:.36},
  {x:2036, y:40, radius:17, pool:1.07, key:true},
];
const SHORE_LAMPS = SHORE_LIGHTS.filter(lamp => lamp.key);
const PENDANTS = SHORE_LIGHTS.filter(lamp => lamp.pendant);

export function coastalLampsInView(offset, width) {
  const lamps = [];
  for (const {x:nativeX, y} of SHORE_LAMPS) {
    const wrapped = ((nativeX - offset) % SHORE_WIDTH + SHORE_WIDTH) % SHORE_WIDTH;
    for (let x = wrapped - SHORE_WIDTH; x < width + 40; x += SHORE_WIDTH) {
      if (x >= -40) lamps.push({x, y});
    }
  }
  return lamps;
}

export function drawLampGlints(ctx, lamps, seconds = 0) {
  for (const {x,y} of lamps) {
    const breath = breathIndex(seconds + y * .17, 4.6, 4);
    const reach = 7 + breath;
    ctx.fillStyle = PAL[25];
    ctx.fillRect(x - reach, y, reach * 2, 1);
    ctx.fillRect(x, y - 4, 1, 9);
    ctx.fillStyle = PAL[breath >= 2 ? 28 : 14];
    ctx.fillRect(x - 3, y, 7, 1);
    ctx.fillRect(x - 1, y - 2, 3, 5);
    ctx.fillStyle = PAL[31];
    ctx.fillRect(x, y - 1, 1, 3);
    if (breath === 3) ctx.fillRect(x - 1, y, 3, 1);
  }
}

// Native x positions in the cyclic shoreline painting. The lamp centres line up
// with their painted posts; the wider areas pick up sky light and reflected sea.
export function coastalLightAt(nativeX) {
  const x = ((nativeX % SHORE_WIDTH) + SHORE_WIDTH) % SHORE_WIDTH;
  const ramp = (start, end) => Math.max(0, Math.min(1, (x - start) / (end - start)));
  const cool = ramp(912, 1104) * (1 - ramp(1472, 1576));
  const night = ramp(1576, 1712) * (1 - ramp(2070, 2256));
  const nearest = SHORE_LAMPS.reduce((best, lamp) => Math.abs(lamp.x - x) < Math.abs(best.x - x) ? lamp : best);
  const distance = Math.abs(nearest.x - x);
  const keyX = x < 576 ? 260 : x < 1152 ? 800 : x < 1576 ? 1190 : x < 2150 ? 1984 : 2564;
  const side = Math.sign(keyX - x) || 1;
  const color = cool > .5 ? 23 : night > .5 ? 22 : 26;
  const grade = night > 0 ? 'night' : cool > 0 ? 'cool' : 'warm';
  const amount = Math.round((night || cool || 1) * 4);

  // Resolve one raised lamp into horizontal and overhead components. Under the flame
  // the shoulders catch the light while the horizontal component passes through zero.
  const t = Math.min(1, distance / 76);
  const falloff = 1 - t * t * (3 - 2 * t);
  const length = Math.hypot(distance, 24);
  const lampSide = Math.sign(nearest.x - x);
  const pendant = PENDANTS.find(source => Math.abs(source.x - x) < 24);
  const overhead = pendant ? 3 * (1 - Math.abs(pendant.x - x) / 24) : 0;
  const sideLight = Math.round(8 * falloff * distance / length);
  const topLight = Math.round(Math.max(overhead, 8 * falloff * 24 / length));
  const shadowOffset = Math.round((1 - falloff) * side + falloff * (nearest.x - x) / length);
  const cast = Math.round(18 * (1 - falloff) * Math.tanh((keyX - x) / 64) + 32 * falloff * (nearest.x - x) / length);
  // Evening sun is behind the player on the approach; dawn is ahead on the return.
  const jacketSide = x >= 2070 ? 1 : -1;
  return { side, color, index: 2, grade, amount, jacketSide, jacketShade: Math.round(night * 3), cast,
    lampSide, sideLight, topLight, shadowOffset };
}
