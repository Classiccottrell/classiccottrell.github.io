// Pure: integer wrapped scroll offset in [0, layerW) for a layer.
export function layerOffset(camX, factor, layerW, ambient = 0) {
  const o = Math.floor(camX * factor + ambient) % layerW;
  return o < 0 ? o + layerW : o;
}

// Pure: x draw positions covering [0, viewW) for a layer of width layerW at offset.
export function tilePositions(offset, layerW, viewW = 320) {
  const xs = [];
  for (let x = 0 - offset || 0; x < viewW; x += layerW) xs.push(x);
  return xs;
}

// A plate and its connecting reach occupy one equal section of the painted panorama.
export function panoramaOffset(camX, viewW, width, { centres, period }, focus) {
  const eye = (camX + viewW / 2) / 2;
  const lap = Math.floor((eye - centres[0]) / period);
  const position = eye - lap * period;
  const next = centres.findIndex(at => at > position);
  const i = next < 0 ? centres.length - 1 : next - 1;
  const end = next < 0 ? centres[0] + period : centres[next];
  const reach = i + (position - centres[i]) / (end - centres[i]);
  return layerOffset(reach, width / centres.length, width, focus - viewW / 2);
}

// A single distant sun crosses the sky and sets behind the shore. Its centre
// follows the camera's position on the lap continuously across the level boundary.
export function coastalSunPosition(camX, viewW, {centres, period}) {
  const eye = (camX + viewW / 2) / 2;
  const phase = ((eye - centres[0]) % period + period) % period / period * 2 * Math.PI;
  return {
    x: Math.round(viewW / 2 + 84 - 30 * Math.sin(phase)),
    y: Math.round(87 - 49 * Math.cos(phase - .22)),
  };
}

// layers: [{ source: drawable, factor, ambient?: px/sec, y?: number, density?: sheet px per world unit (default 1) }]
export function drawParallax(ctx, layers, camX, time = 0, viewW = 320) {
  for (const l of layers) {
    if (l.sun) {
      const {x, y} = coastalSunPosition(camX, viewW, l.sun);
      if (y < 92) ctx.drawImage(l.source, x - (l.source.width >> 1), y - (l.source.height >> 1));
      continue;
    }
    if (l.fit) {ctx.drawImage(l.source,0,l.y||0,viewW,l.source.height);continue;}
    const d = l.density || 1, w = l.source.width / d; // world-unit width, so scroll/tiling ignore pixel density
    const off = l.panorama ? panoramaOffset(camX, viewW, w, l.panorama, l.offset || 0)
      : layerOffset(camX, l.factor, w, (l.offset || 0) + (l.ambient || 0) * time);
    for (const x of tilePositions(off, w, viewW)) {
      if (d === 1) ctx.drawImage(l.source, x, l.y || 0); else ctx.drawImage(l.source, x, l.y || 0, w, l.source.height / d);
    }
  }
}
