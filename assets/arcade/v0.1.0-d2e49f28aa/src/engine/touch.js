// Native controls share real input actions; utilities belong to the game header.
import { touchLayout, padDirection } from './touch-layout.js';
import { BASE_H } from './scale.js';
const icons={
 sound:'<path d="M1 6h3l4-3v10l-4-3H1z"/><path d="M10 5h1v6h-1zM12 3h1v10h-1z"/>',
 muted:'<path d="M1 6h3l4-3v10l-4-3H1zM10 5h2v2h-2zM12 7h2v2h-2zM10 9h2v2h-2zM14 5h1v2h-1zM14 9h1v2h-1z"/>',
 controls:'<path d="M2 3h12v1H2zM1 4h1v8H1zM14 4h1v8h-1zM2 12h12v1H2zM4 6h1v4H4zM3 7h3v1H3zM9 7h2v2H9zM12 6h1v2h-1z"/>',
 fullscreen:'<path d="M1 1h5v2H3v3H1zM10 1h5v5h-2V3h-3zM1 10h2v3h3v2H1zM13 10h2v5h-5v-2h3z"/>',
 close:'<path d="M3 2h2v2H3zM5 4h2v2H5zM7 6h2v2H7zM9 8h2v2H9zM11 10h2v2h-2zM11 2h2v2h-2zM9 4h2v2H9zM5 8h2v2H5zM3 10h2v2H3z"/>',
 exit:'<path d="M4 1h2v5H1V4h3zM10 1h2v3h3v2h-5zM1 10h5v5H4v-3H1zM10 10h5v2h-3v3h-2z"/>',
};
// Keep the guide in the top layer. A sideways phone's toolbar is only three
// buttons wide, and the speech bubbles live in a different stacking context.
function coastalGuide(help,style){
 const dialog=document.createElement('dialog');
 dialog.className='cc-coastal-guide';
 dialog.setAttribute('aria-label','Game controls');
 dialog.append(help);
 style.textContent+=`
 .cc-coastal-guide{box-sizing:border-box;width:min(360px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 16px);margin:auto;inset:0;background:#19232D;color:#FFF6DC;border:2px solid #19232D;padding:0;box-shadow:0 4px #19232D;overscroll-behavior:contain;font:13px/1.35 "CC Arcade",monospace}
 .cc-coastal-guide::backdrop{background:rgba(25,35,45,.54)}
 .cc-coastal-guide .cc-control-help{position:static;width:auto;max-height:none;padding:12px 14px;background:inherit;color:inherit;border:2px solid #6AA19E;overflow:visible}
 .cc-coastal-guide .cc-guide-title{display:flex;align-items:center;gap:10px;letter-spacing:1px;font-size:17px;color:#FFE778}
 .cc-coastal-guide .cc-guide-title::after{content:"";flex:1;height:6px;background:repeating-linear-gradient(115deg,#528B8F 0 6px,transparent 6px 10px)}
 .cc-coastal-guide .cc-guide-rows{display:grid;grid-template-columns:max-content 1fr;align-items:center;gap:6px 12px;margin:13px 0}
 .cc-coastal-guide kbd{color:#FFF6DC;background:#294B58;border:0;border-bottom:2px solid #427982;text-align:center;font-size:12px;padding:3px 6px}
 .cc-coastal-guide .cc-guide-actions{display:flex;gap:8px}
 .cc-coastal-guide .cc-control-help button{box-sizing:border-box;min-height:44px;flex:1;width:auto;margin:0;padding:4px;cursor:pointer;touch-action:manipulation;font:inherit;border:1px solid #6AA19E;border-radius:0;background:#294B58;color:#FFF6DC}
 .cc-coastal-guide .cc-control-help button:hover{background:#386874}
 .cc-coastal-guide .cc-control-help .cc-guide-return{display:block;width:100%;margin-top:8px;background:#FFE778;color:#19232D;text-transform:uppercase;border:0;border-bottom:4px solid #B98A24;font-weight:bold;letter-spacing:1px}
 .cc-coastal-guide .cc-control-help .cc-guide-return:hover{background:#FFD400}
 .cc-coastal-guide button:active{transform:translateY(1px)}
 .cc-coastal-guide button:focus-visible{outline:2px solid #FFF6DC;outline-offset:2px}
 @media(max-width:359px),(max-height:359px){
  .cc-coastal-guide{font-size:12px}
  .cc-coastal-guide .cc-control-help{padding:8px}
  .cc-coastal-guide .cc-guide-rows{gap:4px 8px;margin:8px 0}
  .cc-coastal-guide kbd{font-size:11px;padding:2px 4px}
 }
 `;
 help.innerHTML=`<div class="cc-guide-title">
   <svg viewBox="0 0 24 16" width="48" height="32" shape-rendering="crispEdges" aria-hidden="true">
    <path fill="#427982" d="M0 12h5v1h5v-1h8v1h6v1H0zM3 15h8v1H3zm12 0h6v1h-6z"/>
    <path fill="#FFE778" d="M1 3h12v2H1zM5 1h4v1H5zM1 6h7v1H1z"/>
    <path fill="#F5C99B" d="M12 5h5v4h1v4h-7V9h1z"/>
    <path fill="#D67C4B" d="M12 2h5v1h-5zM14 0h1v2h-1zm-3 5h7v1h-7zm1 3h5v2h-5z"/>
    <path fill="#FFF6DC" d="M13 3h3v2h-3zm-1 3h1v2h-1zm0 4h1v2h-1z"/>
    <path fill="#19232D" d="M14 11h1v2h-1z"/>
   </svg>CONTROLS
  </div><div class="cc-guide-rows"></div><div class="cc-guide-actions"></div>
  <button type="button" class="cc-guide-return" autofocus></button>`;
 return dialog;
}

