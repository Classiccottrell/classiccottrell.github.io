import { PAL } from '../engine/pal.js';
import { TERRY_CHARGE_FRAMES } from './data.js';

// Rasterise the cel once, including the hard-edged diagonals. Store horizontal
// runs by ink so drawing never reads the canvas or blends palette colours.
function cel(width, height, paint) {
  const pixels=new Uint8Array(width*height).fill(255);
  const polygon=(ink,...p)=>{
    for(let y=0;y<height;y++){
      const cuts=[];
      for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
        if((p[i+1]>y)===(p[j+1]>y))continue;
        cuts.push(Math.round(p[i]+(y+.5-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1])));
      }
      cuts.sort((a,b)=>a-b);
      for(let i=0;i<cuts.length;i+=2)
        pixels.fill(ink,y*width+Math.max(0,cuts[i]),y*width+Math.min(width,cuts[i+1]));
    }
  };
  paint(polygon,pixels);
  const inks=PAL.map(()=>[]);
  for(let y=0;y<height;y++)for(let x=0;x<width;){
    const start=x, color=pixels[y*width+x++];
    while(x<width && pixels[y*width+x]===color)x++;
    if(color!==255)inks[color].push([start,y,x-start]);
  }
  return (g,x,y,shine=-100)=>{
    inks.forEach((rows,index)=>{
      if(!rows.length)return;
      g.fillStyle=PAL[index];
      for(const [u,v,w] of rows)g.fillRect(x+u,y+v,w,1);
    });
    if(shine<0)return;
    g.fillStyle=PAL[31];
    for(const color of [4,27,28])for(const [u,v,w] of inks[color]){
      const beam=shine-(v>>1), left=Math.max(beam,u), end=Math.min(beam+6,u+w);
      if(end>left)g.fillRect(x+left,y+v,end-left,1);
    }
  };
}

// Terry, in profile. The upper slash follows the part in the swept hair.
const terry=cel(174,76,p=>{
  p(0, 0,40, 78,19, 166,8, 154,25, 174,21, 147,53, 153,52, 135,69, 1,76, 45,61, 4,66, 36,50);
  p(4, 27,36, 164,8, 151,25, 170,23, 146,51, 150,39, 161,27, 139,30, 158,12);
  p(18, 30,61, 163,26, 135,62, 11,74, 60,60);
  p(21, 42,61, 156,30, 130,48);
  p(23, 73,66, 147,43, 132,54);

  // Cheek, sharp bridge and copper half-tone.
  p(0, 70,38, 91,18, 133,22, 138,28, 134,38, 137,41, 135,43, 147,51, 138,55, 138,60, 125,65, 61,72);
  p(5, 73,40, 98,20, 133,24, 136,29, 131,40, 144,51, 135,54, 136,59, 116,64, 66,67);
  p(6, 94,34, 130,25, 136,29, 130,40, 141,50, 128,52, 107,61, 116,51, 85,56, 96,47);
  p(12, 106,33, 132,26, 135,29, 129,40, 143,51, 134,52, 131,49, 113,56, 121,49, 103,52);
  p(14, 119,49, 131,45, 128,48, 105,57);
  p(31, 128,39, 143,51, 138,51);
  p(7, 128,53, 135,52, 136,54, 133,53);
  p(0, 88,34, 123,36, 133,44, 125,44, 121,48, 94,49, 112,46, 100,45);
  p(7, 91,35, 103,45, 89,41, 109,48, 101,41);
  p(22, 98,36, 123,40, 126,44, 114,46, 105,43);
  p(31, 102,38, 120,41, 124,44, 115,46, 107,43);
  p(0, 112,37, 124,40, 124,44, 120,47, 114,46, 112,43);
  p(27, 114,39, 122,41, 122,44, 119,46, 115,45);
  p(4, 115,43, 121,43, 119,46, 116,45);
  p(0, 116,40, 121,41, 120,44, 117,44);
  p(31, 120,41, 123,41, 123,43, 120,43);
  p(0, 86,24, 114,30, 126,37, 131,43, 120,40, 93,35);
  p(27, 89,26, 110,30, 123,36, 128,41, 115,36, 96,34);
  p(28, 90,26, 113,31, 125,38, 109,32);
  p(5, 98,49, 111,45, 104,49);
  p(0, 90,57, 104,50, 99,54);

  // Hair mass, turned tips, narrow ivory edge and deep separation strokes.
  p(0, 4,4, 22,15, 66,17, 47,8, 87,12, 75,0, 114,12, 131,12, 149,0, 145,15, 139,22, 145,25, 137,35, 127,32, 111,24, 98,26, 83,42, 89,36, 87,49, 78,63, 75,48, 57,61, 68,47, 29,53, 43,43, 3,42, 42,32, 23,27, 12,19);
  p(5, 9,10, 23,17, 77,20, 57,11, 93,15, 82,4, 115,14, 131,14, 146,5, 141,16, 136,22, 142,26, 137,32, 126,29, 111,21, 95,25, 79,43, 86,40, 79,57, 77,44, 63,55, 72,43, 38,50, 50,40, 20,40, 52,32, 25,25);
  p(27, 10,10, 26,19, 87,22, 67,14, 99,18, 86,6, 115,15, 133,15, 144,7, 136,19, 124,21, 141,25, 138,31, 125,26, 107,19, 95,23, 79,39, 53,46, 61,38, 25,40, 68,31, 36,28, 19,22);
  p(4, 13,13, 34,21, 80,23, 47,25, 67,29, 40,27, 24,22);
  p(4, 43,37, 89,24, 75,32, 84,31, 64,40, 71,34);
  p(4, 73,16, 106,20, 90,9, 118,17, 136,15, 131,18, 118,19, 137,25, 139,29, 110,18, 93,22);
  p(28, 10,9, 25,17, 76,20, 43,22, 25,20);
  p(28, 60,12, 94,15, 82,4, 117,15, 131,14, 146,5, 137,16, 115,17, 94,10, 103,19);
  p(28, 18,40, 88,24, 68,31);
  p(28, 92,27, 99,24, 82,43);
  p(31, 82,4, 112,13, 93,9);
  p(31, 111,19, 128,21, 140,26, 140,29, 132,24);
  p(31, 126,16, 145,6, 137,14);
  p(31, 9,10, 27,18, 51,19, 29,20, 19,17);
  p(31, 40,35, 75,27, 62,32);
  p(0, 11,57, 77,39, 49,53, 72,49, 61,61, 20,66, 39,57);
  p(6, 35,53, 64,45, 44,55);
  p(4, 16,57, 66,43, 38,54);
  p(28, 39,58, 68,50, 57,56);
});

