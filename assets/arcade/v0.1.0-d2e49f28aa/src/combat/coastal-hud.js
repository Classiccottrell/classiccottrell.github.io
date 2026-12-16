import { drawText, textWidth } from '../engine/font.js';
import { PAL } from '../engine/pal.js';
import { ENEMY_TYPES } from './data.js';
import { TERRY_FRAMES } from './terry.js';
import { coastalFoe } from './focus.js';
import { drawCharge, drawKnockout, KNOCKOUT_TICKS } from './kinetic.js';

const piers = ['LOW TIDE','HARBOR','BREAKWATER','LAST FERRY'];
// Head centre and top in the original first idle key. No scaled thumbnails.
const portrait = {
  hero:[66,48], terry:[66,48], 'logo-reviewer':[68,46], 'pop-reviewer':[66,47],
  'options-reviewer':[68,44], 'small-change-reviewer':[63,42], 'cal-calendar':[71,40],
  'sandy-scope':[67,52], 'rita-redline':[63,48], 'warlord-z-index':[107,95]
};

const paint = (ctx,color,x,y,w,h) => {
  ctx.fillStyle=PAL[color];
  ctx.fillRect(x,y,w,h);
};

export function hudLayout(width) {
  const middle = Math.max(76,Math.min(110,80 + Math.floor((width-240)/4)));
  const side = Math.min(118,Math.floor((width-middle)/2)-6);
  const face = side < 68 ? 16 : side < 83 ? 20 : 23;
  return { width, side, face, middle, left:Math.floor((width-middle)/2) };
}

function faceplate(ctx, image, type, size, accent, bg) {
  // The miniature sits inside a stepped brass bezel cut at opposing corners.
  paint(ctx,0,0,2,size+2,23);
  paint(ctx,0,2,0,size,2);
  paint(ctx,bg,1,2,size,21);
  for(let row=0;row<21;row++) {
    const cut = Math.max(0,7-row);
    paint(ctx,bg+1,1+cut,2+row,Math.min(8,size-cut),1);
  }
  const crop = portrait[type];
  if(image && crop) ctx.drawImage(image,crop[0]-(size>>1),crop[1],size,21,1,2,size,21);
  paint(ctx,accent,2,1,size-1,1);
  paint(ctx,accent,1,2,1,4);
  paint(ctx,accent,1,23,size,1);
  paint(ctx,0,size,22,2,2);
  paint(ctx,0,1,2,1,1);
}

function fighterCard(ctx, layout, actor, lag, image, power=0) {
  const {width, side, face}=layout;
  const enemy=actor.team==='enemy';
  const type=enemy ? actor.type : power ? 'terry' : 'hero';
  const health=actor.hp/actor.maxHp;
  const accent=enemy ? 11 : 28;
  const x=face+4, length=side-x-6;
  ctx.save();
  ctx.translate(enemy ? width-3 : 3,2);
  if (enemy) ctx.scale(-1,1);
  // Stagger the end cap and the three ramps of the inset meter by one
  // pixel per row. Damage lingers in ivory, then drains to the new value.
  paint(ctx,0,face,2,side-face,12);
  for(let row=0; row<9; row++)paint(ctx,0,face,14+row,side-face-Math.floor(row/2),1);
  for(let row=0; row<6; row++) {
    const start=x+3-(row>>1);
    const fill=enemy ? [13,11,11,6,6,5] : [15,28,4,4,4,27];
    paint(ctx,16,start,14+row,length,1);
    paint(ctx,3,start,14+row,Math.round(lag*length),1);
    paint(ctx,fill[row],start,14+row,Math.round(health*length),1);
  }
  for(let i=1;i<4;i++)paint(ctx,0,x+2+Math.floor(i*length/4),18,1,2);
  if(power) {
    paint(ctx,18,x+1,21,length,1);
    paint(ctx,28,x+1,21,Math.ceil(length*power/TERRY_FRAMES),1);
  }
  faceplate(ctx,image,type,face,accent,enemy ? 5 : 18);
  ctx.restore();

  const name=enemy ? ENEMY_TYPES[type].hudName : power ? 'TERRY' : 'PLAYER';
  const value=power ? Math.ceil(power/60)+'s' : String(actor.hp);
  const space=side-x-1;
  const full=space>=textWidth(name)+textWidth(power ? '10s' : String(actor.maxHp))+6;
  const compact=enemy ? ({'MR. ZED':'ZED','CHANGE':'CHG'}[name] || name.slice(0,3)) : value;
  const short=enemy ? name : power ? 'T '+value : 'P1 '+value;
  const label=full ? name : textWidth(short)<=space ? short : compact;
  const left=enemy ? width-3-x-textWidth(label) : 3+x;
  drawText(ctx,label,left,5,power ? PAL[28] : PAL[31]);
  if(full)drawText(ctx,value,enemy ? width-side+1 : side+1-textWidth(value),5,PAL[accent]);
}

