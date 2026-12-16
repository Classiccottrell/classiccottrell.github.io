import {createDialogue} from './dialogue.js';
import { BASE_W, BASE_H, applyScale, applyWide, tallStageHeight, WORLD_ZOOM, worldViewWidth } from './scale.js';
import { createMusic } from '../music.js';
import {play,isAudioRunning,resumeAudioFromGesture,startTitleMusic,stopTitleMusic,stopEffects,setMuted as muteEffects,coastalStrike,FERRY_CUES} from '../audio/audio.js';
import {createFootsteps} from '../audio/footsteps.js';
import { createGait } from './gait.js';
import { createLoop } from './loop.js';
import { createInput } from './input.js';
import {createTouchControls} from './touch.js';
import { loadHeroSprite } from './hero.js';
import { ferryEntranceFrame, loadFerryEntrance } from './ferry-study.js';
import { drawFerryEntrance } from './ferry-entrance.js';
import { loadSceneArt } from './scene-art.js';
import { createDemo } from '../attract/demo.js';
import { followCamera, followResidual, coastalCamera } from './camera.js';
import { drawParallax, panoramaOffset } from './parallax.js';
import { drawStageBackdrop, drawGroundSeams } from '../stages/transition.js';
import { drawPier, drawPortraitPier } from '../stages/pier.js';
import { createLivingWorld } from '../stages/life.js';
import { drawText, textWidth } from './font.js';
import { createLayers, drawHero, PALETTE, DOOR_X, GROUND_Y } from './placeholder.js';
import { fetchRoom } from '../rooms/loader.js';
import { SPRITE_NAMES } from '../rooms/sprites.js';
import { createRoomView, loadArchiveArt, clampX, nearInteract, wantsExit } from '../rooms/room.js';
import { drawRoomDoor, createDoorArt, doorAvailable } from '../rooms/door.js';
import { createFloor } from './floor.js';
import { createGlow, createShadow, breathIndex, coastalLightAt, drawFootShadow } from './light.js';
import { createCoast } from './coast.js';
import { drawToastText, toastWidth } from '../rooms/toast.js';
import { createProjectCaption } from '../rooms/card.js';
import { markFound, TOTAL_ROOMS } from '../rooms/found.js';
import { createCombat } from '../combat/combat.js';
import { DEPTH, STAGE } from '../combat/data.js';
import { coastalLane, drawDeck } from './deck.js';
import {drawTerryPickup} from '../combat/terry.js';
import { drawFighters,drawReflections,feedbackSpeech } from '../combat/draw.js';
import {loadEnemySprites} from '../combat/sprites.js';
import { drawHud } from '../combat/hud.js';
import { createCoastalHud } from '../combat/coastal-hud.js';
import { coastalFoe, fightPan } from '../combat/focus.js';
import { offscreenCounts, drawEdgeArrows } from '../combat/edge.js';
import { createSequence, drawSequence, drawTitleCard } from '../title/sequence.js';
import { createCoastalTitle } from '../title/coastal.js';
import { initialFlow, flowEvent, flowTick, visibleScene, fadeCover } from '../rooms/flow.js';
import { createStageFlow } from '../stages/flow.js';
import { COASTAL, LEVELS } from '../stages/catalog.js';
import { PAL } from './pal.js';

const ROOM_URL = new URL('../../rooms/vpat-vault.json', import.meta.url);
const DOOR_SLUG = 'vpat-vault';
const DOOR_LABEL = 'VPAT VAULT';
const TOAST_SECS = 3;
const COMBO_GAP = 22; // 60 Hz ticks without a new Space press after the last knockout.
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

const SPEED = 70; // px/s
const RIM_RANGE = 56; // world units from the door centre within which the hero catches its warm light

