#!/usr/bin/env node
// Rebuild the scrubber from Forma's own renderer. The website only ships the
// WebPs. Use --check-editor with a built editor to compare without writing.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const check = process.argv[2] === '--check-editor';
const source = process.argv[check ? 3 : 2];
if (!source || source.startsWith('--')) {
  throw new Error('Pass dist/forma.browser.v0.1.0.js to regenerate, or --check-editor app/dist to verify.');
}
const scene = JSON.parse(readFileSync(new URL('../data/water-study.json', import.meta.url)));
assert.equal(scene.c.matter.motion, 'manual');
assert.equal(scene.c.matter.disperse, 0.6);
assert(scene.v.shadow.enabled);

const width = 640, height = 400, columns = 6, pad = 8;
const cellW = width + 2 * pad, cellH = height + 2 * pad;

async function playerFrames(page) {
  await page.setContent('<style>body{margin:0}main{height:100vh}</style><main></main>');
  await page.addScriptTag({ path: resolve(source) });
  await page.evaluate(async ({ c, v }) => {
    window.player = Forma.embed(document.querySelector('main'), c, { view: v, current: false, lazy: false });
    await player.ready;
    player.pause();
  }, scene);
  return async (enabled, index) => {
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
    return Buffer.from(url.split(',')[1], 'base64');
  };
}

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
  let frame;
  if (check) {
    const { editorFrames } = await import('./lib/water-editor.mjs');
    frame = await editorFrames(browser, source, scene, width, height);
  } else {
    frame = await playerFrames(page);
  }

  // Read each pose from the final composite with a stationary clock. The first
  // 21 frames include the shadow. The next 21 use the same poses without it.
  for (const enabled of [true, false]) {
    for (let index = 0; index <= 20; index++) {
      const input = await frame(enabled, index);
      const photo = sharp(input);
      const size = await photo.metadata();
      assert.equal(size.width, width);
      assert.equal(size.height, height);
      const col = tiles.length % columns, row = Math.floor(tiles.length / columns);
      if (enabled && index === 12) still = input;
      // Repeat the outer pixels. At fractional display sizes the browser
      // interpolates over the boundary of the frame.
      const tile = await photo.extend({
        left: pad, top: pad, right: pad, bottom: pad, extendWith: 'copy',
      }).png().toBuffer();
      tiles.push({ input: tile, left: col * cellW, top: row * cellH });
    }
  }
  if (!check) await page.evaluate(() => player.dispose());
} finally {
  await browser.close();
}

const save = async (name, photo) => {
  const out = new URL('../assets/img/work/' + name + '.webp', import.meta.url);
  const image = photo.webp({ quality: 88, effort: 6 });
  if (check) {
    const rebuilt = await image.toBuffer();
    assert(rebuilt.equals(readFileSync(out)),
      name + ' differs from the editor exports. Check the builds and the Chromium and Sharp versions.');
    console.log(name, rebuilt.length, 'bytes match the editor exports');
  } else {
    const { size } = await image.toFile(fileURLToPath(out));
    console.log(name, size, 'bytes');
  }
};
await save('water-study', sharp(still));
await save('water-frames', sharp({
  create: { width: cellW * columns, height: cellH * 7, channels: 3, background: '#202630' },
}).composite(tiles));
