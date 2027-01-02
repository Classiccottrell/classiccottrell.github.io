# classiccottrell.github.io

The portfolio of Matthew A. Cottrell, product designer. Version 2, art
direction “Ink & Rule”: Bristol board, India ink, two blue pencils and one signal-yellow field.

The previous site is kept intact on the [`v1-classic`](https://github.com/Classiccottrell/classiccottrell.github.io/tree/v1-classic) branch.

## How it works

Portfolio pages are generated from the JSON files in `data/` by a small Node build
(`scripts/build.mjs`) and committed. GitHub Pages and Netlify serve the repo
exactly as it is, with no build step on the host. There is no framework and no
bundler, and every page reads with JavaScript turned off. `assets/js/site.js`
only adds the optional layer: the portrait's ink and signature, take it apart (on the home page,
where page scroll and the slider are one control, and on the Terry guide, whose layers follow the step being read), prompt copy buttons, hot takes
(which also swipe on a touch screen),
sending the Work with me form, Pencils (redline) mode and Run the checks.

```
data/                 the content: edit these, then npm run build
  site.json           name, headline, description, availability, navigation, links, bio, url
  work.json           case studies: title block fields, plate, callouts, sections
  water-study.json    Forma’s Water Study and the camera for the opening frame
  guide.json          the Terry build-your-own guide: steps, prompts, known mistakes, Substack sources
  takes.json          hot takes with receipts (set "retired" to retire one in public)
  rules.json          the rules, R-01 onward
  writing.json        essays (they live on Substack; optional `related` {label, href} adds a small link to a page here)
  drawings.json       drawings, with credits and alt text
  hire.json           Work with me: standfirst, what I help with, how it works
assets/
  css/site.css        the whole stylesheet, tokens first (the build stamps its url(/assets/…) ?v= hashes)
  js/site.js          the optional layer
  arcade/<release>/  versioned runtime-only office arcade export, including music and font licence
  js/cartridge.js    home-only click reveal; game owns sound, help, touch controls and expansion
  fonts/              Familjen Grotesk, Newsreader, Red Hat Mono (OFL)
  img/                images the site serves (made by npm run images)
  cards/              share cards, 1200 × 630 (made by npm run cards)
  linefield/          HTML exports for the hot takes and nine interactive drawings
  vendor/axe.min.js   axe-core for Run the checks (copied by the build)
source/               originals: drawings, sketchbook, screenshots, covers, the portrait and photo stencils, Terry, linefield
play/ascii-night/     standalone game export and third-party notices
scripts/              build, images, cards, contact sheet, contrast check, local server
tests/                Playwright: axe on every page, no-JS, redirects, interactions, budgets
```

Generated output: `index.html`, `404.html`, `work/` (including the guide at
`work/terry-home-lab/guide/`, drawn by `scripts/lib/guide.mjs` and `lab.mjs`), `takes/`, `work-with-me/`,
`writing/`, `drawings/`, `about/`, `about-this-site/`, `sitemap.xml`, `robots.txt`, and
the stubs `projects.html`, `art.html` and `colophon/` that forward old links (including
`projects.html#forma`-style hashes) to their new homes. Don't edit them by
hand; edit `data/` or `scripts/lib/` and rebuild.

A page and a folder can never share a name: Netlify serves `writing.html` for
both `/writing` and `/writing/`, which hides `writing/index.html`. So there is
no `writing.html` stub. Netlify 301s that old address, the 404 page forwards it
on GitHub Pages, and the build fails if a collision like that comes back.
The old `/colophon/` (now About this site) is the folder kind: Netlify 301s it,
and `colophon/index.html` forwards it on GitHub Pages.

## Commands

