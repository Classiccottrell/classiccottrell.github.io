// Coastal Shift shares one set of painted panoramas across its four fights.
// Work in their native pixels. A light resamples the existing colour ramps
// inside its footprint, never a readback of the game canvas or a translucent veil.
import { PAL } from './pal.js';
import { coastalSunPosition, drawParallax, panoramaOffset, tilePositions } from './parallax.js';
import { SHORE_LIGHTS, SHORE_WIDTH, coastalLampsInView, drawLampGlints } from './light.js';
import { PIER_Y } from '../stages/pier.js';
import { GROUND_Y } from './placeholder.js';
import { WORLD_ZOOM } from './scale.js';
import { departureLight, drawPennant, drawShower } from './ferry-weather.js';
import { createQuay, returnDeck } from './quay.js';

const rgb = PAL.map(s => parseInt(s.slice(1), 16));
const indexed = new Map(rgb.map((colour, i) => [colour, i]));
const rgba = rgb.map(c => new Uint32Array(Uint8Array.of(c >> 16, c >> 8, c, 255).buffer)[0]);
const wrap = (x, n) => (x % n + n) % n;
const clamp = x => Math.min(1, Math.max(0, x));
const beacon = SHORE_LIGHTS.find(source => source.beacon);
const reflected = SHORE_LIGHTS.filter(source => source.pool);
const warm = [16,17,18,19,20,2,25,12,13,14,15,31];
const clouds = [8,9,10,11,12,13,14,15,31];
const glass = [0,29,7,5,24,6,25,26,14,15,31];
const ramps = PAL.map((_, i) => {
  const range = [warm, clouds, glass].find(r => r.includes(i));
  return range ? range.slice(range.indexOf(i)) : [i];
});
const light = (i, amount) => {
  const ramp = ramps[i];
  return ramp[Math.min(ramp.length - 1, Math.round(amount))];
};

// The 320px terminal sits in front of a slower, shorter harbor. Complete its
// two open ends on the near plane so the sky never slips down to the planks.
function ferryBanks(sample, put) {
  // Seven columns behind the station eaves, including the far quay and rail.
  for (let y = 62; y < 118; y++) for (let x = 1728; x < 1735; x++) {
    if (sample(x, y) === 255) put(x, y, sample(x - 12, y));
  }

  // Follow the headland behind the ferry and meet the returning shore.
  // Replace the mirrored rock and its reflection with the channel mouth.
  const ridge = [77,75,75,73,72,70,70,68,68,69,70,69,68,66,66,67,68,70,71,73,74,74];
  // Borrow the broken brushstrokes of the next bay, cooling the sunrise
  // back to deep water except for a few copper streaks beside the lamp.
  const tide = [0,16,18,24,7,7,1,29,17,18,19,19,19,19,19,19,16,16,16,17,17,17,18,18,1,1,7,29,24,0,17,24];
  for (let x = 2024; x < 2108; x++) {
    const u = x - 2024, i = Math.floor(u / 4);
    const slope = ridge[i+1] - ridge[i];
    const crest = ridge[i] + Math.round(slope * (u % 4) / 4);
    for (let y = crest; y < 118; y++) {
      if (x < 2048 && sample(x, y) !== 255) continue; // hull, lamp and plinth
      if (y < 78) {
        put(x, y, y === crest && slope < 0 && i % 3 ? 18 : 17);
      } else if (y <= 82) {
        put(x, y, sample(2109 + Math.floor(u * .73), y));
      } else if (x < 2094 + y * 23 % 9) {
        const swell = (y * 31 % 13) - 6;
        const c = sample(2152 + (u + 11 + swell) % 72, y);
        const gleam = Math.abs(x - 2050 + swell) < 3 + y % 6;
        const reflected = c === 25 ? 24 : c === 6 || c === 9 ? 7 : tide[c];
        put(x, y, gleam ? reflected : tide[c]);
      }
    }
  }
}

