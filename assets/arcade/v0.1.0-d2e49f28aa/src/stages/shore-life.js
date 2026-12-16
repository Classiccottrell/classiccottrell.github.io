import { PAL } from '../engine/pal.js';

const colours = PAL.map(s => parseInt(s.slice(1), 16));
const palette = new Map(colours.map((rgb, i) => [rgb, i]));
const inkRed = colours[0] >> 16; // unique on this palette
// Take a step toward the local air colours. Keep the smaller value range
// behind the fighters, especially on the keeper's red jacket and the ledger.
const mist = {
  harbor: { 0:16, 16:17, 17:18, 18:19, 29:1, 5:7, 6:24, 26:25, 14:26, 31:14 },
  breakwater: { 0:16, 16:17, 17:18, 18:19, 29:1, 5:8, 6:24, 26:11, 3:23, 31:23 },
  ferry: { 0:16, 16:17, 17:18, 18:19, 29:1, 6:24, 3:22, 31:23 },
};

// Paint the contact strip from each frame's actual boots and grounded props.
// It extends below the shared foot line without lifting the source frame.
export function shadeSpectator(image, { frameWidth: w, frameHeight: h, frames, environment }) {
  if (!mist[environment] || typeof document === 'undefined') return image;
  const canvas = document.createElement('canvas');
  canvas.width = image.width; canvas.height = h + 5;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, image.width, h), data = pixels.data;
  const tint = mist[environment];
  const stride = image.width * 4;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let f = 0; f < frames; f++) {
    const start = f * w;
    const contact = new Uint8Array(w);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * stride + (start + x) * 4;
      if (!data[p + 3]) continue;
      if (y >= h - 4) contact[x] = 1;
      const i = palette.get(data[p] << 16 | data[p + 1] << 8 | data[p + 2]);
      if (tint[i] === undefined) continue;
      // Preserve the outside contour and the clearest sky-facing accents.
      if ((i === 0 || i === 26) && (!data[p - stride + 3] || !data[p - 1] || !data[p + 7])) continue;
      if (i === 0 && (data[p+4] !== inkRed || data[p+stride] !== inkRed)) continue;
      const lit = colours[tint[i]];
      data[p] = lit >> 16; data[p + 1] = (lit >> 8) & 255; data[p + 2] = lit & 255;
    }
    const left = contact.indexOf(1), right = contact.lastIndexOf(1);
    if (left < 0) continue;
    ctx.fillStyle = PAL[environment === 'breakwater' ? 18 : 29];
    ctx.fillRect(start + left, h - 1, right - left + 1, 2);
    ctx.fillRect(start + left + 4, h + 1, Math.max(1, right - left - 6), 1);
    for (let x = 0; x < w; x++) {
      if (!contact[x]) continue;
      const begin = x;
      while (contact[x + 1]) x++;
      const span = x - begin + 1;
      ctx.fillStyle = PAL[environment === 'breakwater' ? 17 : 29];
      const stretch = Math.min(w - begin, span + 4);
      ctx.fillRect(start + begin, h + 1, stretch, 2);
      ctx.fillStyle = PAL[0];
      ctx.fillRect(start + begin, h - 2, span, 3);
    }
  }
  // putImageData replaces transparent pixels too, so restore the figure
  // above the contact strip with ordinary binary-alpha compositing.
  const graded = document.createElement('canvas');
  graded.width = image.width; graded.height = h;
  graded.getContext('2d').putImageData(pixels, 0, 0);
  ctx.drawImage(graded, 0, 0);
  return canvas;
}

const smooth = x => x*x*(3-2*x);
const clamp = x => Math.max(0, Math.min(1, x));

// Use the projected centre for birds on a slower plane. Every response is
// a finite excursion from the existing route. Repeated hits cannot stack it.
export function wildlifeResponse(entry, memory, { tick, x, cameraX, factor, player, cues }) {
  const bird = entry.behaviour === 'fly';
  const centre = x + cameraX * (1 - factor) + entry.frameWidth / (2 * (entry.density || 1) * (bird ? 2 : 1));
  const duration = bird ? 104 : 126;
  if (memory.start === undefined || tick - memory.start >= duration + 30) {
    let alarm;
    if (bird) {
      alarm = cues.find(({ event, environment }) =>
        event.type === 'hit' && event.byHero && event.heavy &&
        (!environment || environment === entry.environment) && Math.abs(event.x - centre) < 110)?.event.x;
    } else if (player && (player.state === 'walk' || player.state === 'dodge') && !player.y &&
        Math.abs(entry.y - 153 - (player.z || 0)) < 13 && Math.abs(player.x - centre) < 28) {
      alarm = player.x;
    }
    if (Number.isFinite(alarm)) {
      memory.start = tick;
      memory.direction = Math.sign(centre - alarm) || 1;
      memory.lastX = undefined;
    }
  }
  const t = tick - memory.start;
  if (!(t >= 0 && t < duration)) return null;
  if (bird) {
    const lift = smooth(clamp(t / 22)) * (1 - smooth(clamp((t - 27) / 77)));
    const bank = smooth(clamp(t / 36)) * (1 - smooth(clamp((t - 36) / 68)));
    const dx = memory.direction * 24 * bank;
    const flip = memory.lastX === undefined ? memory.direction < 0 : x + dx < memory.lastX;
    memory.lastX = x + dx;
    return { dx, lift:Math.round(21 * lift), frame:Math.floor(t / 6) % 4, flip };
  }
  const run = 1 - (1 - clamp(t / 21)) ** 2;
  const retreat = 1 - smooth(clamp((t - 43) / 83));
  return { dx:memory.direction * 32 * run * retreat, lift:0, frame:Math.floor(t / (t < 22 ? 3 : 13)) % 4 };
}