```bash
npm install
npm run build            # write every page from data/
npm run build:check      # fail if anything committed is out of date
npm run check:contrast   # every colour pair in both polarities (4.5:1; the focus ring on signal 3:1)
npm run images           # re-make assets/img from source/ (after adding a drawing, say)
npm run cards            # re-make the share cards (after changing titles or takes)
npm run contact-sheet    # every page at 390, 768 and 1440 px, light and dark, into contact-sheet/
npm run serve            # http://127.0.0.1:4173 (PORT=4174 for another port; npm test honours it too)
npm test                 # build check, contrast check, then the Playwright suite
```

`npm run cards`, `npm run contact-sheet` and `npm test` use Playwright's
Chromium (`npx playwright install chromium` once). To use a Chromium that's
already installed, set `PW_CHROMIUM=/path/to/chrome`.

## Arcade release

A warm charcoal strip with a cream Play button above the home masthead opens The Coastal Shift on a click or an intentional
scroll up from the very top (negative wheel movement or a finger pulling down on touch screens). The first gesture reveals it and requests sound;
further scrolling remains native. Scrolling elsewhere, zooming, horizontal gestures and
form controls do not reveal it. Close briefly ignores residual scroll momentum.
The opening pushes the site down in normal flow; scrolling remains native. Collapsed,
no runtime or music downloads until a reveal gesture. Every reveal requests sound; if browser autoplay policy blocks it, Start sound retries
on a direct click. Close destroys the game and returns focus to Play.
The game owns four accessible SVG utility buttons in its top-right header: sound, controls/help,
fullscreen and Close arcade. Close sits beside fullscreen and returns focus to Play;
the host close button appears only while loading or after a load failure. On desktop, the game has a 52px header and a 360px stage.
Portrait phones have extra deck space for touch controls. On landscape phones up to
600 CSS pixels tall, the stage fills the viewport. The Play strip hides once the
game's Close button is available and returns when the game closes.
Speech follows the speaking actor inside the stage. The controls dialog adds no layout height.
The gold bottom border pulses gently while collapsed. Reduced motion keeps it static and opens immediately;
without JavaScript or on a load failure, compact project links remain available.

Build `cc-sidescroller` with `npm run build`, then run from this checkout:

```bash
npm run vendor:arcade -- ../cc-sidescroller/dist
npm run build
npm test
```

`data/arcade.json` selects the release manifest. `assets/arcade/<manifest.id>/` is
an exact copy of its runtime export: ES modules, selected game art, font licence and
Matt Cottrell’s authorized music, made with Google Flow. Private development files,
raw art and prompts stay in the game checkout. Versioned directories preserve nested
module/image/music URLs under the site's immutable asset cache. The vendor command
rejects a changed export reusing an existing release ID. Commit the manifest, runtime
folder and regenerated pages together. Retain the previous live release
(`v0.1.0-36a7927e58`) for cached pages. Remove superseded preview releases
that never went live.

The arcade how-to is generated at `/how-to/build-a-browser-arcade/` from
`data/arcade-guide.json` using the existing guide prompt/copy blocks. It is indexed,
included in the sitemap and linked from Writing. Screenshots and diagrams live in
`assets/img/arcade-guide/`; the text-only skill ZIP lives in `assets/downloads/`.
The separate Substack article remains a draft in the private game repository.

## ASCII Night

Selected work opens `/work/ascii-night/`. The Play links on the project page
and Work index open `/play/ascii-night/` in the same tab. The game needs
JavaScript and WebGL 2. The portfolio pages only load still artwork. Browser
Back returns to the page you launched from.

This is a standalone release from `Classiccottrell/ascii` at `e6ad727`. It
works on both static hosts without a third-party embed. To update it, use
Node 22.12 or newer with the two checkouts side by side. From this checkout:

```bash
(cd ../ascii && npm ci && npm test && npm run build)
npm run vendor:night -- ../ascii
npm run build
npm test
```