// A second lock trails behind the large sweep, pulling up before it settles.
const lock=cel(83,23,p=>{
  p(0, 0,1, 21,7, 54,9, 78,4, 81,14, 43,22, 18,21, 33,17, 11,12);
  p(5, 6,4, 25,9, 56,10, 77,6, 78,13, 42,21, 28,20, 43,16, 16,12);
  p(4, 12,6, 28,10, 62,10, 76,7, 62,14, 30,14);
  p(28, 6,4, 25,9, 56,10, 77,6, 63,11, 41,12, 19,9);
  p(31, 13,7, 41,11, 27,11);
});
const blink=[0,1].map(open=>cel(37,16,p=>{
  const lid=10-open*3;
  p(5, 0,0, 20,4, 33,lid, 17,lid+2, 8,lid);
  p(12, 6,3, 21,5, 29,lid, 13,lid);
  p(0, 1,1, 11,lid-3, 32,lid, 28,lid+2, 10,lid+1);
}));

// Original sloped caps. Three shared cuts give the type a cream face,
// gold lower bevel and copper extrusion, like the lettering on the title.
const caps={
  T:[18,0,0,18,0,18,5,12,5,12,16,6,16,6,5,0,5],
  E:[16,0,0,16,0,16,4,6,4,6,6,14,6,14,10,6,10,6,12,16,12,16,16,0,16],
  R:[17,0,0,14,0,17,3,17,8,14,11,17,16,10,16,7,11,6,11,6,16,0,16,
    0,4,6,4,6,7,11,7,11,4,0,4],
  Y:[18,0,0,7,0,9,5,12,0,18,0,12,10,12,16,6,16,6,10],
  K:[19,0,0,6,0,6,6,12,0,19,0,12,8,18,16,11,16,7,11,6,12,6,16,0,16],
  O:[18,0,3,3,0,15,0,18,3,18,13,15,16,3,16,0,13,0,4,6,4,6,12,12,12,12,4,0,4],
  '.':[5,0,11,5,11,5,16,0,16],
};
function word(text,width,stretch=1){
  return cel(width,23,(p,pixels)=>{
    let x=2;
    for(const ch of text){
      const [w,...coords]=caps[ch];
      for(const [color,dx,dy] of [[0,2,5],[0,-1,3],[0,1,0],[0,-1,0],[5,1,4],[27,1,3],[4,0,1]])
        p(color,...coords.map((v,i)=>i%2?v+dy:Math.round((x+v+dx+(16-coords[i+1])*.32)*stretch)));
      x+=w+2;
    }
    pixels.forEach((c,i)=>{
      if(c!==4)return;
      const y=Math.floor(i/width);
      pixels[i]=y<3 ? 31 : y<7 ? 28 : y<16 ? 4 : 27;
    });
  });
}
const power=word('TERRY',105), shortPower=word('TERRY',84,.8);
const finish=word('K.O.',64), shortFinish=word('KO',48);

