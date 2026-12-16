import { PAL } from '../engine/pal.js';
import { shadeSpectator, wildlifeResponse } from './shore-life.js';

const BEHAVIOURS = new Set(['loop','fly','walk','wander','perch','watch']);
const LAYERS = new Set(['far','mid','foreground','front']);
const REACTIONS = new Set(['hit', 'knockdown', 'wave-cleared', 'boss-entry']);
const WATCH_RADIUS = 112;
export const LIFE_CAP = 12;
const triangle = n => 1 - Math.abs((n % 2 + 2) % 2 - 1);
const flightPhase = (entry, tick) => tick * (entry.speed || .2) / entry.range;
const scrollFactor = entry => entry.scrollFactor ?? (entry.layer === 'far' ? .2 : entry.layer === 'mid' ? .6 : entry.layer === 'front' ? 1.22 : 1);
const inWorld = layer => layer === 'foreground' || layer === 'front';
const visible = (x, cameraX, width, margin = 24) => x >= cameraX - margin && x <= cameraX + width + margin;

export function lifePosition(entry, tick, worldWidth, reducedMotion = false) {
  const t = reducedMotion ? 0 : tick;
  if (entry.behaviour === 'fly' && entry.range) return entry.x + triangle(flightPhase(entry, t)) * entry.range;
  if (entry.behaviour === 'fly' || entry.behaviour === 'walk') return ((entry.x + t * (entry.speed || 0.2)) % worldWidth + worldWidth) % worldWidth;
  if (entry.behaviour === 'wander') return entry.x + Math.round((triangle(t * (entry.speed || .005)) - .5) * (entry.range || 24));
  return entry.x;
}
function combatSignal(ev, activeWave) {
  if (ev.type === 'hit') return ev.heavy ? 'knockdown' : 'hit';
  if (ev.type === 'cleared') return 'wave-cleared';
  if (ev.type === 'locked' && activeWave?.boss) return 'boss-entry';
}
export function combatLifeSignals(events, activeWave) {
  return events.map(event => combatSignal(event, activeWave)).filter(Boolean);
}

const duration = frames => frames.reduce((total, [, ticks]) => total + ticks, 0);

function timedFrame(frames, elapsed) {
  for (const [index, ticks] of frames) {
    if (elapsed < ticks) return index;
    elapsed -= ticks;
  }
  return frames.at(-1)[0];
}

function startReaction(work, frames, start) {
  work.reaction = { frames, start };
  work.resume = start + duration(frames);
}

function updateWork(entry, work, tick, cues) {
  if (work.pendingClear && tick >= work.resume) {
    startReaction(work, work.pendingClear, work.resume);
    work.pendingClear = null;
  }
  for (const { event, signal, environment } of cues) {
    const frames = entry.reactionFrames?.[signal];
    if (!frames || (entry.environment && environment && entry.environment !== environment)) continue;
    if (signal === 'hit' || signal === 'knockdown') {
      const center = entry.x + entry.frameWidth / (2 * (entry.density || 1));
      // Allow the prop to fall and be picked up once per reaction, even in a combo.
      if (!event.byHero || !Number.isFinite(event.x) || Math.abs(event.x - center) > WATCH_RADIUS || tick < work.resume) continue;
    }
    if (signal === 'wave-cleared' && tick < work.resume) {
      work.pendingClear = frames;
      continue;
    }
    startReaction(work, frames, tick);
  }
}

