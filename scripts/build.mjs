#!/usr/bin/env node
// Builds the whole site from data/*.json into static HTML, committed to the
// repo so GitHub Pages and Netlify can serve it as-is. No framework, no bundler.
//
//   node scripts/build.mjs          write every page
//   node scripts/build.mjs --check  exit non-zero if anything committed is stale

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { checkContrast, ratio } from './check-contrast.mjs';
import * as P from './lib/pages.mjs';
import { guidePage, arcadeGuidePage } from './lib/guide.mjs';
import { resolveSignature } from './lib/signature.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);

const files = (dir) => readdirSync(path.join(ROOT, dir), { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? files(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const bytes = (list) => list.reduce((s, f) => s + statSync(path.join(ROOT, f)).size, 0);

// ---------------------------------------------------------------- data
const ctx = {
  site: json('data/site.json'),
  water: json('data/water-study.json'),
  work: json('data/work.json').sort((a, b) => a.number - b.number),
  takes: json('data/takes.json'),
  rules: json('data/rules.json'),
  writing: json('data/writing.json'),
  drawings: json('data/drawings.json'),
  hire: json('data/hire.json'),
  guide: json('data/guide.json'),
  arcadeGuide: json('data/arcade-guide.json'),
  year: 2026,
};
ctx.arcade = existsSync(path.join(ROOT, 'data/arcade.json')) ? json('data/arcade.json') : null;
ctx.ratio = ratio;
ctx.site.portrait.signature = resolveSignature(ROOT, ctx.site.portrait.signature);

// Data sanity: every reference has to land somewhere.
const slugs = new Set(ctx.work.map((p) => p.slug));
const fail = (msg) => { console.error(`build: ${msg}`); process.exit(1); };
for (const p of ctx.work) if (p.take && !ctx.takes.some((t) => t.id === p.take)) fail(`${p.slug} cites missing take ${p.take}`);
for (const t of ctx.takes) for (const s of t.sources) if (s.href.startsWith('/work/') && s.href !== '/work/' && !slugs.has(s.href.split('/')[2])) fail(`${t.id} links to missing ${s.href}`);
if (!slugs.has(ctx.guide.slug)) fail(`guide belongs to missing case study ${ctx.guide.slug}`);
for (const r of ctx.rules) if (!slugs.has(r.href.split('/')[2])) fail(`${r.id} links to missing ${r.href}`);

// ---------------------------------------------------------------- generated assets
const outputs = new Map(); // repo path -> string | Buffer

// Vendored files: copied from their sources so they can be updated in one place.
const axeSrc = path.join(ROOT, 'node_modules/axe-core/axe.min.js');
if (existsSync(axeSrc)) outputs.set('assets/vendor/axe.min.js', readFileSync(axeSrc));
// The case study uses unmodified exports with native reduced-motion handling.
// Only the older decorative pieces need a speed override. Freezing speed on
// an interactive piece would leave its explicit Play button ineffective.
const scenes = new Set(ctx.work.flatMap(p => p.live?.studies.flatMap(group => group.pieces.map(s => `${s.slug}.html`)) || []));
const TUNING = { 'grain-field.html': { density: 1.8 } };
for (const name of readdirSync(path.join(ROOT, 'source/linefield')).filter((f) => f.endsWith('.html'))) {
  const raw = read(`source/linefield/${name}`);
  const marker = '<script>window.__LF_BAKED_VALUES__ = ';
  const i = raw.indexOf(marker);
  if (i < 0) fail(`source/linefield/${name} is not a baked linefield export`);
  if (scenes.delete(name)) {
    outputs.set(`assets/linefield/${name}`, raw);
    continue;
  }
  const end = raw.indexOf('</script>', i);
  const shim = `\nObject.assign(window.__LF_BAKED_VALUES__, ${JSON.stringify(TUNING[name] || {})});`
    + "\nif(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){window.__LF_BAKED_VALUES__.speed=0;}";
  outputs.set(`assets/linefield/${name}`, raw.slice(0, end) + shim + raw.slice(end));
}

if (scenes.size) fail(`Missing linefield exports in source/linefield/: ${[...scenes].join(', ')}`);

// Every /assets/ reference in a page carries a ?v= content hash, as
// netlify.toml promises: /assets/* is served immutable for a year, so an image
// or baked piece replaced under the same name would otherwise stay stale in
// every cache that already has it (the linefield plate did, for days).
const assetHashes = new Map();
const assetHash = (rel) => {
  if (!assetHashes.has(rel)) {
    const out = outputs.get(rel);
    const buf = out !== undefined ? (Buffer.isBuffer(out) ? out : Buffer.from(out))
      : existsSync(path.join(ROOT, rel)) ? readFileSync(path.join(ROOT, rel)) : null;
    assetHashes.set(rel, buf ? hash(buf) : null);
  }
  return assetHashes.get(rel);
};

// site.css is stamped in place the same way: its url(/assets/...) references
// carry the same ?v= as the pages' preload links, so each font downloads once,
// and a changed font changes the stylesheet's own hash. Any old stamp is replaced.
const css = read('assets/css/site.css').replace(/url\(\/(assets\/[\w./-]+?)(?:\?v=[0-9a-f]+)?\)/g, (m, rel) => {
  const h = assetHash(rel);
  return h ? `url(/${rel}?v=${h})` : `url(/${rel})`;
});
outputs.set('assets/css/site.css', css);
const js = read('assets/js/site.js');
ctx.assets = { css: hash(css), js: hash(js) };

const contrast = checkContrast();
if (contrast.failures.length) fail(`contrast below 4.5:1: ${contrast.failures.map((p) => p.name).join(', ')}`);
ctx.contrast = contrast;

const images = files('assets/img');
const fonts = files('assets/fonts').filter((f) => f.endsWith('.woff2'));

// ---------------------------------------------------------------- pages
const pages = [
  ['index.html', () => P.home(ctx)],
  ['work/index.html', () => P.workIndex(ctx)],
  ...ctx.work.map((p) => [`work/${p.slug}/index.html`, () => P.caseStudy(ctx, p)]),
  [`work/${ctx.guide.slug}/guide/index.html`, () => guidePage(ctx)],
  ['takes/index.html', () => P.takesIndex(ctx)],
  ...ctx.takes.filter((t) => !t.retired).map((t) => [`takes/${t.slug}/index.html`, () => P.takePage(ctx, t)]),
  ['work-with-me/index.html', () => P.hire(ctx)],
  ['work-with-me/thanks/index.html', () => P.thanks(ctx)],
  ['writing/index.html', () => P.writingPage(ctx)],
  ['drawings/index.html', () => P.drawingsPage(ctx)],
  ['about/index.html', () => P.about(ctx)],
  ['about-this-site/index.html', () => P.aboutSite(ctx)],
  ['how-to/build-a-browser-arcade/index.html', () => arcadeGuidePage(ctx)],
  ['404.html', () => P.notFound(ctx)],
];
// Inline links in the data, [label](/path/), have to land on a page this build writes.
const routes = new Set(pages.map(([f]) => `/${f.replace(/index\.html$/, '')}`));
const linksIn = (v) => (typeof v === 'string' ? [...v.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1])
  : v && typeof v === 'object' ? Object.values(v).flatMap(linksIn) : []);
for (const key of ['site', 'work', 'takes', 'rules', 'writing', 'drawings', 'hire', 'guide', 'arcadeGuide']) {
  for (const href of linksIn(ctx[key])) if (!routes.has(href.split('#')[0])) fail(`data/${key}.json links to missing ${href}`);
}
ctx.stats = {
  pages: pages.length,
  cssLines: css.split('\n').length,
  cssGzip: gzipSync(css).length,
  jsGzip: gzipSync(js).length,
  fonts: bytes(fonts),
  images: images.length,
  imageBytes: bytes(images),
  pairs: contrast.all.length,
  minRatio: contrast.min,
};
for (const [file, render] of pages) outputs.set(file, render());

// Old addresses keep working.
const legacy = Object.fromEntries(ctx.work.flatMap((p) => p.legacyIds.map((id) => [id, `/work/${p.slug}/`])));
outputs.set('projects.html', P.moved(ctx, '/work/', legacy));
outputs.set('art.html', P.moved(ctx, '/drawings/'));
// The colophon became About this site. A folder stub, not colophon.html, so nothing hides a folder.
outputs.set('colophon/index.html', P.moved(ctx, '/about-this-site/'));
// No writing.html stub: it would hide writing/ (see below). Netlify 301s the
// old address, and the 404 page forwards it on GitHub Pages.

const indexable = pages.map(([f]) => f).filter((f) => f !== '404.html' && !f.includes('thanks'));
outputs.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((f) => `  <url><loc>${ctx.site.url}/${f.replace(/index\.html$/, '')}</loc></url>`).join('\n')}
</urlset>
`);
outputs.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ctx.site.url}/sitemap.xml\n`);