Use a clean game checkout. The importer checks the three Midnight_Classic
recordings against their SHA-256 digests and the bundle that uses them.
It rejects missing, altered or extra assets. Review the hashed JavaScript,
CSS, MP3s, launch page and Three.js and DejaVu notices in `play/ascii-night/`
together. Update the revision above with each release. Check Begin, the
character openings, Music and the fixed brook walk at `/play/ascii-night/?walk=brook&seed=39`.

## Common edits

- **The headline:** `data/site.json` → `headline`. `*simpler.*` is the inline-emphasis mark the build already
  supports: the home h1 sets it in Newsreader italic, `plain()` strips it for meta, og/twitter and the share cards
  (the card prints it italic), and the About lede reuses it. `description` carries the same sentence for meta and schema.
- **Home structure:** the first fold is exactly five things: wordmark, nav, headline, portrait with its signature,
  and one `Selected work ↓` link. Below it: Selected work (the first three `featured` projects in `data/work.json`,
  large 16:9 pictures, one line each, each opening its case study at `/work/<slug>/`), Take it apart,
  the hot takes band, How I work (three rules), Drawings, Writing. The standfirst lives in About's bio.
- **Colour:** tokens are at the top of `assets/css/site.css`. `--signal` (#EDB02A; #C98F12 in the dark scheme) is a flat
  *field* only: the portrait's slab on the home and About pages and the studio stencil's slab on Work with me, at most one per screen. Never text, an underline, a
  focus ring or a status dot (1.94:1 on white). Ink on it is `--slab-ink` (#111111) in both schemes, which is also what
  the home masthead and the signature use over the slab. `--mat` and `--hair` are the neutral picture mat and hairline.
  Add a token, then add its pairs to `PAIRS` in `scripts/check-contrast.mjs`.
- **Availability:** `data/site.json` → `availability` (`mark` is `live`, `prog`,
  `priv` or `ship`). It's stamped into the footer and Work with me (the masthead keeps only the nav and `Work with me`).
- **A new case study:** add an entry to `data/work.json`, put its screenshot in
  `source/work/`, add it to `scripts/images.mjs`, then `npm run images && npm run build && npm run cards`.
  A plate much wider than it is tall crops badly into the share card; give the
  entry a `cardImage` (VPAT Vault's is in `source/work/`) and the card uses that.
  With no public `links`, the title block says "Private repository" unless
  `linksNote` says something truer (Creative services: the sites retired). With both,
  the note prints under the links (Terry Home Lab: the guide, and why there's no repo).
  An optional `note` prints one line under the standfirst, behind the status mark
  (VPAT Vault: in production, so the page is a snapshot).
- **A new guide page:** the Terry guide is the pattern. Content goes in a data file
  (`data/guide.json`), the page in a `scripts/lib/` module, and one entry in the `pages`
  list of `scripts/build.mjs` (nested under its case study, so no `guide.html` can hide it).
  Add the path to `GUIDE`/`PAGES`/`CARDS` in `tests/helpers.js`, the contact sheet and
  `scripts/cards.mjs`. Outside links (the Substack post) live in the data file's `sources`.
- **The signature:** his real pencil signature is two marks side by side, `a` then `b` (left to right, as on
  the paper), traced with potrace into `source/signature-a.svg` and `source/signature-b.svg`. The build
  (`scripts/lib/signature.mjs`) drops each trace's background rectangle, keeps each mark as one filled path and
  lays them in one shared viewBox, tops aligned, `portrait.signature.gap` (x a mark's width) apart. In
  `data/site.json`, `takes.<x>.stem` and `.bar` are the hand-placed centerlines (in that trace's own
  coordinates) that reveal each mark like a pen; marks draw in `takes` key order: a stem, a bar, b stem, b bar,
  ~2s once the ink is down (timings in `site.css`, `.sig .m1`-`.m4`). It sits fully drawn with no JS or
  reduced motion.
- **Navigation:** `nav` in `data/site.json` (Work, Takes, Writing, Drawings, About) plus `Work with me` at the right.
  Below 860px it collapses to a Menu disclosure holding the same links; on the home page the full nav only shows from 1100px
  so it always sits on the slab, and the Menu button is used between.
- **Hot-take pieces:** `STAGE_ART` in `scripts/lib/pages.mjs` lists the linefield pieces in the order the
  takes use them (take n gets piece n mod 5). Copy the HTML exported by Linefield into
  `source/linefield/`. For Grain Field set Density to 1.8 before exporting.
  Play and Pause apply to the rotation of the takes and the visible drawing.
  The band loads each piece on first use. Scrolling away pauses it. An explicit pause
  survives changes to the system motion preference.
- **Refreshing the [linefield study](https://classiccottrell.ca/work/linefield/#scenery)** starts with the project entry in
  `data/work.json`. Update the summary, numbers, control audit and `live.studies` there.
  Each study has a title and three pieces with a slug, title and visual description.
  Scenery, Grain and Deep Sea each keep the last angle chosen for each drawing while
  the page is open. Link to a drawing with `?drawing=thunderhead#scenery`.
  The example on About this site reads the same entry. Copy each matching standalone
  HTML download into `source/linefield/`. These exports handle reduced motion and
  pause themselves. The build copies every drawing unchanged so Play can advance
  time even when the page starts with a still.
  The study loads one export at a time. Its Spin slider sets `rotY` and carries that
  angle to both the editor and Try a layout in `#spin=degrees,0`. Choose drawings
  with Spin and Tilt that start at zero on both axes.
  The Linefield and Water studies share the horizontal drag handler in
  `assets/js/scrub.js`. On a phone, release a fast drag and immediately
  tap Front or Floor shadow. Check that the first tap works and a vertical
  swipe over either drawing still scrolls the page. Cancelling a gesture
  restores the value and the editor link.
  Refresh the gallery capture, home montage and square card in `source/work/`.
  Run `npm run images`, `npm run cards`, `npm run build` and `npm test` in that order.
  The final build fingerprints the new files, including the card and HTML previews.
- **Updating [Water Study](https://classiccottrell.ca/work/forma/#water)** uses the
  scene in `data/water-study.json`. It holds Forma’s own scene-link payload.
  Take the 50 mm shot, set Melt to 60% and enable Floor shadow. The renderer
  for these images is in [Forma #67](https://github.com/Classiccottrell/forma/pull/67).
  After building Forma, run
  `node scripts/water-study.mjs ../forma/dist/forma.browser.v0.1.0.js` from this
  repository, then `npm run build` and `npm test`.
  The script draws 21 frames with the shadow on and the same 21 with it off
  in an offline headless browser with SwiftShader. The case study serves a
  still and one WebP sheet. It never loads the renderer. The editor link
  carries the chosen melt position, shadow and camera. The still and its
  original link also work with JavaScript disabled.

  To check a new release against the portfolio, build the Forma editor
  too. Run `node scripts/water-study.mjs --check-editor ../forma/app/dist`
  from the site checkout. The check reads each of the 42 links from the
  local site and opens it in a fresh browser context. It downloads a
  640 × 400 PNG through the real Export panel, rebuilds both WebPs in memory
  and compares them byte for byte with the files here. It supports both the
  root and `/forma/` builds and makes no requests to the live sites.
  Use the same Chromium and Sharp versions for both passes. If the bytes
  differ, check the camera, floor shadow and actual images before replacing
  anything. This optional check takes several minutes with software rendering.
- **The Terry exploded view:** the seven sheets are inline SVG in `scripts/lib/lab.mjs`;
  `assets/js/site.js` ("the lab") lifts the sheet for the step being read. The plate for
  its case study is a screenshot composed into `source/work/terry-home-lab.png`; redo it
  if the drawings change.
- **The drawings page:** a white page header, then one full-width band per drawing in `data/drawings.json` order. On a desktop
  the drawing takes 7 of 12 columns and the caption sits beside it, swapping sides band to band; on a phone the drawing sits
  above its caption. Nothing is sticky and nothing moves with the scroll. Every drawing keeps its original colours: `ground`
  picks the band (`black` = white ink knocked out with `screen`, `white` = black ink on paper with `multiply`). White bands
  are real paper in both colour schemes. A last white band, From the sketchbook, closes the page.
- **Inline marks:** text in `data/` can use `` `code` ``, `*emphasis*` and
  `[a link](/work/forma/)` to another page on this site. The build fails if a
  link doesn't land on a page it writes.
- **Retire a take:** set `"retired": { "date": "2027-01-15", "reason": "…" }` in
  `data/takes.json`. It moves to a Retired list on /takes/ and its page goes away.
- **The inked self-portrait:** replace `source/self/ink.png` (black ink on a
  transparent background, 900 × 1075), run `npm run images`. It sits on the signal slab and is revealed by the
  inking animation; the pencil layer (also made by `npm run images`) is no longer shown. Then update `portrait` in `data/site.json`.
- **The stencils from photos:** the studio (Work with me, on the slab) and the desk (About, light ink in the dark
  scheme) are `source/self/<name>-ink.png`, black ink on transparent, made from the stripped photo beside it
  (`<name>.jpg`) with ImageMagick: `magick <name>.jpg -colorspace Gray -auto-level -clahe 12x12%+128+2 -blur 0x2.2
  -threshold 42% -statistic median 7 -negate -alpha copy -fill '#111111' -colorize 100 <name>-ink.png` (the desk
  uses `-blur 0x2 -threshold 40%` and is turned 90°). Try two or three thresholds and pick by eye, then
  `npm run images`. The text is in `hire.json` → `figure` and `site.json` → `desk`.
- **The sketchbook:** the pair in the white band after the portraits on /drawings/ is `drawings.json` → `sketchbook`
  (lazy-loaded; the page still fits its 400 KB budget). Originals are `source/sketchbook/<name>.jpg`; the
  cleaned page (`<name>.png`, black ink on transparent, cropped to the drawing; the band is paper in both schemes, so
  the ink stays black) is `-colorspace Gray -auto-level -clahe 20x20%+128+1.5 -blur 0x1 -threshold 26-30% -statistic median 3
  -trim`, then the same `-negate -alpha copy …` tail as the stencils.
  Strip photo metadata (`-strip`) before anything goes in `source/`.
- **A drawing's year or medium:** `drawn` and `medium` in `data/drawings.json`
  appear in its credits as soon as they're set.

## Hosting

- **Netlify** (`netlify.toml`): publishes the folder as-is, 301s the old
  `.html` addresses, and caches `assets/` for a year (every asset URL carries a
  content hash; the build stamps the same `?v=` into `url()`s in `site.css`, in
  place, so a page's font preloads and its `@font-face` rules fetch one file). The form on /work-with-me/ is a Netlify form (name, email,
  what's broken): in the Netlify
  dashboard, turn on **Forms → form detection**, then add an email notification
  for the `brief` form.
- **GitHub Pages:** serves the same files (`.nojekyll` switches Jekyll off).
  Static hosts can't receive forms, so on this copy the form offers to copy
  the message and send it on LinkedIn instead.
- **The address:** `url` in `data/site.json` is https://classiccottrell.ca (on
  Netlify). It sets canonical links, share cards and the sitemap, so the GitHub
  Pages copy points search engines at the .ca address too. Change it, then
  `npm run build`.

## Credits

Fonts under the SIL Open Font License (`assets/fonts/OFL-*.txt`). axe-core
under the Mozilla Public License 2.0. Grain Field, Terminator, Dark Nebula, Infall,
Longwave, Folded Distance, Veil Current and Salt Meridian are from
[linefield](https://github.com/Classiccottrell/linefield) (MIT). Terry drew himself.
