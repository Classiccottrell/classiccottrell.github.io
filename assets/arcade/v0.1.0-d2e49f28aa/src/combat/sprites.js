import {windupFrames} from './enemy.js';
import {FOOT_DROP,createSpriteLighting,drawLitFrame} from '../engine/hero.js';
import {drawReflection} from '../engine/light.js';
import {coastalLane} from '../engine/deck.js';
import {loadFerryAtlas} from '../engine/ferry-study.js';

export const ENEMY_SHEETS={
  'contrast-bandit':'auditor','alt-text-gremlin':'alt-text-gremlin','lord-overlay':'lord-overlay','warlord-z-index':'warlord-z-index',
  'logo-reviewer':'logo-reviewer','pop-reviewer':'pop-reviewer','options-reviewer':'options-reviewer','small-change-reviewer':'small-change-reviewer',
  'cal-calendar':'cal-calendar','sandy-scope':'sandy-scope','rita-redline':'rita-redline',
};
export const COASTAL_BRIAN = 'logo-reviewer-coastal';

// Start both half-strides on a heel strike. The last three sheets contain
// one step and its reverse, so alternate their passing poses on the way through.
const singleStep = [0, 1, 3, 0, 2, 3];
const coastalSteps = {
  'logo-reviewer': [1, 0, 3, 2, 5, 4],
  'pop-reviewer': [0, 5, 3, 1, 2, 4],
  'options-reviewer': [0, 3, 5, 1, 2, 4],
  'small-change-reviewer': [1, 0, 5, 3, 2, 4],
  'cal-calendar': singleStep, 'sandy-scope': singleStep, 'rita-redline': singleStep,
};
// Six world units per drawing gives 8 fps at .8 units/tick.
const poseDistance = 6;
function walkFrame(type, distance) {
  const order = coastalSteps[type];
  return order[Math.floor(distance / poseDistance + 1e-8) % order.length];
}

export function enemyFrame(atlas,e,{seconds=0,reducedMotion=false,coastal=false}={},pose=null){
  let name='idle',index=0;
  const progress=(n,d)=>Math.min(n-1,Math.floor(e.t*n/d));
  if(coastal && !reducedMotion && (e.state==='knockdown'||e.state==='dead') && e.t<15) {
    if (e.t < 3) { name='hurt';index=1; }
    else { name='knockdown';index=e.t<7 ? 0 : e.t<11 ? 1 : 2; }
  } else if(e.state==='dead')name='dead';
  else if(e.state==='hit'){name='hurt';index=progress(atlas.animations.hurt.frames.length,e.spec.hitstun);}
  else if(e.state==='knockdown'||e.state==='getup'){
    name='knockdown';const n=atlas.animations[name].frames.length;
    index=e.state==='getup'?n-1-progress(n,e.spec.knockdown.getup):progress(n,e.spec.knockdown.duration);
  }else if(e.state.startsWith('attack')){
    name='attack';const m=e.spec.moves[e.state];index=e.t===0?0:e.t<m.startup?1:e.t<m.startup+m.active?2:3;
    if(coastal && e.t >= m.startup+m.active+7) { name='idle';index=0; }
    else if(e.spec.poise&&e.ai.pattern==='flurry'){name='signature';index=({attack1:0,attack2:2,attack3:4})[e.state]+(e.t>=m.startup?1:0);}
    else if(coastal && e.t<m.startup)index=e.t<m.startup/2?0:1;
  }else if(e.ai.phase==='windup'){
    name='windup';const n=atlas.animations[name].frames.length;
    index=reducedMotion?n-1:Math.min(n-1,Math.floor(e.ai.t*n/windupFrames(e.type,e.ai.pattern,e.feedback)));
  }else if(e.state==='walk' && !reducedMotion && coastal && coastalSteps[e.type]){
    if (pose?.frame === null) return atlas.animations.idle.frames[0];
    name='walk';
    index=pose?.frame ?? walkFrame(e.type, e.t * e.spec.speed);
  }else{
    name=e.state==='walk'?'walk':'idle';const a=atlas.animations[name];
    // A player's stop/start must never reset a walking opponent. Keep each
    // actor on its own simulation clock so hitstop freezes the entire cast.
    const phase = coastal ? e.t * (name==='walk' ? e.spec.speed / poseDistance : a.fps / 60) : seconds*a.fps;
    index=reducedMotion?0:Math.floor(phase)%a.frames.length;
  }
  return atlas.animations[name].frames[index];
}

export function ferryDashFrame(atlas, enemy, reducedMotion) {
  const { ai, state, t, spec } = enemy;
  if (ai.pattern !== 'dash' || ['hit', 'knockdown', 'getup', 'dead'].includes(state)) return null;
  const [neutral, signal, smear, brake] = atlas.animations.dash.frames;
  if (ai.phase === 'windup') return !reducedMotion && ai.t < neutral.simFrames ? neutral : signal;
  if (ai.phase === 'attack' && state === 'attack1') {
    const { startup, active } = spec.moves.attack1;
    if (t < startup) return signal;
    if (t < startup + Math.min(active, smear.simFrames)) return reducedMotion ? signal : smear;
    return brake;
  }
  if (ai.phase === 'recovery') return ai.t < brake.simFrames ? brake : null;
  return null;
}

