import {createRimCache, drawReflection, reflectionCache} from './light.js';
import { PAL } from './pal.js';
import {TERRY_CHARGE_FRAMES,HERO,COMMON} from '../combat/data.js';
import {loadFerryAtlas,timedStudyFrame} from './ferry-study.js';

// First tick on which the fixed-step hop returns to the deck.
export const landingTick = move => Math.ceil(-2 * move.launchVy / COMMON.gravity - 1);

export function heroFrame(atlas, {state='idle', seconds=0, tick=0, move, reducedMotion=false,transformTick=null,coastal=false, stride}) {
  if(transformTick!==null&&atlas.animations.transform){
    const frames=atlas.animations.transform.frames;
    return frames[reducedMotion?frames.length-1:Math.min(frames.length-1,Math.floor(transformTick*frames.length/TERRY_CHARGE_FRAMES))];
  }
  if (move && (state.startsWith('attack') || state === 'jumpkick')) {
    if (coastal && !reducedMotion && tick >= move.startup + move.active) {
      if (move.launchVy) {
        const landed = tick - landingTick(move);
        if (landed < 0) return atlas.animations.kick.frames[1];
        if (landed < 4) return atlas.animations.dodge.frames[1];
      } else if (tick >= move.startup + move.active + 8) return atlas.animations.idle.frames[0];
    }
    const index=tick===0 ? 0 : tick<move.startup ? 1 : tick<move.startup+move.active ? 2 : 3;
    const animation=state==='attack2'?'punch2':state==='attack3'||state==='jumpkick'?'kick':'punch1';
    return atlas.animations[animation].frames[index];
  }
  const reaction=['hit','dodge','knockdown','getup','dead'].includes(state);
  if(reaction){
    const name=['getup','dead'].includes(state)?'knockdown':state,frames=atlas.animations[name].frames;
    const duration=state==='hit'?COMMON.hitstun:state==='dodge'?HERO.dodge.duration:state==='getup'?COMMON.knockdown.getup:COMMON.knockdown.duration;
    let index=Math.min(frames.length-1,Math.floor(tick*frames.length/duration));
    if (coastal && !reducedMotion && (state === 'dead' || state === 'knockdown')) {
      index = tick < 3 ? 0 : tick < 8 ? 1 : tick < 12 ? 2 : 3;
    } else if(state==='dead')index=frames.length-1;
    else if(state==='getup')index=frames.length-1-index;
    else if(reducedMotion)index=state==='dodge'?Math.floor(frames.length/2):frames.length-1;
    return frames[index];
  }
  if (coastal && state === 'walk') {
    if (reducedMotion) return atlas.animations.idle.frames[0];
    const walk = atlas.animations.coastalWalk;
    if (walk && stride) return walk.frames[stride.frame];
    // The title and older six-pose atlases use their own frame clock.
    const {frames, fps} = walk ?? atlas.animations.walk;
    return frames[Math.floor(tick * fps / 60) % frames.length];
  }
  const animation=atlas.animations[state==='walk'?'walk':'idle'];
  const index=reducedMotion || !['idle','walk'].includes(state) ? 0 : Math.floor(seconds*animation.fps)%animation.frames.length;
  return animation.frames[index];
}

// Sheet pixels per world unit (hero.json "density"; absent = 1). The draw is compensated by 1/density so the
// on-screen size is unchanged; with an integer zoom divisible by density each sprite pixel stays a whole canvas pixel.
export const atlasDensity = (atlas) => atlas.density || 1;
export const spritePixelRatio = (zoom, atlas) => zoom / atlasDensity(atlas);

// Change selected existing material colours, preserving the ink and alpha in every pose.
const MATERIAL_LIGHT = {
  warm: [[31,14],[3,13],[28,14]],
  cool: [[31,3],[3,23],[26,25],[2,22]],
  night: [[4,27],[28,14],[31,23],[3,22],[26,25],[25,24],[2,22],[29,16],[18,17]],
};
const rgb = value => parseInt(value.slice(1), 16);
const materialMaps = Object.fromEntries(Object.entries(MATERIAL_LIGHT).map(([grade, pairs]) =>
  [grade, new Map(pairs.map(([a,b]) => [rgb(PAL[a]), rgb(PAL[b])]))]));
const coverage = [0, 2, 3, 1];
const jacketYellow = rgb(PAL[4]), jacketOchre = rgb(PAL[27]);
const charcoal = rgb(PAL[29]);

