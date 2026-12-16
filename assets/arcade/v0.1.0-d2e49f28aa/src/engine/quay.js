import { PAL, paintIndexed } from './pal.js';

// Native steelwork spans the walking strip and the whole portrait apron.
// The old quay has narrow bronze sills. The storm wall needs a slotted
// drain and the terminal uses a much wider hinged ferry landing.
const WIDTH = 256, HEIGHT = 222, HALF = WIDTH / 2, CLEAR = 255;
const courses = [0, 7, 15, 25, 37, 51, 67, 86, 109, 137, 173, HEIGHT];
const millScale = { 16:0, 17:16, 18:16, 19:17, 30:18, 20:19, 21:20, 1:1, 2:19 };
const rust = { 0:29, 1:1, 7:1, 29:29, 24:7, 5:7, 6:24, 8:24 };
const returnJoin = shore => ({ ...shore, offsets:[0, 0, .12, .28], widths:[.46, .40, .46, .61] });

// The widest view can contain both the Breakwater landing and the return.
// Append the returning surface so the usual world-space clips handle both.
export function returnDeck(stage, pierArt, first, ground) {
  return {
    stage:{
      environments:[...stage.environments, first],
      transitions:[...(stage.transitions || [stage.transition]), returnJoin(stage.exit.shore)],
    },
    pierArt:[...pierArt, ground],
  };
}

// The same fixed worn stencil on each lap, painted across the ribs.
const ferry = [
  '       ##',
  '     ######',
  '  ############',
  '  #    ##    #',
  '  #    ##    #',
  '  #    ##    #',
  '  ############',
  '#######  #######',
  ' ######  ######',
  '  ###### #####',
  '   ##########',
  '',
  '  ###  ###  ###',
  '##   ##   ##   ##',
];

export function crossingPixels(kind, sample = () => CLEAR) {
  const landing = kind === 'landing', storm = kind === 'storm';
  const pixels = new Uint8Array(WIDTH * HEIGHT).fill(CLEAR);
  const span = (x, y, w, colour) => {
    const at = y * WIDTH + x + HALF;
    pixels.fill(colour, at, at + w);
  };
  for (let row = 0; row < courses.length - 1; row++) {
    const start = courses[row], end = courses[row + 1];
    for (let y = start; y < end; y++) {
      const depth = y / HEIGHT;
      const j = y - start, last = end - y - 1;
      const centre = Math.round(5 + .35 * (y - 32));
      const half = Math.round(storm ? 22 + 20 * depth : 10 + 9 * depth);
      const left = landing ? -44 - Math.round(.32 * y) : centre - half;
      const right = landing ? 43 + Math.round(.36 * y) : centre + half;
      const width = right - left;
      const cool = kind === 'storm' ? 19 : kind === 'landing' ? 17 : 1;
      const steel = landing || storm ? 16 : 29;
      const shine = landing || storm ? 20 : 24;
      span(left, y, width, steel);
      if (landing) {
        // Reuse the painting's rain and wear across the steel. Offsetting
        // the grain per plate keeps it from reading as a wall down the middle.
        const lean = ((row * 11 + j * 3) % 13) - 6;
        const warmth = Math.round(11 + lean + 4 * Math.sin(y * .4) + 6 * Math.cos(y * .66));
        for (let x = left; x < right; x++) {
          const cold = x < warmth;
          const grain = sample(x + (cold ? -52 : 59) + row % 3 * 8, y);
          span(x, y, 1, (cold ? millScale : rust)[grain] ?? (cold ? 16 : 29));
        }
        if (j === 2 || last === 2) {
          span(left + 11, y, Math.floor(width / 5) + lean, 18);
          span(right - Math.floor(width / 4), y, 16 - lean, 7);
        }
      }
      if (j === 0) span(left, y, width, 0);
      if (j === 1) {
        span(left, y, width, 1);
        span(left + 2, y, Math.round(width * .38), shine);
        span(right - Math.round(width * .28), y, Math.round(width * .25), 24);
      }
      if (last === 0) span(left, y, width, 29);
      const flange = Math.round(5 + 4 * depth);
      const slots = Math.round(5 + 7 * depth);
      if (!landing && !storm && j > 1 && last > 0) {
        span(centre - 2, y, 4, 0);
        span(centre - 2, y, 1, 7);
        if (j < 5) span(centre - 4, y, 8, j === 2 ? 24 : 1);
      }
      if (storm && j > 1 && last > 0) {
        const rail = left + flange + 1;
        span(rail, y, width - 2 * flange - 2, 0);
        const step = 4 + Math.round(3 * depth);
        for (let x = rail + 1; x < right - flange - 2; x += step) {
          span(x, y, 2, j === 2 ? 20 : 16);
          span(x + 1, y, 1, last === 1 ? 0 : 18);
        }
      }
      for (const side of [-1, 1]) {
        const edge = side < 0 ? left : right - flange;
        const pin = edge + (flange >> 1);
        span(edge, y, flange, 0);
        span(edge + 1, y, flange - 2, side < 0 ? cool : 1);
        span(edge + 1, y, 1, side < 0 ? shine : 7);
        if (j === 1 || j === 2) {
          span(pin, y, 2, 0);
          if (j === 1) span(pin, y, 1, 2);
        }
        if (!landing) continue;
        const cut = side < 0 ? edge + flange : edge - slots;
        span(cut, y, slots, 0);
        if (j === 0 || j % (depth > .45 ? 6 : 4) === 1)
          span(cut, y, slots, side < 0 ? 18 : 1);
        const band = side < 0 ? cut + slots : cut - flange;
        span(band, y, flange, 29);
        for (let i = 0; i < flange; i++) {
          const run = (y - side * i + 26) % 13;
          if (run < 7 && j && (row * 11 + j + i * 5) % 17 > 1)
            span(band + i, y, 1, run === 0 ? 26 : i % 3 === 2 ? 24 : 27);
        }
        if (j === 2 || j === 3 || last === 2 || last === 3) {
          const bolt = side < 0 ? band + flange + 2 : band - 4;
          span(bolt, y, 2, 0);
          if (j === 2 || last === 3) span(bolt, y, 1, 2);
        }
      }
    }
  }
  if (landing) {
    // Foreshortened ferry and direction arrow in weathered dock paint.
    const stencil = (x,y) => {
      if ((x === -15 && y < 25) || (x === -8 && y >= 30)) return;
      span(x,y,1, y === 25 || (x + 2*y) % 13 === 1 ? 24 : y === 26 ? 26 : 25);
    };
    ferry.forEach((row,j) => {
      if (j >= 3 && j <= 5) span(-18, 20 + j, 16, 0);
      for (let i = 0; i < row.length; i++) if (row[i] === '#') {
        stencil(Math.floor(i * 1.5) - 22, 20 + j);
        stencil(Math.floor(i * 1.5) - 21, 20 + j);
      }
    });
    for (let y = -5; y <= 5; y++) {
      const edge = 21 - Math.abs(y);
      for (let x = Math.abs(y)<2 ? 6 : edge-3; x<=edge; x++) stencil(x, 26 + y);
    }
  }
  return { pixels, width:WIDTH, height:HEIGHT };
}