// One track per opponent. Read only the simulation's completed moves, including
// clamps and retreats. Water, lighting and actor draws share the displayed pose.
export function createEnemyWalk() {
  const tracks = new WeakMap();
  function step(enemies) {
    for (const e of enemies) {
      if (!coastalSteps[e.type]) continue;
      let track = tracks.get(e);
      if (!track) {
        track = { x:e.x, z:e.z, distance:0, frame:null };
        tracks.set(e, track);
      }
      const walking = e.state === 'walk' && e.ai.phase !== 'windup';
      const dx = Math.abs(e.x - track.x);
      const moved = dx > 0 && dx <= 4;
      if (walking && moved) {
        if (track.facing !== e.facing) track.distance = 0;
        track.distance += dx;
        track.frame = walkFrame(e.type, track.distance);
      } else if (!walking || track.tick !== e.t) {
        // Hitstop repeats the same tick. A fresh stationary tick plants both feet.
        track.distance = 0;
        track.frame = null;
      }
      track.fromX = moved ? track.x : e.x;
      track.fromZ = track.z;
      track.x = e.x; track.z = e.z; track.facing = e.facing;
      track.tick = e.t; track.view = null;
    }
  }

  function pose(e, alpha = 1) {
    if (e.state !== 'walk' || e.ai.phase === 'windup') return null;
    const t = tracks.get(e);
    if (!t || t.x !== e.x || t.z !== e.z) return null;
    if (t.view && t.alpha === alpha) return t.view;
    const x = t.fromX + (t.x - t.fromX) * alpha;
    const z = t.fromZ + (t.z - t.fromZ) * alpha;
    t.alpha = alpha;
    t.view = { x, z, frame:t.frame };
    return t.view;
  }
  return {step, pose};
}

export async function loadEnemySprites({ coastal = false, makeCanvas, reducedMotion = false } = {}){
  const unused = coastal ? ['contrast-bandit','alt-text-gremlin','lord-overlay'] : ['cal-calendar','sandy-scope','rita-redline'];
  const sheets=Object.fromEntries(Object.entries(ENEMY_SHEETS).filter(([type])=>!unused.includes(type)));
  if(coastal)sheets['logo-reviewer']=COASTAL_BRIAN;
  // Read each decoded sheet once at load, ahead of the first combat frame.
  // Lighting masks and grades are still demand-driven and bounded per actor.
  const prepare = set => {
    if(coastal && makeCanvas)set.fx=createSpriteLighting(set.image,makeCanvas,true);
    return set;
  };
  const sets=Object.fromEntries(await Promise.all(Object.entries(sheets).map(async([type,name])=>{
    const response=await fetch(new URL(`../../art/characters/${name}.json`,import.meta.url));
    if(!response.ok)throw new Error(`Enemy atlas ${name}: HTTP ${response.status}`);
    const atlas=await response.json(),image=new Image();
    await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error(`Enemy sheet ${name} failed`));image.src=new URL(`../../art/characters/${atlas.image}`,import.meta.url).href;});
    return [type,prepare({atlas,image})];
  })));
  let study;
  if (coastal) loadFerryAtlas('zed').then(set => { study = prepare(set); })
    .catch(error => console.warn('[cc-sidescroller] Last Ferry boss art unavailable', error));
  const walks = coastal && !reducedMotion ? createEnemyWalk() : null;
  return { ...walks, portrait:type=>sets[type]?.image,draw(ctx,e,cam,options){
    const dash = study && options.ferryBoss && e.type === 'warlord-z-index' && ferryDashFrame(study.atlas,e,options.reducedMotion);
    const set = dash ? study : sets[e.type];if(!set)return false;
    const pose = !options.reducedMotion && walks?.pose(e, options.alpha);
    const {atlas,image} = set;
    const f = dash || enemyFrame(atlas, e, options, pose);
    const x = pose?.x ?? e.x, z = coastalLane(pose?.z ?? e.z, coastal && options.depth);
    const sheetFacing=atlas.facing==='left'?-1:1;
    const facing=sheetFacing*(e.facing<0?-1:1);
    if (options.wet) return drawReflection(ctx,options.wet,set.fx?.profile(f,atlas.anchor),
      x-cam,options.ground+z+FOOT_DROP,facing);
    const density=coastal ? atlas.density : 1;
    const fall = e.state==='knockdown' || e.state==='dead';
    const lift = coastal && fall && !options.reducedMotion ? [0,1,2,4,5,5,4,3,2,1][e.t] || 0 : 0;
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.translate(Math.round((x-cam)*density)/density,
      (Math.round((options.ground+e.y+z)*density)-lift)/density + FOOT_DROP);
    ctx.scale(facing/atlas.density,1/atlas.density);
    if (options.rim && set.fx) {
      drawLitFrame(ctx,image,f,atlas.anchor,set.fx,options.rim,facing);
    } else ctx.drawImage(image,f.x,f.y,f.w,f.h,-atlas.anchor.x,-atlas.anchor.y,f.w,f.h);
    ctx.restore();return true;
  }};
}
