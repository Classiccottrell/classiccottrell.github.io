import { expect, test } from '@playwright/test';

const project = '/work/ascii-night/';
const game = '/play/ascii-night/';

test('ASCII Night loads only after Play, then starts from the sunset', async ({ page }) => {
  test.setTimeout(100_000);
  const requests = [];
  const errors = [];
  page.on('request', req => {
    if (new URL(req.url()).pathname.startsWith(game)) requests.push(req.url());
  });
  page.on('pageerror', err => errors.push(err.message));
  await page.goto('/');
  await page.locator('.sel-list a[href="/work/ascii-night/"]').click();
  await expect(page).toHaveURL(project);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ASCII Night');
  expect(requests).toEqual([]);
  await page.getByRole('link', { name: 'Play ASCII Night' }).click();
  await expect(page).toHaveURL(game);
  await page.getByRole('button', { name: 'Begin' }).click();
  const picker = page.getByRole('dialog', { name: 'Character' });
  await expect(picker).toContainText('same empty cabin');
  await picker.getByRole('button', { name: 'Lamplighter' }).click();
  await expect(picker).toContainText('took the wick');
  await picker.getByRole('button', { name: 'Enter the woods' }).click();
  await expect(page.locator('#title')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Menu/ })).toBeVisible({ timeout: 20000 });
  await page.getByRole('button', { name: /Take lantern/ }).click();
  await expect(page.getByRole('button', { name: /Hang up lantern/ })).toBeVisible({ timeout: 15000 });
  const controls = page.getByRole('navigation', { name: 'Game controls' });
  const lantern = controls.getByRole('button', { name: /Lantern/ });
  await expect(lantern).toHaveAttribute('aria-pressed', 'true');
  await lantern.click();
  await expect(lantern).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('f');
  await expect(lantern).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Rotate camera left' }).click();
  await page.getByRole('button', { name: 'Rotate camera right' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Character/ })).toContainText('Lamplighter');
  expect(errors).toEqual([]);
  await page.goBack();
  await expect(page).toHaveURL(project);
});

test('phones can open the brook directly from the case study', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 393, height: 660 }, hasTouch: true });
  try {
    await page.goto('/work/');
    await expect(page.getByRole('link', { name: 'Play ASCII Night' })).toHaveAttribute('href', game);
    await page.locator('.idx-row[href="/work/ascii-night/"]').tap();
    await page.getByRole('link', { name: 'Start at the brook crossing' }).tap();
    await expect(page).toHaveURL(game + '?walk=brook&seed=39');
    await expect(page.getByRole('button', { name: /Menu/ })).toBeVisible({ timeout: 20000 });
    await expect(page.locator('#title')).toHaveCount(0);
    await page.getByRole('button', { name: /Menu/ }).tap();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  } finally {
    await page.close();
  }
});

test('the game explains its requirements and links back with scripting off', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.goto(game);
    await page.getByRole('link', { name: 'Read about the game' }).click();
    await expect(page).toHaveURL(project);
  } finally {
    await page.close();
  }
});

test('the published game carries a chosen outfit and three playable recordings into the walk', async ({ page }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 393, height: 660 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Observe the real media elements without replacing play(), decoding or Web Audio.
  await page.addInitScript(() => {
    const connect = AudioContext.prototype.createMediaElementSource;
    window.tracks = [];
    AudioContext.prototype.createMediaElementSource = function (element) {
      window.tracks.push(element);
      return connect.call(this, element);
    };
  });
  const playing = cue => page.waitForFunction(name => window.tracks.some(track =>
    track.currentSrc.includes('/' + name + '-') && track.currentTime > 0.1 &&
    track.readyState >= 2 && !track.paused && !track.error), cue, { timeout: 15_000 });
  const button = name => page.getByRole('button', { name });
  await page.goto(game);
  await button('Character').click();
  const character = page.getByRole('dialog', { name: 'Character' });
  await expect(character.locator('button[aria-pressed="false"]')).toHaveCount(3);
  await button('Trapper').click();
  await expect(character).toContainText('Bare footprints');
  await button('Homesteader').click();
  await expect(character).toContainText('your father');
  await button('View outfit').click();
  await expect(button('View face')).toBeVisible();
  await button('Choose character').click();
  await button('Music').click();
  await playing('woods');
  const woods = button(/^Woods/);
  await woods.click();
  await playing('lake');
  await woods.click();
  await playing('orbit');
  await woods.click();
  await playing('woods');
  await button('Back').click();
  await button('Begin').click();
  await expect(button(/Menu/)).toBeVisible({ timeout: 20_000 });
  await button(/Menu/).click();
  await expect(button(/^Character/)).toContainText('Homesteader');
  await button(/^Music/).click();
  await expect(button(/^Volume/)).toContainText('Medium');
  await button(/^Volume/).click();
  await expect(button(/^Volume/)).toContainText('Loud');
  await page.reload();
  await button('Character').click();
  await expect(character.getByRole('button', { pressed: true })).toContainText('Homesteader');
  await page.keyboard.press('Escape');
  await button('Music').click();
  await expect(button(/^Volume/)).toContainText('Loud');
  expect(errors).toEqual([]);
});

test('a phone can follow a tap from the tunnel to the map without a compass', async ({ browser, baseURL }) => {
  test.setTimeout(90_000);
  const page = await browser.newPage({
    baseURL, viewport: { width: 393, height: 660 }, hasTouch: true, reducedMotion: 'reduce',
  });
  try {
    await page.goto(game + '?walk=tunnel');
    const menu = page.getByRole('button', { name: /Menu/ });
    await expect(menu).toBeVisible({ timeout: 25000 });
    // Fixed isometric views. Tap the hanging lamp at the fork, then the paper on the table.
    await page.touchscreen.tap(301, 257);
    await expect(page.getByRole('button', { name: 'Rotate camera left' })).toBeHidden({ timeout: 35000 });
    await expect(menu).toBeVisible({ timeout: 15000 });
    await page.touchscreen.tap(206, 312);
    await expect(page.getByRole('heading', { name: 'Field map' })).toBeVisible({ timeout: 18000 });
    await page.getByRole('button', { name: /Close/ }).tap();
    const paper = page.getByRole('img', { name: /Field map of this area/ });
    await expect(paper).toBeVisible();
    await page.getByRole('button', { name: 'Expand field map' }).tap();
    const chart = page.getByRole('dialog', { name: 'Field map' });
    await expect(chart).toContainText('Find the compass');
    await chart.getByRole('button', { name: 'Resume' }).tap();
    await expect(paper).toBeVisible();
  } finally {
    await page.close();
  }
});
