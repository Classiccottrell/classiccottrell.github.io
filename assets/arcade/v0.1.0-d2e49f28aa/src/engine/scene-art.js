import { createTitleShine } from '../title/shine.js';
import { STAGE } from '../combat/data.js';

const extras = ['src/boot/title-v2.png','src/boot/title-v2-compact.png','src/boot/title-v2-wide.png','art/pickups/terry-emblem.png','src/boot/developer-2c.png'];
const imageCache = new Map();
function image(path) {
  if (imageCache.has(path)) return imageCache.get(path);
  const pending = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Scene art unavailable: ${path}`));
    img.src = new URL(`../../${path}`, import.meta.url).href;
  });
  imageCache.set(path, pending);
  pending.catch(() => imageCache.delete(path));
  return pending;
}
export async function loadSceneArt(stage = STAGE) {
  const paths = [...new Set([...stage.environments.flatMap(env => [...env.layers.map(layer => layer.source), env.ground, env.portraitFloor].filter(Boolean)), ...stage.transition.seamTiles.map(tile => tile.source)].filter(path => !path.startsWith('generated:'))), ...extras];
  if (stage.id === 'coastal-loop') paths.push('art/levels/coastal/shore-gull_fly_00.png');
  const loaded = await Promise.all(paths.map(image));
  const images = new Map(paths.map((path, i) => [path, loaded[i]]));
  const panorama = { centres: stage.waves.map(wave => wave.at), period: stage.worldWidth };
  const environments = stage.environments.map(env => ({
    id: env.id,
    layers: env.layers.filter(layer => images.has(layer.source)).map(layer => ({
      source: images.get(layer.source), factor: layer.scrollFactor, ambient: layer.ambientDrift,
      fit: layer.tiling === 'stretch', sun: layer.tiling === 'sun' ? panorama : null, panorama: layer.tiling === 'panorama' ? panorama : null, y: layer.y || 0, density: layer.density || 1, offset: layer.offset || 0,
    })),
  }));
  const titles = extras.slice(0, 3).map(path => images.get(path));
  return {
    environments,
    pierArt: stage.environments.map(env => ({ ground: images.get(env.ground), portrait: images.get(env.portraitFloor) })),
    seamImages: images,
    layers: environments[0].layers,
    sticker: images.get(extras[3]),
    title: { developer: images.get(extras[4]), full: titles[0], compact: titles[1], wide: titles[2], shine: new Map(titles.map(img => [img, createTitleShine(img)])) },
  };
}