function workFrame(entry, work, tick) {
  if (tick < work.resume) return timedFrame(work.reaction.frames, tick - work.reaction.start);
  return timedFrame(entry.workFrames, (tick - work.resume) % work.period);
}
function placeholder(ctx, kind, x, y, frame, reaction) {
  const c = kind.split(':')[1];
  ctx.fillStyle = PAL[0];
  if (c === 'bird') {
    ctx.fillRect(x-3,y-1,7,2);ctx.fillRect(x,y-3,2,3);
    ctx.fillStyle=PAL[3];ctx.fillRect(x-2,y-2,5,2);if(frame)ctx.fillRect(x-4,y-3,2,1);
  } else if (c === 'crab') {
    ctx.fillRect(x-3,y-2,7,4);ctx.fillStyle=PAL[5];ctx.fillRect(x-2,y-2,5,3);
    ctx.fillRect(x-5,y-4-(frame?1:0),2,2);ctx.fillRect(x+4,y-4+(frame?1:0),2,2);
  } else if (c === 'lamp') {
    ctx.fillRect(x,y-9,2,10);ctx.fillStyle=PAL[4];ctx.fillRect(x-2,y-10,6,3);
  } else {
    ctx.fillRect(x-2,y-8,5,9);ctx.fillStyle=PAL[2];ctx.fillRect(x-1,y-7,3,6);
    ctx.fillStyle=PAL[3];ctx.fillRect(x-1,y-10,3,3);
    if(reaction){ctx.fillStyle=PAL[4];ctx.fillRect(x+4,y-13,2,3);}
  }
}
export function createLivingWorld(stage, { reducedMotion = false } = {}) {
  const entries = stage.life.map((entry,i) => ({ ...entry, key:i }));
  const coastal = stage.id === 'coastal-loop';
  const wildlife = new Map(entries.filter(e => coastal && ['fly','wander'].includes(e.behaviour)).map(e => [e.key, {}]));
  let departure = null;
  const sheets = new Map();
  const routines = new Map(entries.filter(entry => entry.workFrames).map(entry => [
    entry.key, { period: duration(entry.workFrames), resume: 0, reaction: null, pendingClear: null },
  ]));
  let tick = 0, active = [], reaction = null, reactionUntil = 0;
  let reactionEnvironment;
  const loadSheets = async () => {
    const names = [...new Set(entries.map(e => e.spriteSheet).filter(name => !name.startsWith('placeholder:')))];
    await Promise.all(names.map(name => new Promise((resolve,reject) => {
      const image = new Image();
      image.onload=()=>{
        try {
          const worker = coastal && entries.find(e => e.spriteSheet === name && e.workFrames);
          sheets.set(name, worker ? shadeSpectator(image, worker) : image);
          resolve();
        } catch (error) { reject(error); }
      };
      image.onerror=()=>reject(new Error(`Life sheet unavailable: ${name}`));
      image.src=new URL(`../../${name}`,import.meta.url).href;
    })));
  };
  return {
    loadSheets,
    step({ simTick, cameraX, viewWidth, events = [], activeWave = null, player = null }) {
      tick = simTick;
      if (coastal && departure === null && events.some(ev => ev.type === 'complete')) departure = tick;
      const cues = events.flatMap(event => {
        const signal = combatSignal(event, activeWave);
        if (!signal) return [];
        const environment = event.type === 'cleared'
          ? stage.waves?.find(wave => wave.id === event.flag)?.environment ?? activeWave?.environment
          : activeWave?.environment;
        return [{ event, signal, environment }];
      });
      if (cues.length) {
        const last = cues.at(-1);
        reaction = last.signal;
        reactionUntil = tick + 90;
        reactionEnvironment = last.environment;
      }
      if (!reducedMotion) {
        for (const [key, work] of routines) updateWork(entries[key], work, tick, cues);
      }
      // Placement in world space lets animals and onlookers from neighbouring
      // environments coexist while the scenery changes around them.
      active = entries.map(entry => {
        let x = lifePosition(entry,tick,stage.worldWidth,reducedMotion);
        const factor = scrollFactor(entry), memory = wildlife.get(entry.key);
        const response = memory && !reducedMotion && wildlifeResponse(entry, memory,
          { tick, x, cameraX, factor, player, cues });
        if (response) x += response.dx;
        return { entry, x, response, screenWorldX: x - cameraX * factor };
      })
        .filter(item => visible(item.screenWorldX,0,viewWidth,Math.max(24,(item.entry.frameWidth || 0) / 2)))
        .sort((a,b) => Math.abs(a.screenWorldX-viewWidth/2)-Math.abs(b.screenWorldX-viewWidth/2) || a.entry.key-b.entry.key)
        .slice(0,LIFE_CAP);
      return active;
    },
    draw(ctx, layer, cameraX) {
      for (const {entry,x,response} of active) {
        if (entry.layer !== layer) continue;
        const sx = Math.round((x - cameraX * scrollFactor(entry)) * (inWorld(layer) ? 1 : 2));
        const phase = !reducedMotion && entry.behaviour === 'fly' && entry.range ? flightPhase(entry, tick) : 0;
        const sy = entry.y - Math.round(4 * Math.sin(phase * Math.PI)) - (response?.lift || 0);
        const work = routines.get(entry.key);
        const frame = reducedMotion ? 0 : response ? response.frame : work
          ? workFrame(entry, work, tick) : Math.floor(tick / (entry.frameTicks || 24)) % (entry.frames || 2);
        const reacting = !reducedMotion && !work && entry.behaviour === 'watch' && reaction && tick < reactionUntil &&
          (!entry.reactionFrames || !entry.environment || !reactionEnvironment || entry.environment === reactionEnvironment);
        const sheet = sheets.get(entry.spriteSheet);
        if (sheet) {
          const fw = entry.frameWidth || sheet.height, fh = entry.frameHeight || sheet.height;
          const count = Math.max(1, Math.floor(sheet.width / fw));
          const pose = reacting ? (entry.reactionFrames ? entry.reactionFrames[reaction] : 2) : undefined;
          const index = Math.min(pose ?? (frame % count), count - 1);
          const density = entry.density || 1;
          const renderedHeight = work ? sheet.height : fh;
          if (response?.flip ?? phase % 2 >= 1) {
            ctx.save(); ctx.translate(sx + fw / density, 0); ctx.scale(-1, 1);
            ctx.drawImage(sheet, index * fw, 0, fw, fh, 0, sy - fh / density, fw / density, fh / density);
            ctx.restore();
          } else {
            ctx.drawImage(sheet, index * fw, 0, fw, renderedHeight, sx, sy - fh / density, fw / density, renderedHeight / density);
          }
        } else if (entry.spriteSheet.startsWith('placeholder:')) placeholder(ctx,entry.spriteSheet,sx,sy,frame,reacting);
      }
    },
    get activeCount() { return active.length; },
    get departureTick() { return departure === null ? null : reducedMotion ? 180 : tick - departure; },
    get reaction() { return tick < reactionUntil ? reaction : null; },
  };
}

