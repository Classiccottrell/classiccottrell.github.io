import { expect, test } from '@playwright/test';
import { swipe, work } from './helpers.js';

const study = work.find(p => p.slug === 'linefield');
const path = '/work/linefield/';
const drawings = study.live.studies.flatMap(group => group.pieces);
const editor = slug => 'https://classiccottrell.github.io/linefield/pieces/' + slug + '/';
const layout = slug => 'https://classiccottrell.github.io/linefield/layout/?piece=' + slug;

async function openStudy(page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(path + '#scenery');
  const band = page.locator('#scenery');
  await band.scrollIntoViewIfNeeded();
  await expect(band.frameLocator('iframe').locator('canvas')).toBeVisible();
  return band;
}

// Wait for a paused export's one requested draw. Compare the actual artwork,
// so a link or readout changing while the canvas stays stuck cannot pass.
async function pixels(band) {
  return band.frameLocator('iframe').locator('canvas').evaluate(async canvas => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    // Compare every pixel without encoding and sending a full PNG on each poll.
    const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    return new Uint8Array(await crypto.subtle.digest('SHA-256', data)).join(',');
  });
}

test('Scenery turns the drawing at rest and carries each angle into its editor', async ({ page }) => {
  const band = await openStudy(page);
  const slider = band.getByRole('slider', { name: 'Spin' });
  const link = band.getByRole('link', { name: /Open in editor/ });
  const first = await pixels(band);
  expect((await pixels(band)) === first).toBe(true);
  const rect = await band.locator('.scene-art').boundingBox();
  const x = rect.x + rect.width * 0.3, y = rect.y + rect.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + rect.width / 4, y, { steps: 6 });
  await page.mouse.up();
  await expect(slider).toHaveValue('90');
  await expect(link).toHaveAttribute('href', editor('folded-distance') + '#spin=90,0');
  await expect(band.getByRole('link', { name: 'Try a layout' })).toHaveAttribute('href', layout('folded-distance') + '#spin=90,0');
  expect((await pixels(band)) === first).toBe(false);

  for (const { slug, title } of study.live.studies[0].pieces.slice(1)) {
    const button = band.getByRole('button', { name: title });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(band.locator('iframe')).toHaveCount(1);
    await expect(band.locator('iframe')).toHaveAttribute('src', new RegExp(slug + '\\.html\\?v=[a-f0-9]+$'));
    await expect(slider).toHaveValue('0');
    const start = await pixels(band);
    await slider.press('ArrowLeft');
    await expect(link).toHaveAttribute('href', editor(slug) + '#spin=-1,0');
    expect((await pixels(band)) === start).toBe(false);
  }
  await band.getByRole('button', { name: 'Folded Distance' }).click();
  await expect(slider).toHaveValue('90');
  await band.getByRole('button', { name: 'Front' }).click();
  await expect(slider).toHaveValue('0');
  expect((await pixels(band)) === first).toBe(true);
});