function readPlane(make, image, finish) {
  const { width, height } = image;
  const [canvas, g] = make(width, height, finish ? undefined : { willReadFrequently:true });
  g.drawImage(image, 0, 0);
  const frame = g.getImageData(0, 0, width, height);
  const pixels = frame.data;
  const plane = new Uint8Array(width * height);
  for (let i = 0; i < plane.length; i++) {
    const p = i * 4;
    plane[i] = pixels[p + 3] ? indexed.get(pixels[p] << 16 | pixels[p+1] << 8 | pixels[p+2]) ?? 255 : 255;
  }
  const sample = (x, y) => plane[y * width + wrap(x, width)] ?? 255;
  if (finish) {
    // Water and light read the same pixels the camera sees. No frame readback.
    const data = new Uint32Array(pixels.buffer, pixels.byteOffset, plane.length);
    finish(sample, (x, y, c) => {
      const p = y * width + x;
      plane[p] = c;
      data[p] = rgba[c];
    });
    g.putImageData(frame, 0, 0);
  }
  return { sample, source:finish ? canvas : image };
}

// A small reusable patch per effect. Motion is on twelves. Scroll positions
// still update every frame and only change the cache when two planes slip.
function patch(make, w, h) {
  const [canvas, g] = make(w, h);
  const frame = g.createImageData(w, h);
  const data = new Uint32Array(frame.data.buffer, frame.data.byteOffset, w * h);
  let last;
  return (ctx, x, y, key, shade) => {
    if (last !== key) {
      for (let row = 0, p = 0; row < h; row++) for (let col = 0; col < w; col++, p++) {
        const index = shade(col, row, p);
        data[p] = index === undefined ? 0 : rgba[index];
      }
      g.putImageData(frame, 0, 0);
      last = key;
    }
    ctx.drawImage(canvas, x, y);
  };
}

// Distances across a lamp or the sun do not change with the camera.
// Calculate the falloff once and shift only the sampled colours.
function falloff(w, h, value) {
  const levels = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) levels[y * w + x] = value(x, y);
  return levels;
}

function sunHaze(u, v) {
  const dy = Math.abs(v - 28), dx = Math.abs(u - 93 + v % 3 - (v * 9 % 7));
  const haze = clamp(1 - Math.hypot(dx / 93, dy / 28));
  return Math.round((5.7 + v * 11 % 5 * .25) * haze ** 1.5 + 2 * clamp(1 - dy / 4) * clamp(1 - dx / 72));
}

// The lens turns in depth. The visible shaft foreshortens, the lens blooms
// as it faces the viewer, then the beam opens toward the opposite horizon.
export function beaconAt(seconds) {
  const angle = seconds * Math.PI / 5 + .45;
  const front = Math.sin(angle);
  return {
    reach: Math.round(-193 * Math.cos(angle)),
    drop: Math.round(9 + 18 * front),
    intensity: .85 + .15 * front,
    flare: Math.max(0, front) ** 12,
  };
}

function sunDisk(ctx, x, y, tick) {
  // Horizontal breaks echo the red cloud wisps across the original disc.
  for (let v = -6; v <= 6; v++) {
    const half = Math.round(Math.sqrt(42 - v*v) * 1.36);
    const gap = v === 3 ? 6 : v === -2 ? 3 : 0;
    ctx.fillStyle = PAL[v > 3 ? 12 : v > 0 ? 14 : 15];
    ctx.fillRect(x - half + gap, y + v, 2 * half + 1 - gap, 1);
  }
  const span = Math.round(16 + Math.sin(tick / 9) * 3);
  ctx.fillStyle = PAL[26];
  ctx.fillRect(x - span, y + 3, span + 6, 1);
  ctx.fillRect(x + 6, y - 2, span - 5, 1);
  ctx.fillStyle = PAL[31];
  ctx.fillRect(x - 6, y - 3, 13, 2);
  ctx.fillRect(x - 8, y - 1, 16, 2);
}

function drawBeacon(ctx, beam, sky, skyOffset, x, tick, sun) {
  const { reach, drop, intensity } = beaconAt(tick / 12);
  if (Math.abs(reach) < 12) return;
  const left = reach < 0 ? x - 193 : x;
  beam(ctx, left, 0, [skyOffset + left, tick].join(), (u, y) => {
    const t = (left + u - x) / reach;
    if (t <= 0 || t >= 1) return;
    const across = (y - beacon.y - t * drop) / (3.1 + 14 * t);
    const core = clamp(1 - Math.abs(across));
    if (!core || (Math.abs(left + u - sun.x) < 15 && Math.abs(y - sun.y) < 9)) return;
    const source = sky(skyOffset + left + u, y);
    if (source === 255) return;
    const streak = Math.abs(across + .31) < .075 ? 1 : 0;
    const gain = (core * 10 + streak) * intensity * (1 - t * t * t);
    if (gain > .5) return light(source, source >= 8 && source <= 15 ? gain * .57 : gain);
  });
}

