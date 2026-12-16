const directory = 'art/direction-options/coastal-animation/assets';
const studyFiles = ['hero-study', 'zed-study'];
const shotFiles = ['zed_intro_00.png', 'zed_intro_01.png', 'zed_intro_02.png', 'zed_intro_03.png'];

export const FERRY_STUDY_FILES = ['study.json', ...studyFiles.flatMap(name => [`${name}.json`, `${name}.png`]), ...shotFiles]
  .map(file => `${directory}/${file}`);

const asset = file => new URL(`../../${directory}/${file}`, import.meta.url);

async function read(file) {
  const response = await fetch(asset(file));
  if (!response.ok) throw new Error(`Last Ferry art ${file}: HTTP ${response.status}`);
  return response.json();
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Last Ferry image failed to load: ${file}`));
    image.src = asset(file).href;
  });
}

export async function loadFerryAtlas(name) {
  const atlas = await read(`${name}-study.json`);
  return { atlas, image: await loadImage(atlas.image) };
}

export async function loadFerryEntrance() {
  const { intro, reveal } = await read('study.json');
  const shots = await Promise.all(intro.map(({ image }) => loadImage(image)));
  return { shots, reveal };
}

// The standalone study is a two-second animatic. In play, leave time to read the reveal.
export const FERRY_CUTS = [0, 96, 168, 192, 360]; // 60 Hz, including the return to combat

export function ferryEntranceFrame(tick, reducedMotion) {
  if (tick >= FERRY_CUTS.at(-1)) return -1;
  return reducedMotion ? FERRY_CUTS.length - 2 : FERRY_CUTS.findLastIndex(start => start <= tick);
}

export function timedStudyFrame(frames, tick) {
  for (const frame of frames) {
    if (tick < frame.simFrames) return frame;
    tick -= frame.simFrames;
  }
  return frames.at(-1);
}