// Fit the mooring lines to the actual distance between the painted posts.
// The orange ring is behind the nearer landing post, on the slower rail.
function paintRail(make) {
  const width = 256, height = 64, pixels = new Uint8Array(width * height).fill(CLEAR);
  const rect = (i, x, y, w, h) => {
    for (let v = 0; v < h; v++) {
      const p = (y + v - 54) * width + x - 1472;
      pixels.fill(i, p, p + w);
    }
  };
  const posts = [1494,1534,1575,1617,1666,1726];
  for (let i = 0; i < posts.length - 1; i++) {
    const start = posts[i], span = posts[i + 1] - start;
    for (let x = 3; x < span - 2; x++) {
      const sag = Math.round(Math.sin((x - 2) / (span - 4) * Math.PI) * (i === 1 ? 6 : 4));
      rect(0, start + x, 106 + sag, 1, 2);
      rect(x % 4 ? 7 : 24, start + x, 106 + sag, 1, 1);
    }
    rect(0,start-4,112,8,2);
    rect(24,start-2,103,3,1);
    rect(7,start-2,106,1,6);
  }
  // Ring, lower cast shade and four faded linen straps.
  for (let v = -10; v <= 10; v++) for (let u = -10; u <= 10; u++) {
    const r = u*u + v*v;
    if (r > 97 || r < 22) continue;
    const tape = Math.abs(Math.abs(u) - Math.abs(v)) < 3;
    const shade = v - u > 4;
    const i = r > 76 || r < 29 ? 0 : tape ? shade ? 2 : 14 : shade ? 5 : 6;
    rect(i,1534+u,104+v,1,1);
  }
  rect(24,1533,95,3,1); rect(25,1530,96,4,1);
  rect(25,1541,101,1,4); rect(7,1531,112,4,1);
  rect(0,1525,102,1,4); rect(0,1542,103,1,4);
  // Salt-streaked mast seated at the end of the painted concrete barrier.
  rect(0,1491,88,6,25); rect(1,1492,88,4,20);
  rect(7,1492,90,2,17); rect(24,1492,91,1,14);
  rect(0,1493,65,3,26); rect(2,1494,66,1,22);
  rect(7,1494,80,1,5); rect(24,1494,77,1,3);
  rect(16,1492,82,1,5); rect(0,1491,111,6,2);
  for (let v = 0; v < 3; v++) {
    rect(29,1490,94 + v*6,8,2);
    rect(0,1494,95 + v*6,4,1);
    rect(24,1491,94 + v*6,3,1);
    rect(7,1493,96 + v*6,3,2);
  }
  rect(29,1490,88,8,2); rect(25,1491,88,6,1);
  rect(0,1490,60,9,7); rect(7,1491,59,7,1);
  rect(0,1492,58,5,1); rect(24,1491,61,7,4);
  rect(26,1492,61,5,3); rect(15,1493,61,3,3);
  rect(6,1493,58,3,1); rect(7,1491,64,1,1); rect(7,1497,64,1,1);
  rect(1,1491,66,5,1); rect(7,1494,67,1,2);
  rect(25,1496,60,2,1); rect(5,1492,60,1,1);
  rect(0,1489,71,6,2); rect(24,1490,71,4,1);
  return paintIndexed(pixels, width, height, make);
}