// Pages get the hashes (assetHash, above) in attribute values only, and only
// for files that exist.
const fingerprint = (html) => html.replace(/(\s(?:src|href|content|srcset|data-src|poster)=")([^"]*)"/g, (m, pre, value) =>
  pre + value.replace(/\/(assets\/[\w./-]+)(?![\w./-]|\?)/g, (url, rel) => {
    const h = assetHash(rel);
    return h ? `${url}?v=${h}` : url;
  }) + '"');
for (const [file, content] of outputs) {
  if (file.endsWith('.html') && !file.startsWith('assets/') && typeof content === 'string') outputs.set(file, fingerprint(content));
}

// A page and a folder can't share a name. Netlify serves x.html for both /x
// and /x/, so x/index.html would never be reached (this once looped /writing/).
for (const file of outputs.keys()) {
  const dir = file.match(/^(.+)\/index\.html$/);
  if (dir && (outputs.has(`${dir[1]}.html`) || existsSync(path.join(ROOT, `${dir[1]}.html`)))) fail(`${dir[1]}.html would hide ${file} on Netlify; remove one of them`);
}

// ---------------------------------------------------------------- write or check
const stale = [];
for (const [file, content] of outputs) {
  const target = path.join(ROOT, file);
  const next = Buffer.isBuffer(content) ? content : Buffer.from(content);
  const same = existsSync(target) && readFileSync(target).equals(next);
  if (same) continue;
  if (CHECK) { stale.push(file); continue; }
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, next);
  console.log(`build: wrote ${file}`);
}
if (CHECK) {
  if (stale.length) {
    console.error(`build --check: out of date: ${stale.join(', ')}\nRun \`npm run build\` and commit the result.`);
    process.exit(1);
  }
  console.log(`build --check: all ${outputs.size} files in sync.`);
} else {
  console.log(`build: ${outputs.size} files, ${pages.length} pages, contrast lowest ${contrast.min.toFixed(2)}:1`);
}