function spark(ctx,x,y,r){
  ctx.fillStyle=PAL[28];
  ctx.fillRect(x-r*2,y,4*r+1,1);ctx.fillRect(x,y-r,1,2*r+1);
  ctx.fillStyle=PAL[31];
  ctx.fillRect(x-1,y-1,3,3);
}

export function drawCharge(ctx,width,heroX,charge,reduced){
  const age=reduced?26:TERRY_CHARGE_FRAMES-charge;
  const mirror=heroX<Math.min(width/2,150);
  const edge=(mirror ? width-heroX : heroX)-30;
  const enter=[1,.60,.30,.12,.03][age] ?? 0;
  const leave=Math.max(0,age-29)**2/36;
  const shift=Math.round(edge*(enter+leave)) - ([0,3,2,1][age-4] || 0);
  const x=edge-174-shift;
  const y=29;
  ctx.save();
  if(mirror){ctx.translate(width,0);ctx.scale(-1,1);}
  for(let i=0;i<14;i++){
    const row=(17*i)%50, span=38+4*i;
    const end=edge-40-((i*31+age*(i%3+4))%152);
    ctx.fillStyle=PAL[[0,18,4,27,0,23][i%6]];
    ctx.fillRect(end-span,y+18+row,span,i%4===0?2:1);
  }
  const lift=[0,1,2,3,3,2,1,0,-1,-2,-1,0][(age>>1)%12];
  lock(ctx,x-26+lift*2,y+17+lift);
  terry(ctx,x,y);
  if(age<7)blink[age<5?0:1](ctx,x+96,y+35);
  const r=7-Math.abs(age-11);
  if(r>0)spark(ctx,x+121,y+41,r);
  ctx.restore();
  if(age>=3){
    const narrow=edge<110;
    const length=narrow ? 84 : 105;
    const px=Math.max(2,edge-length-16)-([70,32,15,5,-2,-1][age-3] ?? 0)-Math.round(leave*edge);
    const label=narrow ? shortPower : power;
    label(ctx,mirror?width-px-length:px,y+55,10*(age-13));
  }
}

export const KNOCKOUT_TICKS=75;

// Replace the spent boss meter. Reserve the middle of the frame for his
// last line, and leave the fighters visible while the camera recentres.
export function drawKnockout(ctx,width,layout,remaining,reduced){
  const age=reduced?36:KNOCKOUT_TICKS-remaining;
  const narrow=layout.left<72;
  const scale=layout.width-width/2>=236?2:1;
  const shift=[18,7,-2,-4,-2,-1][age] ?? 2*Math.max(0,age-KNOCKOUT_TICKS+8)**2;
  const x=layout.width-scale*(narrow?49:66)+shift;
  ctx.save();
  ctx.beginPath();
  const left=Math.max(layout.left+layout.middle+1,scale===2?Math.ceil(width/2)+101:0);
  ctx.rect(left,0,layout.width-left,26*scale);
  ctx.clip();
  ctx.translate(x,3);ctx.scale(scale,scale);
  for(let i=0;i<12;i++){
    const t=age-i%4;
    if(t<0||t>30)continue;
    const dx=Math.round((i%2?1:-1)*(12+Math.sqrt(t)*(4+i%4)));
    ctx.fillStyle=PAL[i%3===0?4:31];
    const row=11+Math.round((i-6)*t/8);
    if(row>=0 && row<23)ctx.fillRect(32+dx,row,1+((30-t)>>2),1);
  }
  const label=narrow?shortFinish:finish;
  label(ctx,0,0,(age-9)*6);
  if(age>13 && age<26)spark(ctx,narrow?35:52,4,6-Math.abs(19-age));
  ctx.restore();
}