// The shared sunset colours join daylight and night on both sides of a crossing.
export function heroMaterialColor(original, grade, amount, x, y) {
  const palette = coverage[(y & 1) * 2 + (x & 1)] < amount ? materialMaps[grade] : materialMaps.warm;
  return palette.get(original) ?? original;
}

// Give the sun-facing edge of each existing yellow cloth shape a single warm band.
export function jacketColor(position, width, lightSide, shade) {
  const depth = lightSide > 0 ? width - 1 - position : position;
  return depth < Math.round(width * (8 - shade) / 8) ? jacketYellow : jacketOchre;
}

function gradedFrameCache(make, sheetWidth, data) {
  const cache = new Map();
  const pixelColor = src => (data[src] << 16) | (data[src + 1] << 8) | data[src + 2];
  return (frame, {grade, amount, jacketShade, jacketSide}, facing) => {
    const partial = grade === 'night' && amount > 0 && jacketShade < 8;
    const lightSide = partial ? jacketSide * facing : 0;
    const key = `${frame.name}|${grade}|${amount}|${jacketShade}|${lightSide}`;
    if (cache.has(key)) return cache.get(key);
    const [canvas, context] = make(frame.w, frame.h);
    const pixels = context.createImageData(frame.w, frame.h);
    for (let y = 0; y < frame.h; y++) {
      const row = ((frame.y + y) * sheetWidth + frame.x) * 4;
      let start = 0, end = 0;
      for (let x = 0; x < frame.w; x++) {
        const src = row + x * 4, dst = (y * frame.w + x) * 4;
        const original = pixelColor(src);
        let lit = heroMaterialColor(original, grade, amount, x, y);
        if (partial && (original === jacketYellow || original === charcoal)) {
          if (x >= end) {
            start = x; end = x + 1;
            while (end < frame.w && pixelColor(row + end * 4) === original) end++;
          }
          if (original === jacketYellow) lit = jacketColor(x - start, end - start, lightSide, jacketShade);
          else {
            const depth = lightSide > 0 ? end - 1 - x : x - start;
            lit = depth < Math.round((end - start) * amount / 4) ? materialMaps.night.get(original) : charcoal;
          }
        }
        pixels.data[dst] = lit >> 16; pixels.data[dst + 1] = (lit >> 8) & 255;
        pixels.data[dst + 2] = lit & 255; pixels.data[dst + 3] = data[src + 3];
      }
    }
    context.putImageData(pixels, 0, 0);
    if (cache.size >= 48) cache.delete(cache.keys().next().value);
    cache.set(key, canvas);
    return canvas;
  };
}

// fx (optional): {rimFor(frame, spriteSide, index) -> canvas} for the warm door rim; pose.rim = {side:+-1 (screen), index 0..3}.
// World units the sprite sits below the nominal feet line so boots meet the walkway instead of floating over it (Matt, 2026-11-05).
export const FOOT_DROP=3;

// Native-pixel offsets keep the rear boot planted as the shoulder comes
// through. The power sheet's punches are drawn farther back in their cells.
function heroAdvance({state, move, tick, power}) {
  if (state === 'dodge') return [-1,-3,-5,1,3,4,5,5,4,3,2,1][tick] || 0;
  if (!move) return 0;
  const contact = tick - move.startup;
  if (contact < 0) return contact === -1 ? -2 : 0;
  const reach = state === 'attack3' ? 8 : power ? 15 : state === 'attack2' ? 8 : 5;
  const follow = contact - move.active;
  if (follow < 0) return reach;
  // Tuck the heel back during descent, then settle both feet.
  if (move.launchVy) return Math.max(0, reach - follow);
  return Math.max(0, Math.min(5, reach) - follow);
}