const validWorkFrames = (frames, count) => Array.isArray(frames) && frames.length > 0 &&
  frames.every(row => Array.isArray(row) && row.length === 2 &&
    Number.isInteger(row[0]) && row[0] >= 0 && row[0] < count &&
    Number.isInteger(row[1]) && row[1] > 0);

export function validateLife(entries, environmentIds = []) {
  return Array.isArray(entries) && entries.every(e => e && LAYERS.has(e.layer) && BEHAVIOURS.has(e.behaviour) &&
    (!e.environment || environmentIds.includes(e.environment)) &&
    typeof e.spriteSheet === 'string' && (e.spriteSheet.startsWith('placeholder:') ||
      (e.spriteSheet.startsWith('art/') && !e.spriteSheet.includes('..'))) &&
    Number.isFinite(e.x) && Number.isFinite(e.y) &&
    (e.density === undefined || (Number.isFinite(e.density) && e.density > 0)) &&
    (e.range === undefined || (Number.isFinite(e.range) && e.range > 0)) &&
    (e.scrollFactor === undefined || (Number.isFinite(e.scrollFactor) && e.scrollFactor >= 0 && e.scrollFactor <= 2)) &&
    (e.frames === undefined || (Number.isInteger(e.frames) && e.frames > 0)) &&
    (e.frameTicks === undefined || (Number.isInteger(e.frameTicks) && e.frameTicks >= 20)) &&
    (e.workFrames === undefined || (e.behaviour === 'watch' && Number.isInteger(e.frameWidth) &&
      e.frameWidth > 0 && validWorkFrames(e.workFrames, e.frames))) &&
    (e.reactionFrames === undefined || (e.behaviour === 'watch' && e.reactionFrames &&
      typeof e.reactionFrames === 'object' && !Array.isArray(e.reactionFrames) &&
      Object.entries(e.reactionFrames).every(([signal, frames]) => REACTIONS.has(signal) &&
        (e.workFrames ? validWorkFrames(frames, e.frames) : Number.isInteger(frames) && frames >= 0)))));
}