// Keep the window bars and posts in front of the light. Only the lighthouse
// lens throws a moving horizontal flare.
function drawHarbor(ctx, fields, x, view, sample, sky, skyOffset, tick, sun) {
  for (const [i, lamp] of SHORE_LIGHTS.entries()) {
    const { x:at, y, radius:r, beacon } = lamp;
    const cx = x + at;
    if (cx < -r || cx >= view.width + r) continue;
    const flare = beacon ? beaconAt(tick / 12).flare : 0;
    const signal = departureLight(lamp, view.departure);
    const pulse = Math.round(3 * Math.sin(tick * .105 + at) + flare * 18 + signal * 21);
    const { shape, shade } = fields[i];
    shade(ctx, cx - r, y - r, [skyOffset + cx, pulse, signal > .35].join(), (u, v, p) => {
      const strength = (5.6 + pulse * .22) * shape[p];
      if (strength < .8) return;
      const dx = u - r, dy = v - r;
      const pixel = sample(at + dx, y + dy);
      if (pixel === 255) {
        if (beacon) return;
        if (sun.y < 92 && Math.abs(cx + dx - sun.x) < 21 && Math.abs(y + dy - sun.y) < 10) return;
        const bg = sky(skyOffset + cx + dx, y + dy);
        if (bg === 255) return;
        if (bg === 16 || bg === 17 || bg === 0) {
          const amount = strength + Math.max(0, 2 - Math.abs(dy)) * .55 - (dy * dy % 7) * .15;
          return amount < 1.1 ? undefined : amount < 2.1 ? 1 : amount < 3 ? 7 : amount < 4 ? 24 : 25;
        }
        return light(bg, strength);
      }
      if (pixel === 0 || pixel === 29) return;
      if (pixel === 28 && signal > .35) return 31;
      return light(pixel, strength * .62);
    });
    if (beacon) {
      const { reach, drop } = beaconAt(tick / 12);
      const length = Math.round(10 + 24 * flare);
      ctx.fillStyle = PAL[25];
      ctx.fillRect(cx - length, y, length * 2, 1);
      ctx.fillStyle = PAL[15];
      for (let n = 3; n < Math.min(25, Math.abs(reach) * .48); n++) {
        const dy = Math.round(drop * n / Math.abs(reach));
        ctx.fillRect(cx + Math.sign(reach) * n, y + dy, 1, 1);
      }
      ctx.fillRect(cx - 5, y - 1, 10, 2);
      ctx.fillStyle = PAL[31];
      ctx.fillRect(cx - 1, y - 2, 3, 4);
    }
  }
}

function drawSteam(ctx, x, tick, departure) {
  // The ferry's stack is tucked behind the cabin. Wind first bends the
  // exhaust out to sea, then disperses it into short horizontal streamers.
  for (let i = 0; i < 8; i++) {
    const f = (tick + i * 8) % 64 / 64;
    const dx = x + 2017 + Math.round(54 * f * f + 2 * Math.sin(8 * f + i));
    const y = 46 - Math.round(31 * f + 2 * Math.sin(i + 9 * f));
    const birth = departure - f * 320;
    const blast = birth > 26 && birth < 114;
    const w = Math.round(6 + 11 * f) + (blast ? 5 : 0);
    ctx.fillStyle = PAL[f > .64 ? 16 : blast ? 19 : 17];
    ctx.fillRect(dx - 3, y, w, f > .83 ? 1 : 3);
    if (f < .83) {
      ctx.fillRect(dx - 2, y - 1, w - 3, 5);
      ctx.fillRect(dx, y - 2, w - 5, 2);
      ctx.fillStyle = PAL[f > .54 ? 16 : blast ? 21 : 18];
      ctx.fillRect(dx + 1, y - 1, w - 5, 1);
      ctx.fillStyle = PAL[16];
      ctx.fillRect(dx - 1, y + 3, w - 3, 1);
    }
  }
}