export function drawHeroSprite(ctx,image,atlas,pose,fx=null,powered=null,studyFrame=null) {
  if(pose.power&&powered){image=powered.image;atlas=powered.atlas;fx=null;}
  const frame=studyFrame || heroFrame(atlas,pose), k=1/atlasDensity(atlas);
  const anchor=frame.anchor ?? atlas.anchor;
  const advance = pose.coastal && !pose.reducedMotion ? heroAdvance(pose) * pose.facing : 0;
  if (pose.wet) return drawReflection(ctx, pose.wet, fx?.profile(frame,anchor),
    pose.x + advance*k, pose.y + FOOT_DROP, pose.facing);
  ctx.save();
  ctx.imageSmoothingEnabled=false;
  if (pose.coastal) {
    ctx.translate((Math.round(pose.x/k)+advance)*k,Math.round(pose.y/k)*k+FOOT_DROP);
  } else ctx.translate(Math.round(pose.x),Math.round(pose.y)+FOOT_DROP);
  ctx.scale(pose.facing<0?-1:1,1);
  if (pose.flashing) ctx.globalAlpha=.45;
  ctx.scale(k,k);
  const opacity=ctx.globalAlpha??1;
  const composite=ctx.globalCompositeOperation||'source-over';
  if(pose.power&&atlas.animations.aura){
    const aura=atlas.animations.aura,af=aura.frames[pose.reducedMotion?0:Math.floor(pose.seconds*aura.fps)%aura.frames.length];
    ctx.globalAlpha=opacity*.65;ctx.globalCompositeOperation='screen';
    ctx.drawImage(image,af.x,af.y,af.w,af.h,-atlas.anchor.x,-atlas.anchor.y,af.w,af.h);
  }
  ctx.globalAlpha=opacity;ctx.globalCompositeOperation=composite;
  drawLitFrame(ctx, image, frame, anchor, fx, pose.rim, pose.facing < 0 ? -1 : 1);
  if(pose.power&&atlas.animations['aura-front']){
    const aura=atlas.animations['aura-front'],af=aura.frames[pose.reducedMotion?0:Math.floor(pose.seconds*aura.fps)%aura.frames.length];
    ctx.globalAlpha=opacity*.45;ctx.globalCompositeOperation='screen';
    ctx.drawImage(image,af.x,af.y,af.w,af.h,-atlas.anchor.x,-atlas.anchor.y,af.w,af.h);
    ctx.globalAlpha=opacity;ctx.globalCompositeOperation=composite;
  }
  ctx.restore();
}

// Hero and opponents share the same incident light. Transform screen direction
// into sheet coordinates so the lit edge stays put when a fighter turns.
export function drawLitFrame(ctx, image, frame, anchor, fx, rim, facing) {
  const graded = rim?.grade && fx?.gradeFrame?.(frame, rim, facing);
  if (graded) ctx.drawImage(graded, -anchor.x, -anchor.y);
  else ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, -anchor.x, -anchor.y, frame.w, frame.h);
  if (rim && fx?.rimFor) {
    const {side, index, color, lampSide, sideLight, topLight} = rim;
    const paint = (edge, paletteColor, strength) => {
      const mask = fx.rimFor(frame, edge * facing, index, paletteColor, strength);
      ctx.drawImage(mask,0,0,frame.w,frame.h,-anchor.x,-anchor.y,frame.w,frame.h);
    };
    paint(side, color);
    if (color === 22 || color === 23) paint(0, color);
    if (sideLight) paint(lampSide, 26, sideLight);
    if (topLight) paint(0, 26, topLight);
  }
}

export function ferryHeroFrame(atlas, { state, tick, move, airY, reducedMotion, power, transformTick, coastal }) {
  if (power || transformTick != null) return null;
  const { punch, dodge, land } = atlas.animations;
  // Pair the lead jab and rear-hand cross on the same sheet. A single press
  // returns directly to guard instead of displaying an unearned second hit.
  if (coastal && move && (state === 'attack1' || state === 'attack2')) {
    if (tick < move.startup) return punch.frames[state === 'attack2' && tick === 0 ? 3 : 0];
    const follow = tick - move.startup - move.active;
    if (follow < 0) return punch.frames[state === 'attack1' ? 1 : 2];
    return follow < 9 ? punch.frames[3] : null;
  }
  if (state === 'attack1') return timedStudyFrame(punch.frames, tick);
  if (state === 'dodge') return reducedMotion ? dodge.frames[2] : timedStudyFrame(dodge.frames, tick);
  if (state === 'attack3' && move?.launchVy && tick >= move.startup + move.active) {
    const [airborne, compress] = land.frames;
    if (airY < 0) return airborne;
    // The discrete hop reaches the deck when sum(launchVy + n * gravity) first reaches zero.
    const groundTick = landingTick(move);
    return reducedMotion ? compress : timedStudyFrame(land.frames, airborne.simFrames + Math.max(0, tick - groundTick));
  }
  return null;
}

