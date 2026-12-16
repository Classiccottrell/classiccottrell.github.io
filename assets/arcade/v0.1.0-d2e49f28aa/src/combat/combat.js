// Orchestrates hero, enemies, waves, hitstop and fx. Pure (no canvas); game.js feeds intent each 60fps step.
import { HERO_SPEC, createFighter, stepFighter, bufferAttack,applyHit,isInvulnerable } from './fighter.js';
import { createEnemy, stepEnemy } from './enemy.js';
import { resolveHits,activeMove,aabb,hurtbox,clampHitstop,inReach } from './hit.js';
import { createWaveDirector } from './wave.js';
import { createFx } from './hud.js';
import { WAVES, TERRY_CHARGE_FRAMES, DEPTH } from './data.js';
import {createTerryPickup} from './terry.js';

const DEAD_LINGER = 40;
const RESPAWN_DELAY = 60;
const TARGET_SHOW = 120;

const WRAP_PAD = 24; // px past the world edge = fully off-screen
const FERRY_WALK = 148; // A little over two seconds at walking speed, from wherever the fight ends.
const GUARD_GAP = 19; // inside jab range, with both faces still visible
// Deterministic spread of enemy spawn rows across the depth band.
const spawnZ = (d, n) => d.min + (((n * 47) % 101) / 100) * (d.max - d.min);

// Reserve the last step of an arriving opponent, even before they reach the
// edge of the arena. Suppress only forward walking, never move a fighter back.
function guardAtContact(hero, enemies, arena, { dir, attack, dodge, jump }) {
  if (!dir || attack || dodge || jump) return false;
  const edge = arena ? (dir > 0 ? arena.maxX : arena.minX) : null;
  for (const e of enemies) {
    if (e.state === 'dead' || e.state === 'knockdown' || e.state === 'getup' || !inReach(e,hero)) continue;
    const gap = (e.x-hero.x)*dir;
    const space = arena ? Math.min(gap,(edge-hero.x)*dir) : gap;
    if (gap > 0 && space < GUARD_GAP + hero.spec.speed) return true;
  }
  return false;
}

