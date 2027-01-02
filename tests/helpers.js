import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

export const work = JSON.parse(read('data/work.json'));
export const takes = JSON.parse(read('data/takes.json')).filter((t) => !t.retired);
export const AXE = read('node_modules/axe-core/axe.min.js');

export const GUIDE = '/work/terry-home-lab/guide/';

export const PAGES = [
  '/', '/work/', ...work.map((p) => `/work/${p.slug}/`), GUIDE,
  '/takes/', ...takes.map((t) => `/takes/${t.slug}/`),
  '/work-with-me/', '/work-with-me/thanks/', '/writing/', '/drawings/', '/about/', '/about-this-site/', '/404.html',
];

export const CARDS = ['home', 'work', ...work.map((p) => `work-${p.slug}`), 'guide-terry-home-lab', 'takes', ...takes.map((t) => `take-${t.slug}`), 'work-with-me', 'writing', 'drawings', 'about', 'about-this-site'];

export async function axeViolations(page) {
  await page.addScriptTag({ content: AXE });
  return page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      resultTypes: ['violations'],
    });
    return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
  });
}

export async function swipe(target, dx, dy, cancel = false) {
  const page = target.page();
  const rect = await target.boundingBox();
  const x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / 6, y: y + dy * i / 6 }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: cancel ? 'touchCancel' : 'touchEnd', touchPoints: [] });
  } finally {
    await cdp.detach();
  }
}
