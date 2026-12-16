// Present one opponent consistently across a stacked contact, the HUD and
// the speech layer. The last event in a multi-hit swing can be a rear actor.
export function coastalFoe({hero,enemies,target,targetT}) {
  let nearest=null;
  for (const e of enemies) {
    if(e.state==='dead')continue;
    if(e.spec.poise)return e;
    if(!nearest || Math.abs(e.x-hero.x)<Math.abs(nearest.x-hero.x))nearest=e;
  }
  if (!nearest) return null;
  if (target && targetT>0 && target.state!=='dead' &&
      Math.abs(nearest.x-target.x)>14 && Math.abs(target.x-hero.x)<38) nearest=target;
  // A feint can put two heads in the same spot. Follow draw order until
  // they separate so the hidden actor doesn't steal the portrait and line.
  let front=null;
  for (const e of enemies) {
    if (e.state==='dead' || e.state==='knockdown' || e.state==='getup' || Math.abs(e.x-nearest.x)>10) continue;
    if (!front || e.z>front.z) front=e;
  }
  return front || nearest;
}

// A small rendering offset, never fed back into wave locks or world limits.
// Allow more room on narrow decks and hold the landing through a finishing hit.
export function fightPan(combat,cam,width,previous) {
  const narrow=width<200;
  const bound=narrow ? 20 : 12;
  let aim=0;
  if(combat.director.arena) {
    const {hero,target}=combat;
    const foe=target?.state==='dead' && target.t<12 ? target : coastalFoe(combat);
    const edge=narrow ? 22 : 18;
    const other=foe && Math.abs(hero.x-foe.x)<50 ? foe.x : hero.x;
    const left=Math.min(hero.x,other)-cam, right=Math.max(hero.x,other)-cam;
    aim=Math.max(-bound,Math.min(bound,Math.min(0,left-edge)+Math.max(0,right+edge-width)));
  }
  const delta=aim-previous;
  const step=Math.min(1.5,Math.max(.25,Math.abs(delta)*.24));
  return previous+Math.max(-step,Math.min(step,delta));
}