// In landscape the lower corners just held Dodge and the pad. The caption
// spans rows 51–116, so on short screens use the gap above it instead.
export function ferrySkipLayout(w,h,safe,portrait){
 const bottom=h-safe.bottom-34;
 const above=!portrait&&bottom-22<120*h/BASE_H;
 const cx=portrait?w-safe.right-50:(w+safe.left-safe.right)/2;
 return {cx,cy:above?safe.top+26:bottom,w:76,h:44,angle:0};
}

export function createTouchControls(container,canvas,input,{onPress,onGesture,onClose,onExpand,onMute,onExit,onPause,onGuide,force=false,portraitFloor=false,keyboardPause=false}){
 const coarsePointer=globalThis.matchMedia?.('(any-pointer: coarse)');
 const panel=document.createElement('div');panel.className='cc-touch-controls';
 panel.setAttribute('role','group');panel.setAttribute('aria-label','Game touch controls');
 const header=document.createElement('div');header.className='cc-game-tools';
 header.setAttribute('role','group');header.setAttribute('aria-label','Game utilities');
 const style=document.createElement('style');
 style.textContent=`
 @font-face{font-family:"CC Arcade";src:url("${new URL('../../art/font/DepartureMono-Regular.woff2',import.meta.url).href}") format("woff2");font-display:swap;}
 .cc-game-shell{position:relative}
 .cc-game-stage{display:flex;align-items:center;justify-content:center;flex:none;width:100%;height:180px}
 @media(min-width:700px){.cc-game-stage{height:360px}}
 .cc-game-shell[data-expanded=true] .cc-game-stage{height:auto;flex:1 1 0}
 .cc-game-tools{position:relative;box-sizing:border-box;display:flex;justify-content:flex-end;gap:4px;flex:none;width:100%;height:52px;padding:4px 8px;background:#24211D;color:#FFF6DC;font:11px/16px "CC Arcade",monospace;z-index:2}
 .cc-game-tools button,.cc-touch-controls button{box-sizing:border-box;min-width:44px;min-height:44px;border:1px solid #726653;border-radius:0;background:#24211D;color:#FFF6DC;font:11px "CC Arcade",monospace;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
 .cc-game-tools .cc-icon{display:grid;place-items:center;width:44px;height:44px;padding:0}
 .cc-game-tools .cc-icon[aria-pressed=true]{color:#FFD400;border-color:#B98A24}
 .cc-game-tools button:focus-visible,.cc-touch-controls button:focus-visible{outline:2px solid #FFD400;outline-offset:-3px}
 .cc-game-tools button:hover{background:#3A342B}
 .cc-game-tools button:active,.cc-touch-controls button:active,.cc-touch-controls button[data-held=true]{background:#FFD400;color:#24211D}
 .cc-touch-controls{display:none;position:absolute;z-index:1;box-sizing:border-box;left:var(--cc-play-left,0px);top:var(--cc-play-top,0px);width:var(--cc-play-width,100%);height:var(--cc-play-height,180px);pointer-events:none;background:transparent;color:#F5E6C8;font:11px/16px "CC Arcade",monospace;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
 .cc-touch-controls[data-force=true]{display:block}
 .cc-touch-controls[data-single-action=true] :is(.cc-pad,.cc-pill,.cc-face:not([data-action=action])){visibility:hidden}
 .cc-touch-controls[data-single-action=true] .cc-face[data-action=action]{border-radius:22px}
 .cc-pad,.cc-touch-controls .cc-face,.cc-touch-controls .cc-pill{position:absolute;margin:0;pointer-events:auto}
 /* Glass: a faint white fill, a hairline edge and layered inner highlights over a backdrop blur, so the picture shows
    through. The fill, edge and highlight stack are adapted from Libraries.dev (MIT, (c) 2026 Jakub Antalik); its frosted
    controls use a backdrop blur. Ours is lighter so fighters remain visible through the glass. */
 .cc-touch-controls{--glass:rgba(255,255,255,.10);--glass-base:linear-gradient(rgba(25,35,45,.16),rgba(25,35,45,.16));--glass-edge:rgba(255,255,255,.34);--glass-blur:blur(4px) saturate(1.15);--glass-lit:0 2px 3px -2px rgba(0,0,0,.25),0 0 0 .5px rgba(0,0,0,.2),inset 0 2px 1px -2px rgba(255,255,255,.55),inset 1px 2px 1px -2px rgba(255,255,255,.45),inset -1px -2px 1px -2px rgba(255,255,255,.25)}
 .cc-pad{border-radius:50%;touch-action:none}
 .cc-pad .glass{position:absolute;inset:0;pointer-events:none;background:var(--glass-base),var(--glass);-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);clip-path:polygon(33.33% 0,66.67% 0,66.67% 33.33%,100% 33.33%,100% 66.67%,66.67% 66.67%,66.67% 100%,33.33% 100%,33.33% 66.67%,0 66.67%,0 33.33%,33.33% 33.33%)}
 .cc-pad svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
 .cc-pad .base{fill:none}.cc-pad .edge{fill:none;stroke:var(--glass-edge);stroke-width:1.5;stroke-linejoin:round}
 .cc-pad .glyph{fill:#FFF6DC;opacity:.8;pointer-events:none}
 .cc-pad .arm{fill:transparent}.cc-pad .arm[data-on=true]{fill:rgba(255,212,0,.6)}
 .cc-pad .key{position:absolute;width:1px;height:1px;min-width:0;min-height:0;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);opacity:0}
 .cc-touch-controls .cc-face{display:grid;place-content:center;justify-items:center;padding:0;min-width:0;min-height:0;border:1px solid var(--glass-edge);border-radius:50%;cursor:pointer;font-family:"CC Arcade",monospace;color:#FFF6DC;text-shadow:0 1px 2px rgba(0,0,0,.7);background:var(--glass-base),var(--tint,var(--glass));-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);box-shadow:var(--glass-lit)}
 .cc-touch-controls .cc-face b{font-size:max(10px,calc(var(--r)*.34));line-height:1;font-weight:700;letter-spacing:.04em}
 .cc-touch-controls .cc-face[data-action=attack]{--tint:rgba(255,212,0,.22);--tint-on:rgba(255,212,0,.58)}
 .cc-touch-controls .cc-face[data-action=dodge]{--tint:rgba(80,150,140,.25);--tint-on:rgba(80,175,165,.6)}
 .cc-touch-controls .cc-face[data-action=action]{--tint:rgba(245,230,200,.14);--tint-on:rgba(245,230,200,.47)}
 .cc-touch-controls .cc-face[data-held=true],.cc-touch-controls .cc-face:active{background:var(--tint-on,var(--glass));outline:2px solid rgba(255,246,220,.9);outline-offset:2px}
 .cc-touch-controls .cc-pill{min-width:0;min-height:0;padding:0;border:1px solid var(--glass-edge);border-radius:14px;background:var(--glass-base),rgba(255,255,255,.14);color:#FFF6DC;text-shadow:0 1px 2px rgba(0,0,0,.7);font-size:10px;letter-spacing:.06em;-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);box-shadow:var(--glass-lit)}
 .cc-touch-controls .cc-pill::after{content:"";position:absolute;inset:-9px}
 .cc-touch-controls[data-floor=true] .cc-pill::after{content:none}
 .cc-touch-controls .cc-pill[aria-pressed=true]{background:rgba(255,212,0,.55)}
 .cc-touch-controls button:disabled,.cc-game-tools button:disabled{opacity:.45;cursor:default}
 .cc-control-help{position:absolute;top:52px;right:8px;box-sizing:border-box;width:min(300px,calc(100% - 16px));max-height:240px;overflow:auto;padding:12px;border:2px solid #9E9B8C;background:#FFF6DC;color:#24211D}
 .cc-control-help[hidden]{display:none}
 .cc-control-help p{margin:0 0 8px}
 .cc-control-help kbd{font:inherit;border:1px solid #9E9B8C;padding:1px 3px}

 .cc-control-help button+button{margin-top:6px}
 .cc-control-help button{width:100%;background:#24211D;color:#FFF6DC}
 @media(any-pointer:coarse){.cc-touch-controls{display:block}}
 /* A phone held sideways uses the full viewport with its utility bar over the top corner. */
 @media(orientation:landscape) and (max-height:600px) and (any-pointer:coarse){.cc-game-shell:not([data-expanded=true]) .cc-game-stage{height:100dvh}.cc-game-tools{position:absolute;top:0;right:0;width:auto;height:auto;background:none}}
 `;
 const help=document.createElement('div');help.className='cc-control-help';help.hidden=true;
 help.setAttribute('role','region');help.setAttribute('aria-label','Controls help');
 const guide=onGuide?coastalGuide(help,style):null;
 if(!guide)help.innerHTML='<p><kbd>Arrows / W A S D</kbd> Move (W S only where there is depth)</p><p><kbd>Space x3 / J</kbd> Punch, punch, kick</p><p><kbd>L / C / K</kbd> Dodge</p><p><kbd>Enter / E</kbd> Use</p><p><kbd>Esc</kbd> Leave fullscreen</p>';
 const active=new Map(),buttons={},lit={};let last='',expanded=false,padPointer=null,padDirs={},padOff=false,hand='right';
 try{if(globalThis.localStorage?.getItem('cc-sidescroller:hand')==='left')hand='left';}catch{}
 if(force)panel.dataset.force='true';
 function release(){active.clear();input.releaseAll();for(const button of Object.values(buttons))delete button.dataset.held;padPointer=null;setDirs({});}
 // One handler set for every real button: face buttons, the hidden keyboard keys inside the pad, and Skip fights in the help.
 function wire(button,action){
  button.dataset.action=action;buttons[action]=button;
  button.addEventListener('pointerdown',event=>{
   if(button.disabled||event.button>0)return;
   event.preventDefault();canvas.focus({preventScroll:true});if(!onPress(action))return;
   active.set(event.pointerId,{action,button});button.dataset.held='true';input.touch(action,true);button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointerup',event=>{const held=active.get(event.pointerId);if(!held)return;active.delete(event.pointerId);if(![...active.values()].some(p=>p.action===action)){input.touch(action,false);delete button.dataset.held;}});
  for(const name of ['pointercancel','lostpointercapture'])button.addEventListener(name,event=>{if(active.has(event.pointerId))release();});
  button.addEventListener('click',event=>{onGesture(action);if(event.detail===0&&onPress(action)){input.touch(action,true);input.touch(action,false);}});
 }
 // D-pad: one control; the thumb's offset from the centre picks the direction, so it can slide round without lifting.
 const pad=document.createElement('div');pad.className='cc-pad';pad.setAttribute('role','group');pad.setAttribute('aria-label','Directional pad');

 const glassLayer=document.createElement('div');glassLayer.className='glass';pad.appendChild(glassLayer);
 const arms={},NS='http://www.w3.org/2000/svg',CROSS='M30 0h30v30h30v30H60v30H30V60H0V30h30z';
 {
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 90 90');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
  const el=(name,attrs)=>{const n=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.appendChild(n);return n;};
  el('path',{class:'base',d:CROSS});
  for(const [dir,x,y,w,h] of [['up',30,0,30,30],['down',30,60,30,30],['left',0,30,30,30],['right',60,30,30,30]]){arms[dir]=el('rect',{class:`arm ${dir}`,x,y,width:w,height:h});arms[dir].dataset.on='false';}
  el('path',{class:'edge',d:CROSS});
  for(const points of ['45,7 36,21 54,21','45,83 36,69 54,69','7,45 21,36 21,54','83,45 69,36 69,54'])el('polygon',{class:'glyph',points});
  pad.appendChild(svg);
 }
 for(const [dir,label] of [['left','Walk left'],['right','Walk right'],['up','Move back (where there is depth)'],['down','Move forward (where there is depth)']]){
  const key=document.createElement('button');key.type='button';key.className='key';key.setAttribute('aria-label',label);wire(key,dir);pad.appendChild(key);
 }
 function setDirs(next){for(const dir of ['up','down','left','right']){const on=!!next[dir];if(on!==!!padDirs[dir]){input.touch(dir,on);arms[dir].dataset.on=String(on);}}padDirs=next;}
 function padMove(event){const r=pad.getBoundingClientRect(),radius=r.width/2;setDirs(padDirection(event.clientX-(r.left+radius),event.clientY-(r.top+radius),radius));}
 pad.addEventListener('pointerdown',event=>{
  if(padOff||event.button>0||event.target.closest('button'))return;
  event.preventDefault();canvas.focus({preventScroll:true});if(!onPress('right'))return;
  padPointer=event.pointerId;pad.setPointerCapture(event.pointerId);padMove(event);
 });
 pad.addEventListener('pointermove',event=>{if(event.pointerId===padPointer)padMove(event);});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(name,event=>{if(event.pointerId===padPointer){padPointer=null;setDirs({});}});
 panel.appendChild(pad);
 // Face buttons: a diamond tilted about 25 degrees, B lower-left of A, X above. Y's slot is reserved (not drawn).
 function face(action,label,word){
  const button=document.createElement('button');button.type='button';button.className='cc-face';button.setAttribute('aria-label',label);
  button.innerHTML=`<b>${word}</b>`;wire(button,action);panel.appendChild(button);return button;
 }
 // Labelled with what they do, not with letters: A, B and X read as keyboard keys (and A is a movement key).
 face('attack','Attack','PUNCH');face('dodge','Dodge','DODGE');face('action','Start game','START');
 const actions=guide?help.querySelector('.cc-guide-actions'):help;
 const skip=document.createElement('button');skip.type='button';skip.textContent='Skip fights';actions.appendChild(skip);
 if(!guide)wire(skip,'skip');
 else{
  buttons.skip=skip;skip.dataset.action='skip';
  skip.addEventListener('click',()=>{
   if(!closeHelp()||!onPress('skip'))return;
   input.touch('skip',true);input.touch('skip',false);
  });
 }
 const lefty=document.createElement('button');lefty.type='button';lefty.dataset.role='hand';
 function showHand(){lefty.textContent=guide?(hand==='left'?'Left-handed':'Right-handed'):(hand==='left'?'Controls: left-handed':'Controls: right-handed');lefty.setAttribute('aria-pressed',String(hand==='left'));}
 lefty.addEventListener('click',()=>{hand=hand==='left'?'right':'left';try{globalThis.localStorage?.setItem('cc-sidescroller:hand',hand);}catch{}showHand();layout();});
 showHand();actions.appendChild(lefty);
 // Pills: pause (new) and the menu, which opens the same controls help as the header icon.
 function pill(label,aria,callback){const b=document.createElement('button');b.type='button';b.className='cc-pill';b.textContent=label;b.setAttribute('aria-label',aria);b.addEventListener('click',callback);panel.appendChild(b);return b;}
 const pauseButton=pill('PAUSE','Pause',()=>{const paused=!!onPause?.();pauseButton.setAttribute('aria-pressed',String(paused));pauseButton.textContent=paused?'RESUME':'PAUSE';pauseButton.setAttribute('aria-label',paused?'Resume':'Pause');});
 const menuButton=pill('MENU','Menu and controls help',()=>toggleHelp());
 // Safe-area insets, read through a probe because env() is only visible to CSS.
 const probe=document.createElement('div');probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';panel.appendChild(probe);
 const place=(el,c)=>{el.style.left=`${c.cx-c.r}px`;el.style.top=`${c.cy-c.r}px`;el.style.width=el.style.height=`${c.r*2}px`;el.style.setProperty('--r',`${c.r}px`);};
 const placePill=(el,p)=>{el.style.left=`${p.cx-p.w/2}px`;el.style.top=`${p.cy-p.h/2}px`;el.style.width=`${p.w}px`;el.style.height=`${p.h}px`;el.style.transform=`rotate(${p.angle}rad)`;};
 function layout(){
  const picture=canvas.getBoundingClientRect();
  const bossEntrance=panel.dataset.bossEntrance==='true';
  const shell=container.getBoundingClientRect();
  const left=picture.left-shell.left-container.clientLeft+container.scrollLeft;
  const playLeft=Math.max(0,left);
  const playWidth=Math.max(0,Math.min(container.clientWidth,left+picture.width)-playLeft);
  const playTop=picture.top-shell.top-container.clientTop+container.scrollTop;
  const gameplayHeight=picture.height*BASE_H/canvas.height;
  const deckHeight=picture.height-gameplayHeight;
  const cs=getComputedStyle(probe);
  const safe={top:parseFloat(cs.paddingTop)||0,right:parseFloat(cs.paddingRight)||0,
   bottom:parseFloat(cs.paddingBottom)||0,left:parseFloat(cs.paddingLeft)||0};
  // With enough deck below the gameplay band, keep both thumb clusters and the utility row clear of the action.
  const onDeck=portraitFloor&&!bossEntrance&&deckHeight-safe.bottom>=160&&playWidth-safe.left-safe.right>=260;
  const titleAction=portraitFloor&&panel.dataset.playing==='false';
  panel.dataset.floor=String(onDeck);
  panel.dataset.singleAction=String(bossEntrance||titleAction);
  panel.style.setProperty('--cc-play-left',`${playLeft}px`);
  panel.style.setProperty('--cc-play-width',`${playWidth}px`);
  panel.style.setProperty('--cc-play-top',`${playTop+(onDeck?gameplayHeight:0)}px`);
  panel.style.setProperty('--cc-play-height',`${bossEntrance?picture.height:onDeck?deckHeight:gameplayHeight}px`);
  const r=panel.getBoundingClientRect();if(!r.width||!r.height)return;
  const compact=r.width<500;
  const insets={...safe,top:compact||onDeck?0:safe.top,bottom:compact&&!onDeck?0:safe.bottom};
  if(bossEntrance){
   placePill(buttons.action,ferrySkipLayout(r.width,r.height,safe,canvas.height>BASE_H));
   return;
  }
  if(titleAction){
   const cy=onDeck?r.height-insets.bottom-54:r.height*.78;
   placePill(buttons.action,{cx:(r.width+insets.left-insets.right)/2,cy,w:100,h:44,angle:0});
   return;
  }
  const mode=onDeck?'deck':compact?'portrait':'overlay';
  const L=touchLayout({w:r.width,h:r.height,hand,mode,insets});
  place(pad,L.pad);place(buttons.attack,L.a);place(buttons.dodge,L.b);place(buttons.action,L.x);
  placePill(menuButton,L.select);placePill(pauseButton,L.start);
 }
 const observer=globalThis.ResizeObserver?new ResizeObserver(layout):null;
 observer?.observe(panel);
 function icon(button,name,label){button.innerHTML=`<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${icons[name]}</svg>`;button.setAttribute('aria-label',label);button.title=label;}
 function tool(name,label,callback){const button=document.createElement('button');button.type='button';button.className='cc-icon';icon(button,name,label);button.addEventListener('click',callback);header.appendChild(button);return button;}
 const sound=tool('muted','Unmute sound',onMute);
 function toggleHelp(){
  if(!help.hidden)return closeHelp();
  help.hidden=false;helpButton.setAttribute('aria-expanded','true');
  if(!guide)return;
  release();
  const touch=force||coarsePointer?.matches;
  const playing=panel.dataset.playing==='true',entrance=panel.dataset.bossEntrance==='true';
  const paused=pauseButton.getAttribute('aria-pressed')==='true';
  const rows=touch?[
   ['Pad','Move'],['Punch ×3','Punch, punch, kick'],['Dodge','Slip past a rival'],
   ['Pause','Pause or resume'],['Skip','Skip boss entrance']
  ]:[
   ['Arrows / WASD','Move'],['Space / J','Punch'],['Space ×3','Punch, punch, kick'],
   ['L / C / K','Dodge'],['P','Pause or resume'],['Space','Skip boss entrance']
  ];
  if(!playing)rows.unshift([touch?'Start':'Enter','Start game']);
  help.querySelector('.cc-guide-rows').innerHTML=rows.map(([key,action])=>`<kbd>${key}</kbd><span>${action}</span>`).join('');
  skip.hidden=!playing||entrance||skip.disabled;
  lefty.hidden=!touch;
  menuButton.setAttribute('aria-expanded','true');
  const back=help.querySelector('.cc-guide-return');
  back.textContent=paused?'Close':entrance?'Back to scene':playing?'Resume':'Back';
  onGuide(true);
  guide.showModal();
 }
 const helpButton=tool('controls','Controls',toggleHelp);helpButton.setAttribute('aria-expanded','false');
 const fullscreen=tool('fullscreen','Fullscreen',()=>{if(expanded)onClose();else onExpand();});
 if(onExit)tool('close','Close arcade',onExit);
 function closeHelp(){
  if(help.hidden)return false;
  help.hidden=true;helpButton.setAttribute('aria-expanded','false');
  if(guide){
   guide.close();release();onGuide(false);
   menuButton.setAttribute('aria-expanded','false');
   canvas.focus({preventScroll:true});
  }else if(help.contains(document.activeElement))helpButton.focus();
  return true;
 }
 header.addEventListener('keydown',event=>{if(event.key==='Escape'&&closeHelp()){event.preventDefault();event.stopPropagation();helpButton.focus();}});
 if(guide){
  menuButton.setAttribute('aria-expanded','false');
  help.querySelector('.cc-guide-return').addEventListener('click',closeHelp);
  guide.addEventListener('cancel',event=>{event.preventDefault();closeHelp();});
  guide.addEventListener('click',event=>{if(event.target===guide)closeHelp();});
  container.appendChild(guide);
 }else header.append(help);
 panel.prepend(style);container.prepend(header);container.appendChild(panel);canvas.addEventListener('blur',release);
 return {
  release,closeHelp,layout,
  // Light the on-screen controls for every input source (touch, mouse, keyboard, the attract demo), each for at least ~110 ms
  // so a quick tap still shows. Called once a frame.
  sync(now=performance.now()){
   for(const name of ['attack','dodge','action','left','right','up','down']){
    if(input.held(name)||input.pressed(name))lit[name]=now+110;
    const on=now<(lit[name]||0);
    if(buttons[name]&&['attack','dodge','action'].includes(name)){
     const touching=[...active.values()].some(p=>p.action===name);
     if(on||touching)buttons[name].dataset.held='true';else delete buttons[name].dataset.held;
    }else if(arms[name]&&arms[name].dataset.on!==String(on||!!padDirs[name]))arms[name].dataset.on=String(on||!!padDirs[name]);
   }
  },
  get height(){return header.getBoundingClientRect().height+panel.getBoundingClientRect().height;},
  get hasTouchControls(){return force||!!coarsePointer?.matches;},
  update({scene,blocked,skip,paused=false,replay=false,muted=false,activated=false,needsGesture=false,canInteract=true,bossEntrance=false}){
   const state=`${scene}:${blocked}:${skip}:${paused}:${replay}:${muted}:${activated}:${needsGesture}:${canInteract}:${bossEntrance}`;if(state===last)return;last=state;
   const playing=scene==='overworld'||scene==='room';
   const layoutChanged=panel.dataset.bossEntrance!==String(bossEntrance)||panel.dataset.playing!==String(playing);
   panel.dataset.bossEntrance=String(bossEntrance);
   panel.dataset.playing=String(playing);
   const held=keyboardPause&&paused;
   for(const [action,button] of Object.entries(buttons))button.disabled=held||blocked||((!playing||bossEntrance)&&action!=='action');
   padOff=held||blocked||!playing||bossEntrance;pad.style.opacity=padOff?.45:1;
   menuButton.disabled=bossEntrance;
   pauseButton.disabled=blocked||!playing||bossEntrance;pauseButton.setAttribute('aria-pressed',String(paused));pauseButton.textContent=paused?'RESUME':'PAUSE';
   pauseButton.setAttribute('aria-label',paused?'Resume':'Pause');
   buttons.action.querySelector('b').textContent=bossEntrance?'SKIP':replay?'LAP':playing?'USE':'START';
   buttons.action.setAttribute('aria-label',bossEntrance?'Skip boss entrance':replay?'Next lap':playing&&!canInteract?'Nothing to use here':playing?(scene==='room'?'Interact':'Enter door'):'Start game');
   const unavailable=playing&&!bossEntrance&&!replay&&!canInteract;
   if(unavailable)buttons.action.disabled=true;
   buttons.action.style.visibility=portraitFloor&&unavailable?'hidden':'';
   const on=activated&&!muted&&!needsGesture;icon(sound,on||needsGesture?'sound':'muted',needsGesture?'Start sound':on?'Mute sound':'Unmute sound');sound.setAttribute('aria-pressed',String(on));
   buttons.skip.setAttribute('aria-pressed',String(skip));buttons.skip.textContent=skip?(guide?'Restore fights':'Fights skipped'):'Skip fights';if(blocked)release();
   if(layoutChanged)layout();
  },
  setExpanded(value){release();expanded=value;closeHelp();icon(fullscreen,expanded?'exit':'fullscreen',expanded?'Exit fullscreen':'Fullscreen');},
  destroy(){observer?.disconnect();release();canvas.removeEventListener('blur',release);guide?.remove();header.remove();panel.remove();},
 };
}
