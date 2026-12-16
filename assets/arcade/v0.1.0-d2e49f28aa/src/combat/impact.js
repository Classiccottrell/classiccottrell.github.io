import { PAL } from '../engine/pal.js';
import { coastalLane } from '../engine/deck.js';
import { hitbox, hurtbox } from './hit.js';

// Snapshot the overlap before knockback separates the two actors. The strike
// follows the attacker's row, even when the defender is a little farther back.
export function impactFor({attacker, target, move, projectile, heavy}) {
  if (!attacker || !target) return null;
  const incoming = target.team === 'hero';
  const kind = incoming ? 'hurt' : heavy ? 'kick' : attacker.state === 'attack2' ? 'cross' : 'jab';
  const strength = heavy || attacker.damageMultiplier > 1;
  const mark = { kind, strength, age:0, duration:heavy ? 16 : 12 };
  if (projectile) {
    const { x, y, z, vx } = projectile;
    return { ...mark, x, y:y+z, z, facing:Math.sign(vx) };
  }
  const hit = hitbox(attacker, move);
  if (!hit) return null;
  const hurt = hurtbox(target);
  const left = Math.max(hit.x, hurt.x), right = Math.min(hit.x+hit.w, hurt.x+hurt.w);
  const facing = attacker.facing;
  const x = facing > 0 ? left + (right-left)*.35 : right - (right-left)*.35;
  const z = attacker.z || 0;
  return { ...mark, facing, x, y:hit.y + hit.h/2 + z, z };
}

// Native-pixel ink shapes. Long splinters point along the force, short ones
// rake behind the contact. The low cross and high kick have different fans.
const rays = {
  jab:   [[19,-6],[8,-13],[11,10],[-5,-8],[-4,8],[12,1]],
  cross: [[21,3],[9,15],[15,-10],[-6,6],[-4,-10],[4,-6]],
  kick:  [[23,-13],[7,-22],[13,12],[-8,-15],[-11,7],[4,17],[23,2]],
  hurt:  [[17,-9],[4,-13],[9,10],[-6,-5],[-6,9],[14,3]],
};
const core = [3,5,5,9,13,9,7,5,3];
const round = Math.round;

function splinter(ctx, dx, dy, from, to, weight, color) {
  const length = Math.max(Math.abs(dx),Math.abs(dy));
  const start = round(from*length), end = round(to*length);
  ctx.fillStyle = PAL[color];
  for(let i=start; i<end; i++) {
    const width = Math.ceil(weight*(end-i)/(end-start));
    const x=round(dx*i/length), y=round(dy*i/length);
    if(Math.abs(dx)>Math.abs(dy)) ctx.fillRect(x,y-(width>>1),1,width);
    else ctx.fillRect(x-(width>>1),y,width,1);
  }
}

export function drawImpacts(ctx, impacts, cam, ground, depth) {
  for(const {x,y,z=0,facing,kind,strength,age,duration} of impacts) {
    const hurt = kind==='hurt';
    const scale = strength ? 1.16 : 1;
    const travel = age/duration;
    const start = Math.max(0,(travel-.17)*1.65);
    const end = .62 + Math.sqrt(travel)*.8;
    ctx.save();
    ctx.translate(round((x-cam)*2)/2,round((ground+y-z+coastalLane(z, depth))*2)/2);
    ctx.scale(facing/2,.5);
    rays[kind].forEach(([dx,dy],i)=>{
      if (age >= duration - (i%3)*2) return;
      if (travel < .6) {
        splinter(ctx,dx*scale,dy*scale,start,end,strength?5:4,hurt ? 5 : 27);
        splinter(ctx,dx*scale,dy*scale,start,end*.92,strength?3:2,hurt ? 13 : i%2 ? 28 : 4);
      }
      // Tiny flecks break away from the fan, then drop out individually.
      if (age < 3 || (!strength && i%2)) return;
      const u = 1+travel*.8;
      ctx.fillStyle=PAL[travel>.7 ? 25 : i%2 ? 31 : 14];
      ctx.fillRect(round(dx*u*scale), round(dy*u*scale+travel*travel*10), 2, i%2 ? 1 : 2);
    });
    if (age < 5) {
      ctx.fillStyle = PAL[hurt ? 15 : 31];
      for(let i=0;i<core.length;i++) {
        const width = core[i] - Math.max(0,age-1)*3;
        if (width>0) ctx.fillRect(-(width>>1),i-4,width,1);
      }
    }
    ctx.restore();
  }
}
