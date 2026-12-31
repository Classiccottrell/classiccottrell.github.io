// Import a production build from a local checkout of Classiccottrell/ascii.
// The site only needs the browser runtime and its third-party notices.
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.argv[2]) throw new Error('Usage: npm run vendor:night -- ../ascii');
const game = path.resolve(process.argv[2]);
const dist = path.join(game, 'dist');
const out = fileURLToPath(new URL('../play/ascii-night/', import.meta.url));
const html = readFileSync(path.join(dist, 'index.html'), 'utf8');
const assets = readdirSync(path.join(dist, 'assets'));

// Reject music, development files and other unreviewed additions to the export.
if (!html.includes('<title>ASCII Night</title>') || !html.includes('id="view"') ||
    !assets.some(name => name.endsWith('.js')) || !assets.some(name => name.endsWith('.css')) ||
    assets.some(name => !/^index-[\w-]+\.(js|css)$/.test(name) || !html.includes(`"./assets/${name}"`))) {
  throw new Error('Unexpected ASCII Night export. Review the build before publishing.');
}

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