function route(ctx, layout, combat, stage, notice, boss, paused) {
  const {middle:w,left:x}=layout;
  const d=combat.director;
  const index=stage.transitions.filter(t=>combat.hero.x>=(t.start+t.end)/2).length;
  const wave=d.arena ? d.cleared : index;
  const forward=!paused && (combat.flags.loopComplete || notice==='CLEAR');
  const tell=paused ? 'PAUSED' : boss?.ai.phase==='windup' ? boss.ai.pattern==='flurry' ? 'DODGE x3' : 'DODGE DASH'
    : boss?.ai.phase==='recovery' ? 'STRIKE NOW' : null;
  const name=tell || (combat.skip ? 'FREE WALK' : combat.flags.loopComplete ? 'ALL CLEAR' : notice || piers[wave]);
  const lap=(combat.lap<10 || w>=90 ? 'LAP ' : 'L') + combat.lap;
  const gold=tell || forward || d.arena;
  const color=gold ? 28 : 3;
  paint(ctx,0,x+2,3,w-4,21);
  paint(ctx,0,x,5,w,17);
  paint(ctx,tell ? 6 : 18,x+5,3,w-10,1);
  const start=x+Math.floor((w-textWidth(name)-(forward?10:0))/2);
  drawText(ctx,name,start,4,PAL[color]);
  if(forward)for(let j=-3;j<=3;j++)paint(ctx,4,start+textWidth(name)+6-Math.abs(j),10+j,3,1);
  drawText(ctx,lap,x+4,14,PAL[23]);
  const first=x+textWidth(lap)+10, last=x+w-8;
  paint(ctx,18,first,19,last-first,1);
  for(let i=0;i<4;i++){
    const cx=first+Math.round((last-first)*i/3);
    const mark=i<d.cleared ? 21 : i===wave ? 4 : 19;
    paint(ctx,mark,cx-2,18,5,3);
    paint(ctx,mark,cx-1,17,3,5);
    if (i>=d.cleared)paint(ctx,i===wave ? 31 : 0,cx-1,18,3,3);
  }
}

// The HUD follows fixed combat ticks. Painting twice on a paused frame has
// no effect on the meter trails, progression notice, or Terry timer.
export function createCoastalHud({reducedMotion=false}={}) {
  const health=new WeakMap();
  let previous=null, notice='', ticks=0, knockout=0;
  function sample(actor) {
    const bar=health.get(actor) || {hp:actor.hp,lag:actor.hp,t:0};
    if(actor.hp<bar.hp && !reducedMotion)bar.t=22;
    if(bar.t>0) {
      if(bar.t<=16)bar.lag+=(actor.hp-bar.lag)/bar.t;
      bar.t--;
    } else bar.lag=actor.hp;
    bar.hp=actor.hp;
    health.set(actor,bar);
  }
  return {
    step(combat,events) {
      if(previous!==combat || combat.skip || !combat.flags.loopComplete)knockout=0;
      if(knockout>0)knockout--;
      if (previous!==combat || combat.director.arena || combat.skip) ticks=0;
      previous=combat;
      if(ticks>0)ticks--;
      for(const ev of events) {
        if(ev.type==='complete' && combat.enemies.some(e=>e.type==='warlord-z-index' && e.state==='dead'))
          knockout=KNOCKOUT_TICKS;
        if(ev.type==='cleared'){notice='CLEAR';ticks=120;}
        if(ev.type==='wrap')ticks=0;
        if(ev.type==='terry-collected' && !ev.powered){notice='COLLECTED';ticks=60;}
      }
      sample(combat.hero);
      for(const e of combat.enemies)sample(e);
    },
    draw(ctx,combat,stage,width,heroSprite,enemySprites,paused=false,heroX=width/2) {
      const layout=hudLayout(width);
      if(!combat.skip) {
        const screen=ctx.canvas?.width ?? width;
        if(combat.terry.charge)drawCharge(ctx,screen,heroX,combat.terry.charge,reducedMotion);
        if(knockout)drawKnockout(ctx,screen,layout,knockout,reducedMotion);
      }
      const lag=f=>(health.get(f)?.lag ?? f.hp)/f.maxHp;
      const power=combat.terry.frames;
      fighterCard(ctx,layout,combat.hero,lag(combat.hero),heroSprite?.portrait(power),power);
      const foe=coastalFoe(combat);
      if(foe)fighterCard(ctx,layout,foe,lag(foe),enemySprites?.portrait(foe.type));
      route(ctx,layout,combat,stage,ticks>0 ? notice : '',foe?.spec.poise ? foe : null,paused);
    }
  };
}
