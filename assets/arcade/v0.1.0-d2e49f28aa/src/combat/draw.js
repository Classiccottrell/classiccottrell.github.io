// Authored fighters with loading fallbacks, sticky notes and attack warnings.
import { drawHero } from '../engine/placeholder.js';
import { GROUND_Y } from '../engine/placeholder.js';
import { coastalLane } from '../engine/deck.js';
import { activeMove, hitbox } from './hit.js';
import { isTelegraphing } from './enemy.js';
import { ENEMY_TYPES,TERRY_CHARGE_FRAMES } from './data.js';
import { drawImpacts } from './impact.js';
import { drawFollowThrough, drawNote } from './action-art.js';
import { FOOT_DROP, landingTick } from '../engine/hero.js';
import { PAL } from '../engine/pal.js';

const STATE_TINT = { hit: '#e0534a', knockdown: '#837c88', getup: '#b3a9ae', dead: '#3b2a3a' };

// Spray catches on the wet boards as a foot brakes or a body lands.
function drawSkid(ctx, f, x, z) {
  const dodge = f.state==='dodge';
  const down = f.state==='knockdown' || f.state==='dead';
  const hop = f.spec.moves[f.state]?.launchVy;
  if (!dodge && !down && !hop) return;
  const start = dodge ? 5 : hop ? landingTick(f.spec.moves[f.state]) : f.team==='hero' ? 8 : 11;
  const age = f.t-start;
  if(age<0 || age>=9) return;
  ctx.save();
  ctx.translate(Math.round(2*x)/2,Math.round(2*(GROUND_Y+FOOT_DROP+z))/2);
  ctx.scale(.5,.5);
  for(const side of [-1,1]) {
    if (dodge && side===Math.sign(f.vx)) continue;
    const origin = (down ? 32 : dodge ? 29 : 17) + age*2;
    ctx.fillStyle=PAL[age<4 ? 23 : 20];
    ctx.fillRect(side*origin,-1,side*(10-age),1);
    ctx.fillStyle=PAL[age<4 ? 14 : 22];
    ctx.fillRect(side*(origin+3),-1-Math.round(age*(8-age)*.36),2,1);
    ctx.fillRect(side*(origin+9),-1-Math.round(age*(8-age)*.17),1,1);
  }
  ctx.restore();
}

function box(ctx, f, cam, color, z) {
  const { w, h } = f.spec.hurt;
  const down = f.state === 'knockdown' || f.state === 'dead';
  const x = Math.round(f.x - cam - w / 2), y = Math.round(GROUND_Y + f.y + z);
  ctx.fillStyle = color;
  if (down) ctx.fillRect(x - 6, y - 8, w + 12, 8); else ctx.fillRect(x, y - h, w, h);
  if (!down) { ctx.fillStyle = '#0e0b1a'; ctx.fillRect(x + (f.facing > 0 ? w - 3 : 1), y - h + 4, 2, 2); }
}

export function feedbackSpeech(combat,cam,viewW,{coastal=false,focus=null}={}){
  const margin=coastal ? 7 : -8;
  const candidates=combat.enemies.filter(e=>{
    if(e.x<cam+margin || e.x>cam+viewW-margin)return false;
    if(coastal && (e.state==='knockdown'||e.state==='getup'))return false;
    if(e.state==='dead')return e.speech?.kind==='defeat' && e.speech.frames>0 && (!coastal || e.spec.poise);
    return e.speech?.frames>0 || (ENEMY_TYPES[e.type].feedback && isTelegraphing(e) && ['idle','walk'].includes(e.state));
  });
  const e=candidates.sort((a,b)=>Number(b===focus)-Number(a===focus) ||
    Number(!!ENEMY_TYPES[b.type].dialogue)-Number(!!ENEMY_TYPES[a.type].dialogue) ||
    Math.abs(a.x-combat.hero.x)-Math.abs(b.x-combat.hero.x))[0];
  if(!e)return null;
  if(coastal && e.state==='dead')return {
    actorId:e.id, x:viewW/2, y:0, final:true, speaker:ENEMY_TYPES[e.type].name, text:e.speech.text
  };
  const z = coastalLane(e.z, coastal && combat.depth);
  return {actorId:e.id,x:e.x-cam,y:GROUND_Y+2*(e.y+z-e.spec.hurt.h),speaker:ENEMY_TYPES[e.type].name??e.type.replaceAll('-',' '),text:e.speech?.frames>0?e.speech.text:e.feedback??ENEMY_TYPES[e.type].feedback};
}