// Open water polygons expressed as horizontal banks. Exclude the hulls,
// pier, rail and revetment even when they use the water palette.
const water = [
  [140, 457, 71, 101], [710, 756, 95, 104], [756, 823, 91, 104],
  [900, 1084, 80, 104], [1084, 1141, 79, 96], [1141, 1467, 69, 77],
  [1467, 1555, 66, 101], [1555, 1727, 83, 100], [2049, 2246, 83, 102],
];
const trails = [261, 795, 921, 993, 1583, 1636, 1696, 2188];

function drawSunTrack(ctx, track, sample, offset, tick, sun) {
  if (sun.y >= 85) return;
  const centre = wrap(offset + sun.x, SHORE_WIDTH);
  const banks = water.filter(([a, b]) => a < centre + 34 && b > centre - 34);
  if (!banks.length) return;
  track(ctx, sun.x - 34, 66, [centre, sun.y, tick].join(), (u, v) => {
    const x = centre + u - 34, y = v + 66;
    if (!banks.some(([a,b,top,base]) => x >= a && x < b && y >= top && y < base)) return;
    const ground = sample(x, y);
    if (!(ground >= 17 && ground <= 26 || ground >= 8 && ground <= 15)) return;
    const wave = Math.sin(tick * .22 - 2.4 * v);
    const distance = Math.abs(u - 34 + wave * 3 + (v * 7 % 9) - 4);
    const crest = clamp(1 - distance / (10 + .45 * v + 5 * wave));
    const amount = (7 + (v * 7 % 6) - 3 + 2 * wave) * crest * clamp((85 - sun.y) / 18);
    if (amount > .5) return light(ground, amount);
  });
}

function drawSea(ctx, x, width, sample, tick, sun) {
  for (const [a, b, top, base] of water) {
    if (x + b < 0 || x + a >= width) continue;
    for (let y = top; y < base; y++) {
      const swell = Math.sin(tick * .28 - y * 2.19);
      const stride = 21 + (y * 37) % 16;
      for (let u = a + (y * 17) % stride; u < b; u += stride) {
        const phase = tick * .25 + u * .118 - y * .68;
        const crest = Math.sin(phase) * .66 + .34 * swell;
        if (crest <= .26) continue;
        const column = u + Math.round(4 * Math.cos(phase) - 2 * swell);
        const i = sample(column, y);
        const cool = i >= 17 && i <= 23;
        if (!cool && !(i >= 8 && i <= 15 || i >= 24 && i <= 26 || i === 6)) continue;
        const glint = trails.some(t => Math.abs(t - column) < 7 + crest * 10) ||
          sun.y < 80 && Math.abs(x + column - sun.x) < 5 + (y - top) * .68;
        if (!glint && crest < .59) continue;
        const length = Math.round(crest * (glint ? 8 : 5));
        ctx.fillStyle = PAL[glint ? (crest > .78 ? 14 : 25) : cool ? Math.min(23, i + 2) : light(i, 1)];
        ctx.fillRect(x + column, y, length, 1);
        if (glint && crest > .93) {
          ctx.fillStyle = PAL[31];
          ctx.fillRect(x + column + 2, y, 3, 1);
        }
      }
    }
  }
}

