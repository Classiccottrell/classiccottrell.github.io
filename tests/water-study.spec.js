import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { swipe } from './helpers.js';

const src = new URL('../data/water-study.json', import.meta.url);
const original = JSON.parse(readFileSync(src));
const band = page => page.getByRole('region', { name: 'From drop to pool.' });
const edit = page => band(page).getByRole('link', { name: 'Edit this frame' });
const slider = page => band(page).getByRole('slider', { name: 'Melt' });
const shadow = page => band(page).getByRole('checkbox', { name: 'Floor shadow' });
async function checkScene(page, n, enabled) {
  const { hash, origin, pathname } = new URL(await edit(page).getAttribute('href'));
  expect(origin + pathname).toBe('https://classiccottrell.github.io/forma/editor');
  expect(hash).toMatch(/^#scene=[a-zA-Z0-9_-]+$/);
  const scene = JSON.parse(Buffer.from(hash.slice(7), 'base64url'));
  const expected = structuredClone(original);
  expected.c.matter.disperse = n / 100;
  expected.v.shadow.enabled = enabled;
  expect(scene).toEqual(expected);
}

test('the water study keeps the shot, surface and floor when opening Forma', async ({ page }) => {
  await page.goto('/work/forma/#water');
  const frame = band(page).locator('.water-view');
  const melt = slider(page);
  await expect(melt).toHaveValue('60');
  await checkScene(page, 60, true);
  const opening = await edit(page).getAttribute('href');
  for (const enabled of [true, false]) {
    await shadow(page).setChecked(enabled);
    for (let i = 0; i <= 100; i += 5) {
      await melt.fill(String(i));
      await expect(melt).toHaveAttribute('aria-valuetext', i + '% melted');
      await checkScene(page, i, enabled);
      const index = i / 5 + (enabled ? 0 : 21);
      // Measure the actual crop in source pixels. A whole-cell check can
      // pass even if the edge of an adjacent photograph is visible.
      const crop = await frame.locator('img').evaluate(img => {
        const view = img.parentNode.getBoundingClientRect();
        const size = img.getBoundingClientRect();
        const sx = img.naturalWidth / size.width;
        const sy = img.naturalHeight / size.height;
        return [(view.x - size.x) * sx, (view.y - size.y) * sy,
          view.width * sx, view.height * sy].map(Math.round);
      });
      expect(crop).toEqual([8 + index % 6 * 656, 8 + Math.floor(index / 6) * 416, 640, 400]);
    }
  }
  await shadow(page).check();
  await melt.press('Home');
  await checkScene(page, 0, true);
  await melt.press('ArrowRight');
  await checkScene(page, 5, true);
  await melt.fill('60');
  await expect(edit(page)).toHaveAttribute('href', opening);
});

test('dragging the still changes the photograph, shadow and edit link on a narrow page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 662 });
  await page.goto('/work/forma/#water');
  await expect(slider(page)).toBeVisible();
  const frame = band(page).locator('.water-view');
  const photo = async () => createHash('sha256').update(await frame.screenshot()).digest('hex');
  const initial = await photo();
  const box = await frame.boundingBox();
  const x = box.x + box.width * 0.7, y = box.y + box.height * 0.5;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - box.width * 0.25, y, { steps: 8 });
  await page.mouse.up();
  await checkScene(page, 20, true);
  const drop = await photo();
  expect(drop).not.toBe(initial);
  await shadow(page).uncheck();
  await checkScene(page, 20, false);
  expect(await photo()).not.toBe(drop);
  await slider(page).fill('60');
  await shadow(page).check();
  expect(await photo()).toBe(initial);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('a horizontal swipe changes the water while a diagonal scroll leaves the frame alone', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto('/work/forma/#water');
    const scene = band(page);
    await scene.scrollIntoViewIfNeeded();
    await expect(slider(page)).toBeVisible();
    const artwork = scene.locator('.water-view');
    const y = () => page.evaluate(() => scrollY);
    const start = await y();
    await swipe(artwork, -90, 1);
    await expect(slider(page)).toHaveValue('20');
    await checkScene(page, 20, true);
    expect(await y()).toBe(start);
    await shadow(page).tap();
    await checkScene(page, 20, false);
    await shadow(page).tap();
    await swipe(artwork, 82, 0, true);
    await expect(slider(page)).toHaveValue('20');
    await checkScene(page, 20, true);
    await swipe(artwork, 25, -120);
    await expect.poll(y).toBeGreaterThan(start);
    await expect(slider(page)).toHaveValue('20');
    await checkScene(page, 20, true);
  } finally {
    await page.close();
  }
});

for (const mode of ['no JavaScript', 'a missing sheet']) {
  test('Water Study has a complete still and working editor link with ' + mode, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, javaScriptEnabled: mode !== 'no JavaScript' });
    try {
      await page.route('**/water-frames.webp*', route => route.abort());
      await page.goto('/work/forma/#water', { waitUntil: 'networkidle' });
      await expect(band(page).getByRole('img')).toHaveJSProperty('naturalWidth', 640);
      await expect(slider(page)).toHaveCount(0);
      await expect(edit(page)).toBeVisible();
      await checkScene(page, 60, true);
    } finally {
      await page.close();
    }
  });
}