function heroPose(combat, x, seconds, reducedMotion, coastal, rim, stride, wet) {
  const h = combat.hero;
  const walking = stride !== undefined && (h.state === 'walk' || h.state === 'idle');
  return {
    x, y:GROUND_Y+h.y+coastalLane(stride?.z ?? h.z, coastal && combat.depth), airY:h.y, vx:h.vx, facing:h.facing,
    state:walking ? (stride ? 'walk' : 'idle') : h.state,
    seconds, tick:h.t, move:h.spec.moves[h.state], reducedMotion, coastal, stride,
    flashing:!coastal && combat.fx.flashing(h), rim, wet, power:combat.terry.frames>0,
    transformTick:combat.terry.charge>0 ? TERRY_CHARGE_FRAMES-combat.terry.charge : null
  };
}

export function drawReflections(ctx, combat, cam, { hx, stride, alpha, sprite, enemySprites, seconds, reducedMotion, ferryBoss }, wet) {
  const grounded = f => !f.y && !['dead','knockdown','getup'].includes(f.state);
  for (const e of combat.enemies) if (grounded(e))
    enemySprites?.draw(ctx,e,cam,{ alpha,seconds,reducedMotion,ground:GROUND_Y,depth:combat.depth,ferryBoss,coastal:true,wet });
  if (grounded(combat.hero)) sprite?.draw(ctx,heroPose(combat,hx-cam,seconds,reducedMotion,true,null,stride,wet));
}

export function drawFighters(ctx, combat, cam, { hx, stride, alpha, frame, sprite, enemySprites=null, seconds=0, reducedMotion=false, rim=null,lightAt=null,viewW=320, ferryBoss=false, coastal=!!lightAt }) {
  const fx = combat.fx;
  const depth = coastal && combat.depth;
  const drawEnemy = (e) => {
    const z = coastalLane(e.z, depth);
    if (coastal && !reducedMotion) drawSkid(ctx,e,e.x-cam,z);
    const position = enemySprites?.pose?.(e, alpha) ?? e;
    if(enemySprites?.draw(ctx,e,cam,{alpha,seconds,reducedMotion,ground:GROUND_Y,depth,ferryBoss,coastal,rim:lightAt?.(position.x)}))return;
    let color = fx.flashing(e) ? '#ffffff' : STATE_TINT[e.state] ?? ENEMY_TYPES[e.type].color;
    if (isTelegraphing(e)) color = '#FFD400';
    box(ctx, e, cam, color, z);
    const hb = hitbox(e);
    if (hb) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(Math.round(hb.x - cam), Math.round(GROUND_Y + z + hb.y), hb.w, hb.h); }
  };
  const h = combat.hero;
  const drawHeroNow = () => {
    const z = coastalLane(stride?.z ?? h.z, depth);
    if (coastal && !reducedMotion) {
      drawSkid(ctx,h,hx-cam,z);
      if (sprite) drawFollowThrough(ctx,h,hx-cam,GROUND_Y+FOOT_DROP+h.y+z,combat.terry.frames>0,combat.director.arena);
    }
    if (sprite) sprite.draw(ctx,heroPose(combat,hx-cam,seconds,reducedMotion,coastal,rim,stride));
    else if (fx.flashing(h)) box(ctx, h, cam, '#ffffff', z);
    else if (h.state === 'idle' || h.state === 'walk') drawHero(ctx, Math.round(hx - 8 - cam), GROUND_Y - 24 + z, frame, h.facing);
    else box(ctx, h, cam, h.state === 'dodge' ? '#6fb5bf' : STATE_TINT[h.state] ?? '#f6c726', z);
    const hb = hitbox(h);
    if (!sprite && hb && activeMove(h)) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(Math.round(hb.x - cam), Math.round(GROUND_Y + z + hb.y), hb.w, hb.h); }
  };
  // On a Coastal depth tie the first arrival stays in front, as in coastalFoe.
  const fighters=combat.enemies.map((e) => ({ z: e.z || 0, draw: () => drawEnemy(e) }));
  if(coastal)fighters.reverse();
  fighters.push({ z: h.z || 0, draw: drawHeroNow });
  fighters.sort((p, q) => p.z - q.z).forEach((o) => o.draw());
  for(const p of combat.projectiles){
    if (coastal) {
      drawNote(ctx,p,cam,GROUND_Y,reducedMotion,depth);
      continue;
    }
    const x=Math.round(p.x-cam),y=Math.round(GROUND_Y+(p.z||0)+p.y);
    ctx.fillStyle='#19232D';ctx.fillRect(x-3,y-3,7,7);
    ctx.fillStyle='#FFD400';ctx.fillRect(x-2,y-2,5,5);
    ctx.fillStyle='#FFF6DC';ctx.fillRect(x+1,y-2,2,2);
  }
  if (coastal && !reducedMotion) drawImpacts(ctx, fx.impacts, cam, GROUND_Y, depth);
}