// An oncoming swell rolls up the seaward face, breaks and sheds spray.
// The little fragments follow ballistic arcs back into the painted whitecap.
const breakers = [[1140, 98, 1.08, 0], [1210, 61, .65, 19], [1360, 87, 1.26, 33], [1281, 65, .44, 10]];
const swells = [[1167,76,14], [1260,74,38], [1388,72,0], [1465,87,25]];
function drawBreakers(ctx, x, width, tick) {
  // Wind carries the foam across open water. Each whitecap rises as it
  // approaches the wall, curls at the lip and slowly thins out behind it.
  for (const [at, base, delay] of swells) {
    const t = (tick + delay) % 58 / 48;
    if (t >= 1 || x + at < -58 || x + at > width + 28) continue;
    const strength = Math.sin(t * Math.PI);
    const left = x + at - Math.round(26 * t);
    for (let j = 0; j < 47; j++) {
      const curl = Math.max(0, Math.min(j / 12, (47-j) / 35));
      const rise = Math.round(strength * (6 * curl + Math.sin(j * .49 + t * 7)));
      if (rise < 1) continue;
      const crest = base - rise;
      ctx.fillStyle = PAL[18];
      ctx.fillRect(left + j, crest, 1, rise);
      ctx.fillStyle = PAL[rise > 4 ? 22 : 20];
      ctx.fillRect(left + j, crest, 1, Math.min(2, rise));
      if (rise >= 5 && j % 8 < 6) {
        ctx.fillStyle = PAL[3];
        ctx.fillRect(left + j, crest, 1, 1);
      }
    }
  }
  for (const [at, y, scale, delay] of breakers) {
    const cx = x + at;
    if (cx < -35 || cx > width + 35) continue;
    const t = (tick + delay) % 50 / 32;
    if (t >= 1) continue;
    // The curling body of the wave fills behind its spray. Shallow foam
    // spreads downwind as the crest subsides, leaving the rocks exposed.
    const rise = Math.sin(t * Math.PI);
    for (let j = 0; j < 24; j++) {
      const start = (j - 20 + 12 * t) * scale;
      const u = Math.round(cx + start);
      const span = Math.round(cx + start + scale) - u;
      if (!span) continue;
      const envelope = Math.sin(j / 23 * Math.PI);
      const lip = Math.round((11 + 2 * Math.sin(j * 2.3 + t * 9)) * envelope * rise * scale);
      if (lip < 1) continue;
      ctx.fillStyle = PAL[21];
      ctx.fillRect(u, y - lip, span, lip);
      ctx.fillStyle = PAL[23];
      ctx.fillRect(u, y - lip, span, Math.ceil(lip * .73));
      ctx.fillStyle = PAL[3];
      ctx.fillRect(u, y - lip, span, Math.ceil(lip * .29));
    }
    for (let i = 0; i < 18; i++) {
      const q = t * 1.5 - (i % 6) * .08;
      if (q <= 0 || q >= 1) continue;
      const lift = 4 * q * (1 - q);
      const u = Math.round(cx + (i % 6 * 3 - 13 + (i % 5 + 2) * q * 3) * scale);
      const v = Math.round(y - (4 + i * 7 % 16) * lift * scale);
      const size = Math.ceil((1 - q) * scale * (1 + i % 4));
      ctx.fillStyle = PAL[i < 6 ? 22 : i < 12 ? 23 : 3];
      ctx.fillRect(u, v, size + 1, size);
      if (i > 12 && q > .24 && q < .8) ctx.fillRect(u + 2, v - 3 - i % 3, 1, 1);
    }
  }
}

// Each light returns in the grain already painted on the deck. Shadows and
// expansion joints stay dark. The seams live on a faster plane than the lamps.
const boards = [
  [29,7,24,6,25,26,14], [1,7,24,6,25,26,14], [7,24,6,25,26,14],
  [5,6,25,26,14], [24,6,25,26,14], [6,25,26,14], [27,25,26,14], [25,26,14],
];
const finishes = new Map(boards.map(r => [r[0], r]));
const wetSteel = new Map([16,17,18,19,20,30].map(i => [i, [i,1,7,24,25,26]]));

function deckSampler(plane, stage, pier, tiles, images) {
  const seams = tiles.map(tile => ({ x: tile.x * WORLD_ZOOM, sample: images.get(tile.source) }))
    .filter(t => t.sample).map(t => ({ ...t, end: t.x + t.sample.width, read: plane(t.sample) }));
  const joints = (stage.transitions || [stage.transition]).map(({start, end, offsets, widths}) =>
    (start + (end - start) * (offsets[3] + widths[3] / 2)) * WORLD_ZOOM);
  const surface = pier.map(({ ground }) => plane(ground));
  return (x, y) => {
    // A complete stage repeats. During the exit handoff we receive just the
    // final joint and keep its unwrapped camera until the carry has finished.
    if (stage.worldWidth && (x < 0 || x >= stage.worldWidth * WORLD_ZOOM)) x = wrap(x, stage.worldWidth * WORLD_ZOOM);
    for (const s of seams) if (x >= s.x && x < s.end) return s.read(x - s.x, y);
    let i = 0;
    for (const join of joints) {
      const distance = x - join - (y - (GROUND_Y - PIER_Y) * WORLD_ZOOM) * .35;
      if (distance < 0) break;
      if (distance < 5 * WORLD_ZOOM) return;
      i++;
    }
    return surface[i](x, y);
  };
}

