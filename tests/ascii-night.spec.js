import { expect, test } from '@playwright/test';

const project = '/work/ascii-night/';
const game = '/play/ascii-night/';

test('ASCII Night loads only after Play, then starts from the sunset', async ({ page }) => {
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
  await expect(page.locator('#title')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Menu/ })).toBeVisible({ timeout: 20000 });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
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