test('the three studies retain their drawing and angle with one live export', async ({ page }) => {
  const band = await openStudy(page);
  const slider = band.getByRole('slider', { name: 'Spin' });
  const live = band.locator('iframe');
  for (const [index, group] of study.live.studies.entries()) {
    const switcher = band.getByRole('button', { name: group.title, exact: true });
    await switcher.click();
    await expect(switcher).toHaveAttribute('aria-pressed', 'true');
    await expect(band.locator('.scene-choices:visible')).toHaveCount(1);
    for (const { slug, title } of group.pieces) {
      await band.getByRole('button', { name: title, exact: true }).click();
      await expect(live).toHaveCount(1);
      await expect(live).toHaveAttribute('src', new RegExp('/' + slug + '\\.html\\?v=[a-f0-9]{10}$'));
      const before = await pixels(band);
      await slider.press('PageUp');
      expect(Number(await slider.inputValue())).toBeGreaterThan(0);
      expect((await pixels(band)) === before).toBe(false);
      const angle = '#spin=' + await slider.inputValue() + ',0';
      await expect(band.getByRole('link', { name: 'Open in editor' })).toHaveAttribute('href', editor(slug) + angle);
      await expect(band.getByRole('link', { name: 'Try a layout' })).toHaveAttribute('href', layout(slug) + angle);
      if (index || slug !== 'folded-distance') expect(new URL(page.url()).searchParams.get('drawing')).toBe(slug);
    }
  }
  await band.getByRole('button', { name: 'Grain', exact: true }).click();
  await expect(band.getByRole('button', { name: 'Bias Cut' })).toHaveAttribute('aria-pressed', 'true');
  expect(Number(await slider.inputValue())).toBeGreaterThan(0);
  await page.reload();
  await expect(live).toHaveAttribute('src', /grain-mask\.html\?v=/);
  await expect(band.getByRole('button', { name: 'Grain', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(slider).toHaveValue('0');
});

test('a direct link loads only the requested drawing and handles an unknown slug', async ({ page }) => {
  const loaded = [];
  page.on('request', request => {
    if (request.url().includes('/assets/linefield/') && request.resourceType() === 'document') {
      loaded.push(new URL(request.url()).pathname);
    }
  });
  for (const [query, expected] of [['thunderhead', 'thunderhead'], ['unknown', 'folded-distance']]) {
    await page.goto(path + '?drawing=' + query + '#scenery');
    const band = page.locator('#scenery');
    await band.scrollIntoViewIfNeeded();
    await expect(band.frameLocator('iframe').locator('canvas')).toBeVisible();
    expect(loaded.splice(0)).toEqual(['/assets/linefield/' + expected + '.html']);
  }
});

test('reduced motion starts still, explicit playback runs only in view, pause survives scrolling', async ({ page }) => {
  const band = await openStudy(page);
  const opening = await pixels(band);
  await band.getByRole('button', { name: 'Play' }).click();
  await expect.poll(async () => (await pixels(band)) !== opening).toBe(true);
  await page.locator('.pn-nav').scrollIntoViewIfNeeded();
  await expect(band).not.toBeInViewport();
  const hidden = await pixels(band);
  expect((await pixels(band)) === hidden).toBe(true);
  await band.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await pixels(band)) !== hidden).toBe(true);
  await band.getByRole('button', { name: 'Pause' }).click();
  const paused = await pixels(band);
  await page.locator('.pn-nav').scrollIntoViewIfNeeded();
  await band.scrollIntoViewIfNeeded();
  expect((await pixels(band)) === paused).toBe(true);
});

test('only an automatic pause lifts with the system motion preference', async ({ page }) => {
  const band = await openStudy(page);
  const initial = await pixels(band);
  const play = band.locator('[data-play]');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(play).toHaveText('Pause');
  await expect.poll(async () => (await pixels(band)) !== initial).toBe(true);

  await play.click();
  const still = await pixels(band);
  for (const reducedMotion of ['reduce', 'no-preference']) {
    await page.emulateMedia({ reducedMotion });
    await page.waitForFunction(reduce =>
      document.querySelector('#scenery iframe').contentWindow
        .matchMedia('(prefers-reduced-motion: reduce)').matches === reduce, reducedMotion === 'reduce');
    await expect(play).toHaveText('Play');
    expect((await pixels(band)) === still).toBe(true);
  }
  await play.click();
  await expect.poll(async () => (await pixels(band)) !== still).toBe(true);
});

test('touch turns the artwork sideways and leaves vertical drags to the page', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const band = await openStudy(page);
  const slider = band.getByRole('slider');
  const artwork = band.locator('.scene-art');
  await swipe(artwork, 110, 0);
  const turned = await slider.inputValue();
  expect(Number(turned)).toBeGreaterThan(70);
  // Release without stopping first. The very next tap should reach Front.
  await band.locator('[data-front]').tap();
  await expect(slider).toHaveValue('0');
  await swipe(artwork, 110, 0);
  await swipe(artwork, -72, 0, true);
  await expect(slider).toHaveValue(turned);
  const before = await page.evaluate(() => scrollY);
  await swipe(artwork, 4, -100);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
  await expect(slider).toHaveValue(turned);
  await page.close();
});

test('without JavaScript all nine editor links and annotated gallery remain available', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
  await page.goto(path);
  for (const { slug, title } of drawings) {
    const link = page.getByRole('link', { name: title });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', editor(slug));
  }
  await expect(page.locator('#scenery .scene-controls')).toBeHidden();
  await expect(page.locator('.plate img')).toBeVisible();
  await expect(page.locator('.cs-tb')).toContainText(study.numbers.join(' · '));
  await page.close();
});

test('the captioned example opens the wide, square and phone views of one layout', async ({ page }) => {
  await page.goto(path);
  const target = await page.getByRole('link', { name: 'Edit Cut to shape' }).getAttribute('href');
  const url = new URL(target);
  expect(url.origin + url.pathname).toBe('https://classiccottrell.github.io/linefield/layout/');
  expect(url.searchParams.get('piece')).toBe('grain-mask');
  expect(url.searchParams.get('preset')).toBe('neon');
  expect(url.searchParams.has('headline')).toBe(false);
  const setup = new URLSearchParams(url.hash.slice(1));
  expect(setup.get('headline')).toBe('Cut to\nshape');
  expect(setup.get('include')).toBe('1');
  expect(setup.get('frames')).toBe('1');
  const sizes = [setup, new URLSearchParams(setup.get('squareFrame')), new URLSearchParams(setup.get('phoneFrame'))];
  expect(sizes.map(view => view.get('spot'))).toEqual(['6', '8', '8']);
  expect(sizes.map(view => view.get('spin'))).toEqual(['-9,0', '9,-5', '13,-8']);
  expect(sizes.map(view => view.get('position'))).toEqual(['20,-10', '-12,-14', '1,-15']);
  expect(sizes.map(view => view.get('angle'))).toEqual(['341', '336', '334']);
  expect(sizes.map(view => view.get('scale'))).toEqual(['145', '110', '140']);
  const plate = page.locator('img[src*="linefield-layout.webp"]');
  await plate.scrollIntoViewIfNeeded();
  await expect(plate).toBeVisible();
  await expect.poll(() => plate.evaluate(img => [img.naturalWidth, img.naturalHeight])).toEqual([1360, 654]);
});

test('a missing preview falls back to the editor links', async ({ page }) => {
  await page.route('**/assets/linefield/veil-current.html*', route => route.fulfill({ status: 404, body: 'Missing' }));
  const band = await openStudy(page);
  await band.getByRole('button', { name: 'Veil Current' }).click();
  await expect(band.locator('.scene-links a')).toHaveCount(drawings.length);
  await expect(band.getByRole('link', { name: 'Veil Current' })).toHaveAttribute('href', editor('veil-current'));
  await expect(band.locator('iframe')).toHaveCount(0);
  await expect(band.locator('.scene-controls')).toBeHidden();
});
