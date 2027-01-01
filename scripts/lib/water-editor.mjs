// Check the two built sites together. Only the downloaded PNG can tell us
// whether the editor actually used the camera and light in its share link.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = fileURLToPath(new URL('../../', import.meta.url));
const site = 'https://classiccottrell.ca';
const app = 'https://classiccottrell.github.io';

async function openLocal(browser, origin, root, base = '/') {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 810 }, reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  page.setDefaultTimeout(60000);
  await page.context().setOffline(true);
  // Keep both sites local, including when the editor uses the Pages base.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || !url.pathname.startsWith(base)) return route.abort();
    const path = decodeURIComponent(url.pathname.slice(base.length));
    const request = path.endsWith('/') ? path + 'index.html' : path;
    const file = resolve(root, request === 'editor' ? 'index.html' : request);
    if (!file.startsWith(resolve(root) + sep) || !existsSync(file) || !statSync(file).isFile()) {
      return route.abort();
    }
    return route.fulfill({ path: file });
  });
  return page;
}

export async function editorFrames(browser, dist, scene, width, height) {
  const index = readFileSync(resolve(dist, 'index.html'), 'utf8');
  // Forma builds for / locally and /forma/ on GitHub Pages.
  const base = index.includes('src="/forma/assets/') ? '/forma/' : '/';
  const page = await openLocal(browser, site, siteRoot);
  await page.goto(site + '/work/forma/#water');
  const study = page.locator('.water-study');
  const slider = study.getByRole('slider', { name: 'Melt' });
  const shadow = study.getByRole('checkbox', { name: 'Floor shadow' });
  const edit = study.getByRole('link', { name: 'Edit this frame' });
  await slider.waitFor();

  return async (enabled, step) => {
    const percent = step * 5;
    const label = percent + '% with shadow ' + (enabled ? 'on' : 'off');
    await shadow.setChecked(enabled);
    await slider.fill(String(percent));
    const link = new URL(await edit.getAttribute('href'));
    assert.equal(link.origin + link.pathname + link.search, app + '/forma/editor', label);
    assert.match(link.hash, /^#scene=[a-zA-Z0-9_-]+$/, label);
    const expected = structuredClone(scene);
    expected.c.matter.disperse = percent / 100;
    expected.v.shadow.enabled = enabled;
    assert.deepEqual(JSON.parse(Buffer.from(link.hash.slice(7), 'base64url')), expected, label);

    // Give every link its own history and local storage, like a first visit.
    const editor = await openLocal(browser, app, dist, base);
    try {
      await editor.addInitScript(() => localStorage.setItem('forma:onboarding-dismissed', '1'));
      await editor.goto(app + base + 'editor' + link.hash);
      await editor.locator('.viewport-host canvas').waitFor();
      const melt = editor.getByRole('slider', { name: 'Melt position' });
      assert.equal(Number(await melt.inputValue()), percent / 100, label);
      const expand = async id => {
        const button = editor.getByTestId(id);
        if (await button.getAttribute('aria-expanded') !== 'true') await button.click();
      };
      await expand('panel-toggle');
      await expand('section-header-camera');
      assert.equal(await editor.getByRole('slider', { name: 'Lens' }).inputValue(), '50', label);
      assert.equal(await editor.getByLabel('Floor shadow').isChecked(), enabled, label);
      await expand('section-header-export');
      await editor.getByTestId('export-width').fill(String(width));
      await editor.getByTestId('export-height').fill(String(height));
      await editor.getByRole('radio', { name: '1×' }).click();
      await editor.getByLabel('Transparent background').uncheck();
      const [file] = await Promise.all([
        editor.waitForEvent('download'),
        editor.getByTestId('export-png-btn').click(),
      ]);
      const png = readFileSync(await file.path());
      console.log('Exported', label);
      return png;
    } catch (error) {
      throw new Error('Forma export failed at ' + label, { cause: error });
    } finally {
      await editor.close();
    }
  };
}