export function createSpriteLighting(image, mk, readback=false) {
  const {width,height}=image;
  // Read each decoded sheet once for both lighting and water masks.
  const [sheet,sg]=mk(width,height,readback ? {willReadFrequently:true} : undefined);
  sg.drawImage(image,0,0);
  const data=sg.getImageData(0,0,width,height).data;
  // Only the pixel buffer survives. The pose caches never retain a second
  // full-sized canvas or query DOM image dimensions inside their pixel loops.
  if (readback) sheet.width=0;
  const alphaOf=(f)=>{const a=new Uint8Array(f.w*f.h);for(let y=0;y<f.h;y++)for(let x=0;x<f.w;x++)a[y*f.w+x]=data[((f.y+y)*width+f.x+x)*4+3]?1:0;return a;};
  // Pairs are the shoulder and crest of each highlight. The darkest ink
  // stays untouched. Charcoal cloth reflects the sky even on the night deck.
  // Material    sky    sunset    lamp
  const materials = new Map([
    [29, 17,20, 1,24, 1,25], [1, 18,21, 2,25, 2,26], [16, 17,19, 1,24, 1,25],
    [17, 18,20, 18,2, 2,25], [18, 19,21, 19,2, 2,26], [30, 21,22, 20,2, 2,26],
    [4, 4,28, 4,28, 28,15], [27, 27,4, 27,4, 4,28], [28, 15,31, 14,15, 15,31],
    [7, 1,2, 24,25, 24,26], [5, 24,2, 24,6, 6,25], [6, 25,2, 25,26, 25,14],
    [24, 25,2, 25,26, 25,14], [25, 26,23, 26,14, 14,15], [26, 14,23, 14,15, 15,31],
    [2, 22,23, 13,14, 14,31], [3, 23,31, 14,15, 15,31], [31, 23,31, 15,31, 15,31],
  ].map(([material, ...tones]) => [rgb(PAL[material]), tones]));
  const materialColor = (frame, i, source, band, ambient) => {
    const at = ((frame.y + Math.floor(i / frame.w)) * width + frame.x + i % frame.w) * 4;
    const color = (data[at] << 16) | (data[at + 1] << 8) | data[at + 2];
    const pair = ambient ? (source === 26 ? 2 : 0) : 4;
    return materials.get(color)?.[pair + band - 1] ?? null;
  };
  return {rimFor:createRimCache(mk,alphaOf,undefined,materialColor), gradeFrame:gradedFrameCache(mk,width,data),
    profile:reflectionCache(width,data)};
}

export async function loadHeroSprite(make=null, { coastal = false } = {}) {
  const response=await fetch(new URL('../../art/characters/hero.json',import.meta.url));
  if (!response.ok) throw new Error(`Hero atlas: HTTP ${response.status}`);
  const atlas=await response.json();
  const image=new Image();
  await new Promise((resolve,reject)=>{
    image.onload=resolve;image.onerror=()=>reject(new Error('Hero sheet failed to load'));
    image.src=new URL(`../../art/characters/${atlas.image}`,import.meta.url).href;
  });
  const mk=make||((w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];});
  const fx = createSpriteLighting(image, mk);
  const powerResponse=await fetch(new URL('../../art/characters/hero-terry.json',import.meta.url));
  if(!powerResponse.ok)throw new Error(`Terry atlas: HTTP ${powerResponse.status}`);
  const powerAtlas=await powerResponse.json(),powerImage=new Image();
  await new Promise((resolve,reject)=>{powerImage.onload=resolve;powerImage.onerror=()=>reject(new Error('Terry sheet failed to load'));powerImage.src=new URL(`../../art/characters/${powerAtlas.image}`,import.meta.url).href;});
  const powered={image:powerImage,atlas:powerAtlas};
  let study;
  if (coastal) loadFerryAtlas('hero').then(set => { study = { ...set, fx: createSpriteLighting(set.image, mk) }; })
    .catch(error => console.warn('[cc-sidescroller] Last Ferry hero art unavailable', error));
  return {atlas,portrait:power=>power ? powerImage : image,draw(ctx,pose) {
    const frame = study && ferryHeroFrame(study.atlas, pose);
    if (!frame) {
      drawHeroSprite(ctx,image,atlas,pose,fx,powered);
      return;
    }
    // The study trails behind a forward-moving dodge. A backstep mirrors the traveling poses, then settles to guard.
    const facing = pose.state === 'dodge' && frame !== study.atlas.animations.dodge.frames.at(-1)
      ? Math.sign(pose.vx) || pose.facing : pose.facing;
    drawHeroSprite(ctx, study.image, study.atlas, { ...pose, facing }, study.fx, null, frame);
  }};
}