function poolShape(i) {
  const gain = new Float32Array(81 * 62);
  for (let y = 0; y < 62; y++) {
    const depth = y / 62;
    const grain = (y * 17 + (i % 3) * 7) % 23;
    const scatter = (grain % 7 - 3) * (1 + depth);
    const radius = (i ? 16 : 23) + (grain % 8) * 1.5 + 12 * depth;
    const shine = grain % 4 === 0 ? .31 : .68 + (grain % 5) * .13;
    for (let u = 0; u < 81; u++) {
      const weight = clamp(1 - Math.abs(u - 40 + scatter) / radius);
      gain[y * 81 + u] = .049 * shine * weight ** 1.7 * (1 - depth * .71);
    }
  }
  return gain;
}

function drawPools(ctx, pools, surface, view, sun, quay, wet, terminal) {
  const { width, camera, offset, seconds } = view;
  ctx.save();
  ctx.translate(0, PIER_Y);
  ctx.scale(1 / WORLD_ZOOM, 1 / WORLD_ZOOM);
  quay?.draw(ctx, camera, width);
  const pool = (i, cx, power) => {
    if (cx < -40 || cx >= width + 40 || power <= 0) return;
    const left = camera * WORLD_ZOOM + cx - 40;
    const pulse = Math.round(4 * Math.sin(seconds * 1.6 + i));
    const gain = Math.round(power * (100 + pulse));
    const effect = pools[i];
    const { shade, shape } = effect;
    // Only the lamp patches over the terminal boards receive cast reflections.
    // Reuse their material decisions, including the dark seams between planks.
    let mask;
    if (terminal && i > 0 && i <= reflected.length && left + 81 > terminal.start && left < terminal.end) {
      mask = effect.mask ??= { top:PIER_Y * WORLD_ZOOM, width:81, height:62, pixels:new Uint8Array(81 * 62) };
      mask.left = cx - 40;
      wet.push(mask);
    }
    shade(ctx, cx - 40, 0, [left, gain].join(), (u, y, p) => {
      if (mask) mask.pixels[p] = 0;
      const value = gain * shape[p];
      if (value <= .5) return;
      const plate = quay?.sample(left + u, y) ?? 255;
      const material = plate === 255 ? surface(left + u, y) : plate;
      const finish = finishes.get(material) ?? (i === pools.length - 1 && wetSteel.get(material));
      if (mask && finish && plate === 255 && left + u >= terminal.start && left + u < terminal.end)
        mask.pixels[p] = 1;
      if (finish) return finish[Math.min(finish.length - 1, Math.round(value))];
    });
  };
  pool(0, sun.x, .81 * clamp((85 - sun.y) / 33));
  reflected.forEach((lamp, i) => {
    const x = wrap(lamp.x - offset + 40, SHORE_WIDTH) - 40;
    pool(i + 1, x, lamp.pool * (1 + departureLight(lamp, view.departure) * 1.2));
  });
  if (quay) {
    pool(pools.length - 1, quay.lampX(camera), .91);
    quay.contact(ctx, camera, width);
  }
  drawShower(ctx, view);
  ctx.restore();
}

