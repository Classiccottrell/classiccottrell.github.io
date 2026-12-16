import { PAL } from '../engine/pal.js';
import { GROUND_Y } from '../engine/placeholder.js';
import { TERRY_CHARGE_FRAMES } from './data.js';

export const TERRY_X=220;
export const TERRY_FRAMES=600;

export function createTerryPickup() {
  return {
    collected:false,frames:0,charge:0,
    step(heroX,powered=true,enabled=true) {
      if(this.frames>0)this.frames--;
      if(!enabled||this.collected||Math.abs(heroX-TERRY_X)>14)return false;
      this.collected=true;this.frames=powered?TERRY_FRAMES:0;return true;
    },
  };
}

function glint(ctx,x,y,size) {
  ctx.fillStyle=PAL[28];
  ctx.fillRect(x-size,y,2*size+1,1);
  ctx.fillRect(x,y-size,1,2*size+1);
  ctx.fillStyle=PAL[31];
  ctx.fillRect(x-1,y-1,3,3);
}

function emblem(ctx,pickup,cam,time,reduced,image) {
  if(pickup.collected && (!pickup.charge || reduced))return;
  const tick=reduced ? 0 : Math.floor(time*60);
  const lift=Math.round(Math.sin(time*2)*(reduced ? 0 : 4));
  ctx.save();
  const center=127;
  ctx.translate(TERRY_X-cam,center);
  ctx.scale(.5,.5);
  // Light skips along the seams in the planks under the floating foil.
  const floor=2*(GROUND_Y-center);
  ctx.fillStyle=PAL[0];
  ctx.fillRect(-18,floor,36,3);
  ctx.fillRect(-14,floor+3,28,1);
  ctx.fillStyle=PAL[27];
  ctx.fillRect(-20,floor-1,24,1);
  ctx.fillRect(-7,floor+4,18,1);
  ctx.fillRect(-8+lift,floor-4,14,1);
  ctx.fillRect(6,floor-6,4,1);
  ctx.fillStyle=PAL[28];
  ctx.fillRect(2+lift,floor,12,1);
  ctx.fillRect(-8-lift,floor+2,6,1);

  if(pickup.collected) {
    // The hands and face remain unobstructed. Foil curls outwards behind
    // the character, then the aura on the transform sheet takes over.
    const age=TERRY_CHARGE_FRAMES-pickup.charge;
    for(let i=0;i<10;i++) {
      const t=age-i%4;
      if(t<0 || t>25)continue;
      const x=(i%2 ? -1 : 1)*(12+Math.round((i%4+2)*Math.sqrt(t)*2));
      const y=(i*17)%40-21-3*t+Math.round(t*t/10);
      ctx.fillStyle=PAL[i%2 ? 28 : 4];
      ctx.fillRect(x,y,2,Math.max(1,5-(t>>2)));
      if(t>=4 && t<11 && i%3===0)glint(ctx,x,y,3);
    }
  } else {
    ctx.translate(0,lift);
    // A chamfered copper backing follows the approved sticker's outline.
    for(let i=0;i<48;i++) {
      const inset=Math.max(0,4-i,i-43);
      ctx.fillStyle=PAL[0];ctx.fillRect(-25+inset,i-21,50-inset*2,2);
      ctx.fillStyle=PAL[27];ctx.fillRect(-24+inset,i-22,48-inset*2,1);
    }
    ctx.drawImage(image,-24,-24,48,48);
    ctx.fillStyle=PAL[28];ctx.fillRect(-18,-24,26,1);
    ctx.fillStyle=PAL[31];ctx.fillRect(-18,-24,12,1);
    const beam=tick%150;
    if(beam<42)glint(ctx,beam-21,-23,3+Math.round(3*Math.sin(beam*Math.PI/42)));
    else if(beam>84 && beam<120)glint(ctx,22,beam-102,3);
    if(!reduced)for(let i=0;i<4;i++) {
      const t=(tick+29*i)%72;
      const x=(i%2 ? -1 : 1)*(27+Math.round(Math.sin(t/11+i)*4));
      ctx.fillStyle=PAL[t<24 ? 27 : 28];
      ctx.fillRect(x,22-Math.round(t*.68),1,t%23<6 ? 3 : 1);
    }
  }
  ctx.restore();
}

export function drawTerryPickup(ctx,pickup,cam,time,reduced,image,coastal=false) {
  if(coastal && image)return emblem(ctx,pickup,cam,time,reduced,image);
  if(pickup.collected)return;
  const x=TERRY_X-cam,y=133+(reduced?0:Math.round(Math.sin(time*2)*2));
  if(image)ctx.drawImage(image,x-12,y-18,24,24); // Reference SVG rasterized at 2x density.
  else{ctx.fillStyle='#FFD400';ctx.fillRect(x-9,y-9,18,18);ctx.fillStyle='#19232D';ctx.fillRect(x-8,y-8,16,16);}
  ctx.fillStyle='#FFE778';ctx.fillRect(x+12,y-18,2,1);
}