export function mountGame(container, {
  reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  onEnterDoor = (slug) => console.debug('[cc-sidescroller] onEnterDoor', slug),
  roomUrl = ROOM_URL,
  roomsEnabled = false,
  touch = false, // always show the touch controls (they otherwise appear only on touch screens); for desktop previews
  depth = false, // up and down movement through a depth band (roadmap stage 16); off by default
  coastal = false,
  playtestStart = null, // Only the offline Coastal playtest supplies a chapter picker.
  levelFlow = coastal, // opt-in journey; the shipped single-stage loop remains the default
  stageCatalog = coastal ? [COASTAL] : LEVELS,
  autoplayIntro = false,
  onBeat = () => {}, // title-sequence stage names, for the audio layer to hook later
  onExpandChange = () => {},
  onExit = null, // host closes the embedded arcade, distinct from leaving fullscreen
  fit = 'fixed',            // 'wide': internal width follows the container (height stays 180)
  music = null,            // audio URL; starts on the title-card gesture only, never autoplays
  onMuteChange = () => {},
  onMusicState = () => {}, // 'idle' | 'playing' | 'muted' | 'blocked' | 'off'
} = {}) {
  const wide = fit === 'wide';
  let W = BASE_W;
  let H = BASE_H; // internal height: 180, or taller on a portrait phone, the extra below the unchanged 180 px gameplay band
  let viewW = worldViewWidth(W); // visible world width after the integer zoom
  const canvas = document.createElement('canvas');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  const gameAriaLabel='Side-scrolling game. Press Enter to start, arrows or A and D to move, Space three times for punch, punch, kick, L or C to dodge, ' +
    (coastal ? 'P to pause or resume, ' : '') + 'Escape to leave fullscreen. Controls help is in the top right.';
  canvas.setAttribute('aria-label', gameAriaLabel);
  canvas.style.display = 'block';
  canvas.style.flexShrink = '0';
  container.style.display='flex';container.style.flexDirection='column';container.style.justifyContent='flex-start';
  canvas.style.margin = '0 auto';
  canvas.style.outlineOffset = '2px';
  const stage=document.createElement('div');stage.className='cc-game-stage';
  container.classList.add('cc-game-shell');stage.appendChild(canvas);container.appendChild(stage);
  if (wide) container.style.overflowX = 'hidden';
  container.style.overflowY='auto';
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const makeCanvas = (w, h, options) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', options); g.imageSmoothingEnabled = false; return [c, g]; };
  // Palette-drawn world art (deterministic generators) and prerendered light masks; all built once.
  const floor = createFloor(makeCanvas), doorArt = createDoorArt(makeCanvas);
  const journey = levelFlow ? createStageFlow(stageCatalog) : null;
  let currentStage = journey?.stage || STAGE;
  let life = createLivingWorld(currentStage, { reducedMotion });
  life.loadSheets().catch(error => console.warn('[cc-sidescroller] life art unavailable; using placeholders',error));
  const doorGlow = createGlow(makeCanvas), heroShadow = createShadow(makeCanvas);
  const coast = coastal && createCoast(makeCanvas);
  const coastalHud = coastal ? createCoastalHud({reducedMotion}) : null;

  let heroSprite = null, destroyed = false;
  let enemySprites=null;
  let entranceArt = null, entranceTick = null, entranceFrame = -1, entranceLap = null;
  let skipDelay = 0;
  loadEnemySprites({coastal, makeCanvas, reducedMotion}).then(sprites=>{if(!destroyed)enemySprites=sprites;}).catch(error=>console.warn('[cc-sidescroller] enemy art unavailable; using fallback',error));
  loadHeroSprite(makeCanvas, {coastal}).then(sprite => { if (!destroyed) heroSprite = sprite; })
    .catch(error => console.warn('[cc-sidescroller] hero unavailable; using fallback', error));
  let entranceLoading = coastal;
  if (coastal) loadFerryEntrance().then(art => { if (!destroyed) entranceArt = art; })
    .catch(error => console.warn('[cc-sidescroller] Last Ferry entrance unavailable', error))
    .finally(() => { entranceLoading = false; });
  let layers = createLayers(), environments = null, pierArt = null, seamImages = new Map(), titleArt = null, stickerArt=null;
  let artRequest = 0;
  const stageArt = new Map();
  let coastalTitle = null;
  const readyStageArt = new Map();
  if (journey) for (const candidate of stageCatalog) {
    const pending = loadSceneArt(candidate).then(art => {
      readyStageArt.set(candidate.id, art);
      return art;
    }).catch(error => {
      console.warn('[cc-sidescroller] stage art unavailable; using fallback scene', candidate.id, error);
      return null;
    });
    stageArt.set(candidate.id, pending);
  }
  function requestStageArt(forStage) {
    const request = ++artRequest;
    const apply = art => {
      if (!art || destroyed || request !== artRequest) return;
      layers = art.layers; environments = art.environments; pierArt = art.pierArt;
      seamImages = art.seamImages; titleArt = art.title; stickerArt = art.sticker;
      if (coastal && !coastalTitle) coastalTitle = createCoastalTitle(art, makeCanvas);
      if (coast && layers.at(-1)?.panorama) coast.prepare(forStage, art);
    };
    const ready = readyStageArt.get(forStage.id);
    if (ready) apply(ready);
    else (stageArt.get(forStage.id) || loadSceneArt(forStage)).then(apply)
      .catch(error => console.warn('[cc-sidescroller] using fallback scene', error));
  }
  requestStageArt(currentStage);
  const input = createInput(canvas);
  let depthOn = !!depth || !!currentStage.depth, depthBand = depthOn ? (currentStage.depth || DEPTH) : null;
  input.setVertical(depthOn);
  let arenaInset = 0; // world units kept clear at each side of the arena when the touch controls cover the corners (a phone held sideways)
  let hudWidth = W;
  const freshCombat = startAt => createCombat({ reducedMotion, coastal, worldW: currentStage.worldWidth, waves: currentStage.waves, depth: depthBand, arenaInset, startAt });
  let combat = freshCombat();
  let soundMuted=false,audioUnlocked=false,introGesture=false;
  try{soundMuted=globalThis.localStorage?.getItem('cc-sidescroller:muted')==='1';}catch{}
  muteEffects(soundMuted);
  function sfx(name){if(audioUnlocked&&!soundMuted&&!demo)play(name);}
  const gait = coastal ? createGait() : null;
  const footstep = createFootsteps();

  let flow = initialFlow();
  let paused = false, guideOpen = false, pictureAlpha = 1;
  let visible = true, docVisible = !document.hidden;
  const soundHeld = () => paused || guideOpen || !visible || !docVisible;
  const needsSoundGesture = () => audioUnlocked && !soundMuted && !soundHeld() && !isAudioRunning() && container.dataset.music!=='playing';
  let seq = null;
  let demo = null, titleIdle = 0;
  let restoreDemoCombat = () => {};
  function startIntro() {
    paused = false;
    demo?.stop(); demo = null; restoreDemoCombat(); titleIdle = 0;
    stopEffects();
    caption?.destroy();caption=null;captionDismissed=false;toast=null;toastT=0;
    journey?.reset();
    worldBase = 0;
    scrollCarry = null; lapCover = null;
    activateStage(journey?.stage || STAGE, { preserveSkip: true });
    bgm?.fadeOut(0);
    seq = createSequence({reducedMotion,onBeat(name){
      onBeat(name);
      const cue={wipe:'cartridge-click',wordmark:'boot-sting',credit:'blip',title:'title-arrive'}[name];
      if(cue)sfx(cue);
    }});
    flow = flowEvent(initialFlow(),'playIntro');
    time = 0; camX = 0; prevCam = 0;
    if(audioUnlocked&&!soundMuted)startTitleMusic();
    if(expanded)resize();
  }
  const publish = () => {
    const st = flow.name === 'intro' ? seq.stage().name : visibleScene(flow);
    if (canvas.dataset.stage !== st) { canvas.dataset.stage = st; container.dataset.stage = st; }
    container.dataset.attract=demo?.phase||'off';
    const bossEntrance = entranceFrame !== -1;
    if (bossEntrance) canvas.dataset.bossEntrance = String(entranceFrame);
    else delete canvas.dataset.bossEntrance;
    if (journey) {
      container.dataset.levelPhase=journey.phase;
      if (bossEntrance) {
        const hint = controls.hasTouchControls ? ' Tap Skip to skip the entrance.' : skipDelay ? '' : ' Press Space to skip the entrance.';
        canvas.setAttribute('aria-label',`${entranceArt.reveal.name}. ${entranceArt.reveal.line}${hint}`);
      } else if (journey.phase === 'card') canvas.setAttribute('aria-label',`Level ${journey.levelNumber}: ${journey.stage.name}. Press Enter or Use to begin.`);
      else if (journey.phase === 'end-card') canvas.setAttribute('aria-label',`Level ${journey.levelNumber} clear. Press Enter or Use to continue.`);
      else canvas.setAttribute('aria-label',gameAriaLabel);
    }
    if (coastal && paused) canvas.setAttribute('aria-label', controls.hasTouchControls ? 'Paused. Tap Resume.' : 'Paused. Press P to resume.');
    dialogue.update(st==='overworld'&&!bossEntrance&&!guideOpen&&!(coastal&&paused) ?
      feedbackSpeech(combat,coastal ? pictureCamera(1) : camX,viewW,{coastal,focus:coastal ? coastalFoe(combat) : null}) : null);
    controls.update({paused,scene:visibleScene(flow),blocked:flow.name==='transition',skip:combat.skip,replay:!journey&&flow.name==='overworld'&&!!combat.flags.loopComplete&&!nearDoor(),muted:soundMuted,activated:audioUnlocked,needsGesture:needsSoundGesture(),canInteract:roomsEnabled,bossEntrance});
  };
  let time = 0;
  let lifeTick = 0;
  let camX = 0, prevCam = 0;
  let residual = 0, prevResidual = 0;
  let pan = 0, prevPan = 0;
  // Keep the simulation camera locked. Sampling the entire scene here also
  // prevents heavy-hit shake from revealing a blank strip along the deck.
  function pictureCamera(alpha) {
    if(!coastal)return Math.round(prevCam+(camX-prevCam)*alpha);
    const shift=prevPan+(pan-prevPan)*alpha-Math.sign(combat.fx.shakeOffset().x);
    const opening = currentStage.id === COASTAL.id && combat.lap === 1 &&
      flow.name === 'overworld' && !combat.director.arena && !scrollCarry && !lapCover;
    return coastalCamera({ from:prevCam + prevResidual, to:camX + residual, playerFrom:prevPx, playerTo:px,
      alpha, shift, opening, limit:currentStage.worldWidth - viewW });
  }
  let worldBase = 0;
  let scrollCarry = null, lapCover = null;
  let px = 40, prevPx = 40, facing = 1, walkT = 0, frame = 0, moving = false;
  let room = null, roomView = null, caption = null, captionDismissed=false,toast = null, toastT = 0;
  const coverPatterns = [];

  function activateStage(next, { preserveSkip = true, atExit = false } = {}) {
    const skip = preserveSkip && combat.skip;
    currentStage = next;
    depthOn = !!depth || !!next.depth;
    depthBand = depthOn ? (next.depth || DEPTH) : null;
    input.setVertical(depthOn);
    combat = freshCombat(); combat.setSkip(skip); combat.lap = journey?.lap || 1;
    entranceTick = null; entranceFrame = -1; entranceLap = null;
    bgm?.setDucked(false);
    life = createLivingWorld(next, { reducedMotion });
    life.loadSheets().catch(error => console.warn('[cc-sidescroller] life art unavailable',error));
    lifeTick = 0;
    camX = prevCam = 0;
    residual = prevResidual = 0;
    pan = prevPan = 0;
    px = prevPx = next.openingX !== undefined ? next.openingX - 8 : atExit ? -WRAP_ENTRY_X : 40;
    facing = 1; walkT = 0; frame = 0; moving = false;
    combat.placeHero(px + 8);
    environments = null; pierArt = null; seamImages = new Map();
    requestStageArt(next);
  }

  const WRAP_ENTRY_X = 32;
  function shoreScenery() {
    const shore = currentStage.exit.shore;
    if (!journey || !shore || !environments || !pierArt) return null;
    const first = stageCatalog[0], firstArt = readyStageArt.get(first.id);
    const land = environments.at(-1);
    if (!firstArt || firstArt.environments[0].layers.length !== land.layers.length) return null;
    const firstEnvironment = firstArt.environments[0];
    const sea = coastal ? { ...firstEnvironment, layers: firstEnvironment.layers.map(layer =>
      (layer.panorama || layer.sun ? layer : { ...layer, offset: layer.offset - currentStage.worldWidth * 2 * layer.factor })) } : firstEnvironment;
    if (coastal) return {
      ...coast.returnDeck(currentStage, pierArt, first.environments[0], firstArt.pierArt[0]),
      environments:[...environments, sea],
    };
    return {
      stage: {
        environments: [currentStage.environments.at(-1), first.environments[0]],
        transition: { ...shore, offsets: [0, 0, .12, .28] },
      },
      environments: [land, sea],
      pierArt: [pierArt.at(-1), firstArt.pierArt[0]],
    };
  }

  function advanceJourney(previousCamera, ferryExit) {
    if (!journey?.crossExit()) return;
    const next = journey.continue();
    if (!next) return;
    const oldWidth = currentStage.worldWidth;
    const previousBase = worldBase;
    // The short victory walk ends beside the ferry. Dissolve into sunrise
    // instead of panning across the unwalked part of the promenade.
    const shore = next.index === 0 && !ferryExit ? shoreScenery() : null;
    const oldFrame = next.index === 0 && !shore && !reducedMotion ? makeCanvas(W, H)[0] : null;
    oldFrame?.getContext('2d').drawImage(canvas, 0, 0);
    worldBase += oldWidth;
    activateStage(next.stage, { atExit: true });
    journey.start();
    const exitCamera = Math.max(previousCamera, oldWidth - viewW);
    scrollCarry = reducedMotion || (next.index === 0 && !shore) ? null :
      { start: exitCamera - oldWidth, ticks: 0, duration: 72, shore, previousBase };
    lapCover = oldFrame ? { oldFrame, ticks: 0, duration: ferryExit ? 30 : 60 } : null;
    if (!coastal) {
      toast = next.index === 0 ? 'NEXT LAP' : `LEVEL ${next.index + 1}`;
      toastT = TOAST_SECS;
    }
  }

  if(roomsEnabled) fetchRoom(roomUrl, { knownSprites: SPRITE_NAMES }).then((r) => {
    if(destroyed)return;
    room = r;
    roomView = createRoomView(r,makeCanvas);
    loadArchiveArt().then(art=>{if(!destroyed)roomView=createRoomView(r,makeCanvas,art);}).catch(error=>console.warn('[cc-sidescroller] archive art unavailable; using fallback',error));
  }).catch((e) => console.warn('[cc-sidescroller] room unavailable', e));

  const nearDoor = () => roomsEnabled && Math.abs(px + 8 - (DOOR_X + 12)) < 20;

  function coverPattern(level) {
    if (!coverPatterns[level]) {
      const c = document.createElement('canvas'); c.width = c.height = 4;
      const g = c.getContext('2d'); g.fillStyle = coastal ? PAL[0] : PALETTE[0];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (BAYER[y][x] < level) g.fillRect(x, y, 1, 1);
      coverPatterns[level] = ctx.createPattern(c, 'repeat');
    }
    return coverPatterns[level];
  }

  function onSceneChange(scene, prev) {
    residual = prevResidual = 0;
    prevPx = px;
    if (scene === 'room') {
      combat.endTerry();
      px = 28; facing = 1; camX = 0;
      const r = markFound(room.slug);
      if (r.isNew) { toast = `ROOM FOUND ${Math.min(r.count, TOTAL_ROOMS)}/${TOTAL_ROOMS}`; toastT = TOAST_SECS;sfx('achievement'); }
    } else if (scene === 'overworld' && prev === 'room') { // only a return from the room spawns at the door; a fresh start keeps startPlay's spawn
      px = DOOR_X + 4; facing = 1;
      combat.placeHero(px + 8); combat.hero.facing = 1;
      camX = followCamera({ camX: 0, playerX: px + 8, viewW, worldW: currentStage.worldWidth });
      // converge dead-zone camera onto the player
      for (let i = 0; i < 8; i++) camX = followCamera({ camX, playerX: px + 8, viewW, worldW: currentStage.worldWidth });
    }
    prevPx = px; prevCam = camX; moving = false; frame = 0; walkT = 0;
  }

  function walk(dt, clamp) {
    const dir = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0);
    moving = dir !== 0;
    if (moving) {
      facing = dir;
      px = clamp(px + dir * SPEED * dt);
      walkT += dt;
      frame = reducedMotion ? 0 : Math.floor(walkT / 0.18) % 2;
    } else { walkT = 0; frame = 0; }
  }

  function startPlay(startAt) {
    paused = false;
    stopTitleMusic();stopEffects();
    if(!bgm?.started)setMusicState(soundMuted?'muted':'off');
    flow = flowEvent(flow, 'start');
    residual = prevResidual = 0;
    camX = 0; px = (currentStage.openingX ?? 48) - 8;
    const wave = currentStage.waves[startAt?.index];
    if (wave) {
      combat = freshCombat(startAt);
      px = wave.at - 8 - (startAt.boss ? 0 : 96);
      camX = Math.max(0, Math.round(px + 8 - viewW / 2));
    }
    prevCam = camX; prevPx = px;
    combat.placeHero(px + 8);
    journey?.start();
  }

  function canPause() {
    if (flow.name !== 'overworld' && flow.name !== 'room') return false;
    return !coastal || (!demo && entranceTick === null && journey?.phase !== 'card' && journey?.phase !== 'end-card');
  }
  function togglePause() {
    if (!canPause()) return false;
    // Drop presses on both edges, including keys held down during the pause.
    controls.release();
    paused = !paused;
    if (coastal && paused) lapCover = null; // Keep PAUSED visible even in the darkest frame.
    syncAudio(true);
    publish();
    return paused;
  }
  const isFerryBoss = () => coastal && combat.director.active?.id === 'last-ferry' && combat.director.active.boss;
  function update(dt) {
    // The guide also holds the title and entrance without changing manual pause.
    if (guideOpen) { input.endFrame(); return; }
    if (entranceTick !== null) {
      if (!paused) {
        const previous = entranceFrame, skipped = input.entranceSkipPressed(skipDelay === 0);
        // Repeated punches extend the grace period without extending the film.
        if (skipDelay) skipDelay = input.pressed('space') ? COMBO_GAP : skipDelay - 1;
        entranceFrame = skipped ? -1 : ferryEntranceFrame(++entranceTick, reducedMotion);
        if (skipped) stopEffects();
        if (entranceFrame === -1) { entranceTick = null; bgm?.setDucked(false); }
        else if (entranceFrame !== previous) sfx(FERRY_CUES[entranceFrame]);
      }
      publish();
      input.endFrame();
      return;
    }
    if (paused) { input.endFrame(); return; }
    const waiting = flow.name === 'title' || (flow.name === 'intro' && seq.atTitle());
    titleIdle = waiting ? titleIdle + dt : 0;
    if (waiting && !playtestStart && titleIdle >= 12 && (!roomsEnabled || room) && !reducedMotion &&
        !input.pressed('action') && !titleGo) {
      const previousSkip = combat.skip;
      startPlay();
      combat=freshCombat();
      bgm?.fadeOut(0);stopTitleMusic();
      restoreDemoCombat = () => { combat.setSkip(previousSkip); restoreDemoCombat = () => {}; };
      const endDemo = () => { demo = null; restoreDemoCombat(); };
      demo = createDemo(input,canvas,{combat,onTakeover:endDemo,onDone:startIntro});
    }
    demo?.update(dt);
    if (!reducedMotion) time += dt;
    if (scrollCarry && ++scrollCarry.ticks >= scrollCarry.duration) scrollCarry = null;
    if (lapCover && ++lapCover.ticks >= lapCover.duration) lapCover = null;
    if (toastT > 0) toastT -= dt;
    prevCam = camX; prevPx = px; prevPan=pan; prevResidual = residual;
    const before = visibleScene(flow);
    const startAt = flow.name === 'title' && coastal && (input.pressed('action') || titleGo) && playtestStart?.();
    // Start the boss through the ordinary combat step below, before drawing a stray frame of deck.
    if (startAt?.boss) {
      if (entranceLoading) { titleGo = true; input.endFrame(); return; }
      startPlay(startAt);
      input.releaseAll();
    }
    if (flow.name === 'transition') {
      flow = flowTick(flow);
    } else if (flow.name === 'intro') {
      seq.update(dt);
      const go = input.pressed('action') || titleGo;
      if (go && !introGesture && !seq.skip() && seq.atTitle()) startPlay();
    } else if (flow.name === 'title') {
      if (input.pressed('action') || titleGo) {
        startPlay(startAt);
      }
    } else if (flow.name === 'overworld') {
      const evs = combat.step({
        dir: (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0),
        dirZ: (input.held('down') ? 1 : 0) - (input.held('up') ? 1 : 0), // ignored unless the stage has depth
        attack: input.pressed('attack'), jump: false, // Space/J chains punch, cross, hop-kick; no separate jump control
        dodge: input.pressed('dodge'), skip: input.pressed('skip'), collect:!demo,
        canWrap: !journey || journey.phase === 'exit' || combat.skip,
      }, camX, viewW);
      enemySprites?.step?.(combat.enemies);
      coastalHud?.step(combat,evs);
      const hero = combat.hero;
      px = hero.x - 8; facing = hero.facing; moving = hero.state === 'walk';
      walkT = moving ? walkT + dt : 0;
      frame = moving && !reducedMotion ? Math.floor(walkT / 0.18) % 2 : 0;
      const strike = coastal && coastalStrike(evs);
      if (strike) sfx(strike);
      for (const ev of evs) {
        if (!coastal && ev.type === 'hit') sfx(ev.heavy ? 'punch-heavy' : 'punch');
        if (ev.type === 'terry-collected') {
          sfx(ev.powered?'terry-charge':'pickup');
          if(!coastal){toast=ev.powered?'TERRY MODE':'STICKER FOUND';toastT=TOAST_SECS;}
        }
        if (ev.type === 'cleared' && !coastal) { toast = 'WAVE CLEARED'; toastT = TOAST_SECS; }
        if(ev.type==='boss-tell')sfx('blip');
        if(ev.type==='complete'){
          if(!coastal){toast='MR. ZED DEFEATED';toastT=TOAST_SECS;}
          sfx('achievement');
          if(coastal)sfx('ferry-horn');
          journey?.bossCleared();
        }
        if (ev.type === 'wrap') {
          const previousCamera = camX;
          residual = prevResidual = 0;
          px = ev.x - 8; prevPx = px; camX = 0; prevCam = 0;
          if (combat.skip) journey?.bossCleared();
          advanceJourney(previousCamera, ev.ferryExit);
        }
        if (ev.type === 'respawn') {
          residual = prevResidual = 0;
          px = ev.x - 8; prevPx = px;
          for (let i = 0; i < 40; i++) camX = followCamera({ camX, playerX: px + 8, viewW, worldW: currentStage.worldWidth });
          prevCam = camX;
        }
      }
      if(input.pressed('action')&&nearDoor()&&combat.director.arena){toast='CLEAR THE FIGHT';toastT=TOAST_SECS;}
      if (input.pressed('action') && doorAvailable(nearDoor(),combat.director.arena) && room && (hero.state === 'idle' || hero.state === 'walk')) {
        onEnterDoor(DOOR_SLUG);
        sfx('door');
        flow = flowEvent(flow, 'enterDoor', { reducedMotion });
      }
      const arena = combat.director.arena;
      if (arena) {
        camX = arena.camX;
        residual = prevResidual = 0;
      } else {
        const follow = { camX, playerX: px + 8, viewW, worldW: currentStage.worldWidth };
        const tgt = followCamera(follow);
        camX += Math.max(-4, Math.min(4, tgt - camX)); // eased so the arena release does not snap
        if (coastal) residual = followResidual(follow, camX, prevResidual);
      }
      if(coastal && !reducedMotion && !arenaInset)pan=fightPan(combat,camX,viewW,pan);
      if(!journey&&combat.flags.loopComplete&&input.pressed('action')&&!nearDoor()){
        combat.nextLap(); px = prevPx = combat.hero.x - 8;
        camX = prevCam = residual = prevResidual = 0;
        toast='NEXT LAP'; toastT=TOAST_SECS;
      }
      life.step({ simTick: ++lifeTick, cameraX: camX, viewWidth: viewW, events: evs, activeWave: combat.director.active, player:combat.hero });
      if (entranceArt && !demo && entranceLap !== combat.lap && isFerryBoss() && evs.some(ev => ev.type === 'locked')) {
        entranceLap = combat.lap;
        entranceTick = 0;
        skipDelay = startAt?.boss ? 0 : COMBO_GAP;
        entranceFrame = ferryEntranceFrame(0, reducedMotion);
        bgm?.setDucked(true);
        sfx(FERRY_CUES[entranceFrame]);
        combat.hero.queuedAttacks = 0;
        prevPx = px; prevCam = camX;
        prevResidual = residual;
      }
    } else if (flow.name === 'room') {
      walk(dt, (x) => clampX(x, room));
      if (wantsExit(px, { leftHeld: input.held('left'), enter: input.pressed('action') })) {
        sfx('door');
        flow = flowEvent(flow, 'exit', { reducedMotion });
      }
      camX = followCamera({ camX, playerX: px + 8, viewW, worldW: roomView.width });
    }
    const after = visibleScene(flow);
    if (after !== before) onSceneChange(after, before);
    const byDesk=flow.name==='room'&&nearInteract(px,room,64);
    if(!byDesk)captionDismissed=false;
    else if(input.pressed('action'))captionDismissed=false;
    if(byDesk&&!captionDismissed&&!caption){
      caption=createProjectCaption(canvas,{title:room.title,blurb:room.interact.card,href:room.href},()=>{captionDismissed=true;if(expanded)resize();});
      caption.setExpanded(expanded);
    }
    if(caption){
      const changed=caption.setVisible(byDesk&&!captionDismissed);
      if(expanded&&changed)resize();
      if(byDesk&&input.pressed('action')){input.releaseAll();caption.link.focus({preventScroll:true});}
    }
    if (gait && flow.name === 'overworld') {
      if (gait.advance(px, combat.hero.state, combat.hero.z, combat.terry.frames > 0)) sfx('footstep');
    } else if(footstep(px,moving&&(flow.name==='overworld'||flow.name==='room')&&audioUnlocked&&!soundMuted&&!demo))sfx('footstep');
    publish();
    titleGo = false;
    introGesture=false;
    input.endFrame();
  }

  function drawToast() {
    if (!toast || toastT <= 0) return;
    const w = toastWidth(toast) + 10, x = Math.floor((W - w) / 2), y = 76;
    ctx.fillStyle = PALETTE[0]; ctx.fillRect(x - 1, y - 1, w + 2, 21);
    ctx.fillStyle = PALETTE[16]; ctx.fillRect(x, y, w, 19);
    ctx.fillStyle = PALETTE[12]; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + 18, w, 1);
    drawToastText(ctx, toast, x + 5, y + 4, '#ffe27a');
  }
  function drawLevelCard() {
    if (!journey || !['card','end-card'].includes(journey.phase)) return;
    const entering=journey.phase==='card';
    const heading=entering?`LEVEL ${journey.levelNumber}`:'LEVEL CLEAR';
    const detail=entering?journey.stage.name.toUpperCase():(journey.index+1<journey.totalLevels?'NEXT LEVEL':'NEXT LAP');
    const prompt=entering?'ENTER / USE TO BEGIN':'ENTER / USE TO CONTINUE';
    const width=Math.min(W-20,Math.max(184,textWidth(detail)+24));
    const x=Math.floor((W-width)/2),y=48;
    ctx.fillStyle=PAL[0];ctx.fillRect(x,y,width,86);
    ctx.fillStyle=PAL[4];ctx.fillRect(x,y,width,2);ctx.fillRect(x,y+84,width,2);
    drawText(ctx,heading,Math.floor((W-textWidth(heading))/2),y+13,PAL[4]);
    drawText(ctx,detail,Math.floor((W-textWidth(detail))/2),y+35,PAL[3]);
    drawText(ctx,prompt,Math.floor((W-textWidth(prompt))/2),y+61,PAL[3]);
  }

  function render(alpha) {
    // The accumulator still runs while paused. Preserve the exact sub-frame
    // of the walk and camera visible at the moment the player stopped.
    if (paused || guideOpen) alpha = pictureAlpha;
    else pictureAlpha = alpha;
    controls.sync();
    if (entranceFrame !== -1) {
      drawFerryEntrance(ctx, entranceArt, W, H, entranceFrame, entranceTick, reducedMotion, !controls.hasTouchControls && !skipDelay);
      return;
    }
    const scene = visibleScene(flow);
    const titlePrompt = coastal && controls.hasTouchControls ? 'TAP TO START' : 'PRESS ENTER';
    const cardVisible = scene === 'overworld' && journey && (journey.phase === 'card' || journey.phase === 'end-card');
    const cam = scene === 'title' || scene === 'intro' ? 0 : pictureCamera(alpha);
    const scrollBase = worldBase + (scrollCarry ? Math.round(scrollCarry.start * (1 - scrollCarry.ticks / scrollCarry.duration)) : 0);
    const carryingShore = scrollCarry?.shore;
    const approachingShore = currentStage.exit.shore && cam + viewW >= currentStage.exit.shore.start - 24;
    const shore = carryingShore || (approachingShore ? shoreScenery() : null);
    const sceneryStage = shore?.stage || currentStage;
    const sceneryCamera = carryingShore ? cam + scrollBase - scrollCarry.previousBase : cam;
    const sceneryBase = coastal ? 0 : carryingShore ? scrollCarry.previousBase : scrollBase;
    const sceneryEnvironments = shore?.environments || environments;
    const sceneryPier = shore?.pierArt || pierArt;
    const hx = prevPx + (px - prevPx) * alpha;
    ctx.clearRect(0, 0, W, H);
    if (H > BASE_H && !drawPortraitPier(ctx,sceneryPier,sceneryStage,sceneryCamera,W,H,null,sceneryBase)) {
      ctx.fillStyle = '#24211D'; ctx.fillRect(0, BASE_H, W, H - BASE_H);
    }
    const paintTitle = coastalTitle && (scene === 'title' || scene === 'intro')
      ? () => coastalTitle(ctx, { width: W, height: H, hero: heroSprite, enemies: enemySprites, seconds: time,
        reducedMotion, touch: controls.hasTouchControls, prompt:titlePrompt }) : null;
    if (paintTitle && scene === 'title') { paintTitle(); return; }
    const zoomed = scene === 'overworld' || scene === 'room';
    const shoreLayer = coastal && scene === 'overworld' && sceneryEnvironments?.[0].layers.at(-1);
    const shoreOffset = shoreLayer?.panorama ? panoramaOffset(sceneryCamera * WORLD_ZOOM, W,
      shoreLayer.source.width, shoreLayer.panorama, shoreLayer.offset) : null;
    const shoreView = shoreOffset === null ? null : { camera:sceneryCamera, width:W, seconds:time, offset:shoreOffset,
      reducedMotion, departure:life.departureTick };
    let sun;
    if (scene === 'overworld') {
      if (shoreView) sun = coast.backdrop(ctx, sceneryEnvironments[0].layers, shoreView);
      else if (sceneryEnvironments) drawStageBackdrop(ctx, sceneryEnvironments, sceneryStage, sceneryCamera, time, W, BASE_H, null,sceneryBase);
      else drawParallax(ctx, layers.slice(0,3), cam * WORLD_ZOOM, time, W);
      life.draw(ctx, 'far', cam);
      life.draw(ctx, 'mid', cam);
    }
    if (zoomed) {ctx.save();ctx.translate(0,GROUND_Y);ctx.scale(WORLD_ZOOM,WORLD_ZOOM);ctx.translate(0,-GROUND_Y);}
    if (scene === 'intro') {
      drawSequence(ctx, seq, {
        width: W,
        titleArt,
        paintTitle,
        backdrop: (c) => drawParallax(c, layers, time * 8, time, W),
        blinkOn: coastal || Math.floor(seq.t * 2) % 2 === 0,
        prompt: titlePrompt,
      });
    } else if (scene === 'room' && roomView) {
      const ox = roomView.originX(viewW);
      roomView.draw(ctx, cam, { viewW });
      if (heroSprite) heroSprite.draw(ctx, {x:hx+8-cam+ox,y:150,facing,state:moving?'walk':'idle',seconds:moving?walkT:time,reducedMotion});
      else drawHero(ctx, hx - cam + ox, 150 - 24, frame, facing);
      if (flow.name === 'room' && captionDismissed && nearInteract(px, room,64)) roomView.drawPrompt(ctx, cam, true, ox);
    } else {
      // Title: ambient scroll comes from `time` via the sky layer plus a slow camera drift on far layers.
      const drift = scene === 'title' ? time * 8 : 0;
      ctx.save();
      if(!coastal){const sh = combat.fx.shakeOffset();ctx.translate(sh.x, sh.y);}
      if (scene !== 'overworld' || !pierArt) drawParallax(ctx, scene === 'overworld' ? [floor.layer] : layers, cam + drift, time, scene === 'overworld' ? viewW : W);
      if (scene === 'overworld') {
        const doorCx = DOOR_X + 12, heroCx = hx + 8, near = flow.name === 'overworld' && doorAvailable(nearDoor(),combat.director.arena);
        if (!drawPier(ctx,sceneryPier,sceneryStage,sceneryCamera,viewW,null,sceneryBase)) {
          if (depthOn) drawDeck(ctx, cam, viewW, depthBand);
          floor.drawAnimated(ctx, cam, viewW, time, reducedMotion);
        }
        drawGroundSeams(ctx, currentStage.transition.seamTiles, seamImages, cam, viewW);
        if (sun) coast.deck(ctx, shoreView, sun, { stage:sceneryStage, pier:sceneryPier,
          tiles:currentStage.transition.seamTiles, images:seamImages });
        const stride = gait?.sample(alpha);
        const actors = !cardVisible && { hx:heroCx, stride, alpha, frame, sprite:heroSprite, enemySprites, seconds:moving&&!coastal?walkT:time,
          coastal,reducedMotion,viewW,ferryBoss:isFerryBoss() };
        if (actors && sun && coast.wet.length) drawReflections(ctx, combat, cam, actors, coast.wet);
        life.draw(ctx, 'foreground', cam);
        if (!cardVisible) {
          drawTerryPickup(ctx,combat.terry,cam,time,reducedMotion,stickerArt,coastal);
          if(roomsEnabled) doorGlow.draw(ctx, doorCx - cam, GROUND_Y + 2, Math.min(3, breathIndex(time, 5, 4, reducedMotion) + (near ? 1 : 0)));
          if(roomsEnabled) drawRoomDoor(ctx, DOOR_X - cam, DOOR_LABEL, near, doorArt, { time, reduced: reducedMotion });
          const lightAt = shoreOffset === null ? null : worldX => coastalLightAt(shoreOffset + (worldX - cam) * WORLD_ZOOM);
          const shoreLight = lightAt?.(heroCx);
          const heroLane = coastalLane(stride?.z ?? combat.hero.z, coastal && combat.depth);
          if (shoreLight) {
            for (const e of combat.enemies) {
              const p = enemySprites?.pose?.(e, alpha) ?? e;
              drawFootShadow(ctx, e, p.x - cam, GROUND_Y, lightAt(p.x), coastalLane(p.z, combat.depth));
            }
            drawFootShadow(ctx, combat.hero, heroCx - cam, GROUND_Y, shoreLight, heroLane);
          } else heroShadow.draw(ctx, Math.round(heroCx - cam), GROUND_Y + heroLane + 2 + combat.hero.y);
          const gap = Math.abs(heroCx - doorCx);
          const rim = shoreLight || (roomsEnabled && gap < RIM_RANGE ? { side: Math.sign(doorCx - heroCx) || 1, index: Math.min(3, Math.floor((1 - gap / RIM_RANGE) * 4)) } : {side:1,index:0});
          drawFighters(ctx, combat, cam, { ...actors, lightAt, rim });
          life.draw(ctx, 'front', cam);
        }
      } else {
        const showPrompt = coastal || reducedMotion || Math.floor(time * 2) % 2 === 0;
        if (titleArt) drawTitleCard(ctx,titleArt,W,showPrompt,{seconds:time,reducedMotion,prompt:titlePrompt});
        else if (showPrompt) {
          const x = Math.floor((W - textWidth(titlePrompt)) / 2), y = 84;
          drawText(ctx, titlePrompt, x + 1, y + 1, '#0e0b1a');
          drawText(ctx, titlePrompt, x, y, '#f7f4e8');
        }
      }
      ctx.restore();
    }
    if (zoomed) ctx.restore();
    if (scene === 'overworld' && !cardVisible) {
      if (coastalHud) coastalHud.draw(ctx,combat,currentStage,hudWidth,heroSprite,enemySprites,paused,Math.round((hx+8-cam)*WORLD_ZOOM));
      else drawHud(ctx,combat,W,nearDoor());
      if (combat.director.arena) drawEdgeArrows(ctx, offscreenCounts(combat.enemies, cam, viewW), W);
    }
    if (zoomed && !cardVisible) drawToast();
    if (scene === 'overworld') drawLevelCard();
    if (paused && !coastal) {
      ctx.fillStyle = 'rgba(14,11,26,0.6)'; ctx.fillRect(0, 0, W, H);
      const label = 'PAUSED', x = Math.floor((W - textWidth(label)) / 2);
      drawText(ctx, label, x + 1, 85, '#0e0b1a'); drawText(ctx, label, x, 84, '#f7f4e8');
    }
    const cover = Math.max(fadeCover(flow),demo?.cover||0);
    if (cover > 0) {
      ctx.fillStyle = coverPattern(Math.min(16, Math.round(cover * 16)));
      ctx.fillRect(0, 0, W, H);
    }
    if (lapCover) {
      const halfway = lapCover.duration / 2;
      if (lapCover.ticks < halfway) { ctx.clearRect(0, 0, W, H); ctx.drawImage(lapCover.oldFrame, 0, 0, W, H); }
      const strength = lapCover.ticks < halfway ? lapCover.ticks / halfway : (lapCover.duration - lapCover.ticks) / halfway;
      ctx.fillStyle = coverPattern(Math.min(16, Math.round(strength * 16)));
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Music: created only here; started inside the real gesture handlers below (never from the loop).
  // An embedded playtest track is already on the device.
  const saveData = globalThis.navigator?.connection?.saveData && !/^(data|blob):/i.test(music);
  const bgm = music && !saveData ? createMusic({ url: music }) : null;
  container.dataset.music = soundMuted?'muted':'idle';
  const setMusicState = (s) => { container.dataset.music = s; onMusicState(s); };
  const atTitleCard = () => flow.name === 'title' || (flow.name === 'intro' && seq.atTitle());
  function resumeLevelSound(gesture) {
    if (gesture) resumeAudioFromGesture();
    if (!bgm) {
      if (container.dataset.music!=='off') setMusicState('off');
      return;
    }
    // A muted Start creates no audio. Unmute must open both devices on that click.
    const result = gesture && !bgm.started ? bgm.start() : bgm.fadeIn(gesture ? 0 : 600);
    result?.then(state => {
      if (!destroyed && !demo && !soundMuted && !soundHeld() && bgm.state===state &&
          (state==='playing'||state==='blocked')) setMusicState(state);
    });
  }
  function musicGesture() {
    if (destroyed || soundHeld() || demo) return;
    audioUnlocked=true;muteEffects(soundMuted);
    if(!soundMuted)resumeLevelSound(true);
    // A direct chapter start can open on the first shot. Do not count time
    // spent opening the sound device against that shot's six-second sequence.
    if (playtestStart && atTitleCard()) loop.rebase();
    onMuteChange(soundMuted);
  }
  function introSound(allowAutoplay=false){
    audioUnlocked=true;muteEffects(soundMuted);
    if(!allowAutoplay)resumeAudioFromGesture();
    if(!soundMuted){
      const started=startTitleMusic({allowAutoplay});
      if(!isAudioRunning())setMusicState('blocked');
      started.then(ok=>{if(!destroyed&&!demo&&!soundMuted&&!soundHeld()&&(flow.name==='intro'||flow.name==='title'))setMusicState(ok?'playing':'blocked');});
    }
  }
  const needsSoundRestart=()=>flow.name==='intro'&&!seq.atTitle()&&!audioUnlocked;
  canvas.addEventListener('keydown', (e) => {
    if (coastal && (e.key === 'p' || e.key === 'P')) {
      if (canPause() && !e.repeat && !e.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        togglePause();
      }
      return;
    }
    if (coastal && paused) { input.releaseAll(); return; }
    if(flow.name==='overworld'&&!e.repeat)musicGesture();
    if((e.key==='Enter'||e.key===' '||e.key==='e'||e.key==='E')&&!e.repeat){
      if(needsSoundRestart()){introGesture=true;introSound();startIntro();}
      else if(atTitleCard() && input.pressed('action'))musicGesture();
    }
  });
  // Click/tap on the title card also starts. Touch only grants user activation on pointerup/click (not
  // pointerdown), so the music starts from `click`; `downAtTitle` keeps the tap that skips the intro from
  // also leaving the title card. The scene change itself runs in update() like the keyboard path.
  let downAtTitle = false, titleGo = false;
  canvas.addEventListener('pointerdown', () => {
    downAtTitle = atTitleCard();
    if (!downAtTitle && flow.name === 'intro'&&audioUnlocked) seq.skip();
  });
  function clickGame() {
    if(needsSoundRestart()){introGesture=true;introSound();startIntro();}
    else if (downAtTitle && atTitleCard()) { musicGesture(); titleGo = true; }
    else if(flow.name==='overworld')musicGesture();
    downAtTitle = false;
  }
  canvas.addEventListener('click',clickGame);

  function setMuted(b) {
    soundMuted=!!b;
    try{globalThis.localStorage?.setItem('cc-sidescroller:muted',soundMuted?'1':'0');}catch{}
    if (bgm && bgm.isMuted()!==soundMuted) bgm.setMuted(soundMuted,{resume:false});
    if (!soundMuted) audioUnlocked=true;
    else setMusicState('muted');
    syncAudio(true);
    if (paused) publish();
    onMuteChange(soundMuted);
  }

  const dialogue=createDialogue(stage,canvas,coastal);
  const controls=createTouchControls(container,canvas,input,{
    onPress(){
      if(demo){demo.stop();demo=null;restoreDemoCombat();}
      return flow.name==='overworld'||flow.name==='room';
    },
    onGesture(action){
      if(action==='action'&&(flow.name==='intro'||flow.name==='title')){
        if(flow.name==='intro'&&!seq.atTitle()&&audioUnlocked)seq.skip();
        else{downAtTitle=atTitleCard();clickGame();}
      }
      else if(flow.name==='overworld'||flow.name==='room')musicGesture();
    },
    onClose:()=>collapse(),
    onExit,
    force:touch,
    portraitFloor:coastal,
    keyboardPause:coastal,
    onPause:togglePause,
    onGuide:coastal ? open=>{
      guideOpen=open;
      syncAudio(true);
      publish();
    } : null,
    onExpand:()=>expand(),
    onMute:()=>setMuted(audioUnlocked&&!soundMuted&&!needsSoundGesture()),
    onLayout:()=>resize(),
  });

  // Expand: fixed, dimmed overlay; the canvas integer-scales to the viewport (letterboxed).
  let expanded = false, savedCss = '', placeholder = null, returnFocus = null,inertSiblings=[];
  function expand() {
    if (expanded) return;
    expanded = true;
    returnFocus = document.activeElement;
    const r = container.getBoundingClientRect();
    placeholder = document.createElement('div'); // keep the page layout from collapsing
    placeholder.style.cssText = `width:${r.width}px;height:${r.height}px;`;
    placeholder.setAttribute('aria-hidden', 'true');
    container.before(placeholder);
    savedCss = container.style.cssText;
    container.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow-x:hidden;overflow-y:auto;background:rgba(14,11,26,0.97);';
    canvas.style.margin = 'auto';
    container.dataset.expanded='true';
    controls.setExpanded(true);
    caption?.setExpanded(true);
    for(let node=container;node&&node!==document.body;node=node.parentElement){
      for(const sibling of node.parentElement.children){if(sibling===node)continue;inertSiblings.push([sibling,sibling.inert]);sibling.inert=true;}
    }
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-modal', 'true');
    container.setAttribute('aria-label', 'Game');
    document.addEventListener('keydown', onEsc, true);
    container.addEventListener('click', onBackdrop);
    resize();
    canvas.focus({ preventScroll: true });
    onExpandChange(true);
  }
  function collapse() {
    if (!expanded) return;
    expanded = false;
    delete container.dataset.expanded;
    controls.setExpanded(false);
    caption?.setExpanded(false);
    document.removeEventListener('keydown', onEsc, true);
    container.removeEventListener('click', onBackdrop);
    container.style.cssText = savedCss;
    canvas.style.margin = '0 auto';
    container.removeAttribute('role'); container.removeAttribute('aria-modal'); container.removeAttribute('aria-label');
    for(const [node,previous] of inertSiblings)node.inert=previous;inertSiblings=[];
    placeholder?.remove(); placeholder = null;
    resize();
    const rf = returnFocus; returnFocus = null;
    if (rf && rf !== canvas && rf.isConnected) rf.focus({ preventScroll: true }); else canvas.blur();
    onExpandChange(false);
  }
  function onEsc(e) {
    if(guideOpen)return; // The native dialog owns Tab and Escape.
    if(e.key==='Tab'){
      const targets=[...container.querySelectorAll('canvas,a[href],button')].filter(el=>!el.disabled&&el.getClientRects().length);
      const first=targets[0],last=targets.at(-1),active=document.activeElement;
      if(!container.contains(active)||(e.shiftKey&&active===first)||(!e.shiftKey&&active===last)){e.preventDefault();(e.shiftKey?last:first)?.focus({preventScroll:true});}
      return;
    }
    if (e.key !== 'Escape') return;
    if(controls.closeHelp()){e.preventDefault();e.stopPropagation();return;}
    if(document.activeElement?.closest('.cc-project-caption'))return;
    e.preventDefault(); e.stopPropagation();
    collapse();
  }
  function onBackdrop(e) { if (e.target === container) collapse(); }

  const loop = createLoop({ update, render });

  // Pause conditions.
  function syncAudio(gesture = false) {
    if (destroyed) return;
    muteEffects(soundMuted || soundHeld());
    if (soundMuted || !audioUnlocked || demo) return;
    if (soundHeld()) {
      bgm?.fadeOut(0);
      setMusicState('idle');
    } else if (flow.name==='intro'||flow.name==='title') introSound();
    else resumeLevelSound(gesture);
  }
  function sync() {
    if (visible && docVisible) loop.start();
    else { loop.stop(); controls.release(); }
    syncAudio();
  }
  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; sync(); })
    : null;
  io?.observe(container);
  const onVis = () => { docVisible = !document.hidden; sync(); };
  document.addEventListener('visibilitychange', onVis);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(container);ro?.observe(stage);
  function resize() {
    const w = container.clientWidth || BASE_W;
    if(expanded){container.style.paddingTop=`${caption?.height||0}px`;container.style.boxSizing='border-box';}
    stage.style.minHeight=`${BASE_H/(globalThis.devicePixelRatio||1)}px`;
    // Portrait phones get extra floor below the unchanged gameplay band.
    const dpr = globalThis.devicePixelRatio || 1;
    // A phone held sideways has the controls over the bottom corners: keep fights 40 world units in from each side.
    arenaInset = globalThis.matchMedia?.('(orientation: landscape) and (max-height: 600px) and (any-pointer: coarse)').matches ? 40 : 0;
    combat.setArenaInset(arenaInset);
    const tall = wide && w < 700 && (globalThis.matchMedia?.('(orientation: portrait)').matches ?? false);
    stage.style.height = tall && !expanded ? `${tallStageHeight(w, dpr)}px` : '';
    const availableH=stage.clientHeight||BASE_H;
    if (wide) {
      const r = applyWide(canvas, w, availableH, dpr, { tall });
      W = r.width; H = r.height;
    } else {
      applyScale(canvas, w, availableH); H = BASE_H;
    }
    viewW = worldViewWidth(W);
    pan=prevPan=0;
    residual = prevResidual = 0;
    const arena=combat.resize(viewW);
    if(arena&&flow.name==='overworld'){camX=arena.camX;prevCam=camX;px=combat.hero.x-8;prevPx=px;}
    ctx.imageSmoothingEnabled = false; // resetting size clears context state
    controls.layout();
    hudWidth=W;
    if(coastal && arenaInset) {
      // The compact landscape toolbar floats over the canvas. Convert its
      // actual left edge from CSS pixels to the native HUD coordinate space.
      const tools=container.querySelector('.cc-game-tools')?.getBoundingClientRect();
      const picture=canvas.getBoundingClientRect();
      if(tools && picture.width && tools.bottom>picture.top && tools.left>picture.left) {
        hudWidth=Math.min(W,Math.floor((tools.left-picture.left)*W/picture.width));
      }
    }
  }
  if(autoplayIntro)startIntro();
  resize();
  sync();

  return {
    input,
    get combat(){return combat;},
    get currentStage(){return currentStage;},
    get stageFlow(){return journey;},
    playIntro() { startIntro(); sync(); },
    enableSound(){soundMuted=false;audioUnlocked=true;muteEffects(false);bgm?.setMuted(false,{resume:false});try{globalThis.localStorage?.setItem('cc-sidescroller:muted','0');}catch{}if(flow.name==='intro'||flow.name==='title')introSound(true);onMuteChange(false);},
    expand,
    collapse,
    isExpanded: () => expanded,
    isMuted: () => soundMuted,
    setMuted,
    destroy() {
      destroyed = true; heroSprite = null;enemySprites=null;
      demo?.stop(); demo = null; restoreDemoCombat();
      stopTitleMusic();stopEffects();muteEffects(true);
      bgm?.destroy();
      collapse();
      loop.stop();
      caption?.destroy();
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      input.destroy();
      controls.destroy();
      dialogue.destroy();
      stage.remove();container.classList.remove('cc-game-shell');
    },
  };
}
