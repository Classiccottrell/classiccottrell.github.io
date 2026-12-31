#!/usr/bin/env node
// Rebuild the scrubber from Forma's own renderer. The website only ships the
// WebPs. Pass a local Forma browser bundle, built from the matching revision.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const bundle = process.argv[2];
if (!bundle) throw new Error('Pass the path to dist/forma.browser.v0.1.0.js');
const scene = JSON.parse(readFileSync(new URL('../data/water-study.json', import.meta.url)));
assert.equal(scene.c.matter.motion, 'manual');
assert.equal(scene.c.matter.disperse, 0.6);
assert(scene.v.shadow.enabled);

const width = 640, height = 400, columns = 6, pad = 8;
const cellW = width + 2 * pad, cellH = height + 2 * pad;
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PW_CHROMIUM || undefined,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const tiles = [];
let still;
try {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  await page.context().setOffline(true);
  const renderer = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    return info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  });
  assert.match(renderer, /SwiftShader/i);
  await page.setContent('<style>body{margin:0}main{height:100vh}</style><main></main>');
  await page.addScriptTag({ path: resolve(bundle) });
  await page.evaluate(async ({ c, v }) => {
    window.player = Forma.embed(document.querySelector('main'), c, { view: v, current: false, lazy: false });
    await player.ready;
    player.pause();
  }, scene);

  // Read each pose from the final composite with a stationary clock. The first
  // 21 frames include the shadow. The next 21 use the same poses without it.
  for (const enabled of [true, false]) {
    for (let index = 0; index <= 20; index++) {
      const url = await page.evaluate(({ c, v, enabled, index }) => {
        const rt = player.runtime;
        c.matter.disperse = index / 20;
        rt.applyComposition(c);
        rt.setContactShadow({ ...v.shadow, enabled });
        rt.update(0, 0);
        rt.composer.render(0);
        const gl = rt.renderer.getContext();
        if (gl.getError() !== gl.NO_ERROR) throw new Error('WebGL draw failed');
        return rt.renderer.domElement.toDataURL();
      }, { ...scene, enabled, index });
      const input = Buffer.from(url.split(',')[1], 'base64');
      const col = tiles.length % columns, row = Math.floor(tiles.length / columns);
      if (enabled && index === 12) still = input;
      // Repeat the outer pixels. At fractional display sizes the browser
      // interpolates over the boundary of the frame.
      const tile = await sharp(input).extend({
        left: pad, top: pad, right: pad, bottom: pad, extendWith: 'copy',
      }).png().toBuffer();
      tiles.push({ input: tile, left: col * cellW, top: row * cellH });
    }
  }
  await page.evaluate(() => player.dispose());
} finally {
  await browser.close();
}

const save = async (name, photo) => {
  const out = resolve('assets/img/work', name + '.webp');
  const { size } = await photo.webp({ quality: 88, effort: 6 }).toFile(out);
  console.log(name, size, 'bytes');
};
await save('water-study', sharp(still));
await save('water-frames', sharp({
  create: { width: cellW * columns, height: cellH * 7, channels: 3, background: '#202630' },
}).composite(tiles));