export function createCoast(make) {
  const glare = patch(make, 187, 57);
  const haze = falloff(187, 57, sunHaze);
  const beam = patch(make, 194, 65);
  const track = patch(make, 69, 39);
  const fields = SHORE_LIGHTS.map(({radius:r}) => ({
    shade: patch(make, 2 * r, 2 * r),
    shape: falloff(2 * r, 2 * r, (x,y) => clamp(1 - Math.hypot(x - r, (y - r) * 1.07) / r) ** 1.5),
  }));
  const shapes = [0,1,2,3].map(poolShape);
  const pools = Array.from({ length: reflected.length + 2 }, (_, i) => ({
    shade: patch(make, 81, 62), shape: shapes[i ? 1 + (i - 1) % 3 : 0],
  }));
  const wet = [];
  const planes = new WeakMap();
  const plane = (image, finish) => {
    if (!planes.has(image)) planes.set(image, readPlane(make, image, finish));
    return planes.get(image).sample;
  };
  // Decode and index the paintings with the title, before the first playable
  // frame. Keep one deck sampler for the main route, plus the exit handoff.
  let prepared;
  const prepare = (stage, { layers, pierArt, seamImages }) => {
    plane(layers[0].source);
    plane(layers.at(-1).source, stage.id === 'coastal-loop' ? ferryBanks : null);
    if (pierArt?.every(p => p.ground) && prepared?.pier !== pierArt) {
      const surface = deckSampler(plane, stage, pierArt, stage.transition.seamTiles, seamImages);
      prepared = { pier:pierArt, surface, quay:stage.id === 'coastal-loop' ? createQuay(make, stage, surface) : null };
      if (prepared.quay) prepared.terminal = {
        start:stage.transitions.at(-1).end * WORLD_ZOOM, end:stage.exit.shore.start * WORLD_ZOOM,
      };
    }
  };
  const backdrop = (ctx, layers, view) => {
    const { camera:worldX, width, seconds, offset, departure } = view;
    const camera = worldX * WORLD_ZOOM;
    const [sky, disk, moon, clouds, distant, shore] = layers;
    const sun = coastalSunPosition(camera, width, disk.sun);
    const skyOffset = panoramaOffset(camera, width, sky.source.width, sky.panorama, sky.offset);
    const tick = Math.floor(seconds * 12);
    const origins = tilePositions(offset, shore.source.width, width);
    const paint = list => drawParallax(ctx, list, camera, seconds, width);
    paint([sky]);
    if (sun.y < 92) {
      const left = sun.x - 93, top = sun.y - 28;
      const sample = plane(sky.source);
      glare(ctx, left, top, [skyOffset + left, top].join(), (u, v, p) => {
        if (!haze[p]) return;
        const c = sample(skyOffset + left + u, top + v);
        if (c !== 255) return light(c, haze[p]);
      });
      paint([disk]);
      sunDisk(ctx, sun.x, sun.y, tick);
    } else {
      // The painted crescent starts at y=14. Clear the 26px status row
      // on all screens and keep the same continuous descent before dawn.
      paint([{ ...moon, y: 14 + Math.max(0, 106 - sun.y) * 6 }]);
    }
    paint([clouds, distant]);
    for (const x of origins) {
      if (x + beacon.x + 194 > 0 && x + beacon.x - 194 < width)
        drawBeacon(ctx, beam, plane(sky.source), skyOffset, x + beacon.x, tick, sun);
      if (x + 2088 > 0 && x + 2013 < width) drawSteam(ctx, x, tick, view.reducedMotion ? null : departure);
    }
    const painting = planes.get(shore.source)?.source ?? shore.source;
    for (const x of origins) ctx.drawImage(painting, x, shore.y || 0);
    for (const x of origins) {
      drawHarbor(ctx, fields, x, view, plane(shore.source), plane(sky.source), skyOffset, tick, sun);
      if (x + 2019 > 0 && x + 2001 < width) drawPennant(ctx, x, departure, tick);
      drawSea(ctx, x, width, plane(shore.source), tick, sun);
      drawBreakers(ctx, x, width, tick);
      prepared?.quay?.rail(ctx, x, width, tick);
    }
    drawSunTrack(ctx, track, plane(shore.source), offset, tick, sun);
    drawLampGlints(ctx, coastalLampsInView(offset, width), seconds);
    return sun;
  };
  const deck = (ctx, view, sun, { stage, pier, tiles, images }) => {
    wet.length = 0;
    if (!pier?.every(p => p.ground)) return;
    const surface = prepared?.pier === pier ? prepared.surface : deckSampler(plane, stage, pier, tiles, images);
    drawPools(ctx, pools, surface, view, sun, prepared?.quay, wet, prepared?.terminal);
  };
  return { prepare, backdrop, deck, returnDeck, wet };
}
