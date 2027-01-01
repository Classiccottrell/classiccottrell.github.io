// Import a production build from a local checkout of Classiccottrell/ascii.
// The site only needs the browser runtime and its third-party notices.
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.argv[2]) throw new Error('Usage: npm run vendor:night -- ../ascii');
const game = path.resolve(process.argv[2]);
const dist = path.join(game, 'dist');
const out = fileURLToPath(new URL('../play/ascii-night/', import.meta.url));
const html = readFileSync(path.join(dist, 'index.html'), 'utf8');
const assets = readdirSync(path.join(dist, 'assets'));

// Only publish the three approved audio-only exports. A glob of arbitrary
// local MP3s could expose unrelated recordings or embedded artwork.
const expected = new Map([
  ['woods', '476edc19e107fe3e8f95aa0a864353131771cc7f37c341d105bcb78d6de7d726'],
  ['lake', 'e334b0025e9b9777d48aa7d4eefee54dc836ab5be4454a243de05d077487cc8d'],
  ['orbit', '28c233e14a6d263f6add37a8a4a518598ee59023cac0918e2734ad99f060bd3f'],
]);
const entry = assets.find(name => /^index-[\w-]+\.js$/.test(name));
const style = assets.find(name => /^index-[\w-]+\.css$/.test(name));
if (!html.includes('<title>ASCII Night</title>') || !html.includes('id="view"') ||
    !entry || !style || !html.includes(`"./assets/${entry}"`) || !html.includes(`"./assets/${style}"`)) {
  throw new Error('Unexpected ASCII Night export. Review the build before publishing.');
}
const bundle = readFileSync(path.join(dist, 'assets', entry), 'utf8');
for (const name of assets) {
  if (name === entry || name === style) continue;
  const cue = /^([a-z]+)-[\w-]+\.mp3$/.exec(name)?.[1];
  if (!expected.has(cue) || !bundle.includes(name)) throw new Error(`Unexpected game asset: ${name}`);
  const digest = createHash('sha256').update(readFileSync(path.join(dist, 'assets', name))).digest('hex');
  if (digest !== expected.get(cue)) throw new Error(`Review the new ${cue} recording before publishing.`);
  expected.delete(cue);
}
if (expected.size) throw new Error(`Missing music: ${[...expected.keys()].join(', ')}`);

mkdirSync(path.join(out, 'assets'), { recursive: true });
for (const name of assets) copyFileSync(path.join(dist, 'assets', name), path.join(out, 'assets', name));
copyFileSync(path.join(game, 'src/render/DejaVu-LICENSE.txt'), path.join(out, 'DejaVu-LICENSE.txt'));
copyFileSync(path.join(game, 'node_modules/three/LICENSE'), path.join(out, 'three-LICENSE.txt'));
// Match the site's navigation opt-in, with an immediate cut into the game.
const page = html.replace('</head>', `  <style>
      @view-transition { navigation: auto }
      ::view-transition-old(root) { display: none }
      ::view-transition-new(root), ::view-transition-group(*) { animation: none }
    </style>
  </head>`);
writeFileSync(path.join(out, 'index.html'), page.replace('<body>', `<body>
    <noscript><p style="margin:2rem;color:white;font:1rem/1.5 monospace">ASCII Night needs JavaScript and WebGL 2.
      <a style="color:#ffad53" href="/work/ascii-night/">Read about the game</a></p></noscript>`));
