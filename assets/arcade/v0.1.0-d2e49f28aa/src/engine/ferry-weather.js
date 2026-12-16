import { SHORE_LIGHTS, SHORE_WIDTH } from './light.js';
import { PAL } from './pal.js';

const quay = SHORE_LIGHTS.filter(lamp => lamp.x >= 1700);
const clamp = x => Math.max(0, Math.min(1, x));

// One pass from ticket office to ferry, tied to the two notes of the horn.
export function departureLight(lamp, elapsed) {
  if (elapsed == null || elapsed >= 162) return 0;
  const order = quay.indexOf(lamp);
  if (order < 0) return 0;
  const t = elapsed - 9 * order;
  return clamp(t / 10) * clamp((88 - t) / 55);
}

// Hoist on the ship's actual yardarm. Keep the pennant aloft on the way home.
export function drawPennant(ctx, x, elapsed, tick) {
  ctx.fillStyle = PAL[1];
  ctx.fillRect(x + 2004, 25, 1, 34);
  ctx.fillStyle = PAL[7];
  ctx.fillRect(x + 2001, 30, 6, 1);
  ctx.fillRect(x + 2002, 37, 4, 1);
  if (elapsed == null || elapsed < 30) return;
  const hoist = clamp((elapsed - 30) / 54);
  const y = 52 - Math.round(21 * hoist * (2 - hoist));
  for (let i = 0; i < 14; i++) {
    const wave = Math.round(Math.sin(i * .46 - tick * .54) * i / 9);
    const top = y + wave;
    const notch = Math.max(0, Math.ceil((i - 9) / 2));
    const col = x + 2005 + i;
    for (let j = 0; j < 7; j++) {
      if (Math.abs(j - 3) < notch) continue;
      const edge = j === 0 || j === 6 || (notch && Math.abs(j - 3) === notch);
      ctx.fillStyle = PAL[edge ? 5 : j < 3 || i === 1 ? 15 : wave > 0 ? 24 : 6];
      ctx.fillRect(col, top + j, 1, 1);
    }
  }
}

// The dark stretch beyond the breakwater has a short squall. Positions are
// in the scroll plane of the quay, with y=0 at the back edge of the planks.
export function drawShower(ctx, { offset, width, reducedMotion, departure, seconds }) {
  if (reducedMotion || departure >= 120 || offset + width < 1620 || offset > 2200) return;
  const density = 1 - (departure ?? 0) / 120;
  const now = Math.floor(seconds * 30);
  for (let i = 0; i < 49; i++) {
    const period = 43 + (i * 17) % 29;
    const age = (now + i * 31) % period;
    if (age > 25) continue;
    const cycle = Math.floor((now + i * 31) / period);
    const at = 1638 + i * 11 + (cycle * 31 + i * 11) % 19;
    const exposure = clamp((at - 1640) / 120) * clamp((2160 - at) / 110);
    if (density * exposure <= (i * 13 % 31) / 31) continue;
    const ground = 7 + (i * 17 + cycle * 5) % 48;
    const y = age < 20 ? Math.round(-113 + (ground + 113) * age / 20) : ground;
    const drift = Math.round((ground - y) / 4);
    const x = (at + drift - offset + SHORE_WIDTH + 6) % SHORE_WIDTH - 6;
    if (x < -5 || x >= width + 5) continue;
    const warm = quay.some(light => Math.abs(light.x - at - drift) < 16 &&
      (age >= 20 || Math.abs(light.y - y - 118) < 23));
    if (age < 20) {
      ctx.fillStyle = PAL[warm ? 25 : i % 2 ? 18 : 19];
      ctx.fillRect(x, y, 1, 3);
      ctx.fillRect(x - 1, y + 3, 1, 2);
    } else {
      const r = age - 20;
      ctx.fillStyle = PAL[warm ? (r < 3 ? 25 : 24) : (r < 3 ? 20 : 17)];
      ctx.fillRect(x - r, y, 2, 1);
      ctx.fillRect(x + r, y, 1, 1);
      if (r === 2 || r === 3) ctx.fillRect(x - 1, y + 1, 3, 1);
    }
  }
}
