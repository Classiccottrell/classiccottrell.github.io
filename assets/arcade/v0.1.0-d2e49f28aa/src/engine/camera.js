// Player may move inside a centred dead zone without moving the camera.
function followTarget({ camX, playerX, viewW = 320, worldW, deadZone = 48 }) {
  const left = camX + (viewW - deadZone) / 2;
  const right = left + deadZone;
  let x = camX;
  if (playerX < left) x -= left - playerX;
  else if (playerX > right) x += playerX - right;
  const max = Math.max(0, worldW - viewW);
  return Math.min(Math.max(x, 0), max);
}

// Wave triggers and arena locks use the integer simulation camera.
export function followCamera(options) {
  return Math.round(followTarget(options));
}

// Keep the fractional edge of the dead zone for display only. Holding that
// edge on release prevents the deck jumping back a pixel under a planted boot.
export function followResidual(options, nextCam, previous = 0) {
  const exact = followTarget({ ...options, camX:options.camX + previous });
  const offset = exact - nextCam;
  return Math.abs(offset) <= .5 ? offset : 0; // Never bypass an eased arena release.
}

export function coastalCamera({ from, to, playerFrom, playerTo, alpha, shift = 0, limit, opening = false }) {
  // When following, interpolate the same coordinate as the hero. Rounding
  // two independent lerps on a half-pixel tie can move the hero one pixel.
  const edge = playerFrom - from;
  const player = playerFrom + (playerTo - playerFrom) * alpha;
  const x = edge === playerTo - to ? player - edge : from + (to - from) * alpha;
  const camera = Math.max(0, Math.min(limit, Math.round((x + shift) * 2) / 2));
  // On the opening boards the art extends behind the gate. Reveal up to
  // eight more world units as the hero backs up to the physical stop.
  if (!opening || from !== 0 || to !== 0) return camera;
  const centre = player + 8;
  return camera - Math.max(0, Math.min(8, Math.round((40 - centre) * .5) / 2));
}