function drawWindsock(ctx, x, tick) {
  // The mouth is held on its hoop. Heavier linen sags between gusts,
  // while a travelling fold reaches the narrow end a little later.
  const gust = Math.sin(tick * .119) + Math.sin(tick * .205);
  ctx.fillStyle = PAL[31];
  ctx.fillRect(x + 4, 61, 1, 3);
  if (gust > .25) ctx.fillRect(x + 3, 62, 3, 1);
  for (let col = 0; col < 30; col++) {
    const t = col / 29;
    const y = 68 + Math.round((6 + gust * 2.5) * t * t + 2 * t * Math.sin(tick * .53 - t * 6));
    const h = 9 - Math.round(5 * t);
    const cream = Math.floor(col / 6) % 2;
    ctx.fillStyle = PAL[col === 0 ? 0 : cream ? 1 : 7];
    ctx.fillRect(x-col, y, 1, h);
    if (col > 0) {
      const fold = Math.sin(tick * .53 - t * 6) < -.65;
      ctx.fillStyle = PAL[cream ? fold ? 2 : 23 : fold ? 24 : 6];
      ctx.fillRect(x-col, y + 1, 1, h - 2);
      ctx.fillStyle = PAL[cream ? 15 : 12];
      ctx.fillRect(x-col, y + 1, 1, 1);
    }
  }
}

export function createQuay(make, stage, surface) {
  const rail = paintRail(make);
  const period = stage.worldWidth * 2;
  const wrap = x => (x % period + period) % period;
  const { shore } = stage.exit;
  const [first, second] = stage.transitions;
  const seam = stage.transition.seamTiles[0];
  const post = stage.life.find(e => e.spriteSheet.endsWith('/landing-post_idle_00.png'));
  const joint = ({ start, end, offsets, widths }) => start + (end - start) * (offsets[3] + widths[3] / 2);
  const build = (kind, x) => {
    const { pixels } = crossingPixels(kind, (u,y) => surface(2 * x + u, y));
    const canvas = paintIndexed(pixels, WIDTH, HEIGHT, make);
    return { left:Math.round(2 * x) - HALF, pixels, canvas };
  };
  const sill = build('harbor', joint(first));
  const joints = [
    sill,
    build('storm', joint(second)),
    build('landing', seam.x + seam.width / 2),
    { ...sill, left:Math.round(2 * joint(returnJoin(shore))) - HALF },
  ];
  return {
    rail(ctx, x, width, tick) {
      if (x + 1459 > width || x + 1728 < 0) return;
      ctx.drawImage(rail, x + 1472, 54);
      drawWindsock(ctx, x + 1490, tick);
    },
    lampX(camera) {
      return wrap(2 * (post.x - camera) + 18 + WIDTH) - WIDTH;
    },
    sample(x,y) {
      const at = wrap(x);
      for (const slab of joints) {
        if (at >= slab.left && at < slab.left + WIDTH) return slab.pixels[y * WIDTH + at - slab.left];
      }
      return CLEAR;
    },
    draw(ctx, camera, width) {
      for (const { left, canvas } of joints) {
        const x = wrap(left - camera * 2 + WIDTH) - WIDTH;
        if (x < width && x + WIDTH > 0) ctx.drawImage(canvas, x, 0);
      }
    },
    contact(ctx, camera, width) {
      const left = this.lampX(camera) - 18;
      if (left < -60 || left > width) return;
      ctx.fillStyle = PAL[16];
      ctx.fillRect(left - 3, 7, 55, 2);
      ctx.fillRect(left - 7, 9, 24, 1);
      ctx.fillRect(left + 21, 9, 14, 1);
      ctx.fillStyle = PAL[0];
      ctx.fillRect(left - 2, 5, 56, 2);
      ctx.fillRect(left + 2, 7, 46, 1);
    },
  };
}
