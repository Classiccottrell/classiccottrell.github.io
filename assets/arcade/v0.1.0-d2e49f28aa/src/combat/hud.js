// Arcade HUD + juice. Flash and shake are disabled under reduced motion.
import { FONT_HEIGHT } from '../engine/font.js';
import { PAL } from '../engine/pal.js';
import { drawToastText, toastWidth } from '../rooms/toast.js';
import {ENEMY_TYPES} from './data.js';
import { impactFor } from './impact.js';

export const SHAKE_PX = 2;
export const SHAKE_FRAMES = 6;

export function createFx({ reducedMotion = false, coastal = false } = {}) {
  let shake = 0;
  const impacts = [];
  return {
    impacts,
    onHit(ev) {
      if (reducedMotion) return;
      if (ev.heavy) shake = SHAKE_FRAMES;
      const impact = coastal && impactFor(ev);
      if (impact) impacts.push(impact);
    },
    tick() {
      if (shake > 0) shake--;
      for(let i=impacts.length-1; i>=0; i--) if (++impacts[i].age>=impacts[i].duration) impacts.splice(i,1);
    },
    clear() { if(coastal){shake=0; impacts.length=0;} },
    shakeOffset() { return reducedMotion || shake <= 0 ? { x: 0, y: 0 } : { x: shake % 2 ? SHAKE_PX : -SHAKE_PX, y: 0 }; },
    flashing(f) { return !reducedMotion && f.flash > 0; },
  };
}

function bar(ctx, x, y, w, frac, color) {
  ctx.fillStyle = '#0e0b1a'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
  ctx.fillStyle = '#3b2a3a'; ctx.fillRect(x, y, w, 4);
  ctx.fillStyle = color; ctx.fillRect(x, y, Math.round(w * Math.max(0, frac)), 4);
}

function label(ctx, text, x, y, color = PAL[3]) {
  ctx.fillStyle = PAL[0];
  ctx.fillRect(x - 2, y - 1, toastWidth(text) + 4, FONT_HEIGHT + 2);
  drawToastText(ctx, text, x, y, color);
}

export function drawHud(ctx, combat, viewW = 320, atDoor=false) {
  const h = combat.hero;
  label(ctx, 'HERO', 6, 4);
  bar(ctx, 6, 18, 60, h.hp / h.maxHp, '#e0534a');
  if(combat.terry?.frames>0)label(ctx,`TERRY MODE ${Math.ceil(combat.terry.frames/60)}S`,6,30,PAL[28]);
  const boss=combat.enemies.find(e=>e.spec.poise&&e.state!=='dead');
  const t = combat.target;
  if (t && t !== boss && combat.targetT > 0 && t.state !== 'dead') {
    const targetName = ENEMY_TYPES[t.type].hudName;
    label(ctx, targetName, viewW - 6 - toastWidth(targetName), 4);
    bar(ctx, viewW - 66, 18, 60, t.hp / t.maxHp, '#f6c726');
  }
  const d = combat.director;
  const wave = boss?ENEMY_TYPES[boss.type].name:`LAP ${combat.lap}  WAVE ${Math.min(d.total,d.cleared+1)}/${d.total}`;
  label(ctx, wave, Math.floor((viewW - toastWidth(wave)) / 2), 4, d.arena ? PAL[28] : PAL[3]);

  if(boss){
    const width=Math.min(180,viewW-148),x=Math.floor((viewW-width)/2);
    bar(ctx,x,18,width,boss.hp/boss.maxHp,'#FFD400');
    const tell=boss.ai.phase==='windup'?(boss.ai.pattern==='flurry'?'Dodge: three hits':'Dodge the dash'):boss.ai.phase==='recovery'?'Recovering: strike now':'';
    if(tell)label(ctx,tell,Math.floor((viewW-toastWidth(tell))/2),166);
  }
  if(combat.flags.loopComplete){const text=atDoor?'LOOP COMPLETE - ENTER VAULT':'SHIFT CLEAR - WALK RIGHT';label(ctx,text,Math.floor((viewW-toastWidth(text))/2),29,PAL[28]);}
  if(combat.skip)label(ctx,'FIGHTS SKIPPED',6,166,PAL[28]);
}