// `depth` is a { min, max } band (see DEPTH in data.js) or null for a flat stage, which behaves exactly as before.
export function createCombat({ reducedMotion = false, worldW = 1600, waves = WAVES, heroX = 48, depth = null, arenaInset = 0, startAt, coastal = false } = {}) {
  const zEnv = depth ? { minZ: depth.min, maxZ: depth.max } : {};
  const director = createWaveDirector({ waves, startAt });
  director.setInset(arenaInset);
  const fx = createFx({ reducedMotion, coastal });
  const mkHero = (x) => createFighter({...HERO_SPEC}, { id: 'hero', x, team: 'hero' });
  let nextId = 1, ferryExitX = Infinity;
  const c = {
    depth, director, fx, hero: mkHero(heroX), terry:createTerryPickup(), enemies: [], projectiles:[],hitstop: 0, skip: false,
    target: null, targetT: 0, flags: {}, lap:1,
    nextLap() { director.reset();fx.clear();c.hero=mkHero(-WRAP_PAD);c.terry=createTerryPickup();c.enemies=[];c.projectiles=[];c.target=null;c.targetT=0;c.hitstop=0;c.flags={};ferryExitX=Infinity;c.lap++; },
    setArenaInset(n) { director.setInset(n); },
    placeHero(x) { c.hero.x = x; },
    resize(viewW){
      const arena=director.resize({heroX:c.hero.x,viewW,worldW});if(!arena)return null;
      for(const f of [c.hero,...c.enemies])f.x=Math.max(arena.minX,Math.min(arena.maxX,f.x));
      c.projectiles=c.projectiles.filter(p=>p.x>=arena.minX&&p.x<=arena.maxX);return arena;
    },
    endTerry() {c.terry.frames=0;c.terry.charge=0;c.hero.damageMultiplier=1;c.hero.spec.speed=HERO_SPEC.speed;},
    setSkip(v) {
      c.skip = !!v; director.setSkip(c.skip);
      if (c.skip) { fx.clear(); c.enemies = []; c.projectiles=[];c.target = null; c.endTerry(); }
    },
    step(intent = {}, camX = 0, viewW = 320) {
      const events = [];
      fx.tick();
      if (intent.skip) c.setSkip(!c.skip);
      c.resize(viewW);
      if (c.targetT > 0) c.targetT--;
      if(c.hero.hp<=0){c.endTerry();c.projectiles=[];}
      if(c.terry.charge>0){c.terry.charge--;return events;}
      if(c.terry.step(c.hero.x,!c.skip,intent.collect!==false&&c.hero.hp>0)){
        events.push({type:'terry-collected',powered:c.terry.frames>0});
        if(c.terry.frames>0){
          c.terry.charge=TERRY_CHARGE_FRAMES;
          Object.assign(c.hero,{state:'idle',t:0,y:0,vy:0,vx:0,queuedAttacks:0});
        }
      }
      c.hero.damageMultiplier=c.terry.frames>0?1.5:1;
      c.hero.spec.speed=HERO_SPEC.speed*(c.terry.frames>0?1.15:1);
      if(c.terry.charge>0)return events;
      if (c.hitstop > 0) { if(intent.attack)bufferAttack(c.hero); c.hitstop--; return events; }
      const a = director.arena;
      const previousX = c.hero.x;
      const heroIntent = depth ? intent : { ...intent, dirZ: 0 };
      const guard = coastal && guardAtContact(c.hero,c.enemies,a,heroIntent);
      stepFighter(c.hero, guard ? { ...heroIntent, dir:0 } : heroIntent, { ...(a ? { minX: a.minX, maxX: a.maxX } : { minX: Math.min(8, c.hero.x), maxX: worldW + WRAP_PAD }), ...zEnv });
      // Turn to the opponent only when free to move, including the first frame after recovery.
      if (guard && (c.hero.state === 'idle' || c.hero.state === 'walk')) c.hero.facing = intent.dir;
      // Free Walk keeps the full shoreline. Only forward travel after a win
      // takes the short passage, so the player can linger or retrace the pier.
      const ferryExit = !c.skip && c.hero.x >= ferryExitX && c.hero.x > previousX;
      if (!a && (ferryExit || c.hero.x >= worldW + WRAP_PAD - 1)) {
        if (intent.canWrap === false) c.hero.x = ferryExit ? previousX : worldW + WRAP_PAD - 2;
        else {
          c.nextLap();
          events.push({ type: 'wrap', x: c.hero.x, ferryExit });
        }
      }
      const w = director.update({ heroX: c.hero.x, camX, viewW, alive: c.enemies.filter((e) => e.state !== 'dead').length });
      if (w.reinforced) c.projectiles = [];
      for (const s of w.spawns) {
        const e = Object.assign(createEnemy(s.type, s.x, `e${nextId}`, s.x < c.hero.x ? 1 : -1),{feedback:s.feedback});
        if (depth) e.z = spawnZ(depth, nextId);
        nextId++; c.enemies.push(e);
      }
      if (w.locked) events.push({ type: 'locked' });
      if (w.cleared) {
        c.projectiles=[];c.flags[w.flag] = true; events.push({ type: 'cleared', flag: w.flag });
        if (w.boss) {
          c.flags.loopComplete = true;
          if (coastal && w.flag === 'last-ferry') ferryExitX = c.hero.x + FERRY_WALK;
          events.push({type:'complete'});
        }
      }
      for (const e of c.enemies){
        const phase=e.ai.phase;stepEnemy(e, c.hero, { ...(director.arena ?? { minX: -64, maxX: worldW + 64 }), ...zEnv });
        if(e.spec.poise&&phase!=='windup'&&e.ai.phase==='windup')events.push({type:'boss-tell'});
      }
      for(const e of c.enemies){
        const m=activeMove(e);
        if(c.hero.hp>0 && m?.projectile && e.t===m.startup)c.projectiles.push({x:e.x+16*e.facing,y:e.y-30,z:e.z||0,vx:m.projectile.speed*e.facing,life:m.projectile.life,move:m,owner:e});
      }
      const noteHits=[];
      for(const p of c.projectiles){
        p.x+=p.vx;p.life--;
        if(Math.abs((p.z||0)-(c.hero.z||0))<=DEPTH.enemyReach&&aabb({x:p.x-2,y:p.y-2,w:5,h:5},hurtbox(c.hero))){
          p.life=0;
          if(!isInvulnerable(c.hero)){
            applyHit(c.hero,p.move,Math.sign(p.vx));
            noteHits.push({attacker:p.owner,target:c.hero,move:p.move,projectile:p,heavy:false,hitstop:clampHitstop(p.move.hitstop)});
          }
        }
      }
      c.projectiles=c.projectiles.filter(p=>p.life>0);
      for (const ev of [...resolveHits([c.hero], c.enemies), ...resolveHits(c.enemies, [c.hero]),...noteHits]) {
        fx.onHit(ev);
        events.push({ type: 'hit', heavy: ev.heavy, byHero: ev.attacker === c.hero, x: ev.target.x });
        c.hitstop = Math.max(c.hitstop, ev.hitstop);
        if (ev.target !== c.hero) { c.target = ev.target; c.targetT = TARGET_SHOW; }
      }
      if(c.hero.hp<=0)c.projectiles=[];
      c.enemies = c.enemies.filter((e) => !(e.state === 'dead' && e.t > DEAD_LINGER && !(e.speech?.kind==='defeat'&&e.speech.frames>0)));
      if (c.hero.state === 'dead' && c.hero.t >= RESPAWN_DELAY) {
        const x = director.respawnX() ?? heroX;
        director.abort();
        c.enemies = []; c.projectiles=[];c.target = null; c.hitstop = 0;
        c.hero = mkHero(x);
        events.push({ type: 'respawn', x });
      }
      return events;
    },
  };
  return c;
}
