import { PAL } from '../engine/pal.js';
import { coastalLane } from '../engine/deck.js';

function stroke(ctx, ink, x, y, w = 1, h = 1) {
  ctx.fillStyle=PAL[ink];
  ctx.fillRect(x,y,w,h);
}

// One column per native pixel from the tucked boot to the extended toe.
// The arc opens with the knee, then breaks into two short vanishing tips.
const sole = [
  0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,2,2,3,3,4,4,5,5,6,7,8,9,10,11,13,15,17,20,23,
];
const sweep = [[0,35],[5,35],[11,35],[18,35],[25,34],[30,33]];
function kick(ctx, age, power) {
  const edge=power ? 27 : 21, shine=power ? 4 : 23;
  if (age<0) {
    // A short hook under the shoe as the bent leg leaves the deck.
    const x=power?16:10, y=power?-20:-23;
    stroke(ctx,edge,x+2,y,2);
    stroke(ctx,shine,x+1,y+1,2);
    stroke(ctx,edge,x-3,y+2,5);
    return;
  }
  const [from,to]=sweep[age];
  for (let i=from; i<to; i++) {
    const x=16+i-(power?2:0), y=(power?-14:-19)-sole[i];
    const thickness=Math.max(sole[i]-(sole[i-1]||0),Math.min(4,Math.ceil((i-from+1)/6),to-i));
    stroke(ctx,edge,x,y,1,thickness);
    if (thickness>1) stroke(ctx,shine,x,y,1,thickness-1);
    if (thickness>2) stroke(ctx,31,x,y);
    if (i>=from+4 && i<26-age*3) stroke(ctx,shine,x-3,y+5);
  }
}

// Jacket hem sweeps low as the shoulder dips. A backward dodge leaves the
// streak on the opposite edge of the body. Nothing trails a blocked step.
const hem = [
  [25,42,10],[34,42,14],[38,41,18],[37,40,22],
  [26,37,26],[27,36,24],[29,35,20],[32,35,16],
  [35,35,10],[38,35,6],
];
function dodge(ctx, age, retreat, power) {
  const [back,high,length]=hem[age];
  const x=-(retreat ? 22 : back), y=power ? -30 : -high;
  stroke(ctx,27,x-length,y+1,length);
  stroke(ctx,28,x-Math.ceil(length*.66),y,Math.ceil(length*.66));
  stroke(ctx,power?4:26,x-length+4,y+2,length-4);
  stroke(ctx,23,x-length+3,y-5,length>>1);
}

export function drawFollowThrough(ctx, hero, x, footY, power, arena) {
  const {state,t,facing,vx}=hero;
  if (state!=='attack3' && state!=='dodge') return;
  const roll=state==='dodge';
  const direction=roll ? Math.sign(vx) : facing;
  const age=roll ? t-2 : t-hero.spec.moves.attack3.startup;
  if (age<(roll?0:-1) || age>=(roll ? hem : sweep).length || !direction) return;
  if (roll && arena && (vx<0 ? hero.x<=arena.minX : hero.x>=arena.maxX)) return;
  ctx.save();
  ctx.translate(Math.round(2*x)/2,Math.round(2*footY)/2);
  ctx.scale(direction*.5,.5);
  if (roll) dodge(ctx,age,direction!==facing,power);
  else kick(ctx,age,power);
  ctx.restore();
}

// Front, bend, edge, back. Keep the inked edge visible even at the turn.
const paper = [
  [
    '    #######',
    ' ###wwwwww#',
    '#wwwyyyyyy#',
    '#yyyy###yy#',
    '#y###yyyyy#',
    '#yyyyyyyyy#',
    '#yy####yy##',
    '#yyyyyy##w#',
    '#yyyyyy#ww#',
    '#yyyyyy#w#',
    '#yyyooo##',
    ' ######',
  ],[
    '      ####',
    '  ####www#',
    ' #wwwyyyy#',
    ' #yy###yy#',
    ' #y#yyyyyo#',
    ' #yyyyyyyo#',
    ' #yy###yy##',
    '  #yyyyy#w#',
    '  #yyyy#ww#',
    '  #yyoo#w#',
    '  #oo####',
    '   ##',
  ],[
    '   ###',
    '  #ww#',
    '  #yyo#',
    '  #yyo#',
    '   #yyo#',
    '   #yyo#',
    '   #yyo#',
    '    #yy##',
    '    #yoww#',
    '    #yow#',
    '     #o#',
    '      #',
  ],[
    '  ###',
    '  #ww###',
    '  #yywww##',
    '  #oyyyyy#',
    '  #oyoooy#',
    ' #oyyyyyyo#',
    ' #oyyyyyyo#',
    ' #oyyyyyyo#',
    ' #o#yyyyyo#',
    '  #o#yyyoo#',
    '   ####ooo#',
    '       ###',
  ],
];
const ink = { '#':0, w:31, y:4, o:27 };
const tumble = [0,0,1,2,3,3,2,1];
export function drawNote(ctx, p, cam, ground, reducedMotion, depth) {
  const elapsed=(p.move?.projectile?.life ?? p.life)-p.life;
  const phase=reducedMotion ? 0 : Math.floor(elapsed/3)%tumble.length;
  const cel=paper[tumble[phase]];
  ctx.save();
  ctx.translate(Math.round((p.x-cam)*2)/2,Math.round((ground+p.y+coastalLane(p.z, depth))*2)/2);
  ctx.scale((p.vx<0 ? -.5 : .5)*(phase>4 ? -1 : 1),.5);
  for (let y=0; y<cel.length; y++) {
    const row=cel[y];
    for (let x=0; x<row.length; x++) {
      if (row[x]===' ') continue;
      stroke(ctx,ink[row[x]],x-5,y-6,1);
    }
  }
  ctx.restore();
}
