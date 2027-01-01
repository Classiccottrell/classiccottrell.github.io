(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=(e,t,n)=>e+(t-e)*n,t=(e,t,n)=>Math.min(n,Math.max(t,e)),n=(e,t)=>1-Math.exp(-e*t),r=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),i=(e,t)=>e+Math.random()*(t-e);function a(e,t){let n=Math.imul(e,374761393)^Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function o(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var s=22050,c=Math.PI*2,l=e=>1-Math.exp(-c*e/s);function u(e){let t=o(e),n=0,r=0,i=0;return(e,a)=>{let o=l(a);return n+=o*(t()*2-1-n),r+=o*(n-r),i+=l(e)*(r-i),r-i}}function d(e,t){let n=new Float32Array(Math.round(e*s));for(let e=0;e<n.length;e++)n[e]=t(e/s);return n}function f(e,t){let n=e.reduce((e,t)=>Math.max(e,Math.abs(t)),0);return e.map(e=>e*t/n)}function p(e,t){let n=d(e+.5,t),r=Math.round(e*s),i=n.slice(0,r);for(let e=r;e<n.length;e++){let t=(e-r)/(n.length-r),a=e-r;i[a]=i[a]*Math.sin(t*Math.PI/2)+n[e]*Math.cos(t*Math.PI/2)}return i}var m=(e,t)=>Math.min(1,e/.003,(t-e)/.02);function h(e,t,n){return e<=0?0:(1-Math.exp(-e/t))**2*Math.exp(-e/n)}var g={bell:function(){let e=4.2,t=u(21),n=[[.5,.55,2.1],[1,.8,1.3],[1.19,.5,.95],[1.5,.3,.6],[2,.6,.45],[2.67,.2,.2]];return f(d(e,r=>{let i=.5*t(900,4200)*Math.exp(-r/.006);for(let[e,t,a]of n){let n=Math.sin(c*392*e*r)+.6*Math.sin(c*393.1*e*r);i+=t*n*Math.exp(-r/a)}return i*m(r,e)}),.32)},compass:function(){let e=.96,t=u(12);return f(d(e,n=>{let r=t(220,1200)*Math.sin(Math.PI*Math.min(n/.19,1)),i=Math.max(0,n-.08);return(r+.54*(Math.sin(c*744*i)+.33*Math.sin(c*1820*i)+.11*Math.sin(c*2370*i))*Math.min(1,i/.009)*Math.exp(-i/.15))*m(n,e)}),.24)},wind:function(){let e=u(1);return f(p(16,t=>{let n=c*t/16,r=.5+.3*Math.sin(n)+.2*Math.sin(3*n+1.3);return e(90,210+470*r)*(.4+.6*r)}),.35)},water:function(){let e=o(2),t=Array.from({length:11},(t,n)=>({start:(n+e()*.8)*12/11,duration:.7+e()*.9,level:.35+e()*.65})),n=u(3);return f(p(12,e=>{let r=.06;for(let{start:n,duration:i,level:a}of t){let t=(e-n+12)%12/i;t<1&&(r+=a*Math.sin(Math.PI*Math.sqrt(t))**2)}return n(220,500+500*r)*r}),.3)},flame:function(){let e=o(4),t=u(5),n=f(p(9,()=>t(60,260)),.05);for(let t=0;t<46;t++){let r=Math.floor(e()*n.length),i=.03+.25*e()**3,a=.0015+e()*.004,o=u(100+t);for(let e=0;e<a*8*s;e++){let t=(r+e)%n.length;n[t]=n[t]+o(900,5e3)*3*i*Math.exp(-e/s/a)}}return f(n,.25)},"footstep-ground":function(){let e=.32,t=u(6),n=u(16);return f(d(e,r=>{let i=h(r,.006,.035),a=h(r-.059,.014,.052);return(t(85,620)*(i+.62*a)+.19*n(400,1510)*a)*m(r,e)}),.29)},"footstep-wood":function(){let e=.37,t=u(7);return f(d(e,n=>{let r=Math.sin(c*149*n)+.42*Math.sin(c*269*n),i=h(n,.005,.041),a=h(n-.048,.014,.042);return(.54*r*i+2.7*t(135,920)*(i+a))*m(n,e)}),.28)},"lamp-switch":function(){let e=.3,t=u(8);return f(d(e,n=>{let r=.5*Math.sin(c*1850*n)*Math.exp(-n/.004),i=Math.max(0,n-.03);return(r+1.6*t(350,1700)*Math.min(1,i/.015)*Math.exp(-i/.055))*m(n,e)}),.35)},door:function(){let e=.6,t=u(9);return f(d(e,n=>{let r=2.4*t(500,2550)*h(n,.002,.016),i=n-.17;return i<0?r*m(n,e):(Math.sin(c*128*i)*Math.exp(-i/.07)+.8*Math.sin(c*243*i)*Math.exp(-i/.045))*Math.min(1,i/.012)*m(i,.42999999999999994)}),.35)},knock:function(){let e=.8,t=u(23),n=[[0,.8],[.19,.7],[.38,1]];return f(d(e,r=>{let i=0;for(let[e,a]of n){let n=r-e;if(n<=0)continue;let o=Math.sin(c*171*n)+.5*Math.sin(c*322*n);i+=a*(o*h(n,.002,.038)+2*t(180,1300)*h(n,.001,.013))}return i*m(r,e)}),.3)}},_=Object.entries(Object.assign({})).map(([e,t])=>({id:e.replace(/^.*\/|\.\w+$/g,``),url:t}));[..._.map(({id:e})=>e),...Object.keys(g)];function v(e){if(typeof AudioBuffer<`u`){for(let{id:t,url:n}of _)e.load(t,n);for(let[t,n]of Object.entries(g)){if(_.some(e=>e.id===t))continue;let r=n(),i=new AudioBuffer({length:r.length,sampleRate:s});i.copyToChannel(r,0),e.register(t,i)}}}var y={Woods:new URL(`woods-BGcBYz39.mp3`,import.meta.url).href,Lake:new URL(`lake-DRZVffZx.mp3`,import.meta.url).href,Orbit:new URL(`orbit-CYwVUKU4.mp3`,import.meta.url).href},b=Object.keys(y),x={Woods:`Eerie Shadows`,Lake:`Whispers in Shadows II`,Orbit:`Whispers in Shadows`},S={Soft:.1,Medium:.2,Loud:.35,Off:0},C=Object.keys(S),w=`ascii.music`;function T(e){switch(e.zone.id){case`meridian`:return e.isLit(`gate`)?`Orbit`:`Lake`;case`far-orbit`:return`Orbit`;case`lake-jetty`:case`split-shore`:case`inverted-stair`:return`Lake`;default:return e.zone.music??`Woods`}}var E=class{player;files;choices={Woods:`Woods`,Lake:`Lake`,Orbit:`Orbit`};level=`Medium`;theme=`Woods`;audition;indoors=!1;started=!1;constructor(e,t=y){this.player=e,this.files=t;try{let e=JSON.parse(localStorage.getItem(w)??`null`);C.includes(e?.level)&&(this.level=e.level);for(let t of b)b.includes(e?.choices?.[t])&&(this.choices[t]=e.choices[t])}catch{}}trackTitle(e){return x[this.choices[e]]}playOpening(){this.started||this.apply()}update(e){let t=T(e),n=e.zone.id===`small-room`;this.started&&this.theme===t&&n===this.indoors||(this.theme=t,this.indoors=n,this.apply())}cycleLevel(){this.level=C[(C.indexOf(this.level)+1)%C.length],this.save()}cycleTrack(e){this.choices[e]=b[(b.indexOf(this.choices[e])+1)%b.length],this.audition=e,this.save()}endAudition(){this.audition&&(this.audition=void 0,this.apply())}save(){this.apply();try{localStorage.setItem(w,JSON.stringify({level:this.level,choices:this.choices}))}catch{}}apply(){this.started=!0;let e=this.files[this.choices[this.audition??this.theme]],t=S[this.level]*(this.indoors?.48:1);this.player.select(t?e:void 0,t)}},D={orange:`#ffac4c`,red:`#ff3027`},O=[`#000000`,`#170f12`,`#2c1618`,`#462022`,`#622926`,`#87342a`,`#a94026`,`#c55225`,`#e76b27`,`#ff872e`,`#ffa338`,`#ffbe4f`,`#ffd371`,`#ffe690`,`#fff2b3`,`#fffae2`],k={orange:[O[4],O[6],O[8],O[11],O[14]],red:[`#49161a`,`#821c20`,`#c12422`,`#ff4432`,`#ffac83`]},A={loop:{step:1/60,maxFrame:.1},grid:{cols:256,rows:160,cellAspect:1,fontFamily:`NightMono`,fontWeight:700,fontScale:1.14},palette:{background:`#000000`,ramp:` .-:*+=%#@`,greys:[`#606060`,`#707070`,`#808080`,`#888888`,`#a5a5a5`,`#c6c6c6`,`#d5d5d5`,`#d9d9d9`,`#ffffff`],blackPoint:.03,lightBands:5},camera:{framing:{width:10,height:12.9,headroom:8.3},byZone:{"night-clearing":{width:10.4,height:14.55,headroom:9.45},"lake-jetty":{width:15.6,height:11.8,headroom:5.9},"small-room":{width:11.5,height:9.5,headroom:5.5},"split-shore":{width:14.5,height:15,headroom:0},"inverted-stair":{width:15.4,height:15,headroom:9.6},meridian:{width:13,height:15.4,headroom:0},"far-orbit":{width:14,height:15,headroom:0}},deadZone:.72,damping:4.5,fixed:{"old-aqueduct":{x:0,y:.61,z:0},"bell-cistern":{x:.4,y:.83,z:-.41},"root-cellar":{x:0,y:.35,z:0},"chart-room":{x:0,y:.55,z:0},"small-room":{x:0,y:0,z:0},"split-shore":{x:0,y:3.1,z:0},meridian:{x:0,y:3.5,z:0},"far-orbit":{x:0,y:3.1,z:0}}},interludes:{min:1,max:2},lantern:{body:[.6,.66,.6],hung:{radius:4.6,intensity:1.15,flicker:.19,embers:.7},carried:{radius:3.8,intensity:1,flicker:.07},pale:.7,reach:1.5,notice:4},actor:{radius:.25,shyness:1.5},player:{speed:2.5,radius:.28,stride:1.1,movement:`iso`}},j=[[96,60],[128,80],[160,100],[208,130],[256,160]],ee=class{loop;pipeline;root=null;visible=!1;stats;preview;constructor(e,t){this.loop=e,this.pipeline=t,window.addEventListener(`keydown`,e=>{e.code!==`Backquote`||e.repeat||e.ctrlKey||e.metaKey||e.altKey||(this.root||=this.build(),this.visible=!this.visible,this.root.style.display=this.visible?`grid`:`none`,this.update())})}update(){if(!this.visible)return;let{cols:e,rows:t}=this.pipeline.grid;this.stats.textContent=`${this.loop.fps.toFixed(0)} fps  ${e}x${t}`,this.drawPreview()}build(){let e=document.createElement(`div`);return e.style.cssText=`position:fixed;top:8px;left:8px;padding:8px;background:#000;color:#ccc;border:1px solid #555;font:12px/1.5 monospace;gap:6px;width:260px`,this.stats=document.createElement(`div`),this.preview=document.createElement(`canvas`),this.preview.style.cssText=`width:100%;image-rendering:pixelated;border:1px solid #333`,e.append(this.stats,this.buildGridSelect(),this.preview),document.body.append(e),e}buildGridSelect(){let e=document.createElement(`select`);e.style.cssText=`background:#000;color:#ccc;border:1px solid #555;font:inherit`;let{cols:t,rows:n}=this.pipeline.targetGrid,r=j.some(([e,r])=>e===t&&r===n)?j:[[t,n],...j];for(let[i,a]of r){let r=i===t&&a===n;e.add(new Option(`${i}x${a}`,`${i}x${a}`,r,r))}e.addEventListener(`change`,()=>{let[r=t,i=n]=e.value.split(`x`).map(Number);this.pipeline.setTargetGrid({cols:r,rows:i}),this.loop.redraw(),e.blur()});let i=document.createElement(`label`);return i.append(`grid `,e),i}drawPreview(){let{cols:e,rows:t,luminance:n}=this.pipeline.buffers,{preview:r}=this;(r.width!==e||r.height!==t)&&(r.width=e,r.height=t);let i=r.getContext(`2d`),a=i.createImageData(e,t);for(let r=0;r<t;r++)for(let i=0;i<e;i++){let o=(r*e+i)*4,s=n[((t-1-r)*e+i)*4];a.data.set([s,s,s,255],o)}i.putImageData(a,0,0)}},M=class{active;endOverlap;context;master;suspended=!1;url;volume=0;get playing(){let e=this.active?.media;return!!e&&!e.paused&&!e.error&&e.readyState>=2}unlock(e,t){this.context=e,this.master=t,this.play()}select(e,t){if(e!==this.url||t!==this.volume){if(this.url=e,this.volume=t,this.active&&this.active.url!==e){this.endOverlap?.();let{media:e,gain:t}=this.active;this.active=void 0,t.gain.setTargetAtTime(0,t.context.currentTime,.35);let n=()=>{clearTimeout(r),this.endOverlap=void 0,e.pause(),e.removeAttribute(`src`),e.load(),t.disconnect()},r=setTimeout(n,2200);this.endOverlap=n}if(this.active){let{gain:e}=this.active;e.gain.setTargetAtTime(t,e.context.currentTime,.18)}this.play()}}setSuspended(e){this.suspended=e,e?(this.endOverlap?.(),this.active?.media.pause()):this.play()}play(){let{url:e,context:t,master:n}=this;if(!e||!t||!n||this.suspended||typeof Audio>`u`)return;if(!this.active){let r=new Audio;r.loop=!0;let i=t.createGain();i.gain.value=0,t.createMediaElementSource(r).connect(i).connect(n),r.src=e,this.active={media:r,url:e,gain:i},i.gain.setTargetAtTime(this.volume,t.currentTime,.55)}let{media:r}=this.active;r.paused&&!r.error&&r.play().catch(()=>void 0)}},te=.8,ne=.35,re=class{music=new M;context=null;master=null;buffers=new Map;loops=new Set;isMuted=oe();isSuspended=!1;unlock(){this.context||this.open(),this.wake(),this.context&&this.master&&this.music.unlock(this.context,this.master)}get muted(){return this.isMuted}set muted(e){this.isMuted=e,se(e),this.context&&this.master?.gain.setTargetAtTime(this.masterVolume,this.context.currentTime,.03)}setSuspended(e){this.isSuspended=e,this.music.setSuspended(e),e?this.context?.suspend().catch(()=>void 0):this.wake()}register(e,t){this.buffers.set(e,t),this.startLoops()}async load(e,t){try{let n=await(await fetch(t)).arrayBuffer();this.register(e,await new OfflineAudioContext(1,1,44100).decodeAudioData(n))}catch(t){console.warn(`Could not load sound "${e}"`,t)}}play(e,{volume:t=1,pan:n=0,rate:r=1}={}){if(this.context?.state!==`running`)return;let i=this.createVoice(e);i&&(i.gain.value=t,i.pan.value=n,i.source.playbackRate.value=r,i.source.start())}loop(e){let t=new ie(e,()=>this.loops.delete(t));return this.loops.add(t),this.startLoops(),t}get masterVolume(){return this.isMuted?0:te}open(){if(typeof AudioContext<`u`){try{this.context=new AudioContext}catch{return}this.master=this.context.createGain(),this.master.gain.value=this.masterVolume,this.master.connect(this.context.destination),this.startLoops()}}wake(){this.context&&!this.isSuspended&&this.context.state!==`running`&&this.context.resume().catch(()=>void 0)}startLoops(){for(let e of this.loops){if(e.isPlaying)continue;let t=this.createVoice(e.id);t&&e.start(t)}}createVoice(e){let t=this.buffers.get(e);if(!this.context||!this.master||!t)return null;let n=this.context.createBufferSource(),r=this.context.createGain(),i=this.context.createStereoPanner();return n.buffer=t,n.connect(r).connect(i).connect(this.master),{source:n,gain:r.gain,pan:i.pan}}},ie=class{id;onStop;voice=null;volume=0;pan=0;constructor(e,t){this.id=e,this.onStop=t}get isPlaying(){return this.voice!==null}start(e){this.voice=e,e.source.loop=!0,e.gain.value=0,e.source.start(),this.glide()}set(e,t=0){Math.abs(e-this.volume)<.005&&Math.abs(t-this.pan)<.02||(this.volume=e,this.pan=t,this.glide())}stop(){this.onStop(),this.volume=0,this.glide(),this.voice&&this.voice.source.stop(this.voice.source.context.currentTime+ne*6)}glide(){if(!this.voice)return;let{source:e,gain:t,pan:n}=this.voice;t.setTargetAtTime(this.volume,e.context.currentTime,ne),n.setTargetAtTime(this.pan,e.context.currentTime,ne)}},ae=`ascii:muted`;function oe(){try{return localStorage.getItem(ae)===`true`}catch{return!1}}function se(e){try{localStorage.setItem(ae,String(e))}catch{}}var ce=class{handlers=new Map;on(e,t){let n=this.handlers.get(e);return n||this.handlers.set(e,n=new Set),n.add(t),()=>void n.delete(t)}emit(e,t){let n=this.handlers.get(e);if(n)for(let e of[...n])e(t)}},le={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Enter:`interact`,NumpadEnter:`interact`,KeyE:`interact`,Space:`interact`,KeyI:`inventory`,KeyG:`chart`,Escape:`close`,KeyM:`mute`,KeyQ:`turn`,KeyR:`reverseTurn`,KeyF:`lantern`},ue=160,de=300,fe=210,pe=6,me=12,he=24,ge=class{pick;held=new Set;pressed=new Set;touches=new Map;mouse;destination;inspecting=!1;rotation=0;wanted;constructor(e){this.pick=e,window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`pointerdown`,this.onPointerDown),window.addEventListener(`pointermove`,this.onPointerMove),window.addEventListener(`pointerup`,this.onPointerUp),window.addEventListener(`pointercancel`,this.onPointerCancel),window.addEventListener(`lostpointercapture`,this.onPointerCancel)}get keys(){return{x:Number(this.isHeld(`right`))-Number(this.isHeld(`left`)),y:Number(this.isHeld(`up`))-Number(this.isHeld(`down`))}}steerOrigin;get steer(){if(this.mouse&&(this.mouse.dragging||performance.now()-this.mouse.since>=fe))return this.direction(this.mouse.x,this.mouse.y);for(let e of this.touches.values())if(_e(e))return this.direction(e.x,e.y);return null}takeRotation(){if(!this.inspecting)return;let e=this.mouse?.dragging||this.touches.values().next().value?.dragging,t=this.rotation;return this.rotation=0,e||t?t:void 0}direction(e,t){let n=this.steerOrigin??{x:window.innerWidth/2,y:window.innerHeight/2},r={x:e-n.x,y:n.y-t};return Math.hypot(r.x,r.y)<he?null:r}press(e){e===`interact`&&this.stay(),this.pressed.add(e)}consume(e){return this.pressed.delete(e)}reset(){this.held.clear(),this.pressed.clear(),this.touches.clear(),this.rotation=0,this.stay()}stay(){this.mouse=void 0,this.destination=void 0,this.wanted=void 0}isHeld(e){for(let t of this.held)if(le[t]===e)return!0;return!1}onKeyDown=e=>{let t=le[e.code];e.defaultPrevented||!t||e.ctrlKey||e.metaKey||e.altKey||ve(e.target)||e.target instanceof HTMLButtonElement&&t===`interact`&&e.code!==`KeyE`||(e.preventDefault(),e.repeat||(t!==`mute`&&t!==`chart`&&this.stay(),this.held.add(e.code),this.pressed.add(t)))};onKeyUp=e=>{this.held.delete(e.code),e.key===`Meta`&&this.held.clear()};onPointerDown=e=>{if(ve(e.target)||e.target instanceof Element&&e.target.closest(`button, dialog`))return;let{clientX:t,clientY:n,pointerId:r}=e,i={startX:t,startY:n,x:t,y:n,dragging:!1};if(e.pointerType===`mouse`){if(e.button!==0||e.ctrlKey||!(e.target instanceof HTMLCanvasElement))return;let a=this.pick(t,n,!1);if(!a&&!this.inspecting)return;this.stay(),this.mouse={...i,id:r,since:e.timeStamp,goal:a},e.isTrusted&&e.target.setPointerCapture(r)}else this.mouse=void 0,this.touches.set(r,{...i,since:performance.now(),goal:this.pick(t,n,!0)})};onPointerMove=e=>{let t=this.mouse?.id===e.pointerId,n=t?this.mouse:this.touches.get(e.pointerId);if(!n)return;let r=n.dragging;if(n.dragging||=Math.hypot(e.clientX-n.startX,e.clientY-n.startY)>=(t?pe:me),this.inspecting&&n.dragging){let t=e.clientX-(r?n.x:n.startX);this.rotation+=t*Math.PI/Math.min(300,window.innerWidth*.52)}n.x=e.clientX,n.y=e.clientY};onPointerCancel=e=>{this.mouse?.id===e.pointerId&&(this.mouse=void 0),this.touches.delete(e.pointerId)};onPointerUp=e=>{let t=this.mouse;if(t?.id===e.pointerId){this.mouse=void 0,!t.dragging&&e.timeStamp-t.since<fe&&(this.destination=t.goal);return}let n=this.touches.get(e.pointerId);if(this.touches.delete(e.pointerId),!n)return;if(n.dragging||performance.now()-n.since>=de)return this.stay();let r=this.touches.values().next().value;r&&!_e(r)?(this.touches.clear(),this.pressed.add(`inventory`)):r||!n.goal?this.pressed.add(`interact`):(this.destination=n.goal,this.wanted=n.goal.target)}},_e=({dragging:e,since:t})=>e||performance.now()-t>=ue,ve=e=>e instanceof HTMLSelectElement||e instanceof HTMLInputElement,ye=class{options;fps=0;pauseReasons=new Set;accumulator=0;last=0;frameId=0;running=!1;constructor(e){this.options=e}get paused(){return this.pauseReasons.size>0}start(){this.running=!0,this.schedule()}stop(){this.running=!1,this.cancel()}setPaused(e,t){t?this.pauseReasons.add(e):this.pauseReasons.delete(e),this.paused?this.cancel():this.schedule()}redraw(){this.options.render(this.accumulator/this.options.step)}schedule(){!this.running||this.paused||this.frameId||(this.last=performance.now(),this.frameId=requestAnimationFrame(this.frame))}cancel(){cancelAnimationFrame(this.frameId),this.frameId=0}frame=e=>{this.frameId=requestAnimationFrame(this.frame);let t=Math.max(0,(e-this.last)/1e3);this.last=e,t>0&&(this.fps+=(1/t-this.fps)*.1);let{step:n,maxFrame:r,update:i,render:a}=this.options;for(this.accumulator+=Math.min(t,r);this.accumulator>=n;)i(n),this.accumulator-=n;a(this.accumulator/n)}};function be(e,t){let n=(n,r)=>{let i=e.paused;e.setPaused(n,r),e.paused!==i&&t(e.paused)};window.addEventListener(`blur`,()=>n(`blur`,!0)),window.addEventListener(`focus`,()=>n(`blur`,!1)),window.addEventListener(`pointerdown`,()=>n(`blur`,!1));let r=()=>n(`hidden`,document.hidden);document.addEventListener(`visibilitychange`,r),r()}var xe={homesteader:`Homesteader`,trapper:`Trapper`,lamplighter:`Lamplighter`,hood:`Original hood`},Se=Object.keys(xe);function Ce(e){return Se.find(t=>t===e)}var we=`ascii.character`;function Te(){let e=Ce(new URLSearchParams(location.search).get(`look`));if(e)return e;try{return Ce(localStorage.getItem(we))??`hood`}catch{return`hood`}}function N(e){try{localStorage.setItem(we,e)}catch{}}var Ee=Math.atan(Math.SQRT1_2),et=Math.sin(Ee);function P({x:e,z:t},n){let r=Number.isInteger(n),i=n*Math.PI/2,a=r?Math.round(Math.cos(i)):Math.cos(i),o=r?Math.round(Math.sin(i)):Math.sin(i);return{x:e*a+t*o,z:t*a-e*o}}function F(e,t,n=0){let r=t/et;return P({x:e-r,z:-e-r},n)}function tt(e,t,n,r=0){let i=Math.abs(t-e.x),a=Math.abs(n-e.z),o=e.w/2+r,s=e.d/2+r;return e.shape===`ellipse`?(i/o)**2+(a/s)**2<=1:i<=o&&a<=s}function I(e){let{x:t,z:n}=e;return e.type===`cylinder`?{shape:`ellipse`,x:t,z:n,w:e.radius*2,d:e.radius*2}:{x:t,z:n,w:e.w,d:e.d}}var L=.5,nt=1.5,rt=.05,it=1e-6;function at(e,t){return e.y!==void 0&&Math.abs(e.y-t.y)>nt}function ot({x:e,z:t,y:n,slope:r},i,a){return n+(r?.x??0)*(i-e)+(r?.z??0)*(a-t)}var st=2,ct=[{x:0,z:0},...Array.from({length:8},(e,t)=>({x:Math.cos(t*Math.PI/4),z:Math.sin(t*Math.PI/4)}))],lt=class{zone;isLit;solids;squares=new Map;crossings=[];constructor(e,t=()=>!0){this.zone=e,this.isLit=t,this.solids=[...(e.colliders??[]).map(e=>({area:e,bottom:-1/0,top:1/0})),...(e.props??[]).filter(e=>e.solid).map(e=>({area:I(e),bottom:e.y??0,top:(e.y??0)+e.h}))];let n=(e.actors??[]).filter(({waypoints:e,react:t})=>!e&&t?.behaviour!==`retreat`).map(({x:e,z:t,y:n=this.heightAt(e,t),radius:r=A.actor.radius})=>({area:{shape:`ellipse`,x:e,z:t,w:r*2,d:r*2},bottom:n,top:n+nt}));this.solids.push(...n),this.squares.clear()}near(e,t){let n=Math.floor(e/st),r=Math.floor(t/st),i=n*65536+r,a=this.squares.get(i);if(!a){let e=1.7,t=t=>Math.abs(t.x-(n+.5)*st)<=t.w/2+e&&Math.abs(t.z-(r+.5)*st)<=t.d/2+e,{decks:o=[],grounds:s,water:c=[]}=this.zone;a={solids:this.solids.filter(({area:e})=>t(e)),decks:o.filter(t),grounds:s.filter(t),water:c.filter(t)},this.squares.set(i,a)}return a}lookFrom(e){let t=(e%4+4)%4;this.crossings=(this.zone.seams??[]).filter(e=>e.turn===t).flatMap(e=>{let{x:t,z:n}=P({x:e.depth,z:e.depth},e.turn),r={x:t,y:e.depth,z:n},i={x:-t,y:-e.depth,z:-n};return[{area:e,y:e.y,step:r},{area:{...e,x:e.x+t,z:e.z+n},y:e.y+e.depth,step:i}]})}seamStep(e,t,n){if(!(this.crossings.length===0||this.ownFloorAt(e,t,n)))return this.crossings.find(r=>this.isAcross(r,e,t,n))?.step}isAcross({area:e,y:t,step:n},r,i,a){return Math.abs(t-a)<=L&&tt(e,r,i)&&this.ownFloorAt(r+n.x,i+n.z,a+n.y)!==void 0}floorAt(e,t,n){let r=this.ownFloorAt(e,t,n);return r||!this.crossings.some(r=>this.isAcross(r,e,t,n))?r:{y:n,surface:`ground`}}hasPermanentFloor({x:e,y:t,z:n,radius:r}){return ct.every(i=>this.ownFloorAt(e+i.x*r,n+i.z*r,t,!1))}ownFloorAt(e,t,n,r=!0){let{decks:i,grounds:a,water:o}=this.near(e,t),s=-1/0,c=`ground`;for(let a of i){if(!tt(a,e,t,it))continue;let i=ot(a,e,t);i<=s||Math.abs(i-n)>L||(a.needs!==`light`||r&&this.isLit(e,i,t))&&(s=i,c=a.surface)}for(let r of a){let{y:i=0}=r;if(!(i<=s||Math.abs(i-n)>L||!tt(r,e,t))){if(o.some(n=>tt(n,e,t)))break;s=i,c=`ground`}}return s===-1/0?void 0:{y:s,surface:c}}floorBelow(e,t,n){let{decks:r,grounds:i,water:a}=this.near(e,t),o=r.filter(n=>tt(n,e,t,it)).map(n=>ot(n,e,t));a.some(n=>tt(n,e,t))||o.push(...i.filter(n=>tt(n,e,t)).map(e=>e.y??0));let s=o.filter(e=>e<=n+rt);return s.length?Math.max(...s):void 0}deckAt(e,t){return this.near(e,t).decks.find(n=>tt(n,e,t))}heightAt(e,t){let n=this.deckAt(e,t);if(n)return ot(n,e,t);let r=this.near(e,t).grounds.filter(n=>tt(n,e,t)).map(e=>e.y??0);return r.length>0?Math.max(...r):0}isBlocked(e,t,n,r){return this.near(e,t).solids.some(({area:i,bottom:a,top:o})=>(r===void 0||o>r+.05&&a<r+nt)&&tt(i,e,t,n))||ct.some(i=>{let a=e+i.x*n,o=t+i.z*n;return r===void 0?!this.hasFooting(a,o):!this.floorAt(a,o,r)})}canEnter(e,t,n,r){if(this.isBlocked(e,t,n,r))return!1;let i=r===void 0?void 0:this.floorAt(e,t,r)?.y;return i===void 0||i===r||!this.isBlocked(e,t,n,i)}move(e,t,n,r){let{y:i}=e;this.canEnter(e.x+t,e.z,r,i)&&(e.x+=t),this.canEnter(e.x,e.z+n,r,i)&&(e.z+=n)}hasFooting(e,t){let n=n=>n.some(n=>tt(n,e,t)),{decks:r,grounds:i,water:a}=this.near(e,t);return n(r)||n(i)&&!n(a)}},ut=.36,dt=(e,t)=>{let{x:n,z:r}=P({x:1,z:1},e.turn);return{x:e.x+n*t,y:t,z:e.z+r*t}};function ft({x:e,y:t,z:n},r){let i=P({x:1,z:1},r);return{x:e-i.x*t,z:n-i.z*t,turn:r}}var pt=e=>e.type===`gable`||!!(e.solid||e.casts);function mt({player:e,opening:t},n,r){let{x:i,z:a}=P({x:n.x-e.x,z:n.z-e.z},-r),o=n.y-e.y,s=(i+o+a)/Math.sqrt(3),c=(i-a)/Math.SQRT2,l=(2*o-i-a)/Math.sqrt(6)-.8;return o>.35&&s>.6&&Math.hypot(c,l*.9)<2.3*t}var ht=e=>e.filter(e=>e.opens&&pt(e));function gt({player:e,turn:t},n){if(!n.length)return!1;let r=P({x:Math.SQRT1_2,z:-Math.SQRT1_2},t);return _t.some(({side:i,rise:a})=>{let o=e.y+a,s=ft({x:e.x+r.x*i,y:o,z:e.z+r.z*i},t);return n.some(e=>(wt(e,s)??-1/0)>o+.3)})}var _t=[.4,1,1.7].flatMap(e=>[-.35,.35].map(t=>({side:t,rise:e})));function vt(e,t,n){let r=pt(t)?wt(t,n):void 0;return r!==void 0&&t.opens&&mt(e,dt(n,r),n.turn)?void 0:r}function yt(e,t){let{zone:n,collision:r,player:i}=e,a,o=(e,n)=>{if(e!==void 0&&!(a&&a.y>=e+(a.prop&&!n?.05:0))){if(!n){let{x:n,z:i}=dt(t,e);if(Math.abs((r.floorAt(n,i,e)?.y??1/0)-e)>.02)return}a={y:e,prop:n}}};for(let r of n.props??[])o(vt(e,r,t),r);for(let e of n.decks??[])o(Ct(e,t));for(let e of n.grounds)o(e.y??0);return a?a.prop?tn(e,a.prop,t,a.y):dt(t,a.y):dt(t,i.y)}function bt(e,t,n=e.zone.props??[]){let r=ft(t,e.turn);return n.some(n=>(vt(e,n,r)??-1/0)>t.y+.3)}function xt(e,{x:t,z:n},r,i){let a=(e.zone.props??[]).filter(e=>!(tt(I(e),t,n)&&(e.y??0)+e.h<=i));return[0,.3,.6,1].map(e=>r+(i-r)*e).find(r=>!bt(e,{x:t,y:r,z:n},a))}function St(e,t){let{id:n,x:r,y:i,z:a,prompt:o}=e,s=Math.hypot(t.x-r,t.z-a),c=o?.standOff?Math.min(1,o.standOff/s):0;return{x:r+(t.x-r)*c,y:i,z:a+(t.z-a)*c,target:n}}function Ct({x:e,z:t,y:n,slope:r},i){let{x:a=0,z:o=0}=r??{},s=P({x:1,z:1},i.turn),c=1-a*s.x-o*s.z;return c>.01?(n+a*(i.x-e)+o*(i.z-t))/c:void 0}function wt(e,t){let n=P({x:1,z:1},t.turn),r=-1/0,i=1/0;for(let{x:a,y:o,z:s,reach:c}of Et(e)){let e=a*n.x+o+s*n.z,l=c-(a*t.x+s*t.z);if(Math.abs(e)<1e-9){if(l<0)return}else e>0?i=Math.min(i,l/e):r=Math.max(r,l/e)}return i>r?i:void 0}var Tt=new WeakMap;function Et(e){let t=Tt.get(e);return t||Tt.set(e,t=en(e)),t}function en(e){let{x:t,z:n,w:r,d:i}=I(e),a=e.y??0,o=[{x:1,y:0,z:0,reach:t+r/2},{x:-1,y:0,z:0,reach:r/2-t},{x:0,y:0,z:1,reach:n+i/2},{x:0,y:0,z:-1,reach:i/2-n},{x:0,y:-1,z:0,reach:-a}];if(e.type!==`gable`)return[...o,{x:0,y:1,z:0,reach:a+e.h}];let s=e.h/((e.ridge===`z`?r:i)/2);return[...o,...[-1,1].map(r=>{let i=r*s;return e.ridge===`z`?{x:i,y:1,z:0,reach:i*t+a+e.h}:{x:0,y:1,z:i,reach:i*n+a+e.h}})]}function tn(e,t,n,r){let{x:i,z:a,w:o,d:s}=I(t),c=dt(n,r),l=P({x:1,z:1},n.turn),u=i+l.x*o/2-c.x,d=a+l.z*s/2-c.z,f=Math.abs(u)<Math.abs(d)?{x:c.x+u+l.x*ut,z:c.z}:{x:c.x,z:c.z+d+l.z*ut};return{...f,y:e.collision.floorBelow(f.x,f.z,c.y)??e.player.y}}var nn=`lantern`,rn=[`compass`,`map`,`lantern`],an=1e3,on=1001,sn=1002,cn=1003,ln=1004,un=1005,dn=1006,fn=1007,pn=1008,mn=1009,hn=1010,gn=1011,_n=1012,vn=1013,yn=1014,bn=1015,xn=1016,Sn=1017,Cn=1018,wn=1020,Tn=35902,En=35899,er=1021,tr=1022,nr=1023,rr=1026,ir=1027,ar=1028,or=1029,sr=1030,cr=1031,lr=1033,ur=33776,dr=33777,fr=33778,pr=33779,mr=35840,hr=35841,gr=35842,_r=35843,vr=36196,yr=37492,br=37496,xr=37488,Sr=37489,Cr=37490,wr=37491,Tr=37808,Er=37809,ei=37810,ti=37811,ni=37812,ri=37813,ii=37814,ai=37815,oi=37816,si=37817,ci=37818,li=37819,ui=37820,di=37821,fi=36492,pi=36494,mi=36495,hi=36283,gi=36284,_i=36285,vi=36286,yi=2300,bi=2301,xi=2302,Si=2303,Ci=2400,wi=2401,Ti=2402,Ei=3200,ea=`srgb`,ta=`srgb-linear`,na=`linear`,ra=`srgb`,ia=7680,aa=7681,oa=35044,sa=`300 es`,ca=2e3;function la(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ua(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function da(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fa(){let e=da(`canvas`);return e.style.display=`block`,e}var pa={};function ma(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ha(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ha(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ga(...e){let t=e.join(` `);t in pa||(pa[t]=!0,R(...e))}function _a(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var va={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ya=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ba=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xa=Math.PI/180,Sa=180/Math.PI;function Ca(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ba[e&255]+ba[e>>8&255]+ba[e>>16&255]+ba[e>>24&255]+`-`+ba[t&255]+ba[t>>8&255]+`-`+ba[t>>16&15|64]+ba[t>>24&255]+`-`+ba[n&63|128]+ba[n>>8&255]+`-`+ba[n>>16&255]+ba[n>>24&255]+ba[r&255]+ba[r>>8&255]+ba[r>>16&255]+ba[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function wa(e,t){return(e%t+t)%t}function Ta(e,t,n){return(1-n)*e+n*t}function Ea(e){return 2**Math.floor(Math.log2(e))}function eo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function to(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function no(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ro=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ao.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ao.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new H,ao=new ro,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ga(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(oo.makeScale(e,t)),this}rotate(e){return ga(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return ga(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oo=new U,so=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),co=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),W=function(){let e={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=lo(e.r),e.g=lo(e.g),e.b=lo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=uo(e.r),e.g=uo(e.g),e.b=uo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?na:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ta]:{primaries:t,whitePoint:r,transfer:na,toXYZ:so,fromXYZ:co,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ea},outputColorSpaceConfig:{drawingBufferColorSpace:ea}},[ea]:{primaries:t,whitePoint:r,transfer:ra,toXYZ:so,fromXYZ:co,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ea}}}),e}();function lo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function uo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fo,po=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fo===void 0&&(fo=da(`canvas`)),fo.width=e.width,fo.height=e.height;let t=fo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=da(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lo(t[e]/255)*255):t[e]=lo(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mo=0,ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(go(r[t].image)):e.push(go(r[t]))}else e=go(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function go(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?po.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var _o=0,vo=new H,yo=class e extends ya{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=on,i=on,a=dn,o=pn,s=nr,c=mn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=Ca(),this.name=``,this.source=new ho(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x-=Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case sn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y-=Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case sn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yo.DEFAULT_IMAGE=null,yo.DEFAULT_MAPPING=300,yo.DEFAULT_ANISOTROPY=1;var bo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends ya{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bo(0,0,e,t),this.scissorTest=!1,this.viewport=new bo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=class extends xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends yo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wo=class extends yo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},To=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Eo.setFromMatrixColumn(e,0).length(),i=1/Eo.setFromMatrixColumn(e,1).length(),a=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ts,e,ns)}lookAt(e,t,n){let r=this.elements;return as.subVectors(e,t),as.lengthSq()===0&&(as.z=1),as.normalize(),rs.crossVectors(n,as),rs.lengthSq()===0&&(Math.abs(n.z)===1?as.x+=1e-4:as.z+=1e-4,as.normalize(),rs.crossVectors(n,as)),rs.normalize(),is.crossVectors(as,rs),r[0]=rs.x,r[4]=is.x,r[8]=as.x,r[1]=rs.y,r[5]=is.y,r[9]=as.y,r[2]=rs.z,r[6]=is.z,r[10]=as.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Eo.set(r[0],r[1],r[2]).length(),o=Eo.set(r[4],r[5],r[6]).length(),s=Eo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),es.copy(this);let c=1/a,l=1/o,u=1/s;return es.elements[0]*=c,es.elements[1]*=c,es.elements[2]*=c,es.elements[4]*=l,es.elements[5]*=l,es.elements[6]*=l,es.elements[8]*=u,es.elements[9]*=u,es.elements[10]*=u,t.setFromRotationMatrix(es),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ca,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Eo=new H,es=new To,ts=new H(0,0,0),ns=new H(1,1,1),rs=new H,is=new H,as=new H,os=new To,ss=new ro,cs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return os.makeRotationFromQuaternion(e),this.setFromRotationMatrix(os,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ss.setFromEuler(this),this.setFromQuaternion(ss,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER=`XYZ`;var ls=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},us=0,ds=new H,fs=new ro,ps=new To,ms=new H,hs=new H,gs=new H,_s=new ro,vs=new H(1,0,0),ys=new H(0,1,0),bs=new H(0,0,1),xs={type:`added`},Ss={type:`removed`},Cs={type:`childadded`,child:null},ws={type:`childremoved`,child:null},Ts=!0,Es=!0,ec=class e extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=Ca(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new cs,r=new ro,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new To},normalMatrix:{value:new U}}),this.matrix=new To,this.matrixWorld=new To,this.matrixAutoUpdate=Ts,this.matrixWorldAutoUpdate=Es,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(vs,e)}rotateY(e){return this.rotateOnAxis(ys,e)}rotateZ(e){return this.rotateOnAxis(bs,e)}translateOnAxis(e,t){return ds.copy(e).applyQuaternion(this.quaternion),this.position.add(ds.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vs,e)}translateY(e){return this.translateOnAxis(ys,e)}translateZ(e){return this.translateOnAxis(bs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ms.copy(e):ms.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(hs,ms,this.up):ps.lookAt(ms,hs,this.up),this.quaternion.setFromRotationMatrix(ps),r&&(ps.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(ps),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xs),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ss),ws.child=e,this.dispatchEvent(ws),ws.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xs),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,gs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,_s,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ga(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ts}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ga(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ts=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ga(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Es}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ga(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Es=e}};ec.DEFAULT_UP=new H(0,1,0);var tc=class extends ec{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nc={type:`move`},rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ic={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ac={h:0,s:0,l:0},oc={h:0,s:0,l:0};function sc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var cc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ea){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=wa(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sc(i,r,e+1/3),this.g=sc(i,r,e),this.b=sc(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=ea){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ea){let n=ic[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ea){return W.workingToColorSpace(lc.copy(this),e),Math.round(B(lc.r*255,0,255))*65536+Math.round(B(lc.g*255,0,255))*256+Math.round(B(lc.b*255,0,255))}getHexString(e=ea){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(lc.copy(this),t);let n=lc.r,r=lc.g,i=lc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(lc.copy(this),t),e.r=lc.r,e.g=lc.g,e.b=lc.b,e}getStyle(e=ea){W.workingToColorSpace(lc.copy(this),e);let t=lc.r,n=lc.g,r=lc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ac),this.setHSL(ac.h+e,ac.s+t,ac.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ac),e.getHSL(oc),ac.s===0&&(ac.h=oc.h),oc.s===0&&(oc.h=ac.h);let n=Ta(ac.h,oc.h,t),r=Ta(ac.s,oc.s,t),i=Ta(ac.l,oc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lc=new cc;cc.NAMES=ic;var uc=class extends ec{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dc=new H,fc=new H,pc=new H,mc=new H,hc=new H,gc=new H,_c=new H,vc=new H,yc=new H,bc=new H,xc=new bo,Sc=new bo,Cc=new bo,wc=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dc.subVectors(e,t),r.cross(dc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dc.subVectors(r,t),fc.subVectors(n,t),pc.subVectors(e,t);let a=dc.dot(dc),o=dc.dot(fc),s=dc.dot(pc),c=fc.dot(fc),l=fc.dot(pc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mc)!==null&&mc.x>=0&&mc.y>=0&&mc.x+mc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mc.x),s.addScaledVector(a,mc.y),s.addScaledVector(o,mc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xc.setScalar(0),Sc.setScalar(0),Cc.setScalar(0),xc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xc,i.x),a.addScaledVector(Sc,i.y),a.addScaledVector(Cc,i.z),a}static isFrontFacing(e,t,n,r){return dc.subVectors(n,t),fc.subVectors(e,t),dc.cross(fc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dc.subVectors(this.c,this.b),fc.subVectors(this.a,this.b),dc.cross(fc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hc.subVectors(r,n),gc.subVectors(i,n),vc.subVectors(e,n);let s=hc.dot(vc),c=gc.dot(vc);if(s<=0&&c<=0)return t.copy(n);yc.subVectors(e,r);let l=hc.dot(yc),u=gc.dot(yc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hc,a);bc.subVectors(e,i);let f=hc.dot(bc),p=gc.dot(bc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _c.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_c,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hc,a).addScaledVector(gc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tc=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(el.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(el.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=el.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,el):el.fromBufferAttribute(r,t),el.applyMatrix4(e.matrixWorld),this.expandByPoint(el);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,el),el.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cl),ll.subVectors(this.max,cl),nl.subVectors(e.a,cl),rl.subVectors(e.b,cl),il.subVectors(e.c,cl),!pl(fl,nl,rl,il,ll)))return!1;al.subVectors(rl,nl),ol.subVectors(il,rl),sl.subVectors(nl,il);let t=[0,-al.z,al.y,0,-ol.z,ol.y,0,-sl.z,sl.y,al.z,0,-al.x,ol.z,0,-ol.x,sl.z,0,-sl.x,-al.y,al.x,0,-ol.y,ol.x,0,-sl.y,sl.x,0];return pl(t,nl,rl,il,ll)?(ul.crossVectors(al,ol),t=[ul.x,ul.y,ul.z],pl(t,nl,rl,il,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,el).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(el).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ec[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ec[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ec[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ec[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ec[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ec[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ec[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ec[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ec)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ec=[new H,new H,new H,new H,new H,new H,new H,new H],el=new H,tl=new Tc,nl=new H,rl=new H,il=new H,al=new H,ol=new H,sl=new H,cl=new H,ll=new H,ul=new H,dl=new H,fl=[1,0,0,0,1,0,0,0,1];function pl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dl.fromArray(e,a);let o=i.x*Math.abs(dl.x)+i.y*Math.abs(dl.y)+i.z*Math.abs(dl.z),s=t.dot(dl),c=n.dot(dl),l=r.dot(dl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ml=new H,hl=new V,gl=0,_l=class extends ya{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e===void 0?void 0:eo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix4(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyNormalMatrix(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.transformDirection(e),this.setXYZ(t,ml.x,ml.y,ml.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?to(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?no(e,this.array):Math.round(e*t)}},vl=class extends _l{constructor(e,t,n){super(new Uint8Array(e),t,n)}},yl=class extends _l{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bl=class extends _l{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends _l{constructor(e,t,n){super(new Float32Array(e),t,n)}},xl=new Tc,Sl=new H,Cl=new H,wl=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sl.subVectors(e,this.center);let t=Sl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sl.copy(e.center).add(Cl)),this.expandByPoint(Sl.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tl=0,El=new To,eu=new ec,tu=new H,nu=new Tc,ru=new Tc,iu=new H,au=new H,ou=new H,su=class e extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=Ca(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(la(e)?bl:yl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return El.makeRotationFromQuaternion(e),this.applyMatrix4(El),this}rotateX(e){return El.makeRotationX(e),this.applyMatrix4(El),this}rotateY(e){return El.makeRotationY(e),this.applyMatrix4(El),this}rotateZ(e){return El.makeRotationZ(e),this.applyMatrix4(El),this}translate(e,t,n){return El.makeTranslation(e,t,n),this.applyMatrix4(El),this}scale(e,t,n){return El.makeScale(e,t,n),this.applyMatrix4(El),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tu).negate(),this.translate(tu.x,tu.y,tu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nu.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(this.boundingBox.min,nu.min),ou.addVectors(this.boundingBox.max,nu.max),this.boundingBox.expandByPoint(au),this.boundingBox.expandByPoint(ou)):(this.boundingBox.expandByPoint(nu.min),this.boundingBox.expandByPoint(nu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(nu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ru.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(nu.min,ru.min),ou.addVectors(nu.max,ru.max),nu.expandByPoint(au),nu.expandByPoint(ou)):(nu.expandByPoint(ru.min),nu.expandByPoint(ru.max))}nu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)iu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(iu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)iu.fromBufferAttribute(a,t),o&&(tu.fromBufferAttribute(e,t),iu.add(tu)),r=Math.max(r,n.distanceToSquared(iu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _l(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _l(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)iu.fromBufferAttribute(e,t),iu.normalize(),e.setXYZ(t,iu.x,iu.y,iu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _l(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cu=new H,lu=new H,uu=new U,du=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cu.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uu.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fu=0,pu=class extends ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Ca(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new cc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new cc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new du().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mu=new H,hu=new H,gu=new H,_u=new H,vu=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mu.copy(this.origin).addScaledVector(this.direction,t),mu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hu.copy(e).add(t).multiplyScalar(.5),gu.copy(t).sub(e).normalize(),_u.copy(this.origin).sub(hu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gu),o=_u.dot(this.direction),s=-_u.dot(gu),c=_u.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hu).addScaledVector(gu,d),f}intersectSphere(e,t){if(e.radius<0)return null;mu.subVectors(e.center,this.origin);let n=mu.dot(this.direction),r=mu.dot(mu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yu=class extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new cc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new To,xu=new vu,Su=new wl,Cu=new H,wu=new H,Tu=new H,Eu=new H,ed=new H,td=new H,nd=new H,rd=new V,id=new V,ad=new V,od=new bo,sd=new bo,cd=new H,ld=new H,ud=class extends ec{constructor(e=new su,t=new yu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(od.fromBufferAttribute(a[e],t),o?sd.addScaledVector(od,r):sd.addScaledVector(od.sub(n),r))}n.add(sd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(i),xu.copy(e.ray).recast(e.near),Su.containsPoint(xu.origin)===!1&&(xu.intersectSphere(Su,Cu)===null||xu.origin.distanceToSquared(Cu)>(e.far-e.near)**2)||(bu.copy(i).invert(),xu.copy(e.ray).applyMatrix4(bu),(n.boundingBox===null||xu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ld.copy(s),ld.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ld);return c<n.near||c>n.far?null:{distance:c,point:ld.clone(),object:e}}function fd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,wu),e.getVertexAttribute(`position`,c,Tu),e.getVertexAttribute(`position`,l,Eu);let u=dd(e,t,n,r,wu,Tu,Eu,cd);if(u){let t=new H;wc.getBarycoord(cd,wu,Tu,Eu,t),i&&(e.getVertexAttribute(`uv`,s,rd),e.getVertexAttribute(`uv`,c,id),e.getVertexAttribute(`uv`,l,ad),u.uv=new V().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rd),e.getVertexAttribute(`uv1`,c,id),e.getVertexAttribute(`uv1`,l,ad),u.uv1=new V().addScaledVector(rd,t.x).addScaledVector(id,t.y).addScaledVector(ad,t.z)),o&&(e.getVertexAttribute(`normal`,s,ed),e.getVertexAttribute(`normal`,c,td),e.getVertexAttribute(`normal`,l,nd),u.normal=new H().addScaledVector(ed,t.x).addScaledVector(td,t.y).addScaledVector(nd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};wc.getNormal(wu,Tu,Eu,n.normal),u.face=n,u.barycoord=t}return u}var pd=class extends yo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cn,l=cn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new wl,hd=new V(.5,.5),gd=new H,_d=class{constructor(e=new du,t=new du,n=new du,r=new du,i=new du,a=new du){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ca,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),md.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),md.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(md)}intersectsSprite(e){return md.center.set(0,0,0),md.radius=.7071067811865476+hd.distanceTo(e.center),md.applyMatrix4(e.matrixWorld),this.intersectsSphere(md)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gd.x=r.normal.x>0?e.max.x:e.min.x,gd.y=r.normal.y>0?e.max.y:e.min.y,gd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new To,yd=class e{constructor(){this.coordinateSystem=ca,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _d),n[e].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _d),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bd=class extends yo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xd=class extends yo{constructor(e,t,n=yn,r,i,a,o=cn,s=cn,c,l=rr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sd=class extends xd{constructor(e,t=yn,n=301,r,i,a=cn,o=cn,s,c=rr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cd=class extends yo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wd=class e extends su{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Td=class e extends su{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ed=class e extends su{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ef=class e extends su{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tf=class e extends su{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},nf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new To;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rf=class extends nf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},af=class extends rf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function of(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sf=new H,cf=new H,lf=new of,uf=new of,df=new of,ff=class extends nf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(cf.subVectors(r[0],r[1]).add(r[0]),c=cf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(sf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=sf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),lf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),uf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),df.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(lf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),uf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),df.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(lf.calc(s),uf.calc(s),df.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function mf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function hf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var gf=class extends nf{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(hf(e,r.x,i.x,a.x,o.x),hf(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_f=class extends nf{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(hf(e,r.x,i.x,a.x,o.x),hf(e,r.y,i.y,a.y,o.y),hf(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vf=class extends nf{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yf=class extends nf{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bf=class extends nf{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mf(e,r.x,i.x,a.x),mf(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xf=class extends nf{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(mf(e,r.x,i.x,a.x),mf(e,r.y,i.y,a.y),mf(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sf=class extends nf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(pf(o,s.x,c.x,l.x,u.x),pf(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Cf=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:ff,CubicBezierCurve:gf,CubicBezierCurve3:_f,EllipseCurve:rf,LineCurve:vf,LineCurve3:yf,QuadraticBezierCurve:bf,QuadraticBezierCurve3:xf,SplineCurve:Sf}),wf=class extends nf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Tf=class extends wf{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vf(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new bf(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new gf(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ef=class extends Tf{constructor(e){super(e),this.uuid=Ca(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Tf().fromJSON(n))}return this}};function ep(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=cp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rp(a,o,n,s,c,l,0),o}function tp(e,t,n,r,i){let a;if(i===am(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=nm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=nm(i/r|0,e[i],e[i+1],a);return a&&xp(a,a.next)&&(rm(a),a=a.next),a}function np(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xp(n,n.next)||bp(n.prev,n,n.next)===0)){if(rm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&pp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ap(e,r,i,a):ip(e))t.push(c.i,e.i,l.i),rm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=op(np(e),t),rp(e,t,n,r,i,a,2)):o===2&&sp(e,t,n,r,i,a):rp(np(e),t,n,r,i,a,1);break}}}function ip(e){let t=e.prev,n=e,r=e.next;if(bp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&vp(i,s,a,c,o,l,m.x,m.y)&&bp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ap(e,t,n,r){let i=e.prev,a=e,o=e.next;if(bp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=hp(p,m,t,n,r),v=hp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vp(s,u,c,d,l,f,y.x,y.y)&&bp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vp(s,u,c,d,l,f,b.x,b.y)&&bp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vp(s,u,c,d,l,f,y.x,y.y)&&bp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vp(s,u,c,d,l,f,b.x,b.y)&&bp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function op(e,t){let n=e;do{let r=n.prev,i=n.next.next;!xp(r,i)&&Sp(r,n,n.next,i)&&Ep(r,i)&&Ep(i,r)&&(t.push(r.i,n.i,i.i),rm(n),rm(n.next),n=e=i),n=n.next}while(n!==e);return np(n)}function sp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yp(o,e)){let s=tm(o,e);o=np(o,o.next),s=np(s,s.next),rp(o,t,n,r,i,a,0),rp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gp(o))}i.sort(lp);for(let e=0;e<i.length;e++)n=up(i[e],n);return n}function lp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function up(e,t){let n=dp(e,t);if(!n)return t;let r=tm(n,e);return np(r,r.next),np(n,n.next)}function dp(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(xp(e,n))return n;do{if(xp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_p(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ep(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function fp(e,t){return bp(e.prev,e,t.prev)<0&&bp(t.next,e,e.next)<0}function pp(e,t,n,r){let i=e;do i.z===0&&(i.z=hp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,mp(i)}function mp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function hp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _p(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function vp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_p(e,t,n,r,i,a,o,s)}function yp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Tp(e,t)&&(Ep(e,t)&&Ep(t,e)&&em(e,t)&&(bp(e.prev,e,t.prev)||bp(e,t.prev,t))||xp(e,t)&&bp(e.prev,e,e.next)>0&&bp(t.prev,t,t.next)>0)}function bp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xp(e,t){return e.x===t.x&&e.y===t.y}function Sp(e,t,n,r){let i=wp(bp(e,t,n)),a=wp(bp(e,t,r)),o=wp(bp(n,r,e)),s=wp(bp(n,r,t));return!!(i!==a&&o!==s||i===0&&Cp(e,n,t)||a===0&&Cp(e,r,t)||o===0&&Cp(n,e,r)||s===0&&Cp(n,t,r))}function Cp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wp(e){return e>0?1:e<0?-1:0}function Tp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Sp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ep(e,t){return bp(e.prev,e,e.next)<0?bp(e,t,e.next)>=0&&bp(e,e.prev,t)>=0:bp(e,t,e.prev)<0||bp(e,e.next,t)<0}function em(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function tm(e,t){let n=im(e.i,e.x,e.y),r=im(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function nm(e,t,n,r){let i=im(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function rm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function im(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var om=class{static triangulate(e,t,n=2){return ep(e,t,n)}},sm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];cm(e),lm(n,e);let a=e.length;t.forEach(cm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,lm(n,t[e]);let o=om.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function cm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function lm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var um=class e extends tf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dm=class e extends su{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fm=class e extends tf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pm=class e extends su{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mm=class e extends su{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hm=class e extends su{constructor(e=new Ef([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;sm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];sm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=sm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return gm(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function gm(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var _m=class e extends su{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vm=class e extends su{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ym(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xm(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bm(e){let t={};for(let n=0;n<e.length;n++){let r=ym(e[n]);for(let e in r)t[e]=r[e]}return t}function xm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var wm={clone:ym,merge:bm},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,eh=class extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ym(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new cc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new To().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},th=class extends eh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nh=class extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ei,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rh=class extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ih(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ah(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var oh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sh=class extends oh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ci,endingEnd:Ci}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wi:i=e,o=2*t-n;break;case Ti:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wi:a=e,s=2*n-t;break;case Ti:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ch=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uh=class extends oh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ph(n,t,g,y,r);i[p]=dh(x,o,_,b,m)}return i}};function dh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ph(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ih(t,this.TimeBufferType),this.values=ih(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ih(e.times,Array),values:ih(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ah(e.settings)&&(n.settings={inTangents:ih(e.settings.inTangents,Array),outTangents:ih(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yi:t=this.InterpolantFactoryMethodDiscrete;break;case bi:t=this.InterpolantFactoryMethodLinear;break;case xi:t=this.InterpolantFactoryMethodSmooth;break;case Si:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yi;case this.InterpolantFactoryMethodLinear:return bi;case this.InterpolantFactoryMethodSmooth:return xi;case this.InterpolantFactoryMethodBezier:return Si}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ah(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ah(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ua(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ah(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mh.prototype.ValueTypeName=``,mh.prototype.TimeBufferType=Float32Array,mh.prototype.ValueBufferType=Float32Array,mh.prototype.DefaultInterpolation=bi;var _h=class extends mh{constructor(e,t,n){super(e,t,n)}};_h.prototype.ValueTypeName=`bool`,_h.prototype.ValueBufferType=Array,_h.prototype.DefaultInterpolation=yi,_h.prototype.InterpolantFactoryMethodLinear=void 0,_h.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends mh{constructor(e,t,n,r){super(e,t,n,r)}};vh.prototype.ValueTypeName=`color`;var yh=class extends mh{constructor(e,t,n,r){super(e,t,n,r)}};yh.prototype.ValueTypeName=`number`;var bh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ro.slerpFlat(i,0,a,c-o,a,c,s);return i}},xh=class extends mh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};xh.prototype.ValueTypeName=`quaternion`,xh.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends mh{constructor(e,t,n){super(e,t,n)}};Sh.prototype.ValueTypeName=`string`,Sh.prototype.ValueBufferType=Array,Sh.prototype.DefaultInterpolation=yi,Sh.prototype.InterpolantFactoryMethodLinear=void 0,Sh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends mh{constructor(e,t,n,r){super(e,t,n,r)}};Ch.prototype.ValueTypeName=`vector`;var wh=new H,Th=new ro,Eh=new H,eg=class extends ec{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new To,this.projectionMatrix=new To,this.projectionMatrixInverse=new To,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wh,Th,Eh),Eh.x===1&&Eh.y===1&&Eh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wh,Th,Eh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wh,Th,Eh),Eh.x===1&&Eh.y===1&&Eh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wh,Th,Eh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tg=new H,ng=new V,rg=new V,ig=class extends eg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tg.x,tg.y).multiplyScalar(-e/tg.z),tg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tg.x,tg.y).multiplyScalar(-e/tg.z)}getViewSize(e,t){return this.getViewBounds(e,ng,rg),t.subVectors(rg,ng)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ag=class extends eg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},og=-90,sg=1,cg=class extends ec{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ig(og,sg,e,t);r.layers=this.layers,this.add(r);let i=new ig(og,sg,e,t);i.layers=this.layers,this.add(i);let a=new ig(og,sg,e,t);a.layers=this.layers,this.add(a);let o=new ig(og,sg,e,t);o.layers=this.layers,this.add(o);let s=new ig(og,sg,e,t);s.layers=this.layers,this.add(s);let c=new ig(og,sg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lg=class extends ig{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ug=RegExp(`[\\[\\]\\.:\\/]`,`g`),dg=`[^\\[\\]\\.:\\/]`,fg=`((?:WC+[\\/:])*)`.replace(`WC`,dg),pg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dg),mg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dg),hg=RegExp(`^`+fg+`([^\\[\\]:\\/]+)?`+pg+mg+`$`),gg=[`material`,`materials`,`bones`,`map`],_g=[`__proto__`,`constructor`,`prototype`],vg=class{constructor(e,t,n){let r=n||yg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ug,``)}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_g.includes(r)||_g.includes(n.objectIndex)||_g.includes(i)||_g.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yg.Composite=vg,yg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yg.prototype.GetterByBindingType=[yg.prototype._getValue_direct,yg.prototype._getValue_array,yg.prototype._getValue_arrayElement,yg.prototype._getValue_toArray],yg.prototype.SetterByBindingTypeAndVersioning=[[yg.prototype._setValue_direct,yg.prototype._setValue_direct_setNeedsUpdate,yg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_array,yg.prototype._setValue_array_setNeedsUpdate,yg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_arrayElement,yg.prototype._setValue_arrayElement_setNeedsUpdate,yg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_fromArray,yg.prototype._setValue_fromArray_setNeedsUpdate,yg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function bg(e,t,n,r){let i=xg(r);switch(n){case er:return e*t;case ar:case or:return e*t/i.components*i.byteLength;case sr:case cr:return e*t*2/i.components*i.byteLength;case tr:return e*t*3/i.components*i.byteLength;case nr:case lr:return e*t*4/i.components*i.byteLength;case ur:case dr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hr:case _r:return Math.max(e,16)*Math.max(t,8)/4;case mr:case gr:return Math.max(e,8)*Math.max(t,8)/2;case vr:case yr:case xr:case Sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case br:case Cr:case wr:case Tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ei:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ti:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ni:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ri:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ii:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ai:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case si:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case li:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ui:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case di:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fi:case pi:case mi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hi:case gi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _i:case vi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xg(e){switch(e){case mn:case hn:return{byteLength:1,components:1};case _n:case gn:case xn:return{byteLength:2,components:1};case Sn:case Cn:return{byteLength:2,components:4};case yn:case vn:case bn:return{byteLength:4,components:1};case Tn:case En:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wg=class extends So{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wd(5,5,5),i=new eh({name:`CubemapFromEquirect`,uniforms:ym(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ud(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=dn),new cg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cg(1,10,null),this._boxMesh=new ud(new wd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eg(e,t,n){return new wg(e,{minFilter:pn,generateMipmaps:t,type:xn,colorSpace:ta,depthBuffer:n})}function e_(e,t,n){return new eh({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t_(e){return e_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n_(e){return e_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r_=256,i_=256,a_=512,o_=class{constructor(e){this._cubeMapGenerator=new Tg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ea(6/i),16),r_),o=Math.min(2*a,i_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eg(a,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ea(n),i_),a_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s_(){return e_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var q={common:{diffuse:{value:new cc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new cc(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new cc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new cc(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},c_={basic:{uniforms:bm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:bm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new cc(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:bm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new cc(0)},specular:{value:new cc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:bm([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new cc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:bm([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new cc(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:bm([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:bm([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:bm([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:bm([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:bm([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:bm([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:bm([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:bm([q.lights,q.fog,{color:{value:new cc(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};c_.physical={uniforms:bm([c_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new cc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new cc(0)},specularColor:{value:new cc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var l_={r:0,b:0,g:0},u_=new To,d_=new U;d_.set(-1,0,0,0,1,0,0,0,1);function f_(e,t,n,r,i,a){let o=new cc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(l_,Cm(e)),n.buffers.color.setClear(l_.r,l_.g,l_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ud(new wd(1,1,1),new eh({name:`BackgroundCubeMaterial`,uniforms:ym(c_.backgroundCube.uniforms),vertexShader:c_.backgroundCube.vertexShader,fragmentShader:c_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d_),l.material.toneMapped=W.getTransfer(i.colorSpace)!==ra,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ud(new pm(2,2),new eh({name:`BackgroundMaterial`,uniforms:ym(c_.background.uniforms),vertexShader:c_.background.vertexShader,fragmentShader:c_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==ra,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function p_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function m_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function h_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function g_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new du,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var __=256,v_=3,y_=20,b_=256,x_=16,S_=3,C_=new H,w_=new cc,T_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=C_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(w_));let h=new cg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(__,Ea(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?__:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eg(e,!1,!1),n=Math.log2(e)-v_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=e1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/x_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-S_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(b_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function E_(){return e_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e1(){return e_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return e_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new T_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new T_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function r1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ga(`WebGLRenderer: `+e+` extension not supported.`),t}}}function i1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bl:yl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function a1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function o1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function s1(e,t,n){let r=new WeakMap,i=new bo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Co(h,p,m,u);g.type=bn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function c1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var l1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function u1(e,t,n,r,i,a){let o=new So(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new su;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new th({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ud(u,d),p=new ag(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new So(t,n,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new So(t,n,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xd(t,n),a===!0&&(l.format=ir,l.type=wn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=l1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var d1=new yo,f1=new xd(1,1),p1=new Sd(1),m1=new Co,h1=new wo,g1=new bd,_1=[],v1=[],y1=new Float32Array(16),b1=new Float32Array(9),x1=new Float32Array(4);function S1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_1[i];if(a===void 0&&(a=new Float32Array(i),_1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T1(e,t){let n=v1[t];n===void 0&&(n=new Int32Array(t),v1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C1(n,t))return;e.uniform2fv(this.addr,t),w1(n,t)}}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C1(n,t))return;e.uniform3fv(this.addr,t),w1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C1(n,t))return;e.uniform4fv(this.addr,t),w1(n,t)}}function r0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w1(n,t)}else{if(C1(n,r))return;x1.set(r),e.uniformMatrix2fv(this.addr,!1,x1),w1(n,r)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w1(n,t)}else{if(C1(n,r))return;b1.set(r),e.uniformMatrix3fv(this.addr,!1,b1),w1(n,r)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w1(n,t)}else{if(C1(n,r))return;y1.set(r),e.uniformMatrix4fv(this.addr,!1,y1),w1(n,r)}}function o0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C1(n,t))return;e.uniform2iv(this.addr,t),w1(n,t)}}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C1(n,t))return;e.uniform3iv(this.addr,t),w1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C1(n,t))return;e.uniform4iv(this.addr,t),w1(n,t)}}function u0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C1(n,t))return;e.uniform2uiv(this.addr,t),w1(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C1(n,t))return;e.uniform3uiv(this.addr,t),w1(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C1(n,t))return;e.uniform4uiv(this.addr,t),w1(n,t)}}function m0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m0(f1):d1,n.setTexture2D(t||a,i)}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h1,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m0(p1):g1,n.setTextureCube(t||a,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m1,i)}function y0(e){switch(e){case 5126:return E1;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return r0;case 35675:return i0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return s0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}function b0(e,t){e.uniform1fv(this.addr,t)}function x0(e,t){let n=S1(t,this.size,2);e.uniform2fv(this.addr,n)}function S0(e,t){let n=S1(t,this.size,3);e.uniform3fv(this.addr,n)}function C0(e,t){let n=S1(t,this.size,4);e.uniform4fv(this.addr,n)}function w0(e,t){let n=S1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function T0(e,t){let n=S1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function E0(e,t){let n=S1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ev(e,t){e.uniform1iv(this.addr,t)}function tv(e,t){e.uniform2iv(this.addr,t)}function nv(e,t){e.uniform3iv(this.addr,t)}function rv(e,t){e.uniform4iv(this.addr,t)}function iv(e,t){e.uniform1uiv(this.addr,t)}function av(e,t){e.uniform2uiv(this.addr,t)}function ov(e,t){e.uniform3uiv(this.addr,t)}function sv(e,t){e.uniform4uiv(this.addr,t)}function cv(e,t,n){let r=this.cache,i=t.length,a=T1(n,i),o;C1(r,a)||(e.uniform1iv(this.addr,a),w1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m0(f1):d1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lv(e,t,n){let r=this.cache,i=t.length,a=T1(n,i);C1(r,a)||(e.uniform1iv(this.addr,a),w1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h1,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=T1(n,i),o;C1(r,a)||(e.uniform1iv(this.addr,a),w1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m0(p1):g1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=T1(n,i);C1(r,a)||(e.uniform1iv(this.addr,a),w1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m1,a[e])}function fv(e){switch(e){case 5126:return b0;case 35664:return x0;case 35665:return S0;case 35666:return C0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return rv;case 5125:return iv;case 36294:return av;case 36295:return ov;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}var pv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},mv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}},hv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gv=/(\w+)(\])?(\[|\.)?/g;function _v(e,t){e.seq.push(t),e.map[t.id]=t}function vv(e,t,n){let r=e.name,i=r.length;for(gv.lastIndex=0;;){let a=gv.exec(r),o=gv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_v(n,l===void 0?new pv(s,e,t):new mv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hv(s),_v(n,e)),n=e}}}var yv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xv=37297,Sv=0;function Cv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wv=new U;function Tv(e){W._getMatrix(wv,W.workingColorSpace,e);let t=`mat3( ${wv.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case na:return[t,`LinearTransferOETF`];case ra:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ev(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cv(e.getShaderSource(t),r)}return i}var ey={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ty=new H;function ny(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ry(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function iy(e){return e!==``}function ay(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cy(e){return e.replace(sy,ly)}function ly(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cy(n)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dy(e){return e.replace(uy,fy)}function fy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function py(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var my={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hy={302:`ENVMAP_MODE_REFRACTION`},gy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _y(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return my[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(iy).join(`
`),p=ny(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iy).join(`
`)).length>0&&(g+=`
`)):(h=[py(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(iy).join(`
`),g=[py(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ey[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=Tv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(W.getLuminanceCoefficients(ty),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ty.x.toFixed(4)}, ${ty.y.toFixed(4)}, ${ty.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(iy).join(`
`)),o=cy(o),o=ay(o,n),o=oy(o,n),s=cy(s),s=ay(s,n),s=oy(s,n),o=dy(o),s=dy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bv(i,i.VERTEX_SHADER,v),x=bv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ev(i,b,`vertex`),n=Ev(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yv(i,m),w=ry(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vy=0,yy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new by(e),t.set(e,n)),n}},by=class{constructor(e){this.id=vy++,this.code=e,this.usedTimes=0}};function xy(e,t,n,r,i,a){let o=new ls,s=new yy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=c_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,P=be&&!!i.sheenColorMap,F=be&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=xe&&!!i.transmissionMap,rt=xe&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:P,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:L,transmission:xe,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:P&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=c_[t];n=wm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _y(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ty(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cy),r.length>1&&r.sort(t||wy),i.length>1&&i.sort(t||wy)}}}function Ey(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ty,e.set(t,[i])):n>=r.length?(i=new Ty,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new cc};break;case`SpotLight`:n={position:new H,direction:new H,color:new cc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new cc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new cc,groundColor:new cc};break;case`RectAreaLight`:n={color:new cc,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function t2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n2=0;function r2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i2(e){let t=new e2,n=t2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new To,o=new To;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a2(e){let t=new i2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a2(e),t.set(n,[a])):r>=i.length?(a=new a2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],d2=new To,f2=new H,p2=new H;function m2(e,t,n){let r=new _d,i=new V,a=new V,o=new bo,s=new nh,c=new rh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new eh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:s2,fragmentShader:c2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new su;m.setAttribute(`position`,new _l(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ud(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new So(i.x,i.y,{format:sr,type:xn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xd(i.x,i.y,bn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=rr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cn,d.map.depthTexture.magFilter=cn}else l.isPointLight?(d.map=new wg(i.x),d.map.depthTexture=new Sd(i.x,yn)):(d.map=new So(i.x,i.y),d.map.depthTexture=new xd(i.x,i.y,yn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=rr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=dn,d.map.depthTexture.magFilter=dn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cn,d.map.depthTexture.magFilter=cn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f2.setFromMatrixPosition(l.matrixWorld),e.position.copy(f2),p2.copy(e.position),p2.add(l2[t]),e.up.copy(u2[t]),e.lookAt(p2),e.updateMatrixWorld(),n.makeTranslation(-f2.x,-f2.y,-f2.z),d2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new So(i.x,i.y,{format:sr,type:xn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h2(e,t){let n=new function(){let t=!1,n=new bo,r=null,i=new bo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=va[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new cc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new bo().fromArray(ne),ae=new bo().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new cc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):da(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?na:W.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[an]:e.REPEAT,[on]:e.CLAMP_TO_EDGE,[sn]:e.MIRRORED_REPEAT},oe={[cn]:e.NEAREST,[ln]:e.NEAREST_MIPMAP_NEAREST,[un]:e.NEAREST_MIPMAP_LINEAR,[dn]:e.LINEAR,[fn]:e.LINEAR_MIPMAP_NEAREST,[pn]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ga(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=cn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ln:cn),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ir,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=bg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=bg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ir,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _2(e,t){return{convert:function(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new eh({vertexShader:v2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ud(new pm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x2=class extends ya{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new ig;T.viewport=new bo;let E=new ig;E.viewport=new bo;let D=[T,E],O=new lg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new rc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new rc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new rc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ir:rr,a=_.stencil?wn:yn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new So(d.textureWidth,d.textureHeight,{format:nr,type:mn,depthTexture:new xd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new So(f.framebufferWidth,f.framebufferHeight,{format:nr,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new Sg;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ig,o.layers.enable(n),o.viewport=new bo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},S2=new To,C2=new U;C2.set(-1,0,0,0,1,0,0,0,1);function w2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e4=null;function t4(){return e4===null&&(e4=new pd(E2,16,16,sr,xn),e4.name=`DFG_LUT`,e4.minFilter=dn,e4.magFilter=dn,e4.wrapS=on,e4.wrapT=on,e4.generateMipmaps=!1,e4.needsUpdate=!0),e4}var n4=class{constructor(e={}){let{canvas:t=fa(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([lr,cr,or]),g=new Set([mn,yn,_n,wn,Sn,Cn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ea;let j=0,ee=0,M=null,te=-1,ne=null,re=new bo,ie=new bo,ae=null,oe=new cc(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new bo(0,0,ce,le),me=new bo(0,0,ce,le),he=!1,ge=new _d,_e=new yd,ve=!1,ye=!1,be=new To,xe=new H,Se=new bo,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,P,F,tt,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),z(`WebGLRenderer: `+e.message),e}function yt(){et=new r1(N),et.init(),gt=new _2(N,et),P=new h_(N,et,e,gt),F=new h2(N,et),P.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),tt=new o1(N),I=new Sy,L=new g2(N,et,F,I,P,gt,tt),nt=new n1(T),rt=new Cg(N),_t=new p_(N,rt),it=new i1(N,rt,tt,_t),at=new c1(N,it,rt,_t,tt),pt=new s1(N,P,L),ut=new g_(I),ot=new xy(T,nt,et,P,_t,ut),st=new w2(T,I),ct=new Ey,lt=new o2(et),ft=new f_(T,nt,F,at,p,s),dt=new m2(T,at,P),vt=new T2(N,tt,P,F),mt=new m_(N,et,tt),ht=new a1(N,et,tt),tt.programs=ot.programs,T.capabilities=P,T.extensions=et,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=tt}m!==1009&&(w=new u1(m,t.width,t.height,o,r,i));let bt=new x2(T,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),F.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){F.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()};function xt(e){e.preventDefault(),ma(`WebGLRenderer: Context Lost.`),E=!0}function St(){ma(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),tt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gn(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ut.init(this.clippingPlanes,ye))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new Sg;nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,ca,t.reversedDepth),ye=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,ye),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ve===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);we&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),we&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),ve===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new So(1,1,{generateMipmaps:!0,type:e?xn:mn,minFilter:pn,samples:Math.max(4,P.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Ce);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return hn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),hn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function hn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),P.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,L),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=t4()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&vn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}yv.upload(N,fn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yv.upload(N,fn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function vn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),F.bindFramebuffer(N.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function bn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=P.textureFormatReadable(e.format),t.__typeReadable=P.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(N.READ_FRAMEBUFFER);F.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{F.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(N.READ_FRAMEBUFFER);F.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=bn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _a(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=N.TEXTURE_2D),F.activeTexture(N.TEXTURE0),F.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(N.UNPACK_ROW_LENGTH),b=F.getParameter(N.UNPACK_IMAGE_HEIGHT),x=F.getParameter(N.UNPACK_SKIP_PIXELS),S=F.getParameter(N.UNPACK_SKIP_ROWS),C=F.getParameter(N.UNPACK_SKIP_IMAGES);F.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(N.UNPACK_SKIP_PIXELS,l),F.pixelStorei(N.UNPACK_SKIP_ROWS,u),F.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(N.READ_FRAMEBUFFER,k),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(N.UNPACK_ROW_LENGTH,y),F.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(N.UNPACK_SKIP_PIXELS,x),F.pixelStorei(N.UNPACK_SKIP_ROWS,S),F.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}},r4=class{buffers={cols:1,rows:1,luminance:new Uint8Array(4),accent:new Uint8Array(4)};renderer;target=new So(1,1,{count:2,stencilBuffer:!0,minFilter:cn,magFilter:cn});constructor(){this.renderer=new n4({canvas:document.createElement(`canvas`),antialias:!1}),this.renderer.setClearColor(0,0)}setGrid({cols:e,rows:t}){this.target.setSize(e,t);let n=e*t*4;this.buffers={cols:e,rows:t,luminance:new Uint8Array(n),accent:new Uint8Array(n)}}render(e,t){let{renderer:n,target:r,buffers:i}=this,{cols:a,rows:o}=i,{x:s,y:c,width:l,height:u}=t.viewport;return r.viewport.set(s,c,l,u),n.setRenderTarget(r),n.render(e,t.camera),n.readRenderTargetPixels(r,0,0,a,o,i.luminance,void 0,0),n.readRenderTargetPixels(r,0,0,a,o,i.accent,void 0,1),i}},i4=[...new Set(A.palette.ramp+`',o/\\|v`)].join(``),a4=A.palette.greys.length,o4=a4+1,s4=class{cols;rows;glyphs;overprint;overTones;tones;surfaces;constructor(e,t){this.cols=e,this.rows=t;let n=e*t;this.glyphs=new Uint8Array(n),this.overprint=new Uint8Array(n),this.overTones=new Uint8Array(n),this.tones=new Uint8Array(n),this.surfaces=new Uint8Array(n)}},c4=new FontFace(A.grid.fontFamily,`url("data:font/ttf;base64,AAEAAAAOAIAAAwBgR0RFRgARAGEAADTwAAAAFkdQT1NEdkx1AAA1CAAAACBHU1VC9k8kMAAANSgAAAB2T1MvMmsjcTIAAB50AAAAVmNtYXAADADRAAAezAAAADRnYXNwAAcABwAANOQAAAAMZ2x5ZuP79xEAAADsAAAbhGhlYWQjc0tUAAAdVAAAADZoaGVhCbgB6AAAHlAAAAAkaG10eCGyHAUAAB2MAAAAxGxvY2FKvVH7AAAckAAAAMRtYXhwAJgCjgAAHHAAAAAgbmFtZeUiB5cAAB8AAAAVwnBvc3T/2wBbAAA0xAAAACAAAgHjAAAC7gXVAAMACQAAASERIREhEQMjAwHjAQv+9QELIccjARv+5QXV/XH+mwFlAAACAOcDqgPnBdUAAwAHAAABESERIREhEQPn/wD/AP8ABdX91QIr/dUCKwACAAIAAATNBb4AGwAfAAABAzMTMwMzFSMDMxUhAyMTIwMjEyM1IRMjNSETASMDMwLDX8te4GHB9krN/v5e3V7NXt1ezwEEStsBEl4BFc1KzQW+/ooBdv6K1/7b1/6LAXX+iwF11wEl1wF2/bP+2wAAAwCk/tMERAYUAAYADQAvAAABET4BNTQmAxEOARUUFhMjAy4BJxEeARcRLgE1NDY3NTMXHgEXES4BJxEeARUUBgcCtj9GRc0+Pz/LjQFXvmdnwVXFwMy5jQFHmVA+mFvFydm0AhD+0glPPT5PAS0BGwhDOjlM+5EBLQMuKwEGPUIBAUknv52nxgzt7QQcGf8AKDAG/s0fz6yk0gkABQAhAAAEwwWYAAsAFwAbACcAMwAAEzQ2MzIWFRQGIyImASIGFRQWMzI2NTQmCQEXAQU0NjMyFhUUBiMiJgEiBhUUFjMyNjU0JiG6hYW7u4WFugE/OVBQOTpPUP69BBIp++gBy7mGhLy8hIa5AT04T045OlFSBFiGuruFhbq5AQ9POjpPTzo5UP1QAaJg/l6Shrq7hYS7uQEQUDo6T1A5OVEAAgAl/+ME0wXwACoAOAAAJQ4BIyIANTQ2Ny4BNTQ2MzIWFxEuASMiBhUUFhcBPgE1NCYnMxUUBgcXIQEOARUUFjMyNjc2NzY3A2ZLqVfg/uqNizIw2s5JjERAg0FQUj1EATkVFgQE60RJov7D/iJCQ51yHDscAgYdEkgyMwEG0ZHuWE6FPKKuFhX/ACQlODYkfmb+ICZiOR45GTOR2Vb2Atsrd0l6pw0MAQMODAAAAQHnA6oC5wXVAAMAAAERIREC5/8ABdX91QIrAAEBf/7yA5wGEgANAAABBgIVFBIXIyYCNTQSNwOchICAhOSfmpueBhLv/kDg3v498OcBwenoAcPkAAABATX+8gNSBhIADQAAATMWEhUUAgcjNhI1NAIBNeSem5qf5ISAgAYS5P496On+P+fwAcPe4AHAAAEAeQI5BFQF8AARAAABDQEHJREjEQUnLQE3BREzESUEVP62AUpM/rSs/rVMAUz+tEwBS6wBTATBra6NuP6oAVi4ja6tjbYBWP6otgABAEIAXASNBKgACwAAAREhFSERIxEhNSERAt8Brv5S7f5QAbAEqP5S7v5QAbDuAa4AAAEBav7hAwYBbwAFAAABIREDIxMBzQE5xNhjAW/+8f6BAX8AAAEBLQG8A6QC3wADAAABIREhAS0Cd/2JAt/+3QABAcEAAAMOAW8AAwAAASERIQHBAU3+swFv/pEAAQBx/0IEYAXVAAMAAAEzASMDg9387t0F1fltAAMAe//jBFYF8AALABcAIwAAATQ2MzIWFRQGIyImEyIGERAWMzI2ERAmARASMzISERACIyICAexINDVISDU0SHxmXl5mZ15e/az29/j29vj39gLpNUhINTRIRwJC+v7t/u76+gESARP6/fMBhAGD/n7+e/58/n4BgwAAAQC8AAAEbwXVAAoAABMhEQURJSERIREhvAFK/s0BNQEdAUr8TQEEA8lMAQpK+y/+/AABAHMAAAQnBfAAHQAAASERITU3ADc+ATU0JiMiBgcRPgEzMgQVFAYHBgcGAbICdfxMoAEdPUtCeW9PxWtrzV7tAQ87SDXugQEE/vz8qgEvRlaFQWRtPzwBEycp3b9Yml5E7oEAAQB9/+METAXwACgAAAEjETMyNjU0JiMiBgcRPgEzMgQVFAYHHgEVFAQhIiYnER4BMzI2NTQmAiWenm55eW5UwGdnyFzsAQiYjaCo/ur+93HbZF7aeHiMjAKcAQRXT1NdKigBDB8hzrWFqRocx6LZ5CYkARIvMW9ec30AAAIAZgAABHUF1QACAA0AAAkBIQMhETMVIxEhESERArb+hwF5GgE1pKT+5f2wBI39sgOW/Gr9/r4BQgEeAAEAj//jBEYF1QAdAAATIREhET4BMzIAFRQAISImJxEeATMyNjU0JiMiBgfBAyv9xCRSLt4BFP7V/v5gxGZTr1icoqGGT59RBdX+/P7rDg3+6ODr/u8gIAEKKSmFf3WNJycAAgCD/+EEYgXuAAsAJAAAASIGFRQWMzI2NTQmAREuASMiBgc+ATMyFhUUAiMgAhEQACEyFgKDYGVlYGBnZwEjT5FDoKcEL5Jjytz34P7v9wEuAS5GlQLsi4SDi4uDg4wCxv70LS3X0kFB/+r7/uwBbgGYAYQBgx4AAQCHAAAENwXVAAYAABMhFQEhASGHA7D+Bv7TAeb9kQXV0fr8BNEAAAMAgf/jBFAF8AALACMALwAAASIGFRQWMzI2NTQmJS4BNTQ2MzIWFRQGBx4BFRQGIyImNTQ2ExQWMzI2NTQmIyIGAmhjenpjY3t6/sFxdvLQ0fJ0b3yM/urp/o6dZVdYZWVYVmYCmn1nZ36AZWd9fSenebrY2Lp4pygmxInX6urXisQBVFhnZ1hXZWYAAgBv/9kETgXjABgAJAAANxEeATMyNjcOASMiAjU0EjMgEhEQACEiJgEyNjU0JiMiBhUUFstPkUOfpwUvkmTJ3PbhARH3/tL+0kaVATdfZWVfYGdnFAENLizV1EFBAP/q+gES/pP+af59/n0eAu6LhIOLi4ODjAAAAgHBAAADDgQnAAMABwAAASERIREhESEBwQFN/rMBTf6zBCf+k/61/pEAAgFz/uEDDgQnAAUACQAAASERAyMTESERIQHBAU3E104BTf6zAW/+8f6BAX8Dx/6TAAABAFgAbQR5BJgABgAACQIVATUBBHn85QMb+98EIQOe/uP+5fkBn+wBoAACAFgBJwR5A9sAAwAHAAATIRUhESEVIVgEIfvfBCH73wIU7QK06wAAAQBYAG0EeQSYAAYAABM1ARUBNQFYBCH73wMbA576/mDs/mH5ARsAAAIA6QAABCkF8AADACQAAAEhESEBITU0Nj8BPgE1NCYjIgYHET4BMzIWFRQGDwEOARUUBgcBuAEL/vUBC/71PlBaPy1cXFS3YGLJZcrmRF5YRCYBAQEb/uUBkZpjjE5ZPVArQ0RHRgEMODm8pUyDXFZCVD0JGA4AAAIABv7BBIcFcwALADQAAAE0JiMiBhUUFjMyNhMjNQ4BIyImNTQ2MzIWFzU0JiMiABEQADMyNjcXDgEjIAAREAAhMhIVA81mWVllZVlZZrrEJmdIpMnIpUdsIpWK0P75ATD9UJZFXFG/bf6i/mABdgE02v0CIXGAgHFygID+2FI1MezCwesxLymIlP6S/tv+zf6VLy+wNzcB0gGMAYMB0f754wAAAgAhAAAEsAXVAAIACgAAAQMhASEBIQMhAyECaIsBF/7AAWkBk/7ZXP51Wv7ZBMf9nQNx+isBcf6PAAMAfQAABIcF1wAIABEAIAAAAREzMjY1NCYjAxEzMjY1NCYjJSEyFhUUBgceARUUBCkBAZrEjXF2iMTEcF9hbv4fAeH5+5SPq63+/P7b/h8Cpv5GYHd5agJG/qVQXFxT6728kKINEcSw2MIAAAEAmP/jBDkF8AAZAAAlDgEjIAAREAAhMhYXES4BIyICFRQSMzI2NwQ5RppV/tL+wgE+AS5VnERMj0yipaWiTI9MKyQkAY4BeAF5AY4kJP64RkH+//38/v9BRgAAAgCJAAAEdQXVAAgAEQAAAREzMjYRECYjASEgABEQACkBAbBQrpSUrv6JATwBbgFC/r7+kv7EBMv8P9sBBwEF2gEK/qP+dP5z/qEAAAEAqAAABEoF1QALAAApAREhESERIREhESEESvxeA6L9hQI//cECewXV/vz+vv78/nkAAQC2AAAEWAXVAAkAAAEhESERIREhESEEWP2FAkL9vv7ZA6IE0f6+/vz9dQXVAAEAdf/jBGoF8AAdAAABESM1IREOASMgABEQACEyFhcRLgEjIgYRFBIzMjYDaMoBzFXNdf7e/sQBPwEtWq5MPqFgqKagmS5EAQ4BHfj9VElLAZMBcwF5AY4zMP65UFH9/v/5/vwRAAEAiQAABEgF1QALAAATIREhESERIREhESGJAScBcQEn/tn+j/7ZBdX9xwI5+isCmP1oAAABAKwAAAQlBdUACwAAExEhESERIREhESERrAN5/tcBKfyHASkE0QEE/vz8M/78AQQDzQAAAQBt/+MD8AXVABEAADcRHgEzMjY1ESERIREQBiEiJm1Ww2N0bP6XApDl/vlfz0oBVlhcdH8C8gEE/Ar+7+s0AAEAdQAABMkF1QALAAATIREBIQkBIQEHESF1AScBzgFO/ikB6P64/p6D/tkF1f2yAk79tPx3AqCm/gYAAAEA4QAABH8F1QAFAAAzESERIRHhAScCdwXV+y/+/AAAAQBWAAAEewXVAAwAABMhGwEhESMRAyMDESNWAWCysQFi/p7roP4F1f1xAo/6KwSs/XMCjftUAAABAHcAAARYBdUACQAAEyEBESERIQERIXcBPQGgAQT+xf5e/vwF1fvDBD36KwQ9+8MAAAIAXP/jBHUF8AALABcAAAEiBhEQFjMyNhEQJgEQACEgABEQACEgAAJocWhocXJoaP2CAQkBAwEEAQn+9/78/v3+9wTn8f7z/vTx8QEMAQ3x/gIBfwGI/nj+gf6C/ngBiAAAAgCiAAAEewXVAAgAEwAAAREzMjY1NCYjJSEgBBUUBCEjESEByXmRdXWR/mABlQE1AQ/+8f7Lbv7ZBN3+SmJ5eWL43Pf33P3RAAACAFz+5wR1BfAAEQAdAAAFDgEjIAAREAAhIAAREAIHFwcBIgYREBYzMjYRECYCkA4TCf7//vcBCQEDAQQBCX54usr++XFoaHFyaGgXAwMBiAF+AX8BiP54/oH++f6dTLaWBgDx/vP+9PHxAQwBDfEAAgCFAAAE0QXVABQAHQAAAR4BFwEhAyYnJisBESERISAWFRQGAREzMjY1NCYjAycsQS8BDv68tAgNT2te/tkBqgEg+5b9+It5aWh6AsEJQV795wF5EByp/bIF1czmmrYCCv5pX21tXgABAIH/4wRWBfAAJwAAAS4BNTQkMzIWFxEuASMiBhUUFh8BHgEVFAQhIiYnER4BMzI2NTQmJwH+354BBONnzmVfxGBrclOEf7Sq/vX+8m/faHbdbG14UEwCj1W7nsvoLy7+4ENGVlA+UTEwQtqm4t81NAExVFJjWUNlHQAAAQBaAAAEdwXVAAcAACkBESERIREhAvz+2f6FBB3+hQTTAQL+/gABAGr/4wRmBdUAEQAAExEhERQWMzI2NREhERACISACagEncmVlcgEn8v70/vXzAicDrvwIcH9/cAP4/FL+0P7sARQAAAEAOQAABJgF1QAGAAAlASEBIQEhAmgBBwEp/p3+Z/6dASn2BN/6KwXVAAEAAAAABNEF1QAMAAARIRsBMxsBIQMhCwEhAQJrgfWWVAEErP7tqp/+7wXV+7gCxf07BEj6KwMQ/PAAAAEAGwAABLYF1QALAAApAQkBIQkBIQkBIQEEtv7P/uP+5P7PAbb+VgExARABEQEx/lgB7v4SAvYC3/4lAdv9IQABAAgAAATJBdUACAAAEyEJASEBESERCAE+ASIBIwE+/jP+2QXV/agCWPx3/bQCTAABAHMAAASJBdUACQAAEyEVASERITUBIYkD8v1MAsL76gKf/XcF1fT8I/789APdAAABAab+8gOiBhQABwAAASEVIxEzFSEBpgH88vL+BAYUvvpavgABAG//QgRgBdUAAwAACQEjAQFOAxLf/O4F1fltBpMAAAEBL/7yAysGFAAHAAABESE1MxEjNQMr/gTy8gYU+N6+Baa+AAEAOQOoBJgF1QAGAAAJASMJASMBAuMBtfL+wv7D8gG1BdX90wEt/tMCLQAAAQAA/h0E0f7bAAMAAAEVITUE0fsv/tu+vgABAMcE7gL8BmYAAwAACQEjAQHhARvF/pAGZv6IAXgAAAIAXv/jBFQEewAKACUAAAEiBhUUFjMyNj0BJREhNQ4BIyImNTQ2ITM1NCYjIgYHNT4BMyAWArykglpNdIABI/7dNaZkv9X+AQrLZ2RpxWthyHABEd0CDlRmTFqvnRRx/YF9SlDKtcS7MUdJNTr6KCbeAAIAlv/jBHcGFAALABwAAAE0JiMiBhUUFjMyNgE+ATMyEhEQAiMiJicVIREhA1JsX19ubl9fbP5oNo9ax9fUwGWWLv7cASQCLaK4uKKiuLgCNl1d/tD+5P7o/sxiYaYGFAAAAQCo/+MEJQR9ABkAACUOASMgABEQACEyFhcRLgEjIgYVFBYzMjY3BCVKqmL+/f7cASYBA1qnU0CZUo+amo9VlEI5KysBOAEUARUBOSos/vQ3O7aoqLQ5OgAAAgBa/+MEOwYUABAAHAAAAREhESE1DgEjIgIREBIzMhYBFBYzMjY1NCYjIgYDFwEk/twvlWXA1NfHWo/+nmxfX25uX19sA8ECU/nspmFiATQBGAEcATBd/g+iuLiiori4AAACAFz/4wR9BHsAFAAbAAAlDgEjIAAREAAzMgARFSEeATMyNjcDLgEjIgYHBE5m1Hb+5/7XAR73+QET/QkBmpllxGv4AnNwZXgLNyoqAS0BGwESAT7+2f70d4SCOj8BaXR3e3EAAQCuAAAEOwYUABMAAAEVIRUhESERITUhNTQ2OwEVIyIGAuMBWP6o/tv+8AEQqOTx5UIvBMJi4fyBA3/hTsqc4TAAAgBi/lgESAR9AAsAKAAAATQmIyIGFRQWMzI2ARAGISImJxEeATMyNj0BDgEjIgIREBIzMhYXNSEDI3JdXHFxXF1yASXz/u9ctF1TrFt8diuOZsDi4r5glisBJQJClrW0l5i0tf6p/vPvGxwBDS4sdXx5UE4BLAEBAQoBOFpSjwABAKwAAAQvBhQAEwAAAREhETQmIyIGFREhESERPgEzMhYEL/7dRU5QWv7dASMflmqfogLX/SkCqnlojX39fwYU/aRdZtMAAgCPAAAEjQaBAAkADQAAEyERIRUhNSERIQEhESHdAkQBbPwCAW3+4QEfASX+2wRg/IHh4QKeAwL+qgAAAgCP/lgDUgaBAA0AEQAAJRQGIyE1MzI2NREhNSE1IREhA1K10v7E6mJS/tcCTv7bASUr/NfhboQDVOHLAVYAAAEArgAABK4GFAALAAATIREBIQkBIQEHESGuASUBYAFj/lgBwP68/s1k/tsGFPzPAX3+Xv1CAgxg/lQAAAEAWgAABEYGFAANAAABESE1IREUFjsBFSEiJgGD/tcCTlJi6v7E0bYB0wNg4fu/hG7h2AABAFIAAASDBHsAIgAAAT4BMzIWGQEjETQmIyIGFREjETQmIyIGFREjETMVPgEzMhYCsiFmSpFv8CYyMijtKDIyJvDVGW5ERHAD8EdEyP7E/YkCz31UVnv9MQLPe1ZUff0xBGB0Qk1RAAEArAAABC8EewATAAABESERNCYjIgYVESERIRU+ATMyFgQv/t1FTk9b/t0BIx+Wap+iAtf9KQKqemmOfv1/BGCoXWbTAAACAGL/4wRvBHsACwAXAAABIgYVFBYzMjY1NCYBEAAzMgAREAAjIgACaGl4eGlqeHj9kAEZ7e4BGf7n7u3+5wONuaWlubmlpbn+ogEPAT3+w/7x/vH+wwE9AAACAJb+VgR3BHsAEAAcAAAlESERIRU+ATMyEhEQAiMiJgE0JiMiBhUUFjMyNgG6/twBJC6WZcDU18dajwFibF9fbm5fX2ye/bgGCqhhYv7M/uj+5P7QXQHxori4oqK4uAACAFr+VgQ7BHsACwAcAAABFBYzMjY1NCYjIgYBDgEjIgIREBIzMhYXNSERIQF/bF9fbm5fX2wBmDaPWsfX1MBllS8BJP7cAjGiuLiiori4/cteXQEwARwBGAE0YmGo+fYAAAEBIwAABH8EewAUAAABLgEjIgYHDgEVESERIRU+ATMyFhcEfzCBTV2LJhgT/tsBJSuydzxzNAMrLCxBPiZsbv38BGCuYGkdHAAAAQCs/+MEKwR7ACcAAAERLgEjIgYVFB8CHgEVFAYjIiYnER4BMzI2NTQmLwEuATU0NjMyFgPfUa9YYmTWC1SglePkZdRtYcleZ2pLjVGomurUX70EPf8ANDU5OFAyAxQmqZCtrSMjAQA3Ojw5ODwiEiaiiKK0HwAAAQBvAAAEMQWeABMAAAERIRUhERQWOwEVIyImNREhNSERArIBf/6BSVXh9vyy/uIBHgWe/sLh/e5LQeGh2gIE4QE+AAABAKD/4wQlBGAAEwAAExEhERQWMzI2NREhESE1DgEjIiagASVET09ZASX+2x+VaaCjAYcC2f1UeWiMfgKD+6CmXWbUAAEAUAAABIEEYAAGAAAJASEBIRsBBIH+nP6X/pwBKe/wBGD7oARg/JYDagAAAQAAAAAE0QRgAAwAABEzGwEzGwEzAyELASH0hXntd4f0y/7qiIf+6gRg/KYCNf3LA1r7oAJG/boAAAEANwAABJoEYAALAAAJAiELASEJASEbAQR5/ocBmv6q3Nv+qgGe/oMBVrq7BGD96P24AXn+hwJIAhj+sgFOAAABADv+WASYBGAADwAABQ4BKwE1MzI2PwEBIQETIQLHO6V28ndaVCsW/lYBNAEA9QE0eZ6R3z1vPARB/SkC1wAAAQCiAAAEOQRgAAkAABMhFQEhFSE1ASG6A3/9swJN/GkCTv3KBGDl/WDb5QKgAAEAsP6yBB0GFAAkAAAFFSMiJj0BNCYrATUzMjY9ATQ2OwEVIyIGHQEUBgceAR0BFBYzBB2W+alrjD4+jGup+ZZ7aEZifn5iRmiPv5Td15dzv3KY192TvlSP0aWGExWIpM2QVQABAfb+HQLZBh0AAwAAAREjEQLZ4wYd+AAIAAAAAQC0/rIEIQYUACQAABczMjY9ATQ2Ny4BPQE0JisBNTMyFh0BFBY7ARUjIgYdARQGKwG0eWhIYn1+YUdpeZb4p22NPj6Nbaf4lo9Wj82kiBUThqXRjVa+k93Xl3O/dJbX3ZQAAAEAWAHPBHkDKwAbAAABFQ4BIyInJicuASMiBgc1PgEzMhYXFhcWMzI2BHlLj09acRYLTWczTo1KTpJTNWRKCxZ0XUaKAyvpPDczCgQiGDo/5T02Fh8FCjc9AAIAYv/jBG8GFQAZACMAAAEyABEQACMiABA2Ny4BNTQ2MyUVBSIGFRQWFyIGEBYzMjYQJgJy6gET/ufu7f7nph12LvCUAjb+CVZIclBpeHhpanh4BHz+vv71/vH+wwE9Ah67GGt/KW2DAdEBORglUe+5/ra5uQFKuQAAAQAAAGECJAArAGUABgABAAAAAAAAAAAAAAAAAAUABAAAAAAAAAAZAC4AZgC0AQUBXAFqAYcBowHJAeIB9AICAhACHgJbAnQCpgLkAwIDMwNvA4MDyQQFBBoEMwRIBFwEcASsBP4FGwVRBX8FpQW+BdUGCAYiBjwGXAZ6BooGpga/BvAHFQdNB4EHvwfSB/QICQgnCEcIXwh3CIkImQirCMEIzgjeCRcJSAl1CaYJ2An5CjkKXAp6CpoKuArSCwYLKQtWC4YLtwvcDBgMOgxcDHIMjwyvDM8M5g0YDSYNWA2FDcIAAQAAAAJeuFXX4xhfDzz1AB8IAAAAAADg+tE5AAAAAOD60Tn8bfzZBdsIVAABAAgAAgAAAAAAAATRAGgAAAHjAOcAAgCkACEAJQHnAX8BNQB5AEIBagEtAcEAcQB7ALwAcwB9AGYAjwCDAIcAgQBvAcEBcwBYAFgAWADpAAYAIQB9AJgAiQCoALYAdQCJAKwAbQB1AOEAVgB3AFwAogBcAIUAgQBaAGoAOQAAABsACABzAaYAbwEvADkAAADHAF4AlgCoAFoAXACuAGIArACPAI8ArgBaAFIArABiAJYAWgEjAKwAbwCgAFAAAAA3ADsAogCwAfYAtABYAGIAAQAAB23+HQAABNH8bf74BdsAAQAAAAAAAAAAAAAAAAAAAAEAAQTRArwABQAABTMFmQAAAR4FMwWZAAAD1wBmAhIAAAILBwkDBgQCAgQAAAABAAAAAAAAAAAAAAAAUGZFZAAgACAAfgYU/hQBmgdtAeMAAAABAAAAAAAAAAAAAgAAAAMAAAAUAAMAAQAAABQABAAgAAAABAAEAAEAAAB+//8AAAAg////4QABAAAAAAAAAAsAigADAAEECQAAAL4AAAADAAEECQABACAAvgADAAEECQACAAgA3gADAAEECQADACoA5gADAAEECQAEACoA5gADAAEECQAFABgBEAADAAEECQAGACYBKAADAAEECQAIACIBTgADAAEECQALADoBcAADAAEECQANEyYBqgADAAEECQAOAGgU0ABDAG8AcAB5AHIAaQBnAGgAdAAgACgAYwApACAAMgAwADAAMwAgAGIAeQAgAEIAaQB0AHMAdAByAGUAYQBtACwAIABJAG4AYwAuACAAQQBsAGwAIABSAGkAZwBoAHQAcwAgAFIAZQBzAGUAcgB2AGUAZAAuAAoARABlAGoAYQBWAHUAIABjAGgAYQBuAGcAZQBzACAAYQByAGUAIABpAG4AIABwAHUAYgBsAGkAYwAgAGQAbwBtAGEAaQBuAAoARABlAGoAYQBWAHUAIABTAGEAbgBzACAATQBvAG4AbwBCAG8AbABkAEQAZQBqAGEAVgB1ACAAUwBhAG4AcwAgAE0AbwBuAG8AIABCAG8AbABkAFYAZQByAHMAaQBvAG4AIAAyAC4AMwA3AEQAZQBqAGEAVgB1AFMAYQBuAHMATQBvAG4AbwAtAEIAbwBsAGQARABlAGoAYQBWAHUAIABmAG8AbgB0AHMAIAB0AGUAYQBtAGgAdAB0AHAAOgAvAC8AZABlAGoAYQB2AHUALgBzAG8AdQByAGMAZQBmAG8AcgBnAGUALgBuAGUAdABGAG8AbgB0AHMAIABhAHIAZQAgACgAYwApACAAQgBpAHQAcwB0AHIAZQBhAG0AIAAoAHMAZQBlACAAYgBlAGwAbwB3ACkALgAgAEQAZQBqAGEAVgB1ACAAYwBoAGEAbgBnAGUAcwAgAGEAcgBlACAAaQBuACAAcAB1AGIAbABpAGMAIABkAG8AbQBhAGkAbgAuAAoACgBCAGkAdABzAHQAcgBlAGEAbQAgAFYAZQByAGEAIABGAG8AbgB0AHMAIABDAG8AcAB5AHIAaQBnAGgAdAAKAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAC0ALQAtAAoACgBDAG8AcAB5AHIAaQBnAGgAdAAgACgAYwApACAAMgAwADAAMwAgAGIAeQAgAEIAaQB0AHMAdAByAGUAYQBtACwAIABJAG4AYwAuACAAQQBsAGwAIABSAGkAZwBoAHQAcwAgAFIAZQBzAGUAcgB2AGUAZAAuACAAQgBpAHQAcwB0AHIAZQBhAG0AIABWAGUAcgBhACAAaQBzACAAYQAgAHQAcgBhAGQAZQBtAGEAcgBrACAAbwBmACAAQgBpAHQAcwB0AHIAZQBhAG0ALAAgAEkAbgBjAC4ACgAKAFAAZQByAG0AaQBzAHMAaQBvAG4AIABpAHMAIABoAGUAcgBlAGIAeQAgAGcAcgBhAG4AdABlAGQALAAgAGYAcgBlAGUAIABvAGYAIABjAGgAYQByAGcAZQAsACAAdABvACAAYQBuAHkAIABwAGUAcgBzAG8AbgAgAG8AYgB0AGEAaQBuAGkAbgBnACAAYQAgAGMAbwBwAHkAIABvAGYAIAB0AGgAZQAgAGYAbwBuAHQAcwAgAGEAYwBjAG8AbQBwAGEAbgB5AGkAbgBnACAAdABoAGkAcwAgAGwAaQBjAGUAbgBzAGUAIAAoACIARgBvAG4AdABzACIAKQAgAGEAbgBkACAAYQBzAHMAbwBjAGkAYQB0AGUAZAAgAGQAbwBjAHUAbQBlAG4AdABhAHQAaQBvAG4AIABmAGkAbABlAHMAIAAoAHQAaABlACAAIgBGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACIAKQAsACAAdABvACAAcgBlAHAAcgBvAGQAdQBjAGUAIABhAG4AZAAgAGQAaQBzAHQAcgBpAGIAdQB0AGUAIAB0AGgAZQAgAEYAbwBuAHQAIABTAG8AZgB0AHcAYQByAGUALAAgAGkAbgBjAGwAdQBkAGkAbgBnACAAdwBpAHQAaABvAHUAdAAgAGwAaQBtAGkAdABhAHQAaQBvAG4AIAB0AGgAZQAgAHIAaQBnAGgAdABzACAAdABvACAAdQBzAGUALAAgAGMAbwBwAHkALAAgAG0AZQByAGcAZQAsACAAcAB1AGIAbABpAHMAaAAsACAAZABpAHMAdAByAGkAYgB1AHQAZQAsACAAYQBuAGQALwBvAHIAIABzAGUAbABsACAAYwBvAHAAaQBlAHMAIABvAGYAIAB0AGgAZQAgAEYAbwBuAHQAIABTAG8AZgB0AHcAYQByAGUALAAgAGEAbgBkACAAdABvACAAcABlAHIAbQBpAHQAIABwAGUAcgBzAG8AbgBzACAAdABvACAAdwBoAG8AbQAgAHQAaABlACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAGkAcwAgAGYAdQByAG4AaQBzAGgAZQBkACAAdABvACAAZABvACAAcwBvACwAIABzAHUAYgBqAGUAYwB0ACAAdABvACAAdABoAGUAIABmAG8AbABsAG8AdwBpAG4AZwAgAGMAbwBuAGQAaQB0AGkAbwBuAHMAOgAKAAoAVABoAGUAIABhAGIAbwB2AGUAIABjAG8AcAB5AHIAaQBnAGgAdAAgAGEAbgBkACAAdAByAGEAZABlAG0AYQByAGsAIABuAG8AdABpAGMAZQBzACAAYQBuAGQAIAB0AGgAaQBzACAAcABlAHIAbQBpAHMAcwBpAG8AbgAgAG4AbwB0AGkAYwBlACAAcwBoAGEAbABsACAAYgBlACAAaQBuAGMAbAB1AGQAZQBkACAAaQBuACAAYQBsAGwAIABjAG8AcABpAGUAcwAgAG8AZgAgAG8AbgBlACAAbwByACAAbQBvAHIAZQAgAG8AZgAgAHQAaABlACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAHQAeQBwAGUAZgBhAGMAZQBzAC4ACgAKAFQAaABlACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAG0AYQB5ACAAYgBlACAAbQBvAGQAaQBmAGkAZQBkACwAIABhAGwAdABlAHIAZQBkACwAIABvAHIAIABhAGQAZABlAGQAIAB0AG8ALAAgAGEAbgBkACAAaQBuACAAcABhAHIAdABpAGMAdQBsAGEAcgAgAHQAaABlACAAZABlAHMAaQBnAG4AcwAgAG8AZgAgAGcAbAB5AHAAaABzACAAbwByACAAYwBoAGEAcgBhAGMAdABlAHIAcwAgAGkAbgAgAHQAaABlACAARgBvAG4AdABzACAAbQBhAHkAIABiAGUAIABtAG8AZABpAGYAaQBlAGQAIABhAG4AZAAgAGEAZABkAGkAdABpAG8AbgBhAGwAIABnAGwAeQBwAGgAcwAgAG8AcgAgACAAbwByACAAYwBoAGEAcgBhAGMAdABlAHIAcwAgAG0AYQB5ACAAYgBlACAAYQBkAGQAZQBkACAAdABvACAAdABoAGUAIABGAG8AbgB0AHMALAAgAG8AbgBsAHkAIABpAGYAIAB0AGgAZQAgAGYAbwBuAHQAcwAgAGEAcgBlACAAcgBlAG4AYQBtAGUAZAAgAHQAbwAgAG4AYQBtAGUAcwAgAG4AbwB0ACAAYwBvAG4AdABhAGkAbgBpAG4AZwAgAGUAaQB0AGgAZQByACAAdABoAGUAIAB3AG8AcgBkAHMAIAAiAEIAaQB0AHMAdAByAGUAYQBtACIAIABvAHIAIAB0AGgAZQAgAHcAbwByAGQAIAAiAFYAZQByAGEAIgAuAAoACgBUAGgAaQBzACAATABpAGMAZQBuAHMAZQAgAGIAZQBjAG8AbQBlAHMAIABuAHUAbABsACAAYQBuAGQAIAB2AG8AaQBkACAAdABvACAAdABoAGUAIABlAHgAdABlAG4AdAAgAGEAcABwAGwAaQBjAGEAYgBsAGUAIAB0AG8AIABGAG8AbgB0AHMAIABvAHIAIABGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACAAdABoAGEAdAAgAGgAYQBzACAAYgBlAGUAbgAgAG0AbwBkAGkAZgBpAGUAZAAgAGEAbgBkACAAaQBzACAAZABpAHMAdAByAGkAYgB1AHQAZQBkACAAdQBuAGQAZQByACAAdABoAGUAIAAiAEIAaQB0AHMAdAByAGUAYQBtACAAVgBlAHIAYQAiACAAbgBhAG0AZQBzAC4ACgAKAFQAaABlACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAG0AYQB5ACAAYgBlACAAcwBvAGwAZAAgAGEAcwAgAHAAYQByAHQAIABvAGYAIABhACAAbABhAHIAZwBlAHIAIABzAG8AZgB0AHcAYQByAGUAIABwAGEAYwBrAGEAZwBlACAAYgB1AHQAIABuAG8AIABjAG8AcAB5ACAAbwBmACAAbwBuAGUAIABvAHIAIABtAG8AcgBlACAAbwBmACAAdABoAGUAIABGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACAAdAB5AHAAZQBmAGEAYwBlAHMAIABtAGEAeQAgAGIAZQAgAHMAbwBsAGQAIABiAHkAIABpAHQAcwBlAGwAZgAuAAoACgBUAEgARQAgAEYATwBOAFQAIABTAE8ARgBUAFcAQQBSAEUAIABJAFMAIABQAFIATwBWAEkARABFAEQAIAAiAEEAUwAgAEkAUwAiACwAIABXAEkAVABIAE8AVQBUACAAVwBBAFIAUgBBAE4AVABZACAATwBGACAAQQBOAFkAIABLAEkATgBEACwAIABFAFgAUABSAEUAUwBTACAATwBSACAASQBNAFAATABJAEUARAAsACAASQBOAEMATABVAEQASQBOAEcAIABCAFUAVAAgAE4ATwBUACAATABJAE0ASQBUAEUARAAgAFQATwAgAEEATgBZACAAVwBBAFIAUgBBAE4AVABJAEUAUwAgAE8ARgAgAE0ARQBSAEMASABBAE4AVABBAEIASQBMAEkAVABZACwAIABGAEkAVABOAEUAUwBTACAARgBPAFIAIABBACAAUABBAFIAVABJAEMAVQBMAEEAUgAgAFAAVQBSAFAATwBTAEUAIABBAE4ARAAgAE4ATwBOAEkATgBGAFIASQBOAEcARQBNAEUATgBUACAATwBGACAAQwBPAFAAWQBSAEkARwBIAFQALAAgAFAAQQBUAEUATgBUACwAIABUAFIAQQBEAEUATQBBAFIASwAsACAATwBSACAATwBUAEgARQBSACAAUgBJAEcASABUAC4AIABJAE4AIABOAE8AIABFAFYARQBOAFQAIABTAEgAQQBMAEwAIABCAEkAVABTAFQAUgBFAEEATQAgAE8AUgAgAFQASABFACAARwBOAE8ATQBFACAARgBPAFUATgBEAEEAVABJAE8ATgAgAEIARQAgAEwASQBBAEIATABFACAARgBPAFIAIABBAE4AWQAgAEMATABBAEkATQAsACAARABBAE0AQQBHAEUAUwAgAE8AUgAgAE8AVABIAEUAUgAgAEwASQBBAEIASQBMAEkAVABZACwAIABJAE4AQwBMAFUARABJAE4ARwAgAEEATgBZACAARwBFAE4ARQBSAEEATAAsACAAUwBQAEUAQwBJAEEATAAsACAASQBOAEQASQBSAEUAQwBUACwAIABJAE4AQwBJAEQARQBOAFQAQQBMACwAIABPAFIAIABDAE8ATgBTAEUAUQBVAEUATgBUAEkAQQBMACAARABBAE0AQQBHAEUAUwAsACAAVwBIAEUAVABIAEUAUgAgAEkATgAgAEEATgAgAEEAQwBUAEkATwBOACAATwBGACAAQwBPAE4AVABSAEEAQwBUACwAIABUAE8AUgBUACAATwBSACAATwBUAEgARQBSAFcASQBTAEUALAAgAEEAUgBJAFMASQBOAEcAIABGAFIATwBNACwAIABPAFUAVAAgAE8ARgAgAFQASABFACAAVQBTAEUAIABPAFIAIABJAE4AQQBCAEkATABJAFQAWQAgAFQATwAgAFUAUwBFACAAVABIAEUAIABGAE8ATgBUACAAUwBPAEYAVABXAEEAUgBFACAATwBSACAARgBSAE8ATQAgAE8AVABIAEUAUgAgAEQARQBBAEwASQBOAEcAUwAgAEkATgAgAFQASABFACAARgBPAE4AVAAgAFMATwBGAFQAVwBBAFIARQAuAAoACgBFAHgAYwBlAHAAdAAgAGEAcwAgAGMAbwBuAHQAYQBpAG4AZQBkACAAaQBuACAAdABoAGkAcwAgAG4AbwB0AGkAYwBlACwAIAB0AGgAZQAgAG4AYQBtAGUAcwAgAG8AZgAgAEcAbgBvAG0AZQAsACAAdABoAGUAIABHAG4AbwBtAGUAIABGAG8AdQBuAGQAYQB0AGkAbwBuACwAIABhAG4AZAAgAEIAaQB0AHMAdAByAGUAYQBtACAASQBuAGMALgAsACAAcwBoAGEAbABsACAAbgBvAHQAIABiAGUAIAB1AHMAZQBkACAAaQBuACAAYQBkAHYAZQByAHQAaQBzAGkAbgBnACAAbwByACAAbwB0AGgAZQByAHcAaQBzAGUAIAB0AG8AIABwAHIAbwBtAG8AdABlACAAdABoAGUAIABzAGEAbABlACwAIAB1AHMAZQAgAG8AcgAgAG8AdABoAGUAcgAgAGQAZQBhAGwAaQBuAGcAcwAgAGkAbgAgAHQAaABpAHMAIABGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACAAdwBpAHQAaABvAHUAdAAgAHAAcgBpAG8AcgAgAHcAcgBpAHQAdABlAG4AIABhAHUAdABoAG8AcgBpAHoAYQB0AGkAbwBuACAAZgByAG8AbQAgAHQAaABlACAARwBuAG8AbQBlACAARgBvAHUAbgBkAGEAdABpAG8AbgAgAG8AcgAgAEIAaQB0AHMAdAByAGUAYQBtACAASQBuAGMALgAsACAAcgBlAHMAcABlAGMAdABpAHYAZQBsAHkALgAgAEYAbwByACAAZgB1AHIAdABoAGUAcgAgAGkAbgBmAG8AcgBtAGEAdABpAG8AbgAsACAAYwBvAG4AdABhAGMAdAA6ACAAZgBvAG4AdABzACAAYQB0ACAAZwBuAG8AbQBlACAAZABvAHQAIABvAHIAZwAuACAACgBoAHQAdABwADoALwAvAGQAZQBqAGEAdgB1AC4AcwBvAHUAcgBjAGUAZgBvAHIAZwBlAC4AbgBlAHQALwB3AGkAawBpAC8AaQBuAGQAZQB4AC4AcABoAHAALwBMAGkAYwBlAG4AcwBlAAAAAwAAAAAAAP/YAFoAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAIACAAC//8AAwABAAAADAAAAAAAAAACAAEAAQBgAAEAAAABAAAACgAcAB4AAURGTFQACAAEAAAAAP//AAAAAAAAAAEAAAAKAFAAXgAGREZMVAAmYXJhYgBCY3lybAAwZ3JlawBCbGFvIABCbGF0bgBCAAQAAAAA//8AAAAAAAFTUkIgAAoAAP//AAEAAAAAAAAAAWxvY2wACAAAAAEAAAABAAQAAQAAAAEACAABAAYAGAABAAEASAAA")`,{weight:String(A.grid.fontWeight)});document.fonts.add(await c4.load());var l4=0xffffffff,u4=class{canvas;border;context;atlas=document.createElement(`canvas`);second=document.createElement(`canvas`);accentColor=``;cellW=1;cellH=1;grid={cols:0,rows:0};drawn=new Uint32Array;originCol=0;originRow=0;offsetX=0;offsetY=0;constructor(e,t=0){this.canvas=e,this.border=t;let n=e.getContext(`2d`,{alpha:!1});if(!n)throw Error(`2D canvas is not available`);this.context=n}setAccent(e){e!==this.accentColor&&(this.accentColor=e,this.buildAtlas())}fits(){let{width:e,height:t}=d4();return this.canvas.width===e+2*this.border*this.cellW&&this.canvas.height===t+2*this.border*this.cellH}resize(e,t=d4()){let{width:n,height:r,ratio:i}=t,{cellAspect:a}=A.grid,o=Math.sqrt(n*r/(e.cols*e.rows*a));return this.cellH=Math.max(3,Math.round(o)),this.cellW=Math.max(3,Math.round(this.cellH*a)),this.canvas.width=n+2*this.border*this.cellW,this.canvas.height=r+2*this.border*this.cellH,this.context.imageSmoothingEnabled=!1,this.canvas.style.width=`${this.canvas.width/i}px`,this.canvas.style.height=`${this.canvas.height/i}px`,this.grid={cols:Math.ceil(this.canvas.width/this.cellW),rows:Math.ceil(this.canvas.height/this.cellH)},this.drawn=new Uint32Array(this.grid.cols*this.grid.rows),this.buildAtlas(),this.grid}cellCentre(e,t){let n=window.devicePixelRatio||1;return{x:((e+.5)*this.cellW+this.offsetX)/n,y:((t+.5)*this.cellH+this.offsetY)/n}}cellAt(e,t){let n=window.devicePixelRatio||1;return{col:(e*n-this.offsetX)/this.cellW,row:(t*n-this.offsetY)/this.cellH}}draw({cols:e,rows:t,glyphs:n,tones:r,overprint:i,overTones:a},o,s,c=0,l=0){if(this.border){let e=window.devicePixelRatio||1;this.offsetX=Math.round((c-this.border)*this.cellW),this.offsetY=Math.round((l-this.border)*this.cellH),this.canvas.style.transform=`translate(${this.offsetX/e}px, ${this.offsetY/e}px)`}this.scroll(o-this.originCol,s-this.originRow),this.originCol=o,this.originRow=s;let{context:u,atlas:d,cellW:f,cellH:p,drawn:m}=this;for(let o=0,s=0;o<t;o++)for(let t=0;t<e;t++,s++){let e=n[s],c=r[s],l=i[s],h=a[s]||c,g=e===0?0:h<<15|c<<10|l<<5|e;if(g===m[s])continue;m[s]=g;let _=t*f,v=o*p;u.drawImage(d,e*f,c*p,f,p,_,v,f,p),e&&l&&u.drawImage(this.second,l*f,h*p,f,p,_,v,f,p)}}scroll(e,t){let{cols:n,rows:r}=this.grid;if(e===0&&t===0||Math.abs(e)>=n||Math.abs(t)>=r)return;this.context.drawImage(this.canvas,-e*this.cellW,-t*this.cellH);let i=this.drawn.slice();for(let a=0,o=0;a<r;a++){let s=a+t;for(let t=0;t<n;t++,o++){let a=t+e,c=a>=0&&a<n-1&&s>=0&&s<r-1;this.drawn[o]=c?i[s*n+a]:l4}}}buildAtlas(){let{atlas:e,cellW:t,cellH:n}=this,{fontFamily:r,fontWeight:i,fontScale:a}=A.grid,o=this.accentColor===D.red?k.red:k.orange,s=o===k.red?[`#8d100d`,`#090404`,`#170708`,`#2a0d0f`,`#451211`,`#781412`]:[O[8],`#0b0606`,O[1],O[2],O[3],O[5]],c=[...A.palette.greys,this.accentColor,...o];e.width=i4.length*t,e.height=c.length*n;let l=e.getContext(`2d`);this.second.width=e.width,this.second.height=e.height;let u=this.second.getContext(`2d`);u.imageSmoothingQuality=`high`;let d=document.createElement(`canvas`);d.width=t*8,d.height=n*8;let f=d.getContext(`2d`);f.font=`${i} ${d.height*a}px ${r}`,l.imageSmoothingQuality=`high`,[...i4].forEach((e,r)=>{if(e===` `)return;let i=f.measureText(e),a=i.actualBoundingBoxRight+i.actualBoundingBoxLeft,o=i.actualBoundingBoxAscent+i.actualBoundingBoxDescent,s=Math.min(1,d.height/o,d.width/a),p=(d.width/s-a)/2+i.actualBoundingBoxLeft,m=(d.height/s-o)/2+i.actualBoundingBoxAscent;c.forEach((i,a)=>{f.clearRect(0,0,d.width,d.height),f.fillStyle=i,f.save(),f.scale(s,s),f.fillText(e,p,m),f.restore(),l.drawImage(d,r*t,a*n,t,n),u.drawImage(d,r*t+t*.13,a*n,t*.87,n*.88)})}),l.globalCompositeOperation=`destination-over`,s.forEach((e,r)=>{l.fillStyle=e;for(let e of`@#%=`)(r||e!==`=`&&e!==`%`)&&l.fillRect(i4.indexOf(e)*t,(a4+r)*n,t,n)}),l.fillStyle=A.palette.background,l.fillRect(0,0,e.width,e.height),this.drawn.fill(l4)}};function d4(){let e=window.devicePixelRatio||1;return{width:Math.max(1,Math.round(window.innerWidth*e)),height:Math.max(1,Math.round(window.innerHeight*e)),ratio:e}}var f4=10,p4=21,m4=class{canvas=document.createElement(`canvas`);output=new u4(this.canvas);frame=new s4(p4,p4);angle;accent;constructor(){this.output.resize(this.frame,{width:63,height:63,ratio:1}),this.canvas.className=`compass`,this.canvas.hidden=!0,this.canvas.setAttribute(`role`,`img`),document.body.append(this.canvas)}show(e,t){if(this.canvas.hidden=e===void 0,e===void 0||this.angle===e&&this.accent===t)return;this.angle=e,this.accent=t,this.output.setAccent(D[t]);let n=Math.cos(e),r=Math.sin(e);this.canvas.setAttribute(`aria-label`,`Compass points ${r>0?`down`:`up`} and ${n>0?`right`:`left`}`);for(let e=-10;e<=f4;e++)for(let t=-10;t<=f4;t++){let i=(e+f4)*p4+t+f4,a=Math.hypot(t,e),o=t*n+e*r,s=Math.abs(e*n-t*r),c=` `,l=5;a<1.2?(c=`o`,l=8):a<8&&s<2.15-Math.abs(o)*.22?(c=o>0?`@`:`%`,o>0&&(l=a4)):Math.abs(a-9.5)<.51&&(c=t*e===0?`#`:(t+e)%2==0?`+`:`:`),this.frame.glyphs[i]=i4.indexOf(c),this.frame.tones[i]=l}this.output.draw(this.frame,0,0)}},h4=47,g4=33,_4=e=>i4.indexOf(e),v4={exit:[`  #  `,` # # `,`# o #`,` # # `,`  #  `],person:[` # `,`###`,` # `],object:[`* *`,` * `,`* *`],player:[`  @  `,`  @  `,`@@@@@`,`  @  `,`  @  `]};function y4(e){return e.hasItem(`map`)?e.hasItem(`compass`)?`live`:`paper`:`none`}var b4=class{world;turn;paper=new s4(h4,g4);frame=new s4(h4,g4);centre;scale;constructor(e,t=e.turn){this.world=e,this.turn=t;let{zone:n,collision:r}=e,i=[...n.grounds,...n.decks??[]],a=[...n.grounds].reverse(),o=[...n.exits??[],...e.interactables.filter(e=>e.to),n.spawn],s=e=>{let n=n=>{let{x:r,z:i}=P(n,-t);return r+e*i},r=i.flatMap(e=>{let t=(`shape`in e&&e.shape===`ellipse`?Math.hypot(e.w,e.d):e.w+e.d)/2;return[n(e)-t,n(e)+t]}).concat(o.map(n)),a=Math.min(...r),s=Math.max(...r);return{centre:(a+s)/2,size:Math.max(1,s-a)}},c=s(-1),l=s(1);this.centre=P({x:(l.centre+c.centre)/2,z:(l.centre-c.centre)/2},t),this.scale=Math.min(41/c.size,27/(l.size*et));for(let e=0;e<g4;e++)for(let i=0;i<h4;i++){let o=(i-23)/(2*this.scale),s=(e-16)/(2*this.scale*et),c=P({x:s+o,z:s-o},t),l=this.centre.x+c.x,u=this.centre.z+c.z,d=r.deckAt(l,u),f=!d&&n.water?.some(e=>tt(e,l,u)),p=!d&&!f&&a.find(e=>tt(e,l,u)),m=e*h4+i;if(f)(i+e*3)%4==0&&(this.paper.glyphs[m]=_4(`-`));else if(d||p){let e=p&&Math.min(p.w,p.d)<3,t=!d?.needs&&r.isBlocked(l,u,0,r.heightAt(l,u));this.paper.glyphs[m]=_4(t?` `:d?d.needs?`:`:`=`:e?`%`:`+`),this.paper.tones[m]=d||e?5:2}}let u=this.paper.glyphs,d=e=>!u[e]||u[e]===_4(`-`);for(let e=0;e<u.length;e++)d(e)||(d(e-1)||d(e+1)||d(e-h4)||d(e+h4))&&(u[e]=_4(`%`),this.paper.tones[e]=6)}project(e){let{x:t,z:n}=P({x:e.x-this.centre.x,z:e.z-this.centre.z},-this.turn);return{col:Math.round(23+(t-n)*this.scale),row:Math.round(16+(t+n)*this.scale*et)}}draw(e){let{world:t,frame:n}=this;n.glyphs.set(this.paper.glyphs),n.tones.set(this.paper.tones);let r=y4(t)===`live`;n.overprint.fill(0);let i=(e,t,r=8)=>{let{col:i,row:a}=this.project(e),o=v4[t],s=o.length>>1;for(let e=-s;e<=s;e++)for(let t=-s;t<=s;t++){if(i+t<0||a+e<0||i+t>=h4||a+e>=g4)continue;let c=o[e+s][t+s],l=(a+e)*h4+i+t;c===` `&&(Math.abs(t)+Math.abs(e)>s||n.overprint[l])||(n.glyphs[l]=_4(c),n.overprint[l]=c===` `||c===`o`?0:_4(`#`),n.tones[l]=r)}},a=t=>i(t,`exit`,r&&e?.x===t.x&&e.z===t.z?a4:8);for(let e of t.zone.exits??[])a(e);for(let e of t.interactables)t.available(e)&&(e.to?a(e):r&&e.handler===`talk`?i(e,`person`):r&&(e.pickup||e.light||e.handler===`turn-ring`||e.hook!==void 0&&t.lantern?.hook===e.hook)&&i(e,`object`,a4));return r&&i(t.player,`player`,a4),n}};function x4(e,{cols:t,rows:n},r){let i=new u4(e);return i.resize({cols:t,rows:n},{width:t*r,height:n*r,ratio:1}),e.style.removeProperty(`width`),e.style.removeProperty(`height`),i}var S4=class{toggle=document.createElement(`button`);canvas=document.createElement(`canvas`);output;unfolded;chart;next=0;page=document.createElement(`canvas`);constructor(e){this.toggle.className=`chart-toggle`,this.toggle.hidden=!0,this.toggle.title=`Expand field map (G)`,this.toggle.setAttribute(`aria-label`,`Expand field map`),this.toggle.onclick=()=>{this.toggle.blur(),e()},this.canvas.className=`minimap`,this.page.className=`map-sheet`,this.canvas.setAttribute(`role`,`img`),this.page.setAttribute(`role`,`img`),this.toggle.append(this.canvas),document.body.append(this.toggle)}expand(e,t){let n=new b4(e).draw(t);return this.unfolded??=x4(this.page,n,10),this.unfolded.setAccent(D[e.zone.accent]),this.unfolded.draw(n,0,0),this.page.setAttribute(`aria-label`,C4(e)),this.page}show(e,t,n){let r=y4(e);if(t||r===`none`){this.toggle.hidden=!0;return}if(!this.chart||this.chart.world!==e||this.chart.turn!==e.turn)this.chart=new b4(e);else if(!this.toggle.hidden&&this.canvas.dataset.mode===r&&e.time<this.next)return;this.next=e.time+.08,this.toggle.hidden=!1,this.canvas.dataset.mode!==r&&(this.canvas.dataset.mode=r,this.canvas.setAttribute(`aria-label`,C4(e)));let i=this.chart.draw(n);this.output??=x4(this.canvas,i,3),this.output.setAccent(D[e.zone.accent]),this.output.draw(i,0,0)}};function C4(e){return y4(e)===`live`?`Live map. The bright cross is you. Diamonds mark exits, dots mark people and stars mark objects.`:`Field map of this area. Diamonds mark exits. Find the compass to see your position.`}var w4=.5,T4=7919;function E4(t,n,r){if(r<=0)return;let{cols:i,rows:o,glyphs:s}=t,c=Math.hypot(i,o)/2;for(let t=0,l=0;t<o;t++)for(let u=0;u<i;u++,l++){let d=Math.hypot(u-i/2,t-o/2)/c,f=a(u+n.originCol+T4,t+n.originRow);(r>=1||e(d,f,w4)>1-r)&&(s[l]=0)}}var e3=class{visual;x;z;radius;y=0;facing=0;walked=0;moving=!1;gaze;previous={x:0,y:0,z:0,walked:0};constructor(e,t,n,r){this.visual=e,this.x=t,this.z=n,this.radius=r}savePrevious(){this.previous.x=this.x,this.previous.y=this.y,this.previous.z=this.z,this.previous.walked=this.walked}turnTowards(e,t){(e!==0||t!==0)&&(this.facing=Math.atan2(e,t))}walk(e,t,n,r,i){this.turnTowards(t,n);let{x:a,z:o}=this;e.collision.move(this,t*r*i,n*r*i,this.radius);let s=Math.hypot(this.x-a,this.z-o);return this.walked+=s,this.moving=s>1e-5,s}settle(e,t){let r=e.collision.floorAt(this.x,this.z,this.y)?.y??this.y;this.y+=(r-this.y)*n(14,t)}},t3=1.4,n3=1.6,r3=1.3,i3=.06,a3=3,o3=({waypoints:e=[]})=>e.map(e=>Array.isArray(e)?{x:e[0],z:e[1]}:e),s3=class extends e3{def;state=`idle`;tended;timer;waypoint=0;stops;constructor(e){super(e.visual,e.x,e.z,e.radius??A.actor.radius),this.def=e,this.facing=e.facing??0,this.stops=o3(e),this.timer=e.idle??0}update(e,t){this.moving=!1,this.tended=void 0,this.updateReaction(e),this.state===`idle`?this.idle(e,t):this.state===`move`?this.travel(e,t):this.react(e,t),this.stops.length&&this.stepAside(e,t),this.settle(e,t)}updateReaction(e){let{react:t}=this.def;if(!t)return;let{player:n}=e,i=at(this,n)?1/0:r(this,n);if(t.behaviour===`glance`){let e=i<t.distance*(this.gaze===void 0?1:t3);this.gaze=e?Math.atan2(n.x-this.x,n.z-this.z):void 0;return}let a=t.distance*(t.behaviour===`retreat`&&e.hasLight?A.actor.shyness:1);this.state!==`react`&&i<a?this.state=`react`:this.state===`react`&&i>a*t3&&this.rest()}rest(e=this.def.idle??0){this.state=`idle`,this.timer=e}idle(e,t){this.timer-=t,this.stops.length&&(this.timer<=0||this.isNeeded(e))&&(this.state=`move`)}isNeeded(e){return this.stops.some(({light:t})=>t!==void 0&&!e.isLit(t))}travel(e,t){let n=this.stops[this.waypoint];if(!n)return this.rest();let i=this.def.speed*(this.isNeeded(e)?n3:1),a=r(this,n),o=i*t,s=a<=o,{x:c,z:l}=this.around(e.player,{x:(n.x-this.x)/a,z:(n.z-this.z)/a}),u=a>0?this.walk(e,c,l,i,t):0;s&&this.arrive(e,n),(s||u<o*.1)&&(this.waypoint=(this.waypoint+1)%this.stops.length,this.rest(n.idle))}arrive(e,{facing:t,light:n}){t!==void 0&&(this.facing=t),n===void 0||e.isLit(n)||(e.setLight(n,!0),this.tended=n)}around(e,t){let n={x:e.x-this.x,z:e.z-this.z},r=Math.hypot(n.x,n.z),i=t.x*n.x+t.z*n.z;if(r>=r3||i<=0||at(this,e))return t;let a=(t.x*n.z-t.z*n.x>0?1:-1)*1.5*(1-r/r3),o=t.x+t.z*a,s=t.z-t.x*a,c=Math.hypot(o,s);return{x:o/c,z:s/c}}stepAside(e,t){let{player:n}=e,r=this.x-n.x,i=this.z-n.z,a=Math.hypot(r,i),o=this.radius+n.radius+i3-a;if(o<=0||a===0||at(this,n))return;let s=Math.min(o,a3*t)/a;e.collision.move(this,r*s,i*s,this.radius)}react(e,t){let n=e.player.x-this.x,r=e.player.z-this.z,i=Math.hypot(n,r)||1;this.def.react?.behaviour===`retreat`?this.walk(e,-n/i,-r/i,this.def.speed*n3,t):this.turnTowards(n,r)}};function c3(e){let t=[];e.id||t.push(`missing "id"`),e.accent in D||t.push(`unknown accent "${e.accent}"`);for(let n of[`ambient`,`spawn`,`grounds`])e[n]||t.push(`missing "${n}"`);let{lights:n=[],interactables:r=[],actors:i=[],rings:a,vista:o}=e;n.length>=12&&t.push(`${n.length} lights (max 11)`),n.some(({id:e})=>e===`lantern`)&&t.push(`"${nn}" is the light the player carries, see "hooks"`),a||o!==`rings`&&o!==`lake`||t.push(`vista "${o}" needs "rings"`),a&&[a.start,a.goal].some(e=>e.length!==3||e.some(e=>![0,1,2,3].includes(e)))&&t.push(`"rings" needs three marks each, from 0 to 3 quarter turns`);for(let[e,a]of Object.entries({light:n,interactable:r,actor:i})){let n=a.map(e=>e.id),r=n.find((e,t)=>n.indexOf(e)!==t);r!==void 0&&t.push(`duplicate ${e} id "${r}"`)}return t}function l3(e){let t=[],n=new lt(e),r=[[`spawn`,e.spawn],...Object.entries(e.entries??{})];for(let[i,{x:a,z:o,y:s=n.heightAt(a,o)}]of r)n.isBlocked(a,o,A.player.radius,s)&&t.push(`"${i}" is blocked`),e.exits?.some(e=>tt(e,a,o))&&t.push(`"${i}" is inside an exit`);let i=new lt({...e,actors:[]});for(let{id:n,x:r,z:a,y:o=i.heightAt(r,a),radius:s=A.actor.radius}of e.actors??[])i.isBlocked(r,a,s,o)&&t.push(`actor "${n}" starts in a blocked spot`);return t}function u3(e,t){let{actors:n=[],exits:r=[],interactables:i=[],lights:a=[],sounds:o=[]}=e,s=[],c=(e,n,r)=>{if(n===void 0)return;let i=t.get(n);i?r!==void 0&&!i.entries?.[r]&&s.push(`${e} leads to unknown entry "${r}" in "${n}"`):s.push(`${e} leads to unknown zone "${n}"`)},l=(t,n)=>{n===void 0||a.some(({id:e})=>e===n)||n===`lantern`&&e.hooks||s.push(`${t} refers to unknown light "${n}"`)};for(let{to:e,entry:t}of r)c(`exit`,e,t);for(let{id:e,to:t,entry:n,light:r,pickup:a,when:o}of i)!a||rn.includes(a.item)&&Number.isFinite(a.y)||s.push(`"${e}" has an invalid pickup`),c(`"${e}"`,t,n),l(`"${e}"`,r),l(`"${e}"`,o?.light);for(let{sound:e,light:t}of o)l(`sound "${e}"`,t);for(let e of n)for(let t of[e.carries?.light,...o3(e).map(e=>e.light)])l(`actor "${e.id}"`,t);return s}var d3=new Set([`x`,`y`,`z`,`w`,`h`,`d`,`radius`,`albedo`,`intensity`,`speed`,`volume`,`ambienceVolume`,`depth`,`rises`,`seconds`,`turn`,`facing`,`idle`,`delay`]);function f3(e,t){return typeof e!=`object`||!e?[]:Object.entries(e).flatMap(([e,n])=>e===`data`||n===void 0?[]:d3.has(e)&&typeof n!=`object`&&!Number.isFinite(n)?[`${t}.${e} is not a number`]:f3(n,`${t}.${e}`))}var p3=.02,J={Void:0,Ground:1,Water:2,Prop:3,Figure:4,Grass:5,Needles:6};function m3(e,t,n){let r=()=>Array.from({length:12},()=>new bo);return{uTime:{value:0},uParity:{value:0},uAmbient:{value:new H},uLightCount:{value:0},uLantern:{value:-1},uLightPos:{value:r()},uLightCone:{value:r()},uLightInfo:{value:r()},uBlockers:{value:n.texture},uBodies:{value:n.bodies},uLightBlocks:{value:Array.from({length:12},(e,t)=>n.lists[t]??new V)},uViewRight:{value:e},uViewForward:{value:t},uCell:{value:new V},uFeet:{value:new bo(0,0,0,0)},uWave:{value:new bo(0,0,0,0)},uDepth:{value:0}}}var h3=`
  #ifdef REFLECTION
    uniform vec3 uViewForward;
  #endif
  #ifdef JOINTS
    uniform mat4 uJoints[JOINTS];
    in float joint;
  #endif
  #ifdef BATCH
    in vec4 look;
    flat out vec4 vLook;
  #endif
  out vec3 vWorld;
  out vec2 vUv;
  void main() {
    #ifdef BATCH
      vLook = look;
    #endif
    #ifdef JOINTS
      vec4 world = uJoints[int(joint)] * vec4(position, 1.0);
    #else
      vec4 world = modelMatrix * vec4(position, 1.0);
    #endif
    vWorld = world.xyz;
    #ifdef REFLECTION
      // Light and waves are sampled where the view ray meets the water.
      vWorld += uViewForward * ((WATER_Y - world.y) / uViewForward.y);
    #endif
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,g3=`
  layout(location = 0) out vec4 outLuminance; // r luminance, g grain, b surface kind
  layout(location = 1) out vec4 outAccent;    // r accent mask

  #ifdef BATCH
    // Each piece of a batch brings its own look, see batch.ts.
    flat in vec4 vLook;
    #define uAlbedo vLook.x
    #define uGrain vLook.y
    #define uEmit vLook.z
    #define uAccent vLook.w
  #else
    uniform float uAlbedo;
    uniform float uEmit;
    uniform float uAccent;
    uniform float uGrain;
  #endif
  uniform float uKind;

  uniform float uTime;
  uniform float uParity;
  uniform vec3 uAmbient;
  uniform int uLightCount;
  uniform int uLantern;
  uniform vec4 uLightPos[MAX_LIGHTS];
  uniform vec4 uLightCone[MAX_LIGHTS];
  uniform vec4 uLightInfo[MAX_LIGHTS];
  uniform sampler2D uBlockers;
  uniform int uBodies;
  uniform vec2 uLightBlocks[MAX_LIGHTS];
  uniform vec3 uViewRight;
  uniform vec3 uViewForward;
  uniform vec4 uWave;
  uniform float uDepth;
  uniform vec2 uCell;
  uniform vec4 uFeet;

  in vec3 vWorld;
  in vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // Neighbouring bands turn over at different times. A whole reflection
  // changing at once reads like a blinking light.
  float waveTick(float row) {
    return floor(uTime * 1.5 + hash(vec2(row, 41.0)));
  }

  /** Is there a body between this point and the light, or a box from the light's own list? */
  bool isShaded(vec3 point, vec3 toLight, ivec2 list) {
    // Stop short of the light, or the post that carries a lamp would smother it.
    float end = 1.0 - 0.5 / length(toLight);
    for (int n = 0; n < uBodies + list.y; n++) {
      int i = n < uBodies ? n : list.x + n - uBodies;
      vec3 centre = texelFetch(uBlockers, ivec2(0, i), 0).xyz - point;
      vec3 size = texelFetch(uBlockers, ivec2(1, i), 0).xyz;
      // Where the line to the light crosses each pair of sides: 0 here, 1 there
      vec3 a = (centre - size) / toLight;
      vec3 b = (centre + size) / toLight;
      vec3 enter = min(a, b);
      vec3 leave = max(a, b);
      float first = max(max(enter.x, enter.y), max(enter.z, 0.0));
      float last = min(min(leave.x, leave.y), min(leave.z, end));
      if (first < last) return true;
    }
    return false;
  }

  void main() {
    #ifdef BEHIND_ONLY
      // Anchor the cutaway to absolute cells as the camera scrolls.
      if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y) + uParity, 2.0) < 0.5) discard;
    #endif

    vec3 normal = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    #ifdef OPENS
      // A window in walls and roofs that stand between the viewer and the
      // player. Their footings stay, and a few loose cells of the rest.
      // Clicks go through it too, see isOpened in sight.ts.
      vec3 gap = vWorld - uFeet.xyz;
      float side = dot(gap, uViewRight);
      float rise = dot(gap, cross(uViewRight, uViewForward)) - 0.8;
      if (gap.y > 0.35 && dot(gap, uViewForward) < -0.6 && length(vec2(side, rise * 0.9)) < OPENING * uFeet.w) {
        vec2 cell = mod(vec2(uCell.x, uCell.y) + vec2(1.0, -1.0) * floor(gl_FragCoord.xy), 12.0);
        if (mod(cell.x + 2.0 * cell.y, 6.0) > 0.5 || mod(cell.y, 2.0) > 0.5) discard;
        outLuminance = vec4(0.05, 0.0, uKind / 255.0, 0.0);
        outAccent = vec4(0.0, 0.5, 0.5, 0.0);
        return;
      }
    #endif
    float light = 0.0;
    float bounce = 0.0;
    float accent = uEmit > 0.0 ? uAccent : 0.0;
    float glint = 0.0;
    float revealed = 0.0;

    for (int i = 0; i < uLightCount; i++) {
      vec4 info = uLightInfo[i];
      if (info.x <= 0.0) continue;
      vec3 toLight = uLightPos[i].xyz - vWorld;
      float dist = length(toLight);
      bool inCone = dot(-toLight, uLightCone[i].xyz) >= uLightCone[i].w * dist;
      if (inCone && dist < uLightPos[i].w && dot(normal, toLight) > 0.0) {
        // Hard silhouettes help on floors and solid tops. Keep vertical
        // faces intact and let the water carry its own broken pattern.
        bool receivesShadow = normal.y > 0.9 && uKind != FIGURE && uKind != WATER;
        if (!receivesShadow || !isShaded(vWorld + normal * 0.03, toLight, ivec2(uLightBlocks[i]))) {
          // Raking light should catch the top of a rail or table without
          // turning the upright faces underneath into white stripes.
          bool grazing = normal.y < 0.4 && dot(normal, toLight) < 0.55 * dist;
          float strength = grazing && uKind != FIGURE ? 0.47 : 1.0;
          float contribution = strength * info.x * (1.0 - dist / uLightPos[i].w);
          // Cloth turns away from the light in three steps. Only the lit
          // side of a sleeve or cheek should pick up the lantern's ink.
          if (uKind == FIGURE) {
            float incidence = dot(normal, toLight) / dist;
            contribution *= incidence < 0.29 ? 0.18 : incidence < 0.65 ? 0.57 : 1.0;
          }
          light += contribution;
          bounce += contribution * info.y;
          if (i == uLantern) revealed = 1.0 - dist / uLightPos[i].w;
          if (dist < info.z) accent = max(accent, info.y);
        }
      }

      if (uKind == WATER) {
        // Where does the mirrored view ray pass this light's body?
        vec3 ray = reflect(uViewForward, vec3(0.0, 1.0, 0.0));
        float along = dot(toLight, ray);
        vec3 miss = toLight - ray * along;
        float across = dot(miss, uViewRight);
        float down = length(miss - uViewRight * across);
        // No band reaches further than this to the side.
        if (info.w <= 0.0 || along <= 0.0 || down >= min(1.45, info.w * 5.0) || abs(across) > 0.9) continue;
        // Disturb the mirrored light in short bands. The wave changes
        // width and position in discrete steps, leaving black between crests.
        float row = floor(down * 8.0) + (miss.y < 0.0 ? 50.0 : 0.0);
        float tick = waveTick(row) + float(i);
        float wave = hash(vec2(row, tick));
        float offset = (hash(vec2(row, tick + 7.0)) - 0.5) * 0.46;
        float width = 0.16 + 0.61 * wave;
        if (abs(across + offset) < width && wave > 0.36) {
          bool core = down < info.w * 1.4 && abs(across + offset) < width * 0.52 && wave > 0.57;
          glint = max(glint, core ? 0.79 : wave > 0.69 ? 0.54 : 0.17);
          accent = max(accent, info.y);
        }
      }
    }

    light = floor(light * LIGHT_BANDS + 0.5) / LIGHT_BANDS;
    float ambient = dot(normal * normal, uAmbient);
    if (uDepth > 0.0) ambient *= floor(clamp(1.0 + vWorld.y / uDepth, 0.0, 1.0) * 5.0 + 0.5) / 5.0;
    #ifdef NEEDS_LIGHT
      // A tread disappears below the same first light band as its walkable floor.
      if (light == 0.0) discard;
      ambient = 0.0;
    #endif
    float emit = uEmit;
    #ifdef LANTERN
      // A short white wick inside amber or red glass. Its height follows
      // the same stepped flicker as the light, including the steady cue.
      float across = abs(vUv.x - 0.5);
      float height = emit > 0.0 ? vUv.y / emit : 1.0;
      if (height > 0.22 && height < 0.78 && across < 0.065 - 0.061 * height) {
        emit = 1.0;
        accent = 0.0;
      } else if (uAccent == 0.0) {
        // White on white would be a block. Leave the glass dark around the flame.
        emit *= across > 0.17 || abs(vUv.y - 0.5) > 0.4 ? 0.62 : 0.06;
      } else if (across > 0.175 || vUv.y > 0.94) {
        emit *= 0.73;
      } else if (across > 0.124 && across < 0.149) {
        emit *= 0.48;
      } else {
        emit = min(1.0, emit * 1.1);
      }
    #elif defined(SHADE)
      // A conical cloth shade, with light escaping under the hem.
      if (vUv.y < 0.15 && emit > 0.0) {
        accent = 0.0;
        emit = 0.85;
      } else if (vUv.y > 0.74 || abs(vUv.x - 0.5) > 0.125) emit *= 0.65;
    #elif defined(BELL)
      // A bright lip, a groove above it, and one side turned away.
      if (vUv.y > 0.2) emit *= vUv.y < 0.42 ? 0.45 : dot(normal, uViewRight) > 0.35 ? 0.5 : 0.8;
    #else
      if (uAccent > 0.0 && normal.x > 0.8) emit *= 0.8;
    #endif
    // Stepped facets keep the hood, sleeves and backs of animals rounded
    // even in unlit areas. Leave the dark outline and hood opening alone.
    if (uKind == FIGURE && emit > 0.2) {
      float side = dot(normal, uViewRight);
      float key = normal.y - 0.55 * side;
      emit *= key > 0.64 ? 1.23 : key > 0.18 ? 1.0 : key > -0.27 ? 0.81 : 0.63;
      // Keep a sliver of moonlight on the silhouette, even deep in the woods.
      if (abs(dot(normal, uViewForward)) < 0.39 && key > 0.2) emit += 0.17;
    }
    float luminance = clamp(uAlbedo * (ambient + light) + emit + glint, 0.0, 1.0);
    #ifdef PORTRAIT
      // A single raking key across the cheek, with one narrow amber edge.
      float key = dot(normal, normalize(vec3(-0.5, 0.45, 0.84)));
      luminance = uEmit * (0.78 + floor(key * 4.0) * 0.21);
      if (normal.x > 0.89 && uEmit > 0.27) {
        luminance = 0.47;
        accent = 1.0;
      }
    #endif
    float grain = glint > 0.0 ? 0.0 : uGrain;
    float lean = 0.0;
    if (uKind == WATER && light > 0.0 && glint == 0.0) {
      // Group the horizontal marks in shallow arcs around the reflection.
      float wave = sin(vWorld.x * 3.0) + cos(vWorld.z * 4.0);
      if (wave < -0.68) grain += 0.23;
      else if (wave > 0.85) grain -= 0.17;
    }
    #ifdef REFLECTION
      // Break the silhouette into short, staggered horizontal fragments.
      float row = floor(dot(vWorld, cross(uViewRight, uViewForward)) * 11.0);
      float wave = hash(vec2(row, waveTick(row)));
      if (wave < REFLECTION) discard;
      luminance = max(luminance, 0.13);
    #endif
    #ifdef PLANK
      if (normal.y > 0.9) {
        // Black seam, narrow lit bevel and a few worn ends. The same local
        // coordinates follow the boards when the deck changes direction.
        float knot = sin(vWorld.x * 4.3 + vWorld.z * 3.1);
        float edge = min(vUv.y, 1.0 - vUv.y);
        if (vUv.x < 0.15) luminance = 0.0;
        else if (vUv.x > 0.8 || (edge < 0.075 && knot > -0.3)) {
          luminance = min(0.54, luminance * 1.45 + 0.06);
        } else if (knot > 0.7) {
          luminance *= 0.69;
        }
      }
    #endif
    #ifdef HULL
      // Keep the bottom of the boat in shadow. Only the lip faces straight up.
      if (vUv.y < 0.26) luminance *= 0.12;
      else if (normal.y < 0.6) luminance *= vUv.y < 0.48 ? 0.6 : 0.89;
      else luminance = min(0.72, luminance + 0.12);
    #endif
    #ifdef LEAF
      vec2 leaf = vUv - 0.5;
      // A notch and radial ribs separate the pads from the ripples.
      if (leaf.x > 0.0 && abs(leaf.y) < leaf.x * 0.43) discard;
      float veins = cos(atan(leaf.y, leaf.x) * 7.0);
      if (veins > 0.69) luminance *= 0.3;
      if (length(leaf) > 0.41) luminance += 0.16;
    #endif
    #ifdef SIDING
      // Lapped boards catch a sliver of light along their top edges.
      float lap = fract(vWorld.y * 3.2);
      if (lap < 0.18) luminance *= 0.21;
      else if (lap > 0.73) luminance *= 1.65;
    #endif
    #ifdef STONE
      // Rows of cut stone. In the dark only some of them still show.
      if (normal.y < 0.5) {
        float course = vWorld.y * 2.7;
        float along = (abs(normal.x) > abs(normal.z) ? vWorld.z : vWorld.x) * 1.25 + 0.5 * floor(course);
        float tint = hash(vec2(floor(along), floor(course)));
        if (fract(course) < 0.2 || fract(along) < 0.1) luminance *= 0.2;
        else luminance *= tint < 0.3 ? 0.45 : tint < 0.8 ? 0.9 : 1.6;
      }
    #endif
    #ifdef SHINGLES
      if (normal.y > 0.45) {
        float row = vWorld.y * 3.9;
        float across = abs(normal.x) > abs(normal.z) ? vWorld.z : vWorld.x;
        float seam = fract(across * 2.3 + floor(row) * 0.5);
        if (seam < 0.16 || fract(row) < 0.17) luminance *= 0.26;
        else if (fract(row) > 0.77) luminance *= 1.75;
      }
    #endif
    #ifdef NEEDLES
      lean = 0.5 + dot(normal, uViewRight) * 0.85;
      if (normal.y < 0.42) grain += 0.23;
    #endif
    #ifdef MEADOW
      // Long swathes of grass interrupted by bare earth and little tufts.
      vec2 p = vWorld.xz;
      float swath = sin(1.7 * p.x + p.y) + cos(2.3 * p.y - p.x);
      float tuft = sin(5.7 * p.x - 2.0 * p.y) + cos(p.x * 2.0 + 6.2 * p.y);
      float radius = length(vUv * 2.0 - 1.0) + swath * 0.09;
      lean = 0.5 + 0.3 * sin(p.x * 2.0 + swath) + 0.26 * cos(p.y * 3.0 + tuft * 0.5);
      if (light > 0.0) grain -= 0.21;
      else if (radius > 0.94) luminance = 0.0;
      else if (radius > 0.72 || swath + tuft * 0.5 > 0.95) grain = 0.99;
      else if (tuft < -0.6) grain -= 0.24;
      else if (tuft > 0.6) grain += 0.24;
    #endif
    #ifdef PATH
      // Irregular, staggered flats. Leave the seams and both verges dark.
      vec2 p = vWorld.xz * vec2(1.4, 2.5);
      p.x += 0.5 * floor(p.y);
      vec2 inset = abs(fract(p) - 0.5);
      if (inset.x + inset.y * 0.25 > 0.52 || inset.y > 0.43) luminance *= 0.19;
      else if (inset.y > 0.26) luminance = min(0.69, luminance + 0.14);
      if (abs(vUv.y - 0.5) > 0.36) grain += 0.34;
    #endif
    if (uWave.w > 0.0) {
      // The ring draws whatever it touches, lit or not: a bright crest, then
      // two thinning bands. It loses strength in steps as it spreads.
      float behind = uWave.w - length(vWorld - uWave.xyz);
      float force = uWave.w < 7.0 ? 1.0 : uWave.w < 13.0 ? 0.72 : uWave.w < 19.0 ? 0.45 : 0.24;
      if (behind > 0.0 && behind < 0.24) {
        luminance = max(luminance, 0.86 * force);
        grain = 0.0;
      } else if (behind > 0.0 && behind < 0.9) {
        luminance = max(luminance, 0.36 * force);
        grain = max(grain, 0.35);
      } else if (behind > 0.0 && behind < 2.1) {
        luminance = max(luminance, 0.15 * force);
        grain = max(grain, 0.6);
      }
    }
    #ifdef SECRET
      // Pale marks that no other light brings out. They do not flicker with the flame.
      if (revealed < 0.1) discard;
      luminance = revealed < 0.22 ? 0.42 : 1.0;
      // Pressed into the ground, they have a dark rim to stand out from lit earth.
      vec2 inset = abs(vUv - 0.5);
      if (normal.y > 0.9 && max(inset.x / 0.23, inset.y / 0.31) > 1.0) luminance = 0.0;
      grain = 0.0;
      bounce = 0.0;
    #endif
    outLuminance = vec4(luminance, grain, uKind / 255.0, bounce);
    // Carry the plane's orientation through to the engraved strokes.
    outAccent = vec4(accent, lean, dot(normal, uViewRight) * 0.5 + 0.5, normal.y);
  }
`;function _3(e,t){let{kind:n,albedo:r=0,grain:i=0,emit:a=0,accent:o=!1}=t,{backSide:s=!1,behindOnly:c=!1}=t,l=new eh({glslVersion:sa,vertexShader:h3,fragmentShader:g3,side:+!!s,depthFunc:c?6:3,depthWrite:!c&&!s,defines:{MAX_LIGHTS:12,...t.reflection&&{REFLECTION:(t.reflection===`calm`?.1:.33).toFixed(2),WATER_Y:.02.toFixed(3)},LIGHT_BANDS:A.palette.lightBands.toFixed(1),WATER:J.Water.toFixed(1),FIGURE:J.Figure.toFixed(1),...t.glass===`lantern`&&{LANTERN:``},...t.glass===`shade`&&{SHADE:``},...t.glass===`bell`&&{BELL:``},...t.finish===`plank`&&{PLANK:``},...t.finish===`hull`&&{HULL:``},...t.finish===`leaf`&&{LEAF:``},...t.finish===`siding`&&{SIDING:``},...t.finish===`stone`&&{STONE:``},...t.finish===`shingles`&&{SHINGLES:``},...n===J.Needles&&{NEEDLES:``},...n===J.Grass&&{MEADOW:``},...n===J.Ground&&{PATH:``},...c&&{BEHIND_ONLY:``},...t.portrait&&{PORTRAIT:``},...t.batch&&{BATCH:``},...t.joints&&{JOINTS:20},...t.opens&&{OPENS:``,OPENING:2.3.toFixed(2)},...t.secret&&{SECRET:``},...t.needs===`light`&&{NEEDS_LIGHT:``}},uniforms:{...e,uAlbedo:{value:r},uEmit:{value:a},uAccent:{value:+!!o},uGrain:{value:i},uKind:{value:n},...t.joints&&{uJoints:{value:t.joints}}}}),u=JSON.stringify([l.side,l.defines]);return y3.has(u)||y3.set(u,l),l}function v3(e){let{material:t}=e;t.stencilWrite=!0,t.stencilRef=1,t.stencilFunc=514,t.depthTest=!1,t.depthWrite=!1,e.renderOrder=-1}var y3=new Map;function b3(e){if(!(e instanceof ud))return;e.geometry.dispose();let t=e.material;y3.get(JSON.stringify([t.side,t.defines]))!==t&&t.dispose()}var{ramp:x3,greys:S3,blackPoint:C3}=A.palette,w3=[...x3].map(e=>i4.indexOf(e)),T3=x3.length-1,E3=[...`/|\\`].map(e=>i4.indexOf(e)),e6=i4.indexOf(`v`),t6=i4.indexOf(`o`),n6=i4.indexOf(`=`),r6=i4.indexOf(`*`),i6=i4.indexOf(`@`),a6=i4.indexOf(`#`),o6=i4.indexOf(`%`);function s6(e,t,n,r,i){let a=e.surfaces[t];if(a===J.Figure){if(r<.31||n<.17)return;n>.46&&(e.tones[t]=o4+(r>.83?3:2)),e.overprint[t]=r>.7?r6:a6,e.overTones[t]=o4+(n>.39?4:2);return}let o=a===J.Needles||a===J.Grass,s=a===J.Water;if(s&&i<.54)return;let c=n*(s?.48:.88)+r*.27,l=c>.76?3:c>.49?2:+(c>.28);e.tones[t]=o4+l,r<.09||l<2&&i>n+.42||(e.overprint[t]||=o?e6:s?n6:r>.53?a6:r6,e.overTones[t]=o4+Math.min(4,l+(i>.72?2:1)))}var c6=.3;function l6(e,t,n,r){let i=Math.floor(a(0,t)*5),o=Math.floor((e+i)/5),s=a(o,t),c=2+Math.floor(a(o,-t)*3);return s<r||e+i-o*5>=c?0:n>.074&&s>(n>=.12?.62:.81)?.56:.12}function u6(e,t,n){let{cols:r,rows:i,luminance:o,accent:s}=e;n.overprint.fill(0),n.overTones.fill(0);for(let e=0;e<i;e++)for(let c=0;c<r;c++){let l=e*r+c,u=((i-1-e)*r+c)*4,d=o[u]/255,f=o[u+1]/255;n.surfaces[l]=o[u+2];let p=c+t.originCol,m=e+t.originRow,h=n.surfaces[l],g=s[u]>127,_=o[u+3]/255;if(d>C3&&(h===J.Prop||h===J.Figure)&&(d=Math.min(1,d*(h===J.Figure?1.23:1.34))),(h===J.Grass||h===J.Needles)&&d>C3){let e=a(p,m);if(e<f)d=0;else if(h===J.Needles&&e>.64)d=Math.min(.67,d*1.3);else{let t=s[u+1]+100*(a(m,p)-.5);n.glyphs[l]=d>.6&&e>.82?e6:E3[t<105?0:t<150?1:2],n.tones[l]=Math.min(S3.length-1,Math.floor(d*S3.length));let r=a(Math.floor(p/4),Math.floor(m/3));e>(h===J.Needles?.41:.74-.27*r)&&d>.065&&(n.overprint[l]=r<.32?e6:(t<105||t>150)&&r>.56?E3[1]:t<128?E3[2]:E3[0],n.overTones[l]=Math.min(8,n.tones[l]+(r>.7?4:2))),_>.08&&s6(n,l,_,d,e);continue}}else h===J.Water&&d>C3?d=s[u]?a(p,m)<.19?0:d>.68?.86:d>.5?.56:.12:l6(p,m,d,f):f>0&&a(p,m)<f&&(d*=c6);if(d<=C3){n.glyphs[l]=0,n.tones[l]=0;continue}let v=Math.min(T3,1+Math.floor(d*T3)),y=h===J.Ground&&v<=5&&a(p,-m)>.943;if(n.glyphs[l]=y?t6:w3[v],n.tones[l]=g?a4:Math.floor((v-1)/T3*S3.length),g&&d>.35)n.overprint[l]=h===J.Water?d>.64?n6:r6:i6,n.overTones[l]=o4+(d>.64?4:3);else if(h===J.Water&&d>.5)n.overprint[l]=n6;else if(h===J.Figure&&d>.68)n.overprint[l]=r6;else if(h===J.Prop&&d>.13&&a(m,p)<d+.41){let e=s[u+2];n.overprint[l]=s[u+3]>180?n6:E3[e<102?0:e>154?2:1],n.overTones[l]=Math.min(8,n.tones[l]+2)}else h===J.Ground&&d>.44&&a(m,p)<.48&&(n.overprint[l]=o6);!g&&_>.08&&s6(n,l,_,d,a(p,-m))}}var d6=class{positions=[];finish=[];add(e,t,n=!1,r=!1){let i=e.getAttribute(`position`),a=e.index?.count??i.count;for(let o=0;o<a;o++){let a=e.index?e.index.getX(o):o;this.positions.push(i.getX(a),i.getY(a),i.getZ(a)),this.finish.push(t,Number(n),Number(r))}e.dispose()}build({boost:e=1,dial:t=!1}={}){let n=new su;return n.setAttribute(`position`,new G(this.positions,3)),n.setAttribute(`finish`,new G(this.finish,3)),new ud(n,f6({boost:e,dial:t}))}};function f6({boost:e,dial:t}){return new eh({glslVersion:sa,defines:t?{DIAL:``}:{},uniforms:{needle:{value:-.57},boost:{value:e}},vertexShader:`
      uniform float needle;
      in vec3 finish;
      out vec2 dye;
      out vec3 view;
      out vec3 local;
      void main() {
        dye = finish.xy;
        local = position;
        if (finish.z > 0.5) {
          float c = cos(needle), s = sin(needle);
          local.xy = mat2(c, s, -s, c) * position.xy;
        }
        view = (modelViewMatrix * vec4(local, 1.)).xyz;
        gl_Position = projectionMatrix * vec4(view, 1.);
      }
    `,fragmentShader:`
      in vec2 dye;
      in vec3 view;
      in vec3 local;
      uniform float boost;
      layout(location = 0) out vec4 tone;
      layout(location = 1) out vec4 accent;
      void main() {
        vec3 n = normalize(cross(dFdx(view), dFdy(view)));
        float key = dot(n, vec3(-0.52, 0.61, 0.59));
        float level = key > 0.86 ? 1.35 : key > 0.38 ? 1. : key > 0.05 ? 0.8 : 0.47;
        #ifdef DIAL
          // Keep the enamel and engraving legible when the case turns away.
          if (length(local.xy) < 0.848 && abs(local.z) > 0.145) {
            level = max(level, dye.y > 0.5 ? 1. : 0.97);
          }
          if (abs(local.z) < 0.11 && length(local.xy) < 1.) {
            // Reeding on the edge of the case.
            if (cos(76. * atan(local.y, local.x)) < -0.12) level *= 0.46;
          }
        #else
          // A flame burns from within, so its middle is brightest from every side.
          if (dye.y > 0.5) level = n.z > 0.82 ? 1.35 : 0.72;
        #endif
        tone = vec4(dye.x * level * boost, 0., 3. / 255., 1.);
        accent = vec4(dye.y, 0., 0., 1.);
      }
    `})}var p6=Math.PI*2,m6=(e,t)=>new vm(e,t,8,80),h6=(e,t)=>new ef(e,e,t,80).rotateX(Math.PI/2);function g6(e){let t=new Ef;return e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),new hm(t)}function _6(e){e(h6(.886,.021),.088),e(m6(.845,.021),.67);let t=new Ef;t.absarc(-.26,.36,.229,1.15,5.13,!1),t.absarc(-.132,.384,.193,-1.72,1.79,!0),e(new hm(t).translate(0,0,.024),1,!0);for(let[t,n]of[[-.59,.33],[.32,.56],[.06,.32],[.58,.28]])e(g6([[0,.07],[.02,.015],[.06,0],[.014,-.015],[0,-.07],[-.014,-.015],[-.06,0],[-.02,.015]]).translate(t,n,.022),.88);for(let[t,n,r,i]of[[-.16,.075,.36,.025],[.25,.24,.48,.031]]){let a=t-r*.18;e(g6([[t-r,-.24],[t,n],[t+r,-.24]]).translate(0,0,i),.34),e(g6([[t-r,-.24],[t,n],[a,n*.2],[t,-.04],[a-.07,-.24]]).translate(0,0,i+.001),.64),e(g6([[t-r*.44,n*.56-.105],[t,n],[t+r*.38,n*.62-.091],[t+.02,n-.095],[t-.035,n-.17],[t-.09,n-.115]]).translate(0,0,i+.002),.95)}for(let[t,n]of[[-.64,.43],[-.49,.62],[-.35,.34],[.55,.41],[.66,.32]])e(g6([[-.25,0],[-.1,.34],[-.19,.34],[-.067,.57],[-.143,.57],[0,1],[.143,.57],[.067,.57],[.19,.34],[.1,.34],[.25,0]]).scale(n,n,1).translate(t,-.282,.038),.76);for(let t=0;t<6;t++){let n=-.33-.067*t;e(new wd(.98-.14*t,.026,.012).translate(.08*Math.sin(t*5),n,.026),t%2?.37:.55),e(new wd(.09+t%2*.13,.029,.012).translate(-.24+.04*Math.sin(t*4),n,.041),.9,!0)}}var v6=1.2;function y6(e,t,n){let r=new tc,i=(t,i,a,o)=>{let s=e(t.scale(n,n,n),{kind:J.Prop,albedo:a,emit:o});s.position.y=i*n,r.add(s)};return i(new ef(.42,.55,.2,8),-.58,.7,.24),i(new ef(.18,.58,.32,8),.63,.9,.4),i(new vm(.26,.08,5,12).rotateY(Math.PI/4),.98,.4,.34),r.add(t),r}var b6={compass:function(e=!1){let t=new d6,n=(e,n,r=0,i=!1,a=!1)=>t.add(e.translate(0,0,r),n,i,a);n(h6(.985,.28),.47),n(m6(.953,.062),.85,.137),n(m6(.953,.049),.76,-.13),n(h6(.9,.02),.12,.142),n(m6(.864,.021),.76,.157),n(m6(.203,.037).translate(0,1.26,0),.86),n(new ef(.085,.125,.19,16).translate(0,1.042,0),.54);for(let e of[1.015,1.09,1.14])n(new ef(.119,.119,.033,16).translate(0,e,0),.9);if(!e){n(m6(.682,.011),.6,.158),n(m6(.437,.014),.47,.158);for(let e=0;e<48;e++){let t=e%6==0,r=t?.123:e%3==0?.088:.05;n(new wd(t?.051:.026,r,.016).translate(0,.819-r/2,0).rotateZ(e*p6/48),t?.98:.75,.16)}for(let e=0;e<8;e++){let t=e%2==0?.65:.46,r=e*p6/8;for(let e of[-1,1])n(g6([[0,0],[0,t],[e*.102,.21]]).rotateZ(r),e===1?.79:.44,.176)}_6((e,t,r)=>n(e.rotateY(Math.PI),t,-.157,r))}for(let t of[-1,1]){let r=e?.26:.099;n(g6([[-r,0],[0,.795*t],[r,0]]),1,.21,t>0,!0)}return n(h6(.127,.062),.3,.205),n(m6(.096,.026),.95,.236),n(h6(.051,.045),1,.243),t.build({boost:e?1.18:1,dial:!0})},lantern:function(){let e=new d6,t=(t,n,r,i=!1)=>e.add(t.translate(0,n,0),r,i),n=(e,t,n)=>new ef(e,t,n,40),r=(e,t)=>new vm(e,t,8,48).rotateX(Math.PI/2);t(n(.56,.62,.24),-.86,.42),t(r(.61,.045),-.97,.78),t(r(.555,.035),-.74,.86),t(n(.2,.34,.12),-.68,.6),t(n(.1,.12,.14),-.57,.92),t(function(e,t){return new dm(Array.from({length:13},(n,r)=>{let i=r/12;return new V(e*Math.sin(Math.PI*i**.62)*(1-.25*i),t*i)}),20)}(.2,.72),-.5,.8,!0);for(let t=0;t<6;t++){let n=t*Math.PI/3;e.add(new ef(.021,.021,1.12,6).translate(.49,-.19,0).rotateY(n),.8)}return t(r(.49,.022),-.42,.62),t(r(.49,.022),.12,.62),t(r(.53,.04),.37,.86),t(n(.3,.55,.2),.48,.55),t(n(.23,.23,.15),.64,.36),t(r(.25,.033),.72,.85),t(n(.09,.28,.13),.79,.62),t(new vm(.24,.036,8,40),1.08,.88),e.build()},map:function(e=!1){let t=new d6,n=.72,r=.24;for(let i of[-1,0,1]){let a=i*r,o=i*n*(1+Math.cos(r))/2,s=-Math.abs(i)*n*Math.sin(r)/2;function c(e,n,r,i,c,l=0,u=!1){t.add(new wd(r,i,.004).rotateZ(l).translate(e,n,.019).rotateY(a).translate(o,0,s),c,u)}t.add(new wd(n,1.52,.03).rotateY(a).translate(o,0,s),i===1?.51:.65);for(let e of[-1,1])c(0,e*.686,n,.022,.14),i===e&&c(e*.3,0,.021,1.38,.14);for(let e=-3;e<=3;e++){let t=i+e/7;c(e*.1,.25*Math.sin(t*3),.058,.06,.99,0,!0)}if(!e){if(i<1)for(let[e,t]of[[-.18,.4],[.02,.48],[.17,.33]])for(let n of[-1,1])c(e+n*.068,t,.038,.232,.12,n*.72);else for(let e=-10;e<=10;e++)c(.12*Math.sin(e/3),e*.062,.22,.024,.13);for(let e=0;e<4;e++)c(-.12,-.41-e*.053,.31-e*.038,.018,.18)}}for(let e of[.09,.2,.31])t.add(new vm(e,.02,6,56).translate(0,0,-.03),.17);return t.build({boost:e?1.82:1})}},x6=class{scene=new uc;camera=new ag(-1,1,1,-1,.1,10);viewport={x:0,y:0,width:1,height:1};originCol=0;originRow=0;model;constructor(e){this.model=b6[e](),this.scene.add(this.model),this.camera.position.z=5,this.model.position.y=-.205}sync({angle:e,time:t},{cols:n,rows:r},i){let{camera:a,viewport:o}=this;o.width=n,o.height=r;let s=1-Math.min(1,t/.43),c=Math.max(2.51/n,3.16/r)*(1+1.8*s**3);a.right=n*c/2,a.left=-a.right,a.top=r*c/2,a.bottom=-a.top,a.updateProjectionMatrix(),this.model.material.uniforms.needle.value=i===void 0?-.57:-Math.PI/2-i,this.model.rotation.set(.16+.085*Math.sin(e*2)-s*.55,e,-.1,`ZXY`)}},S6=Math.sin(Ee),C6=Math.cos(Ee),w6=256,T6=new H(1,0,-1).normalize(),E6=new H(-S6/Math.SQRT2,C6,-S6/Math.SQRT2),eb=new H(-C6/Math.SQRT2,-S6,-C6/Math.SQRT2);function tb(t,r,i){let{deadZone:a,damping:o}=A.camera,s=Math.hypot(r.x-t.x,r.z-t.z),c=n(o,i);if(s>a){let n=c*(s-a)/s;t.x=e(t.x,r.x,n),t.z=e(t.z,r.z,n)}t.y=e(t.y,r.y,c)}var nb=class{camera=new ag;right=T6.clone();up=E6.clone();forward=eb.clone();turn=0;grid={cols:1,rows:1};cellWidth=1;cellHeight=1;originCol=0;originRow=0;offsetX=0;offsetY=0;viewport={x:0,y:0,width:1,height:1};lift=0;setTurn(e){if(e!==this.turn){this.turn=e;for(let[t,n]of[[this.right,T6],[this.up,E6],[this.forward,eb]]){let{x:r,z:i}=P(n,e);t.set(r,n.y,i)}}}setGrid(e,t=``,n=0,r){let{cellAspect:i}=A.grid;this.grid=e;let a=r??A.camera.byZone[t]??A.camera.framing,o=e.rows-2*n,s=e.cols-2*n;this.cellHeight=Math.max(a.height/o,a.width/(s*i));let c=a.headroom/this.cellHeight-o/2;this.lift=Math.round(Math.max(0,Math.min(c,o*.15))),this.cellWidth=this.cellHeight*i,this.viewport.width=e.cols+w6*2,this.viewport.height=e.rows+w6*2;let l=this.viewport.width*this.cellWidth/2,u=this.viewport.height*this.cellHeight/2;Object.assign(this.camera,{left:-l,right:l,top:u,bottom:-u,near:1,far:120}),this.camera.updateProjectionMatrix()}aim(e){let{right:t,up:n,forward:r}=this,i=rb(e,t)/this.cellWidth,a=rb(e,n)/this.cellHeight+this.lift,o=Math.round(i),s=Math.round(a);this.originCol=o,this.originRow=-s,this.offsetX=o-i,this.offsetY=a-s;let c=Math.round(o/(2*w6))*2*w6,l=Math.round(s/(2*w6))*2*w6;this.viewport.x=c-o-w6,this.viewport.y=l-s-w6;let{camera:u}=this;u.position.set(0,0,0).addScaledVector(t,c*this.cellWidth).addScaledVector(n,l*this.cellHeight).addScaledVector(r,-60),u.up.copy(n),u.lookAt(u.position.x+r.x,u.position.y+r.y,u.position.z+r.z),u.updateMatrixWorld()}snap(e){let t=rb(e,this.right)/this.cellWidth,n=rb(e,this.up)/this.cellHeight;e.addScaledVector(this.right,(Math.round(t)-t)*this.cellWidth),e.addScaledVector(this.up,(Math.round(n)-n)*this.cellHeight)}shows(e,t){let{cols:n,rows:r}=this.grid,i=rb(e,this.right)/this.cellWidth+n/2-this.originCol,a=r/2-rb(e,this.up)/this.cellHeight-this.originRow,o=t/this.cellWidth,s=t/this.cellHeight;return i>-o&&i<n+o&&a>-s&&a<r+s}wholeRise(e){let t=this.cellHeight/C6;return Math.round(e/t)*t}groundAt(e,t,n=0){let{x:r,z:i}=F((e+this.originCol-this.grid.cols/2)*this.cellWidth,(this.grid.rows/2-t-this.originRow)*this.cellHeight-n*C6,this.turn);return{x:r*Math.SQRT1_2,z:i*Math.SQRT1_2}}toAbsoluteCell(e){return{col:Math.floor(rb(e,this.right)/this.cellWidth+this.grid.cols/2),row:Math.floor(this.grid.rows/2-rb(e,this.up)/this.cellHeight)}}},rb=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,ib=.5,ab=class{bodies;blocks;sources;texture;lists=[];values;listedAt=[];constructor(e,t=[],n=[]){this.bodies=e,this.blocks=t,this.sources=n;let r=e;for(let{at:e,radius:i,moves:a}of n)this.lists.push(new V(r,0)),r+=a?t.length:t.filter(t=>ob(t,e,i)).length;this.values=new Float32Array(Math.max(1,r)*8),this.texture=new pd(this.values,2,Math.max(1,r),nr,bn),n.forEach(({at:e},t)=>this.follow(t,e))}setBody(e,t,n){this.set(e,t,n)}follow(e,t){let{radius:n,moves:r}=this.sources[e],i=this.listedAt[e];if(i&&(!r||Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z)<ib))return;this.listedAt[e]={x:t.x,y:t.y,z:t.z};let a=this.lists[e];a.y=0;for(let e of this.blocks)ob(e,t,n+(r?ib:0))&&this.set(a.x+a.y++,e.centre,e.half)}set(e,t,n){this.values.set([t.x,t.y,t.z,0,n.x,n.y,n.z,0],e*8),this.texture.needsUpdate=!0}};function ob({centre:e,half:t},{x:n,y:r,z:i},a){let o=(e,t,n)=>Math.max(0,Math.abs(e-t)-n);return Math.hypot(o(n,e.x,t.x),o(r,e.y,t.y),o(i,e.z,t.z))<a}var sb=class{positions=[];uvs=[];looks=[];joints=[];order=[];get size(){return this.positions.length/3}add(e,t,{albedo:n,grain:r=0,emit:i=0,accent:a=!1},o=0){let{index:s}=e,c=e.getAttribute(`position`),l=e.getAttribute(`uv`),u=new H,d=this.size;for(let e=0;e<c.count;e++)u.fromBufferAttribute(c,e).applyMatrix4(t),this.positions.push(u.x,u.y,u.z),this.uvs.push(l?l.getX(e):0,l?l.getY(e):0),this.looks.push(n,r,i,Number(a)),this.joints.push(o);let f=t.determinant()<0?[0,1,-1]:[0,0,0];for(let e=0;e<(s?.count??c.count);e++){let t=e+f[e%3];this.order.push(d+(s?s.getX(t):t))}}build(){let e=new su;return e.setIndex(this.order),e.setAttribute(`position`,new G(this.positions,3)),e.setAttribute(`uv`,new G(this.uvs,2)),e.setAttribute(`look`,new G(this.looks,4)),this.joints.some(e=>e>0)&&e.setAttribute(`joint`,new vl(this.joints,1)),e}},cb=new H;function lb(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;cb.copy(t),cb[r]=0,cb.normalize();let l=.5*o/(o+s),u=1-cb.angleTo(e)/c;return Math.sign(cb[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ub=class e extends wd{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=lb(m,c,`z`,`y`,i,n),f[a+1]=1-lb(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-lb(m,c,`z`,`y`,i,n),f[a+1]=1-lb(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-lb(m,c,`x`,`z`,i,e),f[a+1]=lb(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-lb(m,c,`x`,`z`,i,e),f[a+1]=1-lb(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-lb(m,c,`x`,`y`,i,e),f[a+1]=1-lb(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=lb(m,c,`x`,`y`,i,e),f[a+1]=1-lb(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},db=new Float64Array(1),fb=new Int32Array(db.buffer);function pb(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)db[0]=u[e+t],n^=fb[0]^fb[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,mb(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>mb(e,y,b));return x.setIndex(v>65535?new bl(_.buffer,1):new yl(_,1)),x}function mb(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function hb(e){return e.deleteAttribute(`normal`),e.deleteAttribute(`uv`),pb(e)}var[gb,_b]=[1,2].map(e=>hb(new um(1,e))),Y=(e,t,n)=>gb.clone().scale(e,t,n),vb=(e,t,n)=>_b.clone().scale(e,t,n),yb=(e,t,n,r=.03,i=1)=>hb(new ub(e,t,n,i,r));function bb(){let e=[[.19,.105,.13,-.035],[.11,.215,.225,-.015],[.035,.222,.239,-.01],[-.031,.208,.225,-.007],[-.091,.212,.233,0],[-.156,.19,.211,.013],[-.239,.154,.164,.04],[-.286,.089,.089,.098],[-.297,.001,.001,.115]],t=new ef(1,1,1,18,e.length-1,!0),n=t.getAttribute(`position`);for(let t=0;t<n.count;t++){let[r,i,a,o]=e[Math.floor(t/19)],s=n.getZ(t);n.setXYZ(t,i*n.getX(t),r,o+a*(s>0?Math.sqrt(s):s))}return t}function xb(e,t,n,r=!1){let i=new tc;i.position.set(0,-.046,.219);let a=new tc;a.position.set(0,-.141,0),e.add(i,a),t(e,bb(),[0,0,0],.48),t(e,Y(r?.034:.047,.108,r?.046:.058).rotateX(-.36),[0,-.06,.242],r?.54:.6,!0),t(e,Y(r?.036:.05,r?.026:.036,.044),[0,-.118,r?.256:.275],.54,!0),t(e,Y(.099,.054,.04),[0,-.167,.208],.44,!0),t(e,Y(.091,.021,.016),[0,-.203,.228],.01,!0),t(a,Y(.106,.058,.057),[0,-.106,.17],.42,!0);for(let a of[-1,1]){let o=a*.102;t(e,Y(.04,.074,.048),[a*.207,-.085,-.005],.4,!0),t(e,Y(.103,.049,.029).rotateZ(-a*.06),[o,-.041,.192],r?.24:.145,!0),t(e,Y(.097,r?.017:.028,.043).rotateZ(a*(r?-.1:.13)),[o,r?.017:.004,.211],r?.29:.25,!0),t(i,Y(.052,r?.025:.019,.013),[o,0,.005],.82,!0),t(i,Y(r?.025:.021,r?.028:.023,.015),[o-.006,0,.009],.015,!0),n&&(t(e,Y(.084,.044,.022).rotateZ(a*.28),[a*.123,-.093,.201],.49,!0),t(e,Y(.038,.026,.044),[a*.037,-.124,.236],.44,!0),t(e,Y(.016,.009,.014),[a*.037,-.14,.265],.065,!0),r||t(e,Y(.011,.043,.012).rotateZ(a*.5),[a*.081,-.166,.224],.23,!0),t(e,Y(.083,.013,.033).rotateZ(a*.12),[o,-.003,.228],.1,!0),t(e,Y(.064,.011,.016).rotateZ(a*.1),[o,-.076,.214],.34,!0),t(i,Y(.008,.008,.007),[o-.012,.004,.023],.95,!0))}return t(e,Y(.087,.015,.022),[0,-.185,.233],.27,!0),t(a,Y(.076,.018,.027),[0,-.071,.221],.52,!0),(e,t)=>{i.scale.y=Math.max(.05,Math.min(1,Math.abs(e%5.7-4.3)/.11)),a.rotation.x=t*.15}}var Sb=(e,t,n)=>new ef(e,t,n,24);function Cb(e,t,n){t(e,vb(.267,.256,.294).rotateX(-.28),[0,.144,-.071],.4),t(e,Sb(.265,.277,.152).rotateX(-.13),[0,.135,-.017],.56),t(e,Sb(.277,.273,.022).rotateX(-.13),[0,.053,-.017],.24,!0);let r=n?40:16;for(let i=0;i<r;i++){let a=i*Math.PI*2/r,o=.27*Math.cos(a);t(e,vb(n?.012:.021,.073,.014).rotateX(-.13),[.27*Math.sin(a),.137+o*.13,o-.017],i%3==0?.65:.39,!0)}}function wb(e,t,n){n(e,vb(.316,.19,.315),[0,.162,-.03],.38),n(e,yb(.56,.175,.23,.077,2),[0,.144,.177],.76);for(let r of[-1,1])n(e,vb(.104,.21,.159).rotateZ(r*.21),[r*.268,-.023,0],.69),n(e,vb(.038,.104,.074),[r*.32,-.031,.05],.24,!0),n(t,vb(.226,.18,.33).rotateZ(r*.32),[r*.243,1.25,0],.71),n(e,vb(.12,.141,.075).rotateZ(-r*.36),[r*.119,-.221,.158],.37,!0);for(let t=-3;t<=3;t++)n(e,Sb(.062,.014,.193-Math.abs(t)*.02).rotateX(-.1),[t*.041,-.296+Math.abs(t)*.009,.189-t*t*.005],t%2?.32:.46,!0)}function Tb(e,t,n){n(e,Sb(.213,.274,.204),[0,.186,-.028],.59),n(e,Sb(.27,.28,.061),[0,.132,-.028],.19,!0);let r=Sb(.255,.414,.059).scale(1,1,1.18),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getZ(e);i.setY(e,i.getY(e)+Math.min(t,0)*.44+.11*i.getX(e)**2)}n(e,r,[0,.088,-.086],.8),n(t,Sb(.29,.55,.31).scale(1,1,.83),[0,1.171,0],.66),n(t,Sb(.54,.56,.036).scale(1,1,.83),[0,1.019,0],.25)}function Eb(e,t,n,r,i){e===`homesteader`&&Cb(n,r,i),e===`trapper`&&wb(n,t,r),e===`lamplighter`&&Tb(n,t,r);for(let i of[-1,1]){if(e!==`homesteader`){let t=e===`lamplighter`;r(n,vb(t?.105:.081,.036,.035).rotateZ(-i*.27),[i*.068,-.168,.237],t?.21:.48,!0)}r(t,vb(.12,.175,.255).rotateZ(-i*.64),[i*.202,1.225,.086],.52)}r(t,vb(.322,.128,.313).rotateZ(-.18),[0,1.315,.035],.27),r(t,vb(.316,.064,.296).rotateZ(-.27),[0,1.281,.065],.48,!0),r(t,yb(.075,.8,.067,.02).rotateZ(-.78),[0,1.04,.305],.21,!0),r(t,yb(.278,.31,.168,.022),[-.263,.779,.26],.61),r(t,yb(.285,.115,.081,.022),[-.263,.84,.331],.35,!0),r(t,vb(.033,.049,.032),[-.263,.79,.376],.92,!0),e===`trapper`&&(r(t,yb(.62,.55,.3,.05),[0,.975,-.304],.42),r(t,Sb(.13,.13,.68).rotateZ(Math.PI/2),[0,1.28,-.328],.64))}function e8(e,t){let n=new tc;return n.position.set(.06,-.24,.036),e.add(n),t(n,new vm(.104,.017,5,12),[0,-.119,0],.53,!0),t(n,Sb(.064,.126,.068),[0,-.211,0],.37,!0),t(n,Sb(.095,.095,.172),[0,-.326,0],.93,!0,!0),t(n,Sb(.132,.116,.068),[0,-.423,0],.45,!0),n}function t8({size:e=1,girth:t=1,soft:n,head:r,coat:i,holds:a,pose:o}){let s=e<.8;return{scale:[e*t,e,e*t],head:.9+.55*Math.max(0,1-e),coat:i===`long`?[1,1.27,1]:i===`skirt`?[1.07,1.46,1.1]:[.9,.8,.9],trim:i===`skirt`?.62:i===`long`?.3:void 0,wear(e,t,c){let l=xb(e.head,t,c,n??s);n8(r,e,t,c),s?r8(e,t):r!==`shawl`&&t(e.torso,Y(.3,.1,.28),[0,1.29,.03],.66),i===`cloak`&&i8(e,t),i===`skirt`&&t(e.coat,yb(.36,.54,.05).rotateX(-.13),[0,-.36,.345],.83);let u=[a8(o,e),a&&o8[a](e,t)];return e=>{l(e.time,e.speech);for(let t of u)t?.(e)}}}}function n8(e,{torso:t,head:n},r,i){if(e===`toque`)return Cb(n,r,i);e===`shawl`?(r(n,Y(.292,.298,.3),[0,.035,-.095],.62),r(n,new vm(.243,.05,5,18).scale(1,1.13,1),[0,-.02,.09],.82),r(t,Y(.36,.13,.33),[0,1.27,.02],.68),r(t,X(.09,.15,.27).scale(1,1,.5),[.04,1.13,.285],.74)):e===`cap`?(r(n,Y(.283,.128,.3),[0,.165,-.02],.55),r(n,X(.25,.262,.07),[0,.103,-.005],.34),r(n,yb(.31,.04,.17),[0,.087,.25],.46)):(r(n,Y(.243,.205,.255),[0,.085,-.055],.27),e===`bun`&&r(n,Y(.125,.12,.12),[0,.21,-.225],.33))}function r8({torso:e},t){t(e,Y(.335,.105,.31).rotateZ(.15),[0,1.2,.02],.34),t(e,Y(.3,.075,.3).rotateZ(-.15),[0,1.255,.05],.66),t(e,yb(.17,.42,.07),[.13,1,.29],.66);for(let n of[.86,.96])t(e,yb(.18,.045,.08),[.13,n,.292],.22)}function i8({coat:e},t){t(e,new ef(.3,.56,1.02,14,1).scale(1,1,.84),[0,-.42,-.03],.6),t(e,new ef(.545,.565,.075,14,1,!0).scale(1,1,.84),[0,-.89,-.03],.83)}function a8(e,{torso:t,coat:n,head:r,limbs:i}){if(e===`sit`)return()=>{t.position.set(0,-.29,-.06),t.rotation.x=.1,r.rotation.x+=.06,n.scale.y=.62,n.rotation.x=-.32;for(let{side:e,arm:t,elbow:n,thigh:r,shin:a,boot:o}of i)r.position.y=.49,a.position.set(e*.17,.5,.37),o.position.set(e*.17,.095,.4),v8(r,a),v8(a,o),t.rotation.set(-.5,0,e*.12),n.rotation.x=-.85};if(e===`lean`)return()=>{t.position.z=-.1,t.rotation.x=.36,r.rotation.x-=.2,n.rotation.x=-.24;for(let{side:e,arm:t,elbow:n}of i)t.rotation.set(-1.12,0,e*.2),n.rotation.set(-.72,0,-e*.75)}}var o8={lamp:({torso:e,limbs:t},n)=>g8(e,t[1],n),broom({torso:e,limbs:t},n){let r=u8(e,-.2,1.1,.36);return n(r,X(.04,.04,1.2),[0,-.42,0],1.25),n(r,X(.07,.19,.3).scale(1,1,.6),[0,-1.05,0],1.2),n(r,X(.085,.085,.06),[0,-.92,0],.4),({time:n,weight:i})=>{let a=Math.sin(n*2.3)*(1-i);e.rotation.y+=a*.2,r.rotation.set(-.42-i*.3,0,-.5+a*.3),c8(t,-.72,-.66,.4),t[0].arm.rotation.x-=.24}},yoke({torso:e,limbs:t},n){n(e,X(.05,.05,1.5).rotateZ(Math.PI/2),[0,1.36,-.13],.86);let r=[-1,1].map(t=>{let r=u8(e,t*.69,1.33,-.13);return n(r,X(.03,.03,.62),[0,-.31,0],.5),n(r,X(.175,.13,.27),[0,-.72,0],.72),n(r,X(.15,.15,.03),[0,-.59,0],.98,!0),r});return({phase:e,weight:n})=>{r.forEach((t,r)=>{t.rotation.x=.1*n*Math.sin(e*2+r-.7)});for(let{side:e,arm:n,elbow:r}of t)n.rotation.set(.12,0,e*.95),r.rotation.set(-.3,0,e*1.7)}},crate({torso:e,limbs:t},n){n(e,yb(.66,.6,.42),[0,1.24,-.42],.66),n(e,yb(.7,.07,.46),[0,1.33,-.42],.24),n(e,yb(.44,.27,.34),[-.05,1.68,-.41],.8);for(let t of[-1,1])n(e,yb(.07,.42,.06),[t*.2,1.12,.27],.2);return({weight:n})=>{e.rotation.x+=.17+.05*n;for(let{side:e,arm:n,elbow:r}of t)n.rotation.set(-.25,0,e*.3),r.rotation.set(-1.75,0,-e*.42)}},pole:s8,"lamp-pole":(e,t)=>{let n=s8(e,t),r=e.torso.children.at(-1);return t(r,new vm(.09,.03,5,10,Math.PI*1.3),[.07,1.56,0],.7),t(r,Y(.055,.075,.055),[0,1.6,0],.95,!1,!0),n},rod({torso:e,limbs:t},n){let r=u8(e,0,.95,.42);return n(r,X(.032,.042,2.2).rotateX(Math.PI/2),[0,0,.9],1.2),r.rotation.x=-.38,()=>c8(t,-.62,-.72,.3)},stick({torso:e,limbs:t},n){let r=u8(e,-.44,.84,.4);n(r,X(.04,.04,.9),[0,-.38,0],1.25),n(r,Y(.075,.055,.075),[0,.09,0],1.3);let{arm:i,elbow:a}=t[0];return({phase:t,weight:n})=>{let o=.2*n*Math.cos(t);i.rotation.set(-.42+o,0,-.24),a.rotation.x=-.62,r.position.y=.84-e.position.y,r.rotation.x=o-e.rotation.x}},basket({limbs:e},t){let{arm:n,elbow:r}=e[1],i=u8(r,.02,-.2,.04);return t(i,X(.25,.18,.2).scale(1.15,1,.85),[0,-.22,0],.78),t(i,X(.21,.21,.05).scale(1.15,1,.85),[0,-.11,0],.13,!0),t(i,new vm(.2,.022,4,12,Math.PI),[0,-.13,0],.62),({phase:e,weight:t})=>{n.rotation.set(-.25+.06*t*Math.cos(e),0,.3),r.rotation.x=-.95,i.rotation.x=-n.rotation.x-r.rotation.x}}};function s8({torso:e,limbs:t},n){let r=u8(e,-.47,.95,.24);n(r,X(.036,.042,2.35),[0,.35,0],.95);let{arm:i,elbow:a}=t[0];return({phase:t,weight:n})=>{let o=Math.cos(t)*n;i.rotation.set(-.42+o*.1,0,-.24),a.rotation.x=-.72,r.rotation.x=.05+o*.07-e.rotation.x}}function c8(e,t,n,r){for(let{side:i,arm:a,elbow:o}of e)a.rotation.set(t,0,-i*r*.4),o.rotation.set(n,0,-i*r)}function l8(t,n,r){let i=(t/Math.PI+ +(n<0))%2,a=Math.max(0,i-1),o=Math.sin(Math.PI*a)*r,s=i<1?.5-i:a*a*(3-2*a)-.5;return{z:e(-n*.055,s*A.player.stride,r),y:.095+o*(.155+.035*Math.cos(Math.PI*a)),tilt:o*(.17+.51*Math.cos(Math.PI*a)),bend:.07+o*.32}}var X=(e,t,n)=>new ef(e,t,n,8);function u8(e,...t){let n=new tc;return n.position.set(...t),e.add(n),n}function d8(e=!1){let t=e?new ef(.435,.455,.078,16,1,!0).translate(0,-.28,0):new ef(.28,.44,.68,16,3),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=(.34-r)/.68,o=1+a*.06*Math.cos(6*Math.atan2(t,i));n.setXYZ(e,t*o,r+a*i*.24,i*.84*o-a*a*.08)}return e&&t.translate(0,.28,0),t.computeVertexNormals(),t}function f8(e,t){t(e,Y(.254,.235,.098),[0,-.035,.273],.015),t(e,Y(.197,.191,.096),[0,-.049,.297],.305,!0);let n=u8(e,0,-.03,.379),r=u8(n,0,0,.031);for(let i of[-1,1]){let a=i*.094;t(e,Y(.078,.085,.026),[a,-.028,.365],.02,!0),t(n,Y(.063,.071,.036),[a,0,.004],.94,!0),t(r,Y(.028,.039,.019),[a,.002,0],.02,!0),t(r,Y(.013,.015,.009),[a-.009,.021,.018],1,!0),t(e,Y(.068,.016,.018).rotateZ(-i*.24),[a,.068+i*.007,.366],.64,!0),t(e,Y(.052,.022,.013).rotateZ(i*.17),[i*.12,-.116,.368],.45,!0)}return t(e,Y(.023,.036,.026),[0,-.082,.393],.48,!0),t(e,Y(.041,.017,.016).rotateZ(-.09),[0,-.156,.383],.014,!0),{eyes:n,gaze:r}}function p8(e,t,n){n(t,Y(.38,.365,.405),[0,0,-.04],.6),n(t,Y(.333,.31,.179),[0,-.015,.158],.74),n(t,new vm(.37,.023,5,18,2.9).rotateZ(-.71).scale(1.11,1,1).rotateY(Math.PI/2),[0,0,-.04],.82),n(t,new vm(.273,.052,6,20).scale(1,.94,1),[0,-.028,.309],.94),n(e,Y(.389,.135,.357).rotateZ(.18),[0,1.274,.042],.72),n(e,Y(.375,.112,.361).rotateZ(-.24),[0,1.283,.09],.9);let r=u8(e,-.214,1.295,-.206);n(r,X(.116,.135,.44).scale(1,1,.43),[0,-.19,0],.78);let i=u8(r,0,-.39,0);n(i,X(.135,.126,.44).scale(1,1,.39),[0,-.2,0],.79);for(let e of[-.17,-.325])n(i,X(.14,.14,.075).scale(1,1,.44),[0,e,0],.35);let a=u8(e,.277,.79,.271);return a.rotation.set(0,.57,.1),n(e,yb(.093,.71,.065,.02).rotateZ(.8),[0,1.023,.266],.16),n(e,yb(.102,.78,.085,.02).rotateZ(.86),[0,1.02,-.267],.21),n(a,yb(.355,.31,.165,.04),[0,0,0],.32),n(a,yb(.365,.15,.097,.03),[0,.08,.063],.66),n(a,Y(.075,.083,.032),[0,0,.105],.14),n(a,Y(.05,.051,.027),[0,0,.135],.98),{scarf:r,fringe:i,...f8(t,n)}}function m8(e,t,n){n(t,Y(.28,.19,.282),[0,.129,-.034],.48),n(t,X(.272,.278,.084).rotateX(-.08),[0,.084,0],.75),n(t,Y(.235,.021,.155),[0,.074,.205],.39,!0),n(e,Y(.375,.15,.354),[0,1.245,.024],.45),n(e,yb(.64,.673,.344,.08),[0,1.04,-.343],.49),n(e,X(.155,.155,.79).rotateZ(Math.PI/2),[0,1.426,-.361],.74)}function h8(e){return e===`hood`?{trim:.73,wear({torso:e,head:t},n){let{scarf:r,fringe:i,eyes:a,gaze:o}=p8(e,t,n);return({phase:e,weight:t,sway:n,turn:s,time:c})=>{r.rotation.set(.62+t*(.48+Math.sin(e*2-.4)*.14),.32+.2*n,-.4),i.rotation.set(-.38+t*(.29+Math.sin(e*2-1.6)*.18),-.32,.19+n*.19),a.scale.y=Math.max(.08,Math.min(1,Math.abs(c%5.7-4.3)/.09)),o.position.x=s*.045}}}:e===`traveler`?{wear({torso:e,head:t},n,r){let i=xb(t,n,r);return m8(e,t,n),({time:e,speech:t})=>i(e,t)}}:{scale:[e===`trapper`?.98:.87,1.06,.93],coat:e===`lamplighter`?[1,1.26,1]:e===`homesteader`?[.9,.78,.9]:void 0,trim:.28,head:.9,wear({torso:t,head:n,limbs:r},i,a){let o=xb(n,i,a);Eb(e,t,n,i,a);let s=e===`trapper`||!a?void 0:g8(t,r[1],i);return e=>{o(e.time,e.speech),s?.(e)}}}}function g8(e,{side:t,arm:n,elbow:r},i){let a=e8(r,i);return({phase:i,weight:o})=>{let s=t*Math.cos(i-.22)*o;n.rotation.set(-.23+s*.17,0,.35),r.rotation.x=-.82+.1*s,a.quaternion.copy(e.quaternion).multiply(n.quaternion).multiply(r.quaternion).invert(),a.rotateX(.21*o*Math.sin(i-.56))}}function _8(t,n,r,i){r.scale&&t.scale.set(...r.scale);let a=u8(t,0,0,0);n(a,new Td(.245,.42,3,8),[0,.968,0],.48);let o=u8(a,0,1.16,0);n(o,d8(),[0,-.31,0],.51),r.coat&&o.scale.set(...r.coat),r.trim!==void 0&&n(o,d8(!0),[0,-.59,0],r.trim),n(a,Y(.422,.172,.305),[0,1.156,0],.56);let s=u8(a,0,1.6,0);r.head&&s.scale.setScalar(r.head),r.head&&r.head>1&&(s.position.y+=.6*(r.head-1));let c=[-1,1].map(e=>{let r=u8(a,e*.355,1.18,0);n(r,X(.13,.099,.31),[0,-.11,0],.52);let i=u8(r,0,-.24,0);n(i,X(.09,.113,.236),[0,-.097,0],.56),n(i,X(.114,.115,.071),[0,-.18,0],.71),n(i,Y(.084,.108,.099),[0,-.254,0],.31);let o=u8(t,e*.151,.77,0),s=u8(t,e*.151,.43,0),c=u8(t,e*.151,.095,0);return n(o,X(.124,.096,.398),[0,-.17,0],.43),n(s,X(.099,.078,.377),[0,-.17,0],.51),n(s,X(.122,.105,.086),[0,-.174,0],.63),n(c,Y(.114,.097,.192),[0,0,.046],.47),{side:e,arm:r,elbow:i,thigh:o,shin:s,boot:c}}),l=r.wear({torso:a,coat:o,head:s,limbs:c},n,i),u=c[0];return{pose:(t,n,r=0,i=0,d=0,f=0)=>{let p=Math.sin(t)*n,m=(1-n)*Math.sin(i*1.65),h=Math.sin(t)**2*n*.055+.014*m;a.position.set(p*.052,h,-.082*n),a.rotation.set(.092*n,Math.cos(t)*n*.105,-p*.035),s.rotation.set(-.19-.063*n-.024*m,r-a.rotation.y*.65,p*.038),o.rotation.x=.096+n*(.048+.036*Math.sin(2*t-.55)),o.rotation.z=.071*p;for(let{side:e,arm:r,elbow:i,thigh:a,shin:o,boot:s}of c){let c=e*Math.cos(t-.22)*n;r.rotation.set(.09+c*.44,0,e*(.14-n*.06)),i.rotation.set(-.25+.15*c,0,0);let l=l8(t,e,n);s.position.y=l.y,s.position.z=l.z,s.rotation.x=l.tilt,a.position.y=.77+h;let u=a.position.y-l.y;o.position.z=l.z/2+u*l.bend,o.position.y=a.position.y-u/2+l.z*l.bend,v8(a,o),v8(o,s)}let{arm:g,elbow:_}=u;g.rotation.x=e(g.rotation.x,-2.05+.05*p,f),g.rotation.z=e(g.rotation.z,.12,f),_.rotation.x=e(_.rotation.x,-.12,f),l?.({phase:t,weight:n,sway:p,turn:r,time:i,speech:d})},hand:u8(u.elbow,0,-.29,.03)}}function v8(e,t){let n=e.position.y-t.position.y,r=e.position.z-t.position.z;e.rotation.x=Math.atan2(r,n),e.scale.y=Math.hypot(n,r)/.34}function y8(e,t){t(e,Y(.205,.23,.4),[0,.37,0],.44),t(e,Y(.19,.19,.18),[0,.61,.32],.48),t(e,X(.055,.12,.24).rotateX(Math.PI/2),[0,.58,.5],.36);let n=u8(e,0,.4,-.29);t(n,Y(.1,.13,.32).rotateX(.55),[0,.15,-.22],.42);let r=[];for(let n of[-1,1]){t(e,X(0,.1,.21),[n*.105,.8,.29],.43);for(let i of[-1,1]){let a=u8(e,n*.13,.31,i*.235);t(a,X(.08,.055,.31),[0,-.155,0],.39),r.push({hip:a,direction:i*n})}}return(e,t)=>{let i=t?Math.cos(e*3):0;n.rotation.y=i*.32;for(let{hip:e,direction:t}of r)e.rotation.x=t*i*.58}}function b8(e,t){t(e,Y(.21,.225,.39),[0,.69,-.08],.44),t(e,X(.075,.12,.52).rotateX(.27),[0,.97,.19],.51),t(e,Y(.14,.13,.19),[0,1.25,.27],.57),t(e,X(.02,.075,.42).rotateX(Math.PI/2),[0,1.23,.58],.44);let n=[-1,1].map(n=>{t(e,Y(.095,.17,.34).rotateX(-.28),[n*.16,.72,-.18],.24);let r=u8(e,n*.105,.55,0);return t(r,X(.055,.045,.55),[0,-.275,0],.41),r});return(e,t)=>{let r=t?Math.cos(e*2)*.32:0;n[0].rotation.x=r,n[1].rotation.x=-r}}function x8(e,t,{showBehind:n=!1,portrait:r=!1,look:i=`hood`,dress:a={},amber:o=!0}={}){let s=J.Figure,c=new tc,l=[c],u=new sb,d=new sb,f=new sb,p=[],m=r?1:e===`traveler`?.8:e===`person`?a.shade??.76:1,h=(e,t,i,a,s,c)=>{c||(a*=m),l.includes(e)||l.push(e);let h=l.indexOf(e),g=new To().makeTranslation(...i);u.add(t,g,{albedo:a<.2?0:.27,emit:a,accent:o&&c},h),t.computeBoundingBox();let _=t.boundingBox;if(p.push({parent:e,box:_,place:g}),s||a<.2||r)return;let v=_.getSize(new H),y=g.clone().scale(new H(1+.16/v.x,1+.16/v.y,1+.16/v.z));d.add(t,y,{albedo:0},h),p.push({parent:e,box:_,place:y}),n&&f.add(t,g,{albedo:0,emit:.78},h)},{pose:g,hand:_}=e===`creature`?{pose:y8(c,h)}:e===`bird`?{pose:b8(c,h)}:_8(c,h,e===`person`?t8(a):h8(e===`traveler`?e:i),r);if(l.length>20)throw Error(`"${e}" has ${l.length} joints, more than 20`);c.updateMatrixWorld(!0);let v=p.reduce((e,{parent:t,box:n,place:r})=>e.union(n.clone().applyMatrix4(r.premultiply(t.matrixWorld))),new Tc),y=v.max.y,b=.5+Math.max(...[v.min,v.max].flatMap(({x:e,y:t,z:n})=>[Math.hypot(e,n),Math.abs(t-y/2)])),x={kind:s,batch:!0,joints:Array.from({length:20},(e,t)=>(l[t]??c).matrixWorld)},S=[[f,{...x,behindOnly:!0}],[d,{...x,backSide:!0}],[u,{...x,portrait:r}]];for(let[e,[n,r]]of S.entries()){if(!n.size)continue;let i=new ud(n.build(),_3(t,r));i.frustumCulled=!1,i.renderOrder=e+1,c.add(i)}return{group:c,pose:g,hand:_,height:y,reach:b}}var S8=112,C8={cols:S8,rows:S8},w8={originCol:0,originRow:0},T8=class{canvas;scene=new uc;camera=new ag(-.58,.58,.58,-.58,.1,10);items=new Map;frame=new s4(S8,S8);plate=document.createElement(`canvas`);output=new u4(this.plate);models=new Map;uniforms=m3(new H(1,0,0),new H(0,0,-1),new ab(0));constructor(e){this.canvas=e,e.width=e.height=S8,new ResizeObserver(([t])=>{let n=Math.round(t.contentRect.width*window.devicePixelRatio);n&&(e.width=e.height=n,this.print())}).observe(e),this.output.resize(C8,{width:560,height:560,ratio:1}),this.output.setAccent(D.orange),this.uniforms.uAmbient.value.set(.36,.6,.58)}draw(e,{item:t,look:n=`hood`,speaker:r,speech:i,outfit:a},o){if(e.setGrid(C8),t){let n=this.items.get(t);n||(n=new x6(t),this.items.set(t,n)),n.sync({item:t,angle:-.32,time:1},C8,o),u6(e.render(n.scene,n),w8,this.frame)}else{let t=i!==void 0,o=t?r?.id??`traveler`:n,s=r?.dress&&{...r.dress,pose:void 0},c=this.models.get(o);c||(c=x8(t?r?.visual??`traveler`:`figure`,this.uniforms,{look:n,dress:s,portrait:!0}),this.models.set(o,c)),this.scene.clear(),this.scene.add(c.group),c.pose(0,0,t?.06:.16,0,i),c.group.rotation.y=t?.26:-.55;let l=s?.size??1,u=a?1.06:t?(l<1?1.54:1.49)*l:n===`hood`?1.49:1.59;this.camera.position.set(0,u+.97,5),this.camera.lookAt(0,u,0),this.camera.zoom=a?.505:o===`hood`?1:1.16/l,this.camera.updateProjectionMatrix();let d={x:0,y:0,width:S8,height:S8};u6(e.render(this.scene,{camera:this.camera,viewport:d}),w8,this.frame)}this.output.draw(this.frame,0,0),this.print()}print(){let e=this.canvas.getContext(`2d`);e.imageSmoothingQuality=`high`,e.drawImage(this.plate,0,0,this.canvas.width,this.canvas.height)}};function E8(e){let{x:t,y:n=0,z:r,h:i}=e,a=e.type===`cylinder`?e.radius*Math.SQRT1_2:0,o=e.type===`cylinder`?{x:a,y:i/2,z:a}:{x:e.w/2,y:i/2,z:e.d/2};return{centre:{x:t,y:n+i/2,z:r},half:o}}function ex(e){return(e.props??[]).filter(e=>e.solid||e.casts).map(E8)}var tx=.1;function nx(e,t,n){let r=0;for(let i of t){if(!i.on)continue;let{radius:t,intensity:a,cone:o}=i.def,s={x:i.x-e.x,y:i.y-e.y,z:i.z-e.z},c=Math.hypot(s.x,s.y,s.z);if(c>=t||s.y<=0)continue;if(o){let[e,t,n]=o.direction;if(-(s.x*e+s.y*t+s.z*n)/(Math.hypot(e,t,n)||1)<c*Math.cos(o.degrees*Math.PI/360))continue}let l=1-.5/c;n.some(t=>rx(e,s,t,l))||(r+=a*(1-c/t))}return r}function rx(e,t,{centre:n,half:r},i){let a=0,o=i;for(let i of[`x`,`y`,`z`]){let s=n[i]-e[i]-(i===`y`?.03:0),c=(s-r[i])/t[i],l=(s+r[i])/t[i];a=Math.max(a,Math.min(c,l)),o=Math.min(o,Math.max(c,l))}return a<o}function ix(e,t=0,n=0,r=0){let i=new tc;return i.position.set(t,n,r),e.add(i),i}var ax=class{uniforms;stage=new tc;sky=ix(this.stage);constructor(e){this.uniforms=e,this.stage.rotation.y=Math.PI/4,this.sky.rotation.x=-Ee}mesh(e,t,n,r,i,a,o=0,s=!1,c){let l=new ud(t,_3(this.uniforms,{kind:J.Prop,albedo:a,emit:o,accent:s,grain:o?0:.17,...c}));return l.position.set(n,r,i),e.add(l),l}block(e,t,n,r,i,a,o,s,c=0,l=!1){return this.mesh(e,new wd(i,a,o),t,n,r,s,c,l)}hoop(e,t,n,r,i=!1,a=Math.PI*2){return this.mesh(e,new vm(t,n,6,100,a),0,0,0,.28,r,i)}secret(e,t,n,r){return this.mesh(e,new wd(t,n,r),0,0,0,0,0,!1,{secret:!0})}onWater(e,t,n,r,i=!1){let a=this.mesh(e,t,0,n,0,0,r,i,{reflection:!i&&`calm`});return v3(a),a}threshold(e,t,n,r=0){let i=ix(this.stage,e,r,t);for(let e of[-1,1]){let t=n?2.28:.68;this.block(i,e*.83,t/2,0,.26,t,.42,1.55,.19),this.block(i,e*.83,t,0,.25,.14,.43,0,.88,n)}return n&&this.block(i,0,2.49,0,2.14,.28,.56,2.47,.14),this.block(i,0,.024,0,1.53,.048,.13,0,n?.84:.32,n),i}stars(e){let t=[],n=[];for(let r=0;r<e;r++){let e=a(r,22)*36-18,i=a(9,r)*32-13,o=-33+a(r,32)*6,s=.043+a(13,r)**4*.057;(r%4?t:n).push(e-s,i-s,o,e+s,i-s,o,e,i+s,o),r%94==0&&(this.block(this.sky,e,i,o,.13,.41,.09,0,.81),this.block(this.sky,e,i,o,.33,.13,.09,0,.82))}for(let e of[t,n]){let n=new su;n.setAttribute(`position`,new G(e,3)),n.computeVertexNormals(),this.mesh(this.sky,n,0,0,0,0,e===t?.42:.89)}}debris(e,t,n,r){let i=ix(e);for(let e=0;e<t;e++){let o=2*Math.PI*e/t,s=n*(.86+a(e,17)*.29),c=r*(a(e,33)-.5),l=.07+.26*a(e,14)**2,u=this.mesh(i,new fm(l),s*Math.cos(o),c,s*Math.sin(o),2.2,.08);u.rotation.set(e*3,e,o),u.scale.y=1.7}return i}platform(e,t,n){return this.mesh(this.stage,new ef(e,e*.93,t,72),0,.012-t/2,0,n)}};function ox(e,t){return{x:(t+e)*Math.SQRT1_2,z:(t-e)*Math.SQRT1_2}}function sx(e,t,n,r,i,a,o){return{id:e,...ox(t,n),radius:1.32,to:i,entry:a,sound:`compass`,prompt:{action:r,y:e===`forward`?2.1:o?1.34:.75,width:o?2.15:1.76,notice:e===`forward`?12:1.5,anchor:o}}}var cx={top:.185,x:.065,z:.106},lx=[{id:`outer`,radius:3.26,...ox(-3.1,.86)},{id:`middle`,radius:2.38,...ox(0,.86)},{id:`inner`,radius:1.5,...ox(3.1,.86)}],ux={flag:`meridian`,start:[3,2,1],goal:[2,3,0]},dx=e=>(e%4+4)%4;function fx({start:e,goal:t}){let n=dx(t[1]-e[1]);return[dx(t[0]-e[0]-n),n,dx(t[2]-e[2]-n)]}function px(e,t){let n=()=>[0,0,0].map(()=>Math.floor(e()*4)),r=e=>e.every(t=>t===e[0]);for(;;){let e={flag:t,start:n(),goal:n()},i=fx(e);if(i[1]>0&&i[0]+i[1]+i[2]>=4&&!r(e.start)&&!r(e.goal))return e}}var mx=({flag:e},t)=>[`${e}/${lx[t].id}/quarter`,`${e}/${lx[t].id}/half`];function hx({flags:e,zone:t},n){let r=t.rings,[i,a]=mx(r,n).map(t=>Number(e.get(t)??!1));return dx(r.start[n]+i+2*a)}function gx({id:e},t){let{flags:n,zone:r}=t;if(lx.forEach((t,i)=>{if(e!==`middle`&&e!==t.id)return;let[a,o]=mx(r.rings,i),s=n.get(a)??!1;n.set(a,!s),s&&n.set(o,!n.get(o))}),!lx.every((e,n)=>hx(t,n)===r.rings.goal[n]))return!1;for(let e of[...lx.map(e=>e.id),`gate`])t.setLight(e,!0);return!0}var _x={x:17.6,z:0},vx=.62,yx=1.2,bx=.8;function xx(e,t){let n=ix(e.stage,(_x.x-_x.z)*Math.SQRT1_2,0,(_x.x+_x.z)*Math.SQRT1_2),r=ix(n);r.rotation.x=-Ee,r.scale.setScalar(vx);let i=lx.map(({radius:n},i)=>{let a=ix(r);return a.rotation.z=-t.zone.rings.goal[i]*Math.PI/2,e.onWater(a,new vm(n,.08,6,100),0,.5),e.onWater(a,new wd(.38,.62,.2),n,1,!0),a}),a=t.time,o=0;return(e,t)=>{o=e.isLit(`lamp`)?0:o+e.time-a,a=e.time,n.rotation.y=t*Math.PI/2,i.forEach((e,t)=>{e.visible=o>yx+t*bx})}}var Sx=4;function Cx(e,t){e.stars(790),e.platform(5.3,.69,1.25);for(let t of[4.86,5.16]){let n=e.hoop(e.stage,t,.076,.39);n.rotation.x=Math.PI/2}e.block(e.stage,0,.025,.86,6.2,.036,.17,0,.52),e.threshold(0,4.34,!1);let n=e.threshold(0,-3.48,!0),r=ix(e.sky,0,6.48,-10);r.scale.setScalar(.89),e.hoop(r,3.67,.055,.48),e.hoop(r,.69,.11,.71);let i=e.mesh(r,new fm(.37),0,0,0,.9,.76,!0),a=lx.map((n,i)=>{let a=ix(r),o=n.radius;e.hoop(a,o,.225,.18),e.hoop(a,o-.196,.065,.53),e.hoop(a,o+.196,.078,.71);for(let t=1;t<32-8*i;t++){let n=t*Math.PI*2/(32-8*i),r=e.block(a,-o*Math.sin(n),o*Math.cos(n),.22,.103,t%4==0?.42:.18,.12,0,t%4==0?.79:.42);r.rotation.z=n}e.block(a,0,o,.32,.23,.88,.2,0,1,!0);let s=ix(e.stage,(n.x-n.z)*Math.SQRT1_2,0,.86);e.mesh(s,new ef(.39,.56,1.05,8),0,.52,0,1.84);let c=ix(s,0,1.26);c.rotation.x=-Ee,e.mesh(c,new ef(.58,.58,.27,32),0,0,0,.24).rotation.x=Math.PI/2,e.hoop(c,.55,.082,.71);let l=ix(c,0,0,.12);l.rotation.z=-t.zone.rings.goal[i]*Math.PI/2,e.secret(l,.21,.68,.05).position.y=.44;let u=ix(c,0,0,.16);e.block(u,0,.2,0,.126,.55,.105,0,1,!0);let d=e.hoop(c,.533,.08,.98,!0);return d.position.z=.09,{ring:n,rotor:a,hand:u,lit:d,at:hx(t,i)}}),o=t.time,s=Number(t.isLit(`gate`));return e=>{let t=e.time-o;o=e.time,n.visible=e.isLit(`gate`),n.visible&&(s=Math.min(1,s+t*.85)),i.rotation.y=e.time*.39,i.scale.y=1+s*2.4;for(let[n,r]of a.entries()){let{ring:i,rotor:a,hand:o,lit:c}=r,l=hx(e,n);r.at=dx(l-r.at)<=t*Sx?l:r.at+t*Sx,a.rotation.z=o.rotation.z=-r.at*Math.PI/2,c.visible=e.isLit(i.id),a.rotation.y=s*(n-1)*1.08,a.rotation.x=s*(n===1?1:-.3)}}}function wx(e){e.stars(1900);let t=ix(e.sky,.77,4.91,-12);t.rotation.z=.29;let n=function(e){let t=new eh({glslVersion:sa,vertexShader:`
      out vec3 local;
      out vec3 facing;
      void main() {
        local = normalize(position);
        facing = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      in vec3 local;
      in vec3 facing;
      layout(location = 0) out vec4 cell;
      layout(location = 1) out vec4 accent;
      void main() {
        vec3 n = normalize(facing);
        vec3 p = normalize(local);
        float latitude = p.y + 0.019*sin(18.*p.x + 4.*p.z) * cos(15.*p.y);
        float belt = sin(32.*latitude) + 0.6*cos(76.*latitude) + 0.32*sin(175.*latitude);
        float sun = dot(n, normalize(vec3(-0.93,0.64,-0.12)));
        float level = floor(max(0.,sun)*7.) / 7.;
        float rock = belt < -0.55 ? 0.38 : belt < 0.4 ? 0.67 : 0.94;
        float value = min(1., level * rock * 1.35);
        if (sun > -0.13 && belt > 0.5) value += 0.046;
        if (n.z < 0.23 && sun > 0.) value = 0.66;
        if (n.z < 0.13) value = sun > -0.3 ? 0.93 : 0.26;
        cell = vec4(value, 0.21, ${J.Prop}. / 255., 1.);
        accent = vec4(0.);
      }`}),n=new ud(new _m(4.34,92,56),t);return e.add(n),n}(t),r=ix(t);r.rotation.x=-1.32;for(let[t,n,i]of[[5.12,.1,.73],[5.35,.29,.29],[5.75,.47,.49],[6.31,.19,.91],[6.61,.63,.24],[7.32,.13,.62],[7.81,.06,.55],[8.14,.09,.23]]){let a=e.mesh(r,new mm(t,t+n,140),0,0,0,0,i);a.material.side=2}let i=e.mesh(e.sky,new _m(.69,20,16),-5,6.83,-4,.16),a=ix(e.sky,-5,6.83,-4);e.hoop(a,.69,.054,.85,!0);let o=ix(t);e.mesh(o,new _m(.39,16,12),4.88,0,0,1.5,.17);let s=e.debris(ix(e.stage,0,-2.93,0),54,7.13,3.41),c=ix(e.stage);c.rotation.y=Math.PI/4,e.block(c,0,-.26,0,7.39,.5,7.39,1.2);for(let t=0;t<6;t++){let n=6.92-t*.99;e.block(c,0,-.91-t*.82,0,n,.68,n,1.78-t*.23)}for(let t of[-1,1])for(let n=0;n<3;n++){let r=3.46-n*.81,i=ix(e.stage,t*(3.4+n*1.91),0,-1.12+n*1.33);i.rotation.y=Math.PI/4,e.block(i,0,r*.5-1,0,.75,r+2,.75,1.9),e.block(i,0,r,0,.77,.11,.77,0,.77),e.block(i,0,r+.44,0,.75,.61,.75,1.76)}return e.threshold(0,4.45,!1),e.threshold(0,-3.35,!0),({time:e,player:t})=>{n.rotation.y=e*.023;let c=e*.092;o.rotation.z=c+2.33,i.position.x=a.position.x=-5.24+Math.sin(c)*.46,i.position.y=a.position.y=6.86+.38*Math.cos(c),r.rotation.x=-1.32+(t.x+t.z)*.022,s.rotation.y=.026*e}}function Tx(e){let n=ix(e.stage,0,.28,-3.36),r=[-1,1].map(t=>{let r=ix(n);r.rotation.y=t*-.14,e.block(r,0,3.95,0,2.39,7.86,1.9,2.63),e.block(r,t*1.19,3.56,0,.29,7.08,1.52,.64),e.block(r,-t*1.13,3.96,.96,.12,7.8,.08,0,.72),e.block(r,-t*1.2,3.89,.48,.09,7.44,.59,0,.79,!0);for(let t of[.56,1.12,6.6,7.32])e.block(r,0,t,0,2.42,.11,1.94,.04);for(let n of[1.55,1.84,2.21]){let i=ix(r,-t*1.22,4.05,.963);i.rotation.z=-t*Math.PI/2,e.hoop(i,n,n===1.84?.086:.065,n===1.84?.65:0,!1,Math.PI)}return{slab:r,side:t}}),i=ix(n,0,4,1.1);e.mesh(i,new _m(.62,32,16),0,0,0,.04),e.hoop(i,.68,.067,.95,!0);let a=e.debris(i,17,1.21,.52);a.rotation.z=.53;for(let t=0;t<9;t++)e.block(e.stage,0,.303,t*.79-2.22,1.57,.052,.71,1.06+t%2*.15);for(let t of[-1,1])for(let n=0;n<5;n++){let r=1.4+n*.55;e.block(e.stage,t*r,.31,0,.14,.05,7.53-n*1.12,.64)}return({time:e,player:n})=>{let o=t(1-Math.hypot(n.x+2.06,n.z+2.06)/5.5,0,1);for(let{slab:t,side:n}of r)t.position.x=n*(1.53+.76*o),t.position.y=o*.48+.07*Math.sin(e*.76+n);i.position.y=4+.17*Math.sin(.81*e),a.rotation.y=.21*e}}function Ex(e,t){e.stars(275),e.stage.rotation.y=0;for(let{id:n,x:r,y:i,z:a}of t.zone.interactables){if(n!==`forward`&&n!==`back`)continue;let t=e.threshold(r,a,n===`forward`,i);t.rotation.y=Math.PI/2}for(let{x:n,y:r,z:i,w:a,d:o,slope:s}of t.zone.decks)s||(e.block(e.stage,n,r-.43,i,a*.85,.28,o*.85,1.28),e.block(e.stage,n,r-1.18,i,a*.58,1.26,o*.58,.92),e.block(e.stage,n,r-2.31,i,a*.21,1.03,o*.21,.6));for(let{x:n,y:r,z:i,d:a,turn:o,depth:s}of t.zone.seams){let t=P({x:s,z:s},o),c=o===0?1:-1;for(let o of[0,1]){let l=ix(e.stage,n+t.x*o,r+s*o,i+t.z*o);for(let t of[-1,1])e.block(l,c*(o-.5)*.18,.02,t*(a/2-.34),.18,.055,.56,0,.82)}}e.sky.rotation.order=`YXZ`,e.sky.position.set(10.55,0,-2.34);let n=ix(e.sky,0,4.1,-25);n.scale.setScalar(.73);let r=[-1,1].map(t=>{let r=ix(n);r.rotation.set(.39,0,t===1?Math.PI:0,`ZXY`);for(let t=0;t<=22;t++){let n=t/22,i=.61+4.18*n,a=4.36-n*.8,o=ix(r,-Math.sin(i)*a,t*.32-3.36,a*Math.cos(i));if(o.rotation.y=-i,e.block(o,0,0,0,.69,.23,1.76,2.36),e.block(o,.28,.135,0,.14,.084,1.81,0,.78),t%4==0){let n=.39+t*.085;e.block(o,0,-n/2,.63,.37,n,.49,1.42),e.block(o,0,-n,.63,.37,.105,.51,0,.52)}}return r}),i=ix(n);e.mesh(i,new fm(.72),0,0,0,1,.66,!0).scale.y=1.61,e.hoop(i,1.31,.041,.53);let a=e.debris(n,19,1.46,1.2);for(let t of[-1,1])for(let n=0;n<7;n++){let r=t*(7.8+1.38*n),i=7.6+Math.sin(3.72*n+t)*1.82,a=ix(e.sky,r,i,-30+n);a.rotation.y=Math.PI/4,a.rotation.x=.37,e.block(a,0,4.4,0,1.33,8.8,1.33,.85),e.block(a,0,0,0,1.65,.34,1.65,2.41),e.block(a,0,-.67,0,.75,1.08,.75,1.29),e.block(a,0,-1.8,0,.13,1.38,.13,1.8)}return({time:t},n)=>{e.sky.rotation.y=Math.PI/4+n*Math.PI/2,i.rotation.y=t*.47,a.rotation.y=t*-.14;for(let e of r)e.rotation.y=-n*Math.PI/2}}function e5(e,{tiers:t,lean:n}){let{h:r,radius:i}=e,o=Math.round(113*e.x+197*e.z),s=[];for(let e=0;e<t;e++){let c=e/t,l=11-e,u=r/(t+1)*(1.1+.4*c),d=(r-u)*e/(t-1)-r/2,f=i*(1-c*.83),p=2*Math.PI/l,m=[n*(c+1/t),d+u,0];for(let t=0;t<l;t++){let r=p*t+e*1.7+o,i=f*(.72+a(o+e,t)*.36),l=(e,t,a)=>[n*c+Math.sin(r+e*p)*i*t,d+u*a,Math.cos(r+e*p)*i*t],h=l(-.66,.66,.18),g=l(.66,.66,.18),_=l(0,.52,.62),v=l(.08,1,a(o-e,t)*.21-.12);s.push(...m,...h,..._,..._,...h,...v),s.push(...m,..._,...g,..._,...v,...g)}}let c=new su;return c.setAttribute(`position`,new G(s,3)),c}var t5=[[-.5,.055,1],[-.36,.33,.8],[-.15,.48,.67],[.1,.5,.63],[.33,.45,.68],[.5,.34,.77]];function n5(e,t,n){let r=[],i=t5.map(([r,i,a])=>{let o=Math.max(0,i-.085),s=(i,a)=>[r*e,(a-.5)*t,i*n];return[s(i*.67,0),s(i,a),s(o,a),s(o*.67,.2),s(-o*.67,.2),s(-o,a),s(-i,a),s(-i*.67,0)]});for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e];for(let e=0;e<t.length-1;e++)r.push(...t[e],...n[e],...t[e+1]),r.push(...t[e+1],...n[e],...n[e+1])}let a=i[i.length-1];r.push(...a[0],...a[7],...a[1],...a[1],...a[7],...a[6]);let o=new su;o.setAttribute(`position`,new G(r,3));let s=[];for(let e=1;e<r.length;e+=3)s.push(0,r[e]/t+.5);return o.setAttribute(`uv`,new G(s,2)),o}var r5=7,i5=1.15,a5=Math.PI/4,o5=5,s5={x:0,y:0,z:0},c5=5.4,l5=class{world;iso;scene=new uc;steadyLight;uniforms;blockers;figures=[];pickups=new Map;vista;lightBodies=new Map;lantern;held=new H;panels=[];risers=[];constructor(e,t,n){this.world=e,this.iso=t;let{blocks:r}=e;if(this.blockers=new ab(e.bodies().length,r,e.lights.map(({def:e,x:t,y:n,z:r,previous:i})=>({at:{x:t,y:n,z:r},radius:e.id===`lantern`?A.lantern.hung.radius:e.radius,moves:!!(e.drift||i)}))),this.uniforms=m3(t.right,t.forward,this.blockers),this.buildSurfaces(),this.buildLights(),e.zone.vista){let t=new ax(this.uniforms);this.scene.add(t.stage),this.vista={shore:Tx,stairs:Ex,rings:Cx,orbit:wx,lake:xx}[e.zone.vista](t,e)}for(let{x:t,z:n,pickup:r}of e.zone.interactables??[]){if(!r||e.hasItem(r.item))continue;let i=b6[r.item](!0),a=r.item===`map`;i.scale.setScalar(a?.43:.33),i.rotation.set(a?-1.18:-1.06,a?.71:Math.PI/4,0,`YXZ`),i.position.set(t,r.y+(a?.153:.207),n),this.pickups.set(r.item,i),this.scene.add(i)}for(let t of e.bodies()){let{dress:r}=e.actors.find(e=>e===t)?.def??{},i=x8(t.visual,this.uniforms,{showBehind:t===e.player,look:n,dress:r,amber:e.zone.accent===`orange`});this.scene.add(i.group);let a=t.visual===`creature`||t.visual===`bird`,o=Number(this.isHolding(t)),s=a?void 0:{heading:t.facing,weight:0,look:0,lift:o};this.figures.push({...i,body:t,gait:s})}}changeLook(e){let t=this.figures.find(({body:e})=>e===this.world.player);this.scene.remove(t.group),t.group.traverse(b3),Object.assign(t,x8(`figure`,this.uniforms,{showBehind:!0,look:e,amber:this.world.zone.accent===`orange`})),this.scene.add(t.group)}update(r){for(let{mesh:e,y:n,light:i,depth:a}of this.panels){let o=this.world.isLit(i)?n-a:n;e.position.y+=t(o-e.position.y,-4*r,4*r),e.visible=e.position.y>n-a}for(let{body:i,gait:a}of this.figures){if(!a)continue;let{moving:o,facing:s,gaze:c}=i,l=u5(a.heading,s);a.heading=Math.abs(l)<.001?s:a.heading+l*n(16,r),a.weight=e(a.weight,Number(o),n(o?16:12,r)),Math.abs(a.weight-Number(o))<.001&&(a.weight=Number(o));let u=c===void 0?0:u5(a.heading,c);a.look=e(a.look,Math.abs(u)>2.4?0:t(u,-1.15,i5),n(5,r)),a.lift=e(a.lift,Number(this.isHolding(i)),n(9,r))}}isHolding(e){return e===this.world.player&&this.world.lantern?.hook===null}sync(t){this.vista?.(this.world,this.iso.turn);let n=new Set(this.world.lights.map(e=>this.world.holderOf(e)));for(let[r,{body:i,group:a,pose:o,hand:s,height:c,reach:l,gait:u}]of this.figures.entries()){let{previous:d,radius:f}=i;a.position.set(e(d.x,i.x,t),e(d.y,i.y,t),e(d.z,i.z,t)),a.rotation.y=u?.heading??Math.round(i.facing/a5)*a5,this.iso.snap(a.position);let{x:p,y:m,z:h}=a.position;if(a.visible=this.iso.shows({x:p,y:m+c/2,z:h},l),a.visible){let n=u?e(d.walked,i.walked,t):i.walked,r=u?Math.sin(i.facing-u.heading)*.39+u.look:0;o(n/A.player.stride*Math.PI,u?.weight??Number(i.moving),r,this.world.time,0,u?.lift)}let g=n.has(i)?s5:{x:f,y:c/2,z:f};this.blockers.setBody(r,{x:p,y:m+c/2,z:h},g),i===this.world.player&&(this.uniforms.uFeet.value.set(p,m,h,this.world.opening),a.updateWorldMatrix(!1,!0),s.getWorldPosition(this.held).y-=v6*A.lantern.body[1],this.raise(p,h))}for(let[e,t]of this.pickups)t.visible=!this.world.hasItem(e);let{time:r,lights:i,lantern:a,wave:o}=this.world;o?this.uniforms.uWave.value.set(o.x,o.y,o.z,(r-o.start)*o5):this.uniforms.uWave.value.w=0,this.uniforms.uTime.value=r;let{originCol:s,originRow:c,grid:l}=this.iso;this.uniforms.uParity.value=s+c&1,this.uniforms.uCell.value.set(d5(s,12),d5(c+l.rows-1,12)),i.forEach((n,i)=>{let s=n.def.id===this.steadyLight?0:n.def.flicker??0,c=n.on?1-s*f5(r,i):0;this.uniforms.uLightInfo.value[i].x=n.def.intensity*c;let l=n.previous??n,u=e(l.x,n.x,t),d=e(l.y,n.y,t),f=e(l.z,n.z,t);this.uniforms.uLightPos.value[i].set(u,d,f,n.def.radius),this.blockers.follow(i,{x:u,y:d,z:f});let p=this.lightBodies.get(n);if(!p||(p.material.uniforms.uEmit.value=c,n.def.id===o?.from&&(p.rotation.z=p5(r-o.start)),n!==a&&!n.def.drift))return;let{position:m}=n===a?this.lantern:p;m.set(u,d,f),n===a&&m.lerp(this.held,this.playerLift),this.iso.snap(m)})}get playerLift(){return this.figures.find(({body:e})=>e===this.world.player)?.gait?.lift??0}raise(e,n){for(let{mesh:r,y:i,depth:a}of this.risers){let o=t((c5-Math.hypot(r.position.x-e,r.position.z-n))/3.1000000000000005,0,1);r.position.y=i-this.iso.wholeRise(a*(1-o*o*(3-2*o)))}}dispose(){this.blockers.texture.dispose(),this.scene.traverse(b3)}buildSurfaces(){let{zone:e}=this.world;this.uniforms.uAmbient.value.set(e.ambient.x,e.ambient.top,e.ambient.z),this.uniforms.uDepth.value=e.depth??0;for(let t of e.grounds){let{albedo:e,grain:n}=t;this.add(g5(t),{kind:t.shape===`ellipse`?J.Grass:J.Ground,albedo:e,grain:n}).position.set(t.x,t.y??0,t.z)}for(let t of e.water??[]){let{albedo:e,grain:n}=t,r=this.add(g5(t),{kind:J.Water,albedo:e,grain:n});r.renderOrder=-2,r.material.stencilWrite=!0,r.material.stencilRef=1,r.material.stencilZPass=aa,r.position.set(t.x,p3,t.z)}this.buildProps(e.props??[])}buildProps(e){let t=new Map,n=new sb;for(let r of e){let{albedo:e,grain:i,crown:a,finish:o,rises:s,glow:c,accent:l,opens:u,secret:d,needs:f}=r,p=a?J.Needles:J.Prop,m=y5(r),h=v5(r);if(r.reflect&&n.add(m,_5.clone().multiply(h),{albedo:e}),s||r.lowerWith){let t=this.add(m,{kind:p,albedo:e,grain:i,finish:o});if(t.applyMatrix4(h),r.lowerWith){let e=r.lowerWith,n=t.position.y;this.panels.push({mesh:t,y:n,depth:r.h,light:e}),this.world.isLit(e)&&(t.position.y-=r.h,t.visible=!1)}else s&&this.risers.push({mesh:t,y:t.position.y,depth:s});continue}let g=`${p}/${o}/${u}/${d}/${f}`;t.has(g)||t.set(g,{options:{kind:p,finish:o,opens:u,secret:d,needs:f,batch:!0},batch:new sb}),t.get(g).batch.add(m,h,{albedo:e,grain:i,emit:c,accent:l})}for(let{options:e,batch:n}of t.values())this.add(n.build(),e);n.size&&this.addReflection(n.build())}addReflection(e){v3(this.add(e,{kind:J.Water,albedo:.12,grain:.23,reflection:!0}))}buildLights(){let{lights:e}=this.world,{uLightCount:t,uLightPos:n,uLightCone:r,uLightInfo:i}=this.uniforms;t.value=e.length,this.uniforms.uLantern.value=e.findIndex(({def:e})=>e.id===nn),e.forEach((e,t)=>{let a=e.def;if(n.value[t].set(a.x,a.y,a.z,a.radius),i.value[t].set(0,+!!a.accent,a.accentRadius??0,(a.body?.[1]??0)/2),a.cone){let[e,n,i]=a.cone.direction,o=Math.hypot(e,n,i)||1,s=Math.cos(a.cone.degrees*Math.PI/360);r.value[t].set(e/o,n/o,i/o,s)}else r.value[t].set(0,0,0,-1);if(a.body&&(!e.previous||e===this.world.lantern)){let[t,n,r]=a.body,i=a.id===nn,o=i?`lantern`:a.glass,s=o?h5(o,t,n,r):new wd(t,n,r),c=this.add(s,{glass:o,kind:J.Prop,albedo:o?.52:.05,accent:a.accent,opens:a.opens});if(c.position.set(a.x,a.y,a.z),this.lightBodies.set(e,c),a.slit){let{x:e,y:t,z:n,w:r,h:i,d:o}=a.slit,s=new ud(new wd(r,i,o),c.material);s.position.set(e,t,n),this.scene.add(s)}i&&(c.position.set(0,0,0),this.lantern=y6((e,t)=>this.add(e,t),c,n),this.scene.add(this.lantern))}})}add(e,t){let n=new ud(e,_3(this.uniforms,t));return this.scene.add(n),n}},u5=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),d5=(e,t)=>(e%t+t)%t;function f5(e,t){let n=Math.sin((Math.floor(e*r5)+t*31)*127.1)*43758.5453;return n-Math.floor(n)}function p5(e){return .42*Math.sin(e*6.5)*Math.exp(-e*.8)}var m5=[[.5,-1],[.5,-.9],[.37,-.7],[.31,-.34],[.2,-.1],[0,0]].map(([e,t])=>new V(e,t));function h5(e,t,n,r){return e===`bell`?new dm(m5,12).scale(t,n,r).translate(0,n/2,0):new ef(e===`shade`?.28:.5,e===`shade`?.5:.39,n,12,1,!0,-3*Math.PI/4).scale(t,1,r)}function g5(e){return e.shape===`ellipse`?new Ed(.5,48).rotateX(-Math.PI/2).scale(e.w,1,e.d):new pm(e.w,e.d).rotateX(-Math.PI/2)}var _5=new To().makeScale(1,-1,1).setPosition(0,2*p3,0);function v5(e){let{x:t,y:n,z:r}=E8(e).centre;return new To().makeRotationFromEuler(new cs(...e.rotation??[0,0,0])).setPosition(t,n,r)}function y5(e){switch(e.type){case`box`:return e.finish===`hull`?n5(e.w,e.h,e.d):new wd(e.w,e.h,e.d);case`cylinder`:return e.hoop?new vm(e.radius,e.h/2,6,40):e.crown?e5(e,e.crown):e.finish===`leaf`?new Ed(e.radius,18,0,Math.PI*1.79).rotateX(-Math.PI/2):new ef(e.topRadius??e.radius,e.radius,e.h,8);case`gable`:return b5(e)}}function b5({w:e,h:t,d:n,ridge:r}){let[i,a]=r===`z`?[e/2,n/2]:[n/2,e/2],o=t/2,[s,c,l]=[[-i,-o,a],[i,-o,a],[0,o,a]],[u,d,f]=[[-i,-o,-a],[i,-o,-a],[0,o,-a]],p=[[s,c,l],[d,u,f],[c,d,f],[c,f,l],[u,s,l],[u,l,f],[u,d,c],[u,c,s]],m=new su;return m.setAttribute(`position`,new G(p.flat(2),3)),r===`x`?m.rotateY(Math.PI/2):m}function x5(t,n){let r=Math.floor(t);return e(a(r,n),a(r+1,n),t-r)}function S5(e,t){return(x5(e*8,t)-.5)*.084+(x5(e*24,t)-.5)*.052+(x5(e*69,t)-.5)*.021+(x5(e*180,t)-.5)*.009}var C5=[...` .:*%=#@`].map(e=>i4.indexOf(e)),w5=i4.indexOf(`=`),T5=i4.indexOf(`-`),E5=i4.indexOf(`#`);function e7(e,n,r){let{cols:i,rows:o,glyphs:s,tones:c,overprint:l,overTones:u,surfaces:d}=e;for(let e=0;e<i;e++){let f=(e+n.originCol-i/2)*n.cellWidth,p=f+4.45,m=Math.abs(p),h=.62+Math.min(1.55,m*.21)+S5(f*.072,14)*14,g=.19+Math.min(1.32,m*.13)+S5(f*.07,37)*11;for(let f=0;f<o;f++){let _=f*i+e;if(d[_]!==J.Water&&d[_]!==J.Void)continue;let v=(o/2-f-n.originRow)*n.cellHeight-4.14,y=a(e,f);if(v<0){if(s[_]||d[_]!==J.Water||v<-7)continue;let t=a(f,17),n=x5(e*.23+.44*Math.sin(r*1.5+f),f),i=Math.abs(p+(t-.5)*(.85-v*.2)),o=1.59+.19*v-.44*i+n-1.22*t;if(o<.88)continue;s[_]=T5,c[_]=o4+(o>1.6?2:1),o>1.28&&(l[_]=o>1.83?E5:w5,u[_]=o4+(o>1.7?4:2));continue}let b=p*p+(v-2.09)**2<1.8**2,x=x5(p*.62,f>>1)+a(33,f)*.34,S=5.6-Math.min(2.15,m*.45)-v*.81+x;b&&(S=5.2+v*.85),x>.98&&v<3&&(S-=1.7),v<h&&(S=4.3-m*.34+y),v<g&&(S=2.2-m*.28+y),S<1&&y>.996&&(S=3.2);let C=t(Math.floor(S),0,7);s[_]=C5[C],c[_]=o4+(S>8?4:Math.max(0,C-4)),l[_]=C>3?b&&v>h?E5:T5:0,u[_]=C>3?o4+Math.min(4,C-2):0}}}var t7=400,n7=i4.indexOf(`.`),r7=i4.indexOf(`v`),i7=i4.indexOf(`o`),a7=i4.indexOf(`-`),o7=i4.indexOf(`'`),s7=i4.indexOf(`=`),c7=i4.indexOf(`#`),l7=i4.indexOf(`*`),u7=.95,d7=.4,f7=class{iso;particles=[];frame=null;constructor(e){this.iso=e}clear(){this.particles=[],this.frame=null}update(e,t){for(let e of this.particles)e.age+=t,e.col+=e.vCol*t,e.row+=e.vRow*t;this.particles=this.particles.filter(e=>e.age<e.life&&this.isNearScreen(e)),this.frame&&this.spawn(e,t)}draw(e){this.frame=e;for(let t of this.particles)t.type===`ripple`||t.type===`click`?this.drawRipple(e,t):this.drawPoint(e,t)}drop({col:e,row:t}){this.add({type:`click`,col:e,row:t,life:.54,size:Math.max(6,.82/this.iso.cellWidth)})}spawn(e,t){let{weather:n,water:r=[]}=e.zone,a=e=>Math.random()<e*t;if(a(n?.rain??0)){let e=this.randomCell();e.surface===J.Water?this.addRipple(e,d7):(e.surface===J.Ground||e.surface===J.Grass)&&this.add({type:`hit`,...e,life:.32})}if(a(r.reduce((e,t)=>e+(t.ripples??0),0))){let e=this.randomCell();e.surface===J.Water&&this.addRipple(e,u7)}if(this.particles.filter(e=>e.type===`speck`).length<(n?.specks??0)&&a(4)){let e=this.randomCell(),t=i(1,2.5);this.add({type:`speck`,...e,life:i(3,7),vCol:t,vRow:i(-.4,.4)})}for(let e of n?.smoke??[]){if(!a(8))continue;let{col:t,row:n}=this.iso.toAbsoluteCell(e);this.add({type:`smoke`,col:t+i(-1.5,1.5),row:n,life:i(2.5,7),vCol:i(.5,1.4),vRow:i(-3.8,-2.6)})}for(let{def:t,on:n,x:r,y:o,z:s}of e.lights){if(!n||!t.embers||!a(t.embers))continue;let e=this.iso.toAbsoluteCell({x:r,y:o+(t.body?.[1]??0)/2,z:s});this.add({type:`ember`,col:e.col+i(-1,2),row:e.row,life:i(.8,2),vCol:i(-1,1.6),vRow:i(-5,-3)})}}add(e){if(this.particles.length>=t7)return;let{type:t,col:n,row:r,life:i,surface:a,vCol:o=0,vRow:s=0,size:c=0}=e;this.particles.push({type:t,col:n,row:r,life:i,surface:a,vCol:o,vRow:s,size:c,age:0})}addRipple({col:e,row:t},n){this.add({type:`ripple`,col:e,row:t,life:n*1.9,size:n/this.iso.cellWidth})}randomCell(){let{cols:e,rows:t,surfaces:n}=this.frame,r=Math.floor(Math.random()*e),i=Math.floor(Math.random()*t);return{col:r+this.iso.originCol,row:i+this.iso.originRow,surface:n[i*e+r]}}isNearScreen({col:e,row:t}){let{originCol:n,originRow:r,grid:i}=this.iso;return e>n-10&&t>r-10&&e<n+i.cols+10&&t<r+i.rows+10}drawPoint(e,t){let n=t.age/t.life;if(t.type===`ember`)this.stamp(e,t.col,t.row,n<.4?o7:n7,a4);else if(t.type===`smoke`){if(Math.sin(t.age*4+t.life*40)<n*1.9-1)return;this.stamp(e,t.col,t.row,n<.3?o7:n7,n<.25?4:n<.6?3:2,void 0,0,!0)}else t.type===`speck`?Math.sin(t.age*5+t.life*40)>-.4&&this.stamp(e,t.col,t.row,n7,1):n<.26?this.stamp(e,t.col,t.row,r7,6,t.surface):n<.62?(this.stamp(e,t.col-1,t.row,o7,5,t.surface),this.stamp(e,t.col+1,t.row,o7,5,t.surface)):this.stamp(e,t.col,t.row,n7,2,t.surface)}drawRipple(e,t){let n=t.age/t.life,r=t.type===`click`,i=r?void 0:J.Water;if(t.age<.08){this.stamp(e,t.col,t.row,i7,r?8:5,i,r?c7:0),r&&(this.stamp(e,t.col,t.row-1,c7,8),this.stamp(e,t.col-1,t.row,o7,8),this.stamp(e,t.col+1,t.row,o7,8));return}let a=t.size*(r?n*(2-n):n),o=Math.max(1,Math.ceil(a*5)),s=r?8:n<.32?5:n<.75?2:0,c=this.iso.cellWidth/this.iso.cellHeight;for(let l=0;l<o;l++){if(n>.6&&l%3==0||r&&n>.8&&l%2==0)continue;let u=l/o*Math.PI*2,d=t.col+Math.cos(u)*a,f=t.row+Math.sin(u)*a*et*c,p=Math.abs(Math.sin(u))>.6,m=p?a7:n7;r&&n<.68&&(m=p?s7:l7),r&&n<.42&&(m=c7),r&&n>.8&&(m=n7);let h=r&&n<.6?c7:0;this.stamp(e,d,f,m,s,i,h)}}stamp(e,t,n,r,i,a,o=0,s=i===a4){let c=Math.round(t)-this.iso.originCol,l=Math.round(n)-this.iso.originRow;if(c<0||l<0||c>=e.cols||l>=e.rows)return;let u=l*e.cols+c,d=e.surfaces[u];(a===void 0||d===a)&&(s||d!==J.Void&&d!==J.Figure&&e.tones[u]!==a4)&&(e.glyphs[u]=r,e.overprint[u]=o,e.overTones[u]=0,e.tones[u]=i)}},p7=.62,m7=2.2,h7=.5,g7=class{minimap;waypoint;dial=new m4;bearing;portrait;look=Te();inspections=new Map;iso=new nb;pass=new r4;fx=new f7(this.iso);lastDestination;output;frame=new s4(1,1);target={cols:A.grid.cols,rows:A.grid.rows};world=null;pausedFrame=!1;view=null;turning={from:0,to:0,t:1,time:p7};reduced=window.matchMedia(`(prefers-reduced-motion: reduce)`);follow={x:0,y:0,z:0};previousFollow={x:0,y:0,z:0};constructor(e,t,n){this.minimap=new S4(n),t.on(`interact:enter`,({target:e})=>{this.view&&e.data?.steadyFlame&&(this.view.steadyLight=e.hook===void 0?e.light:nn)}),t.on(`interact:leave`,()=>{this.view&&(this.view.steadyLight=void 0)}),t.on(`player:shift`,e=>{for(let t of[this.follow,this.previousFollow])for(let n of[`x`,`y`,`z`])t[n]+=e[n]}),this.output=new u4(e,1),this.resize()}get grid(){return this.iso.grid}get targetGrid(){return this.target}project(e){let{col:t,row:n}=this.iso.toAbsoluteCell(e);return this.output.cellCentre(t-this.iso.originCol,n-this.iso.originRow)}pick(e,t,n=!1,r){let{world:i,iso:a}=this;if(!i)return;let{player:o}=i,s=this.project(o),c=Math.hypot(e-s.x,t-s.y)<=(n?14:7),l=c&&o.moving?void 0:this.thingAt(e,t,n,r);if(l)return St(l,o);if(c)return{x:o.x,y:o.y,z:o.z};let{col:u,row:d}=this.output.cellAt(e,t);return yt(i,{...a.groundAt(u,d),turn:a.turn})}thingAt(e,t,n,r){let i=this.world;if(!i)return;let[a,o,s]=n?[24,20,12]:[12,8,0],c,l=1;for(let n of i.interactables){let{prompt:u}=n;if(!u||!i.available(n))continue;let d=u.anchor??n,f=this.project({...d,y:u.y}),p=(u.width??0)/(2*this.iso.cellWidth),m=Math.max(a,this.output.cellCentre(p,0).x-this.output.cellCentre(0,0).x),h=Math.abs(e-f.x)/m;if(h>l||t<f.y-o)continue;let g=xt(i,d,n.y??i.heightAt(d.x,d.z),u.y)??(n.id===r?.id?u.y:void 0);g===void 0||t>this.project({...d,y:g}).y+(g===u.y?o:s)||(c=n,l=h)}return c}expandMap(){return this.minimap.expand(this.world,this.waypoint)}drawPortrait(e,t={}){this.portrait??=new T8(e),this.portrait.draw(this.pass,{look:this.look,...t},this.bearing),this.pass.setGrid(this.grid)}changeLook(e){this.look!==e&&this.view?.changeLook(e),this.look=e,N(e)}get buffers(){return this.pass.buffers}setTargetGrid(e){this.target=e,this.resize()}resize(){let e=this.output.resize(this.target);this.iso.setGrid(e,this.world?.zone.id,this.output.border,this.world?.zone.view),this.pass.setGrid(e),this.frame=new s4(e.cols,e.rows),this.fx.clear(),this.pausedFrame=!1}setWorld(e,t=!0){let n=!this.world&&e.zone.id===`night-clearing`;this.view?.dispose(),this.world=e,this.pausedFrame=!1,this.iso.setGrid(this.grid,e.zone.id,this.output.border,e.zone.view);let r=n?1:h7,i=e.turn-(t&&e.zone.turns&&!this.reduced.matches?r:0);Object.assign(this.turning,{from:i,to:e.turn,t:0,time:m7}),this.iso.setTurn(i),this.view=new l5(e,this.iso,this.look),this.fx.clear();let{x:a,y:o,z:s}=A.camera.fixed[e.zone.id]??e.player;Object.assign(this.follow,{x:a,y:o,z:s}),Object.assign(this.previousFollow,{x:a,y:o,z:s})}update(e,t){if(this.world){if(A.camera.fixed[this.world.zone.id]||(Object.assign(this.previousFollow,this.follow),tb(this.follow,this.world.player,e)),this.view?.update(e),this.turnView(e),this.fx.update(this.world,e),t&&t!==this.lastDestination){let e=t.y??this.world.heightAt(t.x,t.z);this.fx.drop(this.iso.toAbsoluteCell({...t,y:e}))}this.lastDestination=t}}turnView(e){let{turning:t,world:n}=this;if(n.turn!==t.to){let r=this.reduced.matches?e:p7;Object.assign(t,{from:this.iso.turn,to:n.turn,t:0,time:r})}t.t>=1||(t.t=Math.min(1,t.t+e/t.time),t.from!==t.to&&this.fx.clear())}render(t,n,r,i,a=!1){if(!this.world||!this.view||(this.output.fits()||this.resize(),a&&this.pausedFrame))return;this.pausedFrame=a;let{bearing:o,waypoint:s}=i;if(this.bearing=o,this.waypoint=s,this.minimap.show(this.world,!!n||!!r||a,s),this.dial.show(n||r||a?void 0:o,this.world.zone.accent),this.output.setAccent(D[r?`orange`:this.world.zone.accent]),r){let e=this.inspections.get(r.item);e||(e=new x6(r.item),this.inspections.set(r.item,e)),e.sync(r,this.grid,o),u6(this.pass.render(e.scene,e),e,this.frame),this.output.draw(this.frame,0,0);return}let{from:c,to:l,t:u}=this.turning;this.iso.setTurn(u<1?e(c,l,u*u*(3-2*u)):l),this.iso.aim(_7(this.previousFollow,this.follow,t)),this.view.sync(t),u6(this.pass.render(this.view.scene,this.iso),this.iso,this.frame),this.world.zone.vista===`shore`&&e7(this.frame,this.iso,this.world.time),this.fx.draw(this.frame),E4(this.frame,this.iso,n),this.output.draw(this.frame,this.iso.originCol,this.iso.originRow,this.iso.offsetX,this.iso.offsetY)}},_7=(t,n,r)=>({x:e(t.x,n.x,r),y:e(t.y,n.y,r),z:e(t.z,n.z,r)});function v7(e,{x:t,y:n=0,z:r,turn:i=0}){return e.map(e=>{let a=P(e,i),o={...e,x:t+a.x,y:n+(e.y??0),z:r+a.z};if(e.rotation||e.finish===`plank`||e.finish===`hull`)return{...o,rotation:y7(e.rotation??[0,0,0],i*Math.PI/2)};if(i%2==0||o.type===`cylinder`)return o;let s={w:o.d,d:o.w};return o.type===`gable`?{...o,...s,ridge:o.ridge===`x`?`z`:`x`}:{...o,...s}})}function y7([e,t,n],r){if(r===0)return[e,t,n];let[i,a]=[Math.cos(e),Math.sin(e)],[o,s]=[Math.cos(t),Math.sin(t)],[c,l]=[Math.cos(n),Math.sin(n)],[u,d]=[Math.cos(r),Math.sin(r)],f=[o*c,-o*l,s],p=[i*l+a*c*s,i*c-a*l*s,-a*o],m=[a*l-i*c*s,a*c+i*l*s,i*o],h=f.map((e,t)=>e*u+m[t]*d),g=m.map((e,t)=>e*u-f[t]*d),_=Math.asin(Math.max(-1,Math.min(1,h[2])));return Math.abs(h[2])>.9999999?[Math.atan2(g[1],p[1]),_,0]:[Math.atan2(-p[2],g[2]),_,Math.atan2(-h[1],h[0])]}var Z=(e,t,n,r,i,a,o,s={})=>({type:`box`,x:e,y:t,z:n,w:r,h:i,d:a,albedo:o,...s}),b7=2.3,x7=.27;function S7(e){let{w:t,d:n,h:r,roof:i,ridge:a=`x`,door:o,panes:s=[],chimney:c,albedo:l=2.2}=e,u=[Z(0,0,0,t,r,n,l,{finish:`siding`,grain:.24,solid:!0}),{type:`gable`,x:0,y:r,z:0,w:t+2*x7,h:i,d:n+2*x7,ridge:a,albedo:.86,grain:.5,finish:`shingles`},...[-1,1].flatMap(e=>[-1,1].map(i=>Z(e*(t/2-.05),0,i*(n/2-.05),.2,r,.2,3.2))),...E7(t,n,r,i,a)],d;if(c!==void 0){let[t,n]=a===`x`?[c,0]:[0,c],o=Z(t,r+i+.6,n,.68,.13,.68,2.6);u.push(Z(t,r+i-.5,n,.55,1.15,.55,1.5,{grain:.2}),o),[d]=v7([o],e)}o!==void 0&&u.push(...v7(e9,{x:o,z:n/2}));let{frames:f,lights:p}=w7(s,e);return{props:v7([...u,...f],e).map(e=>({...e,opens:!0})),lights:p,doorstep:C7(e),chimney:d&&{x:d.x,y:d.y+.2,z:d.z}}}function C7({x:e,z:t,d:n,door:r=0,turn:i=0}){let a=P({x:r,z:n/2+.62},i);return{x:e+a.x,z:t+a.z,facing:i*Math.PI/2}}function w7(e,{x:t,y:n=0,z:r,turn:i=0,w:a,d:o}){let s=[],c=[];for(let{side:l=0,at:u=0,up:d=.72,w:f=.92,h:p=.86,lit:m,off:h}of e){let e=l%2?a/2:o/2;if(s.push(...v7(t9(f,p,m===!0),{...T7(u,e,l),y:d,turn:l})),typeof m!=`string`)continue;let g=P({x:0,z:1},l+i),_=P(T7(u,e+.06,l),i);c.push({id:m,off:h,x:t+_.x,y:n+d+p/2,z:r+_.z,radius:3.6,intensity:.85,body:(l+i)%2?[.1,p,f]:[f,p,.1],accent:!0,cone:{direction:[g.x,-.5,g.z],degrees:100},opens:!0})}return{frames:s,lights:c}}function T7(e,t,n){return P({x:e,z:t},n)}function E7(e,t,n,r,i){let[a,o]=i===`x`?[t/2+x7,e/2+x7]:[e/2+x7,t/2+x7],s=Math.hypot(a,r)+.08,c=Math.atan2(r,a),l=[-1,1].flatMap(e=>[-1,1].map(t=>({type:`box`,x:t*a/2,y:n+r/2-.02,z:e*(o-.04),w:s,h:.15,d:.17,rotation:[0,0,-t*c],albedo:3.6})));return l.push(Z(0,n+r-.06,0,.2,.15,2*o+.1,2.7)),i===`z`?l:v7(l,{x:0,z:0,turn:1})}var e9=[Z(0,0,.03,.98,1.65,.08,0),Z(0,.06,.07,.8,1.55,.08,.8),Z(.27,.76,.17,.15,.15,.14,4.6),Z(-.56,0,.1,.17,1.68,.2,3.9),Z(.56,0,.1,.17,1.68,.2,3.9),Z(0,1.65,.1,1.3,.17,.22,3.7),Z(0,0,.24,1.3,.09,.46,2.1)];function t9(e,t,n){return[Z(0,0,.03,e,t,.07,0,n?{glow:.74,accent:!0}:{}),...[-1,1].map(n=>Z(n*(e/2+.06),-.04,.06,.13,t+.08,.16,b7)),Z(0,t,.06,e+.32,.12,.2,b7),Z(0,-.12,.1,e+.38,.12,.28,b7*.75),Z(0,0,.09,.1,t,.06,.3),Z(0,t*.46,.09,e,.09,.06,.3)]}function n9(e,{doorstep:t},n,r=0){return{id:e,x:t.x,z:t.z,y:r,radius:1.25,light:n,delay:1.5,sound:`knock`,prompt:{action:`Knock`,y:r+2.05,notice:3.4}}}function r9(e,{x:t,y:n=0,z:r,turn:i=0},a=2.45){let o=P({x:0,z:.42},i),s={x:t+o.x,y:n+a-.42,z:r+o.z};return{props:v7([{type:`cylinder`,x:0,y:0,z:0,h:.22,radius:.2,topRadius:.13,albedo:1.6,solid:!0},Z(0,0,0,.17,a+.1,.17,2.6),Z(0,a,.24,.13,.13,.72,2.8),{type:`cylinder`,x:0,y:a-.21,z:.42,h:.2,radius:.27,topRadius:.05,albedo:3}],{x:t,y:n,z:r,turn:i}),light:{id:e,...s,radius:4.7,intensity:1,body:[.36,.42,.36],glass:`lantern`,accent:!0,flicker:.08,embers:.3},switch:{id:e,x:t,z:r,y:n,radius:1.5,light:e,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:n+a+.5,notice:3.4}}}}function i9(e,t,n,r,i=0){let a=Math.abs(n-e)>Math.abs(r-t),o=Math.hypot(n-e,r-t),s=Math.max(1,Math.round(o/1.25)),[c,l]=[(e+n)/2,(t+r)/2];return[...Array.from({length:s+1},(a,o)=>Z(e+(n-e)*o/s,i,t+(r-t)*o/s,.18,.78+.09*(o*5%3),.18,1.7)),...[.24,.55].map((e,t)=>Z(c,i+e,l,a?o:.12,.13,a?.12:o,1.15,{solid:t===0}))]}function a9(e){return v7([Z(0,.36,0,1.7,.1,.46,2.1),Z(0,.05,-.15,1.5,.3,.16,.5,{solid:!0}),Z(0,.72,-.25,1.7,.28,.1,1.7),...[-.75,.75].map(e=>Z(e,0,-.22,.16,1,.16,1.9))],e)}function o9(e,t=5,n=3){let r=.27,i=Array.from({length:n},(e,n)=>Array.from({length:t-n%2},(e,i)=>({type:`cylinder`,x:(i-(t-1-n%2)/2)*r,y:.13+n*r*.87-.45,z:0,h:.9,radius:.135,rotation:[Math.PI/2,0,0],albedo:1.6+(i*7+n*5)%4*.5}))).flat();return v7([Z(0,0,0,t*r,n*r*.8,.7,.2,{solid:!0}),...i],e)}function s9({x:e,y:t=0,z:n,turn:r=0,rise:i,run:a,width:o},s=1.3){let c=Math.max(2,Math.round(i/.2)),l=a/c,u=Array.from({length:c},(e,t)=>Z(0,0,(t+.5)*l,o,i*(1-(t+.5)/c)+.02,l,t%2?s:s*.8,{grain:.06})),d=Array.from({length:c},(e,t)=>Z(0,0,(t+.5)*l,o-.02,i*(1-(t+1)/c-.36/a),l,0,{solid:!0})).filter(({h:e})=>e>.1),f=P({x:0,z:a/2},r),p=P({x:0,z:-i/a},r);return{props:v7([...u,...d],{x:e,y:t,z:n,turn:r}),deck:{x:e+f.x,y:t+i/2,z:n+f.z,surface:`ground`,slope:p,...r%2?{w:a,d:o}:{w:o,d:a}}}}var c9=(e,t,n,r,i,a,o=[0,0,0])=>({type:`cylinder`,x:e,y:t-i,z:n,radius:r,h:i*2,hoop:!0,rotation:o,albedo:a});function l9(e,t=3.5){let n=Math.floor(t/.36);return v7([...[-.43,.43].map(e=>Z(e,0,0,.15,t,.16,2.3)),...Array.from({length:n},(e,t)=>Z(0,.18+t*.36,0,.82,.11,.14,1.77))],e)}function u9(e,t=1.18,n=1.75){let r=[];for(let e of[-1,1]){let i=e*t;r.push(Z(i,0,0,.43,n,.5,1.19,{solid:!0,finish:`stone`,opens:!0}),Z(i,0,0,.62,.29,.68,1.62),Z(i,n-.13,0,.64,.21,.7,1.81,{opens:!0}))}for(let e=0;e<13;e++){let i=Math.PI*((e+.5)/13-.5),a=e===6,o=a?.65:.43;r.push(Z(Math.sin(i)*t,n+Math.cos(i)*t-o/2,0,Math.PI*t/13,o,a?.76:.5,a?2.56:1.25+e%3*.33,{rotation:[0,0,-i],opens:!0,finish:`stone`}))}return v7(r,e)}function d9(e,t,n,r){return Array.from({length:r},(r,i)=>{let a=(i%3-1)*.2,o=t+i*.156;return[Z(e,o,n,.62,.15,.46,.6,{rotation:[0,a,0]}),Z(e+.03,o+.03,n,.64,.09,.48,1.94,{rotation:[0,a,0]})]}).flat()}function f9(e,t,n,r,i=0){let a=[],o=Math.round(r/.76),s=Math.round(n/1.25);for(let c=0;c<o;c++){let l=s+c%2;for(let s=0;s<l;s++){let u=(c*17+s*7+c*s)%9;a.push(Z(e+((s+.5)/l-.5)*n,i-.21,t+((c+.5)/o-.5)*r,n/l-.045,.21,r/o-.04,.46+u*.041,{finish:`stone`,grain:.12}))}}return a}var p9=.46,m9=[Z(0,4.66,-1.8,4.64,.36,.41,1.42),...[-1,1].map(e=>Z(e*2.1,-.04,-1.8,.46,4.81,.5,1.36,{finish:`stone`,opens:!0})),c9(0,4.21,-1.8,.54,.13,1.96),{type:`cylinder`,x:0,z:-1.8,y:1.51,h:.66,radius:1.6,topRadius:1.09,albedo:2.16},{type:`cylinder`,x:0,z:-1.8,y:2.17,h:1.29,radius:1.09,topRadius:.82,albedo:1.26},{type:`cylinder`,x:0,z:-1.8,y:3.46,h:.47,radius:.82,topRadius:.42,albedo:1.74},...[1.53,2.22,3.04,3.31].map((e,t)=>c9(0,e,-1.8,[1.56,1.1,.94,.88][t],.085,2.72,[1.57,0,0])),{type:`cylinder`,x:0,z:-1.8,y:.92,h:.64,radius:.26,topRadius:.12,albedo:2.48},Z(0,.91,-.92,.1,.08,2.04,2.46,{rotation:[-.31,0,0]}),c9(0,.89,.16,.22,.055,2.29)],h9={id:`bell-cistern`,accent:`orange`,music:`Lake`,turns:!0,ambient:{top:.28,x:.14,z:.17},view:{width:16.4,height:14.3,headroom:8.7},spawn:{x:-3.21,z:1.55,facing:Math.PI*.65},entries:{well:{x:4.65,z:-2.11}},grounds:[],decks:[{x:.5,z:1.55,w:11.8,d:3.2,surface:`ground`,y:p9},{x:4.8,z:-2.3,w:3.2,d:4.5,surface:`ground`,y:p9}],water:[{x:0,z:0,w:27,d:25,albedo:.16,grain:.56,ripples:5}],props:[...m9.map(e=>({...e,reflect:!0})),...u9({x:-5.02,z:1.55,y:p9,turn:1},1.5),...f9(.5,1.55,11.8,3.2,p9),...f9(4.8,-2.3,3.2,4.5,p9),Z(.5,0,1.55,11.66,.37,3,1.25,{finish:`stone`}),Z(4.8,0,-2.3,3.07,.37,4.36,1.25,{finish:`stone`}),...l9({x:4.84,z:-4.17,y:p9},5.2),...[4.95,5.39].map(e=>c9(4.84,e,-4.17,1.2,.17,1.74,[1.57,0,0])),...[-6,-3,0,3,6].map(e=>Z(e,-.1,-6.9,1.22,6.73,1.31,.58,{finish:`stone`,reflect:!0}))],lights:[{id:`moon`,x:-1.45,y:4.5,z:.6,radius:6.82,intensity:.82},{id:`seep`,x:4.59,y:2.6,z:-.14,radius:5.8,intensity:.46},{id:`rope`,x:0,z:.14,y:1.39,radius:3.24,intensity:.62,accent:!0},{id:`well`,x:4.86,y:2.7,z:-3.58,radius:6.69,intensity:.91,off:!0,flag:`cistern/well`,accent:!0}],interactables:[{id:`tunnel`,x:-4.99,z:1.55,y:p9,radius:1.42,to:`old-aqueduct`,entry:`bell`,sound:`door`,prompt:{action:`Back to tunnel`,width:1.94,y:2.75,notice:1.65}},{id:`rope`,x:0,z:.39,y:p9,radius:1.62,handler:`ring-bell`,sound:`bell`,when:{light:`well`,on:!1},light:`well`,prompt:{action:`Ring the bell`,width:2.55,y:4.01,notice:5,anchor:{x:0,z:-1.26}}},{id:`well`,x:4.84,z:-4.06,y:p9,radius:1.4,to:`night-clearing`,entry:`well`,sound:`door`,when:{light:`well`,on:!0},prompt:{action:`Climb the well`,width:1.34,y:3.54,notice:8.9,standOff:.58}}],sounds:[{sound:`water`,x:0,z:-2,radius:16,volume:.72}],weather:{specks:8}},g9=1.72,_9=2.05,v9=2.6;function y9(e){let{w:t,d:n,floors:r,top:i,door:a,lit:o=[],lamp:s,blind:c=[],far:l=!1}=e,u=l?.8:1.25,d=_9+(r-1)*g9,f=[Z(0,0,0,t,d,n,u,{finish:`stone`,solid:!0}),...[-1,1].flatMap(e=>[-1,1].map(r=>Z(e*(t/2-.05),0,r*(n/2-.05),.2,d,.2,v9*.9))),Z(0,1.9299999999999997,0,t+.16,.12,n+.16,v9),Z(0,d-.06,0,t+.24,.14,n+.24,v9*1.2),...b9[i](t,d,n,u)];a!==void 0&&f.push(...v7(e9,{x:a,z:n/2}));let p=(e,t,n,r)=>e[0]===t&&e[1]===n&&e[2]===r,m=[0,1,2,3].filter(e=>!c.includes(e)).flatMap(e=>{let i=e%2?n:t,c=Math.max(1,Math.floor((i-.5)/1.12));return Array.from({length:r*c},(t,n)=>{let r=Math.floor(n/c),l=n%c,u=(l-(c-1)/2)*((i-.5)/c);if(!(e===0&&r===0&&a!==void 0&&Math.abs(u-a)<1))return{side:e,at:u,w:.66,h:r?.94:.8,up:r?_9+(r-1)*g9+.42:.82,lit:s&&p(s.at,e,r,l)?s.id:o.some(t=>p(t,e,r,l)),off:s?.off}}).filter(e=>e!==void 0)}),{frames:h,lights:g}=w7(l?m.filter(e=>e.lit):m,e);return{props:v7([...f,...h],e).map(e=>({...e,opens:!0,albedo:e.albedo*(l?.62:1)})),lights:g,doorstep:C7(e)}}var b9={steps:(e,t,n,r)=>{let i=.52,a=t=>e*(1-t/4)+(t?.16:0);return[{type:`gable`,x:0,y:t,z:0,w:e,h:4*i-.3,d:n-.4,ridge:`z`,albedo:.9,grain:.45,finish:`shingles`},...[-1,1].flatMap(e=>Array.from({length:4},(o,s)=>[Z(0,t+s*i,e*(n/2-.13),a(s),i,.3,r,{finish:`stone`}),Z(0,t+(s+1)*i,e*(n/2-.13),a(s)+.1,.11,.42,v9*1.25)])).flat(),Z(0,t+4*i,n/2-.13,.3,.55,.3,v9)]},gable:(e,t,n,r)=>{let i=e*.52,a=Math.hypot(e/2,i)+.1,o=Math.atan2(i,e/2);return[{type:`gable`,x:0,y:t,z:0,w:e+.3,h:i,d:n+.3,ridge:`z`,albedo:.9,grain:.45,finish:`shingles`},...[-1,1].flatMap(r=>[-1,1].map(s=>Z(s*e/4,t+i/2-.04,r*(n/2+.13),a,.16,.17,3.4,{rotation:[0,0,-s*o]}))),Z(0,t+i-.06,0,.2,.15,n+.4,v9),Z(-e*.24,t+i*.3,-n*.2,.5,i,.5,r*.7,{finish:`stone`}),Z(-e*.24,t+i*1.3,-n*.2,.62,.13,.62,v9)]},flat:(e,t,n,r)=>[Z(0,t,0,e-.2,.1,n-.2,.5,{grain:.5}),...[-1,1].map(i=>Z(0,t+.08,i*(n/2-.1),e,.62,.22,r,{finish:`stone`})),...[-1,1].map(i=>Z(i*(e/2-.1),t+.08,0,.22,.62,n,r,{finish:`stone`})),...[-1,1].map(r=>Z(0,t+.7,r*(n/2-.1),e+.2,.12,.34,v9*1.25)),...[-1,1].map(r=>Z(r*(e/2-.1),t+.7,0,.34,.12,n+.2,v9*1.25)),Z(e*.22,t+.08,-n*.18,.6,1.5,.6,r*.7,{finish:`stone`}),Z(e*.22,t+1.58,-n*.18,.72,.13,.72,v9)]};function x9(e,t,n,r,i){return[Z(e,0,t,n,r,n,.95,{finish:`stone`,grain:.3}),Z(e,r,t,n+.34,.2,n+.34,1.5,{grain:.25}),{type:`cylinder`,x:e,z:t,y:r+.2,h:n*1.25,radius:n*.6,topRadius:.05,albedo:.9,grain:.4},Z(e,r+.2+n*1.2,t,.16,.7,.16,1.6),...i===void 0?[]:[Z(e+.1*n,r*i,t+n/2,.34,.6,.08,0,{glow:.55,accent:!0}),Z(e+n/2,r*(i-.16),t-.1*n,.08,.6,.34,0,{glow:.55,accent:!0})]]}function S9(e,t,n,r,i){let a=Math.abs(n-e)>Math.abs(r-t),o=Math.hypot(n-e,r-t),[s,c]=[(e+n)/2,(t+r)/2],l=Math.max(1,Math.round(o/2.4)),u=(e,t=0)=>a?[o+t,e]:[e,o+t],[d,f]=u(.2),[p,m]=u(.32,.06);return[Z(s,i,c,d,.74,f,1.5,{finish:`stone`,solid:!0}),Z(s,i+.74,c,p,.12,m,2.1),...Array.from({length:l+1},(a,o)=>Z(e+(n-e)*o/l,i,t+(r-t)*o/l,.36,.98,.36,1.9))]}var C9=(e,t,n)=>e<t?n*Math.sqrt(1-(e/t)**2):0,w9=(e,t,n,r=.7)=>[Z(e,n,t,r,r,r,1.5,{solid:!0}),Z(e,n+r-.04,t,r+.08,.08,r+.08,2.2),...[-1,1].flatMap(i=>[Z(e+i*(r/2-.05),n,t+r/2,.15,r,.08,2.1),Z(e+r/2,n,t+i*(r/2-.05),.08,r,.15,2.1)])],T9=(e,t,n)=>[{type:`cylinder`,x:e,y:n,z:t,h:.86,radius:.36,albedo:1.5,solid:!0},...[.14,.6].map(r=>({type:`cylinder`,x:e,y:n+r,z:t,h:.1,radius:.4,albedo:2.3})),{type:`cylinder`,x:e,y:n+.84,z:t,h:.06,radius:.31,albedo:.7}],E9=(e,t,n)=>[Z(e,n+.72,t+.45,.12,.12,.95,1.9),Z(e,n,t+.55,.12,.6,.62,2.6),Z(e,n+.6,t+.55,.1,.14,.14,1.6)],eS=[c9(0,2.87,-1.56,1.58,.085,2.45,[0,.79,0]),c9(0,2.87,-1.56,1.38,.07,1.83,[1.18,.15,0]),c9(0,2.87,-1.56,1.02,.068,2.08,[-.5,-.52,0]),Z(0,2.71,-1.56,.09,2.9,.09,1.5),...[-1,1].map(e=>Z(e*1.12,0,-1.56-e*1.12,.11,2.94,.11,1.68))];for(let e=0;e<24;e++){let t=e*Math.PI/12;eS.push(Z(1.15*Math.cos(t),2.82+1.62*Math.sin(t),-1.56-1.15*Math.cos(t),.13,.125,.13,e%3?2.8:4.15))}var tS=[];for(let e of[-1.97,-.82,.33,1.48]){tS.push(Z(-3.94,0,e,.78,2.68,1.12,.52,{solid:!0}));for(let t of[.24,1,1.76,2.53])if(tS.push(Z(-3.65,t,e,.65,.11,1.16,1.34)),t<2.5)for(let n=0;n<5;n++)tS.push(Z(-3.46,t+.1,e+n*.19-.38,.21,.56-(n+t)%3*.071,.15,.91+n%3*.45))}var nS={id:`chart-room`,accent:`orange`,music:`Lake`,view:{width:13.12,height:11.5,headroom:6.98},ambient:{top:.26,x:.15,z:.15},spawn:{x:-1.8,z:1.66,facing:Math.PI*.79},grounds:[],decks:[{x:0,z:0,w:8.55,d:7,y:0,surface:`ground`}],props:[...f9(0,0,8.55,7),...eS,...tS,Z(0,0,-3.6,8.86,2.85,.24,.6,{finish:`stone`}),...[-2.89,-.64,1.61,3.99].map(e=>Z(e,0,-3.38,.31,3.19,.4,1.38)),...u9({x:-2,z:3.32},1.02,1.48),Z(.14,.77,-.78,3.51,.18,1.6,.32,{solid:!0,finish:`plank`}),...[-1.42,1.64].flatMap(e=>[-1.4,-.18].map(t=>Z(e,0,t,.18,.8,.18,1.7))),...d9(-1.1,.95,-.94,3),...[.88,1.16,1.44].map(e=>({type:`cylinder`,x:e,y:.54,z:-.7,radius:.124,h:1.09,rotation:[1.57,.2,0],albedo:1.65})),...w9(3.46,-2.47,0,.92),...d9(3.41,.96,-2.35,3),...[.43,.77,1.17].map(e=>({...c9(1.97,.03,1.69,e,.047,0,[1.57,0,0]),secret:!0}))],lights:[{id:`sun`,x:0,y:2.85,z:-1.56,body:[.56,.58,.56],glass:`lantern`,intensity:1.04,radius:5.64,accent:!0,flicker:.08,embers:.4},{id:`door`,x:-2,y:1.15,z:2.9,radius:3.35,intensity:.45}],interactables:[{id:`map`,x:.05,z:-.44,radius:1.54,pickup:{item:`map`,y:.95},sound:`compass`,prompt:{action:`Take map`,y:1.48,width:1.75,notice:5.8}},{id:`tunnel`,x:-2,z:3.22,radius:1.39,to:`old-aqueduct`,entry:`charts`,sound:`door`,prompt:{action:`Back to tunnel`,y:2.47,width:1.72,notice:1.5}}],weather:{specks:17}},rS=class{speaker;topics;world;questions;line;constructor(e,t,n,r){this.speaker=e,this.topics=n,this.world=r,this.line=t,this.questions=n.slice()}ask(e){let t=this.questions[e];t&&(this.line=t.answer,t.clue&&this.world.flags.set(`story/`+t.clue,!0),t.conclusion&&(this.topics[e]=t.conclusion),this.questions[e]=t.followUp??this.topics[e])}},iS={homesteader:`Your father used to leave that lamp in the window until both of us got home.`,trapper:`You saw the prints too? I’ve been looking for the right ones all night.`,lamplighter:`I watched you take that wick. The flame came back when the rain started.`,hood:`That’s the third time you’ve come up this path. The first time, you had company.`};function aS(e,t=`hood`){let{flags:n}=e,r=n.get(`traveler/met`);n.set(`traveler/met`,!0);let i=e.hasItem(`compass`),a=e.hasItem(`map`),o=n.get(`meridian/gate`),s=n.get(`story/home`)?`He’s gone in to dry his coat. I’ll leave the lamp on for you.`:o?`Since you came back, someone’s knocked twice on the inside of that door.`:n.get(`story/reply`)?`You’ve heard him too. Did he ever stop knocking?`:n.get(`story/knock`)?`Two knocks under a boat? Ask the keeper across the lake what to do.`:n.get(`cistern/well`)?`I heard the bell. Did you come up the well too? That was Eli’s way home.`:r?`I knew those footsteps.`:iS[t],c={label:`What did Eli say?`,answer:`He says he was only gone an hour. I think I’ll let him believe it.`},l={label:n.get(`story/reply`)?`Eli’s waiting for one knock.`:`Two knocks?`,answer:`Our old signal. He’d knock twice and wait for me to knock once. Will you try?`,followUp:{label:`Knock once.`,answer:`There. Listen. That’s my brother laughing. I’d forgotten how he snorts at the end.`,clue:`home`,conclusion:c}};return new rS(`Traveler`,s,[n.get(`story/home`)?c:o?l:{label:`Who are you waiting for?`,answer:`My brother Eli. He hid his map under the cabin, then went down to the water.`,clue:`eli`,followUp:{label:`How long has it been?`,answer:`Grass has grown through his tracks. You can still see them by lantern light.`}},i?{label:`Why does my compass keep turning?`,answer:a?`Eli made that needle. It puts you on his map and picks out the next crossing.`:`It’s looking for Eli’s map. Try the hatch by the cupboard. Follow the tracks below.`,followUp:{label:`Will it get me home?`,answer:`Walk all the way to the red lamp. The needle will turn back toward this cabin.`}}:{label:`How do I get to the lake?`,answer:`There’s a compass beside the bed in that cabin. Take it with you.`,followUp:{label:`Which way do I go from here?`,answer:`Any trail between the striped posts. At each fork, follow the colored end of the needle.`}},o?{label:`Have you seen those rings?`,answer:`Once, in the water. I looked up. There was nothing above me.`,followUp:{label:`Did your brother see them?`,answer:`He drew them on the back of his map. Three circles, one inside the next.`}}:{label:a?`What are the circles on the map?`:`Who saw your brother last?`,answer:`Eli carved three rings into a hull. Ask the boat mender down the village steps.`,followUp:{label:`What about the tracks?`,answer:`Take the lantern by the pond. Hold it low. His boots left a mark wherever the ground was soft.`}}],e)}var oS={"water-carrier":{name:`Water carrier`,greeting:`Hold this pail a moment. Tell me how many moons you see in it.`,again:`Down to one moon again. Must be getting late.`,questions:[{label:`Where did the water come from?`,answer:`The well. Ever since the rain, it tastes of lake water.`,followUp:{label:`How far is the lake?`,answer:`Down the steps, past the man patching his boat.`}},{label:`Who else noticed?`,answer:`Eli. He dropped a button in the well and found it on the jetty.`}]},neighbor:{name:`Old neighbor`,greeting:`Sit, if you like. The night is long enough.`,again:`There you are again.`,questions:[{label:`Did anyone pass this way?`,answer:`A boy with a folded map. Twice. The second time he was soaked to the skin.`,followUp:{label:`Going which way?`,answer:`Down to the lake. Both times.`}}]},sweeper:{name:`Sweeper`,greeting:`Watch your step. It’s only just clean.`,questions:[{label:`What are you sweeping?`,answer:`Wet pine needles. Every time the bell rings, there’s a trail of them.`,followUp:{label:`Where does it start?`,answer:`Inside a locked house, if you can believe it.`}}]},"lantern-child":{name:`Child`,greeting:`I can carry a light too.`,again:`Mine is still burning.`,questions:[{label:`Who taught you?`,answer:`Eli. When the bridge went away he showed me how to put it back with my light.`}]},"boat-mender":e=>({name:`Boat mender`,greeting:e.hasItem(`map`)?`I know those folds. Eli used to keep that map in his boot.`:`Mind the hull. Someone’s gone at it with a knife.`,again:e.flags.get(`story/knock`)?`Still knocking. Even with the boat up here on dry land.`:`Pass me that patch, will you?`,questions:[{label:e.flags.get(`story/eli`)?`Did Eli come this way?`:`Who cut the wood?`,answer:`Eli carved three rings in the keel. Then he put his ear to the wood.`,followUp:{label:`What did he hear?`,answer:`Two knocks from inside the hull. Ask the boat keeper across the lake.`,clue:`knock`}},{label:`Where can I see the rings?`,answer:`Walk to the red lamp on the jetty. Put it out and watch the water.`}]}),"passer-by":{name:`Passer-by`,greeting:`Good evening. If it still is.`,again:`You again. Good evening.`,questions:[{label:`What time is it?`,answer:`My watch stopped the second the lake went still.`}]},"boat-keeper":e=>({name:`Boat keeper`,greeting:`Easy with the oars. You’ll wake whoever’s underneath us.`,again:e.flags.get(`story/reply`)?`Remember. One knock when you get home.`:`Your boat’s where you left it.`,questions:[{label:e.flags.get(`story/knock`)?`Two knocks under the hull?`:`Who’s under the boat?`,answer:`Eli. Two knocks means he’s outside. Answer with one and he’ll know he’s home.`,clue:`reply`,followUp:{label:`Where should I answer?`,answer:`At the cabin. The long way round, through the rings. His sister will be waiting.`}},{label:`Is there another boat?`,answer:`Over the bridge and down the steps. It’ll take you to the split stones.`,followUp:{label:`What’s beyond them?`,answer:`Steps made of light. Bring your lantern.`}}]}),stallholder:{name:`Stallholder`,greeting:`Have a look. Looking is free.`,again:`Back for another look?`,questions:[{label:`What do you sell?`,answer:`Oil, wicks, glass. That bent needle’s the last of Eli’s work.`,followUp:{label:`Is it broken?`,answer:`Pointed to the lake all its life. Now it points at a door.`}}]},"lamp-keeper":e=>{let t=sS(e,`lamp-keeper`);return{name:`Lamp keeper`,greeting:`If one goes out, I light it again.`,again:t.every(t=>e.isLit(t))?`All of them burning. For now.`:`It’s dark somewhere. I’m on my way.`,questions:[{label:`How many are there?`,answer:`${cS(t.length)} on my round. More, if you count the ones in the water.`},{label:`And if I put one out?`,answer:`Then I’ll be right behind you.`}]}},listener:{name:`Someone at the rail`,greeting:`Listen. You can hear the water under the street.`,questions:[{label:`That tapping sound?`,answer:`Twice, a pause, then twice again. The boat keeper knows what it means.`,clue:`knock`}]},porter:{name:`Porter`,greeting:`Mind your back.`,again:`Still got a long way to go.`,questions:[{label:`What’s in the crate?`,answer:`A dry coat for a boy who never came off the boat.`}]},"talker-a":{name:`Someone with a basket`,greeting:`We were just leaving.`,again:`The bell’s rung three times since you left.`},"talker-b":{name:`Someone in a cap`,greeting:`We’ve been just leaving for an hour.`,again:`Has it been a whole night already?`},fisher:{name:`Someone fishing`,greeting:`Quiet. They can hear you.`,again:`They heard you.`,questions:[{label:`What’s down there?`,answer:`I hooked a brass button. Still had a bit of blue thread through it.`}]},runner:{name:`Child`,greeting:`You can’t catch me!`,again:`Too slow!`,questions:[{label:`Where’s the other boat?`,answer:`Race you over the bridge. It’s down the steps!`}]}},sS=({zone:{actors:e=[]}},t)=>[...new Set(e.find(e=>e.id===t)?.waypoints?.flatMap(e=>`light`in e&&e.light?[e.light]:[]))],cS=e=>[`None`,`One`,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`,`Nine`,`Ten`][e]??String(e);function lS(e,t,n){if(e===`traveler`)return aS(t,n);let r=oS[e];if(!r)throw Error(`Nothing written for "${e}" to say, see scenes/people.ts`);let{name:i,greeting:a,again:o=a,questions:s=[]}=typeof r==`function`?r(t):r,c=`people/${e}/met`,l=t.flags.get(c)?o:a;return t.flags.set(c,!0),new rS(i,l,s,t)}var uS=(e=2.25)=>({handler:`talk`,radius:2.1,prompt:{action:`Talk`,y:e,width:1,notice:3.4,standOff:1.1}}),dS={fir:{width:1.12,height:3.2,lean:0,tiers:5},spire:{width:.85,height:3.55,lean:-.14,tiers:6},broad:{width:1.3,height:2.4,lean:.32,tiers:4},bent:{width:1.27,height:2.85,lean:-.42,tiers:5}};function fS(e,t,n,r=`fir`){let{width:i,height:a,lean:o,tiers:s}=dS[r];return[{type:`cylinder`,x:e,z:t,h:.7*n,radius:.16,albedo:1.7,solid:!0},{type:`cylinder`,x:e,z:t,y:.48*n,h:a*n,radius:i*n,albedo:3.1,grain:.13,crown:{tiers:s,lean:o*n}}]}function pS(e,t,n){return{type:`cylinder`,x:e,z:t,y:.27*n,h:3*n,radius:n,albedo:1.62,grain:.32,crown:{tiers:5,lean:-.17*n}}}function mS(e,t=1){let n=.14,r=e.w>=e.d,i=r?e.w:e.d,a=Math.round(i/.5),o=i/a;return Array.from({length:a},(a,s)=>{let c=(s+.5)*o-i/2,l=e.y>0?s*7%5*.043:0;return{type:`box`,finish:`plank`,x:e.x+(r?c:0),y:e.y-n,z:e.z+(r?0:c),rotation:r?void 0:[0,Math.PI/2,0],w:o,h:n,d:(r?e.d:e.w)+l,albedo:t*(s%2?1:.76)}})}function hS(e,t,n,r=1.4){return{type:`box`,x:e,z:t,w:.17,h:n,d:.17,albedo:r}}var gS=[{type:`box`,x:0,z:0,y:.02,w:3.27,h:.72,d:1.27,finish:`hull`,reflect:!0,albedo:2.4},...[-.5,.66].map(e=>({type:`box`,x:e,z:0,y:.401,w:.27,h:.08,d:1.07,albedo:2.47})),{type:`box`,x:1.57,z:0,y:.46,w:.14,h:.12,d:.87,albedo:1.52},{type:`box`,x:.26,z:-.05,y:.485,w:2.23,h:.078,d:.099,rotation:[0,.18,0],albedo:1.58},{type:`box`,x:-1.13,z:.204,y:.485,w:.6,h:.078,d:.21,rotation:[0,.18,0],albedo:1.85}];function _S({x:e,y:t,z:n}){let r=t-.47;return[{type:`box`,x:e,z:n,w:.2,h:r,d:.2,albedo:3.4,solid:!0},{type:`box`,x:e,z:n,y:r,w:.42,h:.08,d:.42,albedo:1.2},{type:`cylinder`,x:e,z:n,h:.18,radius:.25,topRadius:.17,albedo:.68}]}function vS(e,t,n,r){return[{type:`cylinder`,x:e,z:t,y:r,h:.18,radius:.25,topRadius:.17,albedo:.68},{type:`cylinder`,x:e,z:t,y:n-.63,h:.16,radius:.15,topRadius:.39,albedo:1.45},{type:`box`,x:e,z:t,y:n-.52,w:.65,h:.085,d:.65,albedo:.48},{type:`cylinder`,x:e,z:t,y:n+.44,radius:.47,h:.095,albedo:1.38},{type:`cylinder`,x:e,z:t,y:n+.53,h:.24,radius:.47,topRadius:.09,albedo:3.3},{type:`cylinder`,x:e,z:t,y:n+.76,h:.13,radius:.09,albedo:3.1}]}var yS=.55,bS=2.75,xS=5.1,SS=s9({x:-2.9,y:yS,z:3.2,rise:2.2,run:3.9,width:2.6}),CS=s9({x:14.6,y:yS,z:0,turn:1,rise:2.2,run:3.9,width:2.8}),wS=function({from:e,to:t,z:n,width:r,y:i,hump:a}){let o=(t-e)/2,s=e+o,c=a/o,l=(t-e)/12,u=Array.from({length:12},(t,u)=>{let d=e+(u+.5)*l,f=Math.abs(d-s),p=i+a-f*c,m=C9(f,o-.5,i-.55);return[Z(d,m,n,l,p-m,r,1.5,{finish:`stone`}),Z(d,p-.02,n,l-.05,.05,r-.5,u%2?1.25:1,{grain:.15}),...[-1,1].flatMap(e=>[Z(d,p-.02,n+e*(r/2-.12),l,.76,.22,1.5,{finish:`stone`,solid:!0,reflect:!0}),Z(d,p+.74,n+e*(r/2-.12),l+.02,.12,.34,2.2),...m?[Z(d,m,n+e*(r/2+.01),l,.26,.08,2.4)]:[]])]}).flat(),d=e=>({x:s+e*o/2,z:n,w:o,d:r-.5,y:i+a/2,slope:{x:-e*c},surface:`ground`});return{props:u,decks:[d(-1),d(1)]}}({from:5.5,to:9.5,z:0,width:3.4,y:bS,hump:.4}),TS=function(e,t,n,r,i){let a=1.15,o=-7.4;return{deck:{x:o,z:n,w:10,d:a,y:r,surface:`wood`},props:[Z(o,r-.2,n,10,.2,a,1.2,{grain:.1,opens:!0}),Z(o,r+.42,-2.235,10,.12,.12,1.6,{opens:!0}),Z(o,r+.82,-2.235,10,.14,.16,2.3,{opens:!0}),...Array.from({length:6},(e,t)=>{let n=-12.3+9.8*t/5;return[Z(n,i,-2.255,.2,r-.2-i,.2,2,{opens:!0}),Z(n,r,-2.235,.18,.95,.18,1.9,{opens:!0}),Z(n,r-.62,-2.175-.3,.16,.5,.16,1.4,{opens:!0,rotation:[.7,0,0]})]}).flat()]}}(-12.4,-2.4,-2.75,xS,bS),ES={z:-5.2,y:bS,d:3.7},eC=[y9({...ES,x:-11,w:3.4,floors:3,top:`steps`,door:-.7,blind:[1],lit:[[0,2,1],[2,1,0]]}),y9({...ES,x:-7.35,w:3.8,floors:4,top:`gable`,door:.9,blind:[1,3],lit:[[0,3,0],[2,2,1]]}),y9({...ES,x:-3.75,w:3.3,floors:3,top:`flat`,door:-.6,blind:[3],lit:[[2,2,0]]}),y9({...ES,x:2.9,w:4.6,floors:3,top:`steps`,door:1.4,lit:[[0,1,0],[0,2,2],[1,1,1],[2,1,2]],lamp:{id:`window`,at:[0,0,0],off:!0}}),y9({...ES,x:11.5,w:3.6,floors:3,top:`gable`,door:.8,blind:[1],lit:[[0,1,1],[3,2,0],[2,1,1]]}),y9({...ES,x:14.95,w:3.2,floors:2,top:`steps`,door:-.6,blind:[3],lit:[[1,1,1],[2,1,0]]})],tC={z:-10.9,y:bS,d:3.4,far:!0},nC=[y9({...tC,x:-12.2,w:3.6,floors:3,top:`gable`,lit:[[0,2,1]]}),y9({...tC,x:-8.5,w:3.4,floors:4,top:`steps`,lit:[[1,3,0]]}),y9({...tC,x:-4.4,w:4.2,floors:4,top:`gable`,lit:[[0,3,1]]}),y9({...tC,x:.4,w:3.6,floors:3,top:`flat`}),y9({...tC,x:13.3,w:4,floors:4,top:`steps`,lit:[[0,3,2],[1,2,1]]})],rC={quay:r9(`quay`,{x:-6.2,y:yS,z:8.7}),steps:r9(`steps`,{x:-4.75,y:bS,z:2.55,turn:2}),square:r9(`square`,{x:-10.2,y:bS,z:2.6,turn:2}),"bridge-west":r9(`bridge-west`,{x:4.9,y:bS,z:2.3,turn:2}),"bridge-east":r9(`bridge-east`,{x:10.1,y:bS,z:-2.3}),landing:r9(`landing`,{x:20.2,y:yS,z:2.6,turn:1}),yard:r9(`yard`,{x:10.6,y:yS,z:7.6})},iC=function(e,t){let{x:n,y:r,z:i}=t,a=[[-.95,.3,.2],[-.62,.2,.17],[-.3,.36,.2],[.52,.24,.2],[.86,.4,.17]];return{props:v7([Z(0,0,0,2.7,.78,.66,1.4,{finish:`siding`,solid:!0}),Z(0,.78,0,2.9,.1,.84,2.3),...[-1.38,1.38].flatMap(e=>[Z(e,0,.3,.17,2.1,.17,1.9),Z(e,0,-1.35,.17,2.55,.17,1.9)]),...Array.from({length:7},(e,t)=>Z((t-3)*.44,2.28,-.5,.44,.1,2.05,t%2?.5:3.2,{rotation:[.24,0,0]})),...a.map(([e,t,n])=>({type:`cylinder`,x:e,y:.88,z:.06,h:t,radius:n*.6,topRadius:n*.38,albedo:1.8}))],t),light:{id:e,x:n-.02,y:r+1.72,z:i-.12,radius:3.9,intensity:.95,body:[.32,.38,.32],glass:`lantern`,accent:!0,flicker:.1}}}(`stall`,{x:.1,y:bS,z:-1.7}),aC=(e,t,n,r,i)=>({type:`box`,x:e,y:-.4,z:t,w:n,h:i+.38,d:r,albedo:1.45,finish:`stone`,casts:!0}),oC=(e,t,n,r)=>[aC(e,t,n,r,bS),{type:`box`,x:e,z:t,w:n-.04,h:2.45,d:r-.04,albedo:0,solid:!0}],sC={id:`city`,accent:`orange`,music:`Lake`,turns:!0,view:{width:12.6,height:15.6,headroom:10.6},ambient:{top:.1,x:.034,z:.058},spawn:{x:-9.4,y:yS,z:7.6,facing:Math.PI*.75},entries:{quay:{x:-9.4,y:yS,z:7.6,facing:Math.PI*.75},landing:{x:19.8,y:yS,z:0,facing:-Math.PI/2}},grounds:[{x:-3.7,z:6.3,y:yS,w:18.4,d:6.2,albedo:.9,grain:.6},{x:-3.7,z:0,y:bS,w:18.4,d:6.4,albedo:.9,grain:.36},{x:12.05,z:0,y:bS,w:5.1,d:6.4,albedo:.9,grain:.36},{x:15.25,z:6.3,y:yS,w:11.5,d:6.2,albedo:.9,grain:.6},{x:17.8,z:-.4,y:yS,w:6.4,d:7.2,albedo:.9,grain:.6}],water:[{x:4,z:18.9,w:52,d:19,albedo:.12,grain:.49,ripples:2},{x:7.5,z:-1.3,w:4,d:21.4,albedo:.12,grain:.49,ripples:2},{x:26,z:-1.3,w:10,d:21.4,albedo:.12,grain:.49,ripples:2}],decks:[SS.deck,CS.deck,...wS.decks,TS.deck],props:[...oC(-3.7,-1.9,18.4,10.2),...oC(12.05,-1.9,5.1,10.2),aC(-3.7,6.3,18.4,6.2,yS),aC(15.25,6.3,11.5,6.2,yS),aC(17.8,-.4,6.4,7.2,yS),...SS.props,...CS.props,...wS.props,...TS.props,...[...eC,...nC].flatMap(({props:e})=>e),...function({x:e,z:t},n,r){let i=n*.66,a=3.1,o=n/10,s=[{type:`cylinder`,x:0,y:-.09,z:i/2+.05,h:.18,radius:1.14,albedo:2.4,rotation:[Math.PI/2,0,0]},{type:`cylinder`,x:0,y:-.06,z:i/2+.16,h:.12,radius:.96,albedo:0,glow:.5,rotation:[Math.PI/2,0,0]},Z(-.11,.05,i/2+.25,.17,.5,.08,0,{rotation:[0,0,.35]}),Z(-.33,-.55,i/2+.25,.15,.78,.08,0,{rotation:[0,0,2.1]})];return v7([...Array.from({length:10},(e,t)=>{let r=(t+.5)*o-n/2,i=C9(Math.abs(r),n*.36,2.2);return Z(r,i,0,o,a-i,n,1.25,{finish:`stone`})}),Z(0,a,0,n+.2,.16,n+.2,v9),Z(0,3.2600000000000002,0,i,r-a,i,1.25,{finish:`stone`,casts:!0}),...[-1,1].flatMap(e=>[-1,1].map(t=>Z(e*i/2,a,t*i/2,.24,r-a,.24,2.3))),...[.42,1].map(e=>Z(0,a+(r-a)*e,0,i+.36,.18,i+.36,v9*1.15)),...[0,1,2,3].flatMap(e=>v7([...s.map(e=>({...e,y:(e.y??0)+r-1.5})),...[-.3,.3].map(e=>Z(e,a+(r-a)*.5,i/2+.01,.24,1.1,.06,0))],{x:0,z:0,turn:e})),{type:`cylinder`,x:0,y:r+.3,z:0,h:2.7,radius:i*.62,topRadius:.06,albedo:.9,grain:.35},Z(0,r+2.9,0,.16,.9,.16,v9)],{x:e,z:t}).map(e=>({...e,opens:!0}))}({x:7.5,z:-10.6},5,11),...Object.values(rC).flatMap(({props:e})=>e),...iC.props,...S9(-12.9,3.05,-4.35,3.05,bS),...S9(-1.45,3.05,5.35,3.05,bS),...S9(5.35,1.8,5.35,3.05,bS),...S9(9.65,1.8,9.65,3.05,bS),...S9(9.65,3.05,14.45,3.05,bS),...S9(14.45,1.55,14.45,3.05,bS),...S9(14.45,-3.05,14.45,-1.55,bS),...E9(-5.6,-3.35,4.1),...E9(5,-3.35,5.05),...a9({x:-11.2,y:bS,z:2.4,turn:2}),...w9(-11.6,4.1,yS,.8),...w9(-10.7,3.9,yS,.6),...w9(-11.6,4.1,1.3900000000000001,.55),...T9(1.2,3.9,yS),...T9(2.05,4.05,yS),...T9(1.7,4.7,yS),...w9(18.6,-3.2,yS,.75),...T9(19.6,-3.3,yS),...v7(gS,{x:-9,z:10.3}),...v7(gS,{x:21.9,z:0,turn:1}),...[[-7.2,9.2],[-10.9,9.2],[20.8,1.9],[20.8,-1.9]].map(([e,t])=>({...hS(e,t,1.15,1.9),reflect:!0})),...x9(-17.5,-15.5,2.6,12,.7),...x9(-7.4,-18.5,2.1,15.5),...x9(1.2,-17,2.8,12.4,.66),...x9(18.5,-15.6,2.5,11.2,.75)],lights:[...Object.values(rC).map(({light:e})=>e),iC.light,...eC.flatMap(({lights:e})=>e),{id:`gallery`,x:-4,y:5.67,z:-2.75,radius:3.8,intensity:.9,body:[.2,.2,.2],accent:!0,flicker:.08}],interactables:[...Object.values(rC).map(e=>e.switch),n9(`knock`,eC[3],`window`,bS),{id:`stall`,x:.1,z:-1.2,y:bS,radius:1.3,light:`stall`,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:5.35,notice:2.6}},{id:`boat`,x:-9,z:8.75,y:yS,radius:1.3,to:`lake-jetty`,entry:`boat`,prompt:{action:`Row back`,y:1.35,width:2.15,notice:3.7,anchor:{x:-9,z:10.3}}},{id:`ferry`,x:20.4,z:0,y:yS,radius:1.3,to:`split-shore`,prompt:{action:`Board boat`,y:1.35,width:2.15,notice:3.7,anchor:{x:21.9,z:0}}}],actors:[{id:`boat-keeper`,visual:`person`,x:-7.6,z:7.9,y:yS,speed:0,facing:.5,dress:{holds:`pole`,head:`toque`,coat:`long`},react:{distance:5,behaviour:`glance`},interaction:uS()},{id:`stallholder`,visual:`person`,x:2.05,z:-1.6,y:bS,speed:0,facing:.5,dress:{head:`bun`,coat:`skirt`,girth:1.08,soft:!0},react:{distance:5,behaviour:`glance`},interaction:uS()},{id:`lamp-keeper`,visual:`person`,x:-9.6,z:1.7,y:bS,speed:.95,idle:4,waypoints:[{x:-9.7,z:1.7,light:`square`,facing:-.6},{x:-4.4,z:1.7,light:`steps`,facing:-.4},{x:4.3,z:1.4,light:`bridge-west`,facing:.6},{x:7.5,z:.3,idle:0},{x:10.2,z:-1.1,light:`bridge-east`,facing:Math.PI},{x:14,z:0,idle:0},{x:19,z:0,idle:0},{x:19.5,z:1.8,light:`landing`,facing:.8},{x:19,z:0,idle:0},{x:14,z:0,idle:0},{x:7.5,z:-.3,idle:0}],dress:{holds:`lamp-pole`,head:`cap`,coat:`long`},react:{distance:2,behaviour:`watch`},interaction:uS()},{id:`listener`,visual:`person`,x:7.5,z:.96,y:3.15,speed:0,facing:0,dress:{pose:`lean`,coat:`cloak`},react:{distance:3.2,behaviour:`glance`},interaction:uS()},{id:`porter`,visual:`person`,x:-10.4,z:5.2,y:yS,speed:.8,idle:5,waypoints:[{x:-4.6,z:7.7,idle:0},{x:-2.9,z:7.6,idle:0},{x:-2.9,z:2.6,idle:0},{x:-1.9,z:-.4,facing:2},{x:-2.9,z:2.6,idle:0},{x:-2.9,z:7.6,idle:0},{x:-4.6,z:7.7,idle:0},{x:-10.4,z:5.2,facing:Math.PI}],dress:{holds:`crate`,girth:1.08},interaction:uS()},{id:`night-walker`,visual:`person`,x:-11.6,z:-2.75,y:xS,speed:.6,idle:7,waypoints:[[-3.2,-2.75],[-7.4,-2.75],[-11.6,-2.75]],carries:{light:`gallery`,y:.57},dress:{holds:`lamp`,coat:`cloak`,head:`shawl`}},{id:`talker-a`,visual:`person`,x:-8.7,z:.2,y:bS,speed:0,facing:1.2,dress:{head:`bun`,coat:`skirt`,holds:`basket`},react:{distance:2.4,behaviour:`glance`},interaction:uS()},{id:`talker-b`,visual:`person`,x:-7.7,z:.6,y:bS,speed:0,facing:-1.9,dress:{head:`cap`,coat:`long`},react:{distance:2.4,behaviour:`glance`},interaction:uS()},{id:`fisher`,visual:`person`,x:9.95,z:6,y:yS,speed:0,facing:-Math.PI/2,dress:{holds:`rod`,pose:`sit`,head:`cap`},react:{distance:2.4,behaviour:`glance`},interaction:uS(1.95)},{id:`runner`,visual:`person`,x:12,z:1.4,y:bS,speed:1.5,idle:1.4,radius:.2,waypoints:[[13.6,-1],[11,1.9],[13.4,1.8],[11.4,-.9]],dress:{size:.62,head:`toque`},react:{distance:1.8,behaviour:`watch`},interaction:uS(1.6)}],weather:{rain:15,specks:6},ambience:`wind`,ambienceVolume:.7,sounds:[{sound:`water`,x:7.5,z:4,radius:12},{sound:`water`,x:-8,z:12,radius:10},{sound:`water`,x:24,z:0,radius:10},{sound:`flame`,x:.1,z:-1.8,radius:4,light:`stall`}]},cC={id:`far-orbit`,vista:`orbit`,ambient:cx,accent:`red`,spawn:{...ox(0,2.3),facing:-Math.PI*.75},grounds:[{x:0,z:0,w:7.4,d:7.4,albedo:.78,grain:.24}],colliders:[-1,1].map(e=>({...ox(e*3.4,-1.12),w:.75,d:.75})),lights:[{id:`return`,...ox(0,-3.35),y:1,radius:3.8,intensity:.83}],interactables:[sx(`forward`,0,-3.35,`Return to clearing`,`night-clearing`),sx(`back`,0,4.45,`Return to rings`,`meridian`,`gate`)]},lC=1.7,Q=(e,t,n)=>t+e()*(n-t),uC=(e,t,n)=>t+Math.floor(e()*(n-t+1)),dC=(e,t)=>t[Math.floor(e()*t.length)],fC=e=>e()<.5?-1:1;function $({x:e,y:t,z:n},r,i,a=0,o=0){let s=P({x:a,z:-i},r);return{x:e+s.x,y:t+o,z:n+s.z}}function pC(e,t,n){return e%2?{w:n,d:t}:{w:t,d:n}}function mC(e,t){for(;;){let n=hC(e,t);if(n)return n}}function hC(e,{width:t,legs:[n,r],length:[i,a],rise:o=0}){let s=t/2,c=[],l=[{x:0,y:0,z:0}],u=uC(e,0,3),d=uC(e,n,r);for(let n=0;n<d;n++){let n=l.at(-1),r=Q(e,i,a),d=o&&e()<.7?fC(e)*Q(e,o*.45,o):0;c.push({...$(n,u,s),turn:u,length:r,rise:d}),l.push($(n,u,r+t,0,d)),u=(u+fC(e)+4)%4}let f=l.slice(1).map((e,t)=>[l[t],e]),p=c[0],m=c.at(-1);if(f.unshift([$(l[0],p.turn,-s-lC),l[0]]),f.push([l.at(-1),$(l.at(-1),m.turn,s+lC)]),f.some((e,n)=>f.slice(n+2).some(n=>gC(e,n)<t+1.4)))return;let h=-Math.min(...l.map(({y:e})=>e));for(let e of[...c,...l])e.y+=h;return{width:t,legs:c,corners:l,mouths:[{...$(l[0],p.turn,-s),turn:(p.turn+2)%4},{...$(l.at(-1),m.turn,s),turn:m.turn}]}}function gC([e,t],[n,r]){let i=i=>Math.max(0,Math.min(n[i],r[i])-Math.max(e[i],t[i]),Math.min(e[i],t[i])-Math.max(n[i],r[i]));return Math.hypot(i(`x`),i(`z`))}function _C({corners:e,mouths:t},n=.5){let[r,i]=t.map(e=>$(e,e.turn,lC)),a=[r,...e,i];return a.slice(1).flatMap((e,t)=>{let r=a[t],i=Math.ceil(Math.hypot(e.x-r.x,e.z-r.z)/n);return Array.from({length:i+1},(t,n)=>vC(r,e,n/i))})}var vC=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n}),yC=(...e)=>({props:e.flatMap(e=>e.props),decks:e.flatMap(e=>e.decks)});function bC(e,t,n){let{turn:r,length:i,rise:a}=e,{albedo:o,grain:s=.08,thickness:c=.3,slab:l=.95,gap:u=.1,finish:d,surface:f=`ground`,rises:p,needs:m}=n,h=a?Math.max(2,Math.round(Math.abs(a)/.19)):Math.max(1,Math.round(i/l)),g=i/h,_=Array.from({length:h},(n,i)=>{let{x:l,y:f,z:_}=$(e,r,g*(i+.5),0,a*(i+.5)/h-c);return{type:`box`,x:l,y:f,z:_,...pC(r,t,a?g:g-u),h:c,needs:m,albedo:i%2?o:o*.84,grain:s,finish:d,rises:p}}),v=$(e,r,i/2,0,a/2),y=P({x:0,z:-a/i},r);return{props:_,decks:[{...v,...pC(r,t,i),surface:f,needs:m,...a&&{slope:y}}]}}function xC({x:e,y:t,z:n},r,i){let{albedo:a,grain:o=.08,thickness:s=.3,gap:c=.1,finish:l,surface:u=`ground`,rises:d,needs:f}=i,p=r-c;return{props:[{type:`box`,x:e,y:t-s,z:n,w:p,h:s,d:p,needs:f,albedo:a,grain:o,finish:l,rises:d}],decks:[{x:e,y:t,z:n,w:r,d:r,surface:u,needs:f}]}}function SC({legs:e,corners:t,width:n},r){return yC(...e.map(e=>bC(e,n,r)),...t.map(e=>xC(e,n,r)))}function CC(e,{x:t,y:n,z:r},i=1.35){let a=n+i;return{props:[{type:`box`,x:t,y:n-.3,z:r,w:.17,h:i,d:.17,albedo:1.5},{type:`box`,x:t,y:a+.42,z:r,w:.4,h:.12,d:.4,albedo:2.2}],light:{id:e,x:t,y:a+.21,z:r,radius:4.2,intensity:.95,body:[.34,.4,.34],glass:`lantern`,accent:!0,flicker:.09,embers:.4}}}function wC(e,t,n){return t.some(({x:t,y:r,z:i})=>{let a=Math.abs(e.x-t-(e.z-i))/Math.SQRT2,o=e.x+e.z-t-i;return a<n&&o>0&&e.top-r>o/2-.6})}function TC(e,t,n,r){let i=[],a=t[Math.floor(t.length/2)];for(let o=0;i.length<n&&o<n*12;o++){let n=e()*Math.PI*2,o=Q(e,3,13),s=a.x+Math.cos(n)*o,c=a.z+Math.sin(n)*o,l=Q(e,.45,1.25),u=r?Q(e,.5,4.2):Q(e,-2.5,3.5)+dC(e,t).y;if(t.some(e=>Math.hypot(e.x-s,e.z-c)<2.3+l/2)||wC({x:s,z:c,top:u},t,l+.9))continue;let d=r?0:Math.min(-9,u-2);i.push({type:`box`,x:s,y:d,z:c,w:l,h:u-d,d:l,albedo:1.5,grain:.2,reflect:r})}return i}var EC=e=>{let t=e.map(({x:e})=>e),n=e.map(({z:e})=>e),[r,i,a,o]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)];return[{x:(r+i)/2,z:(a+o)/2,w:i-r+40,d:o-a+40,grain:.5,albedo:.13,ripples:5}]};function ew(e,t,n,r=2.2){let i=Math.round(n*8),a=Math.PI*n/i+.07;return Array.from({length:i},(o,s)=>{let c=((s+.5)/i-.5)*Math.PI,{x:l,y:u,z:d}=$(e,t,0,Math.sin(c)*n,Math.cos(c)*n-.14);return{type:`box`,x:l,y:u,z:d,w:a,h:.28,d:.42,rotation:[0,t*Math.PI/2,-c],albedo:s%2?r:r*.86,grain:.1,reflect:!0}})}function tw(e,t){for(let n=e()<.5?0:20;n<20;n++){let n=dC(e,t),r=n.x+Q(e,-4,4),i=n.z+Q(e,-4,4);if(!t.some(e=>Math.hypot(e.x-r,e.z-i)<2.1))return{...xC({x:r,y:.12,z:i},.8,{albedo:.9,thickness:.12,gap:0}),actors:[{id:`wader`,visual:`bird`,x:r,z:i,speed:0,react:{distance:5,behaviour:`watch`}}]}}return{props:[],decks:[],actors:[]}}var nw=2.2,rw={albedo:1.82,grain:.08,gap:.035,thickness:.32},iw=1.125,aw={x:2.5,y:0,z:0},ow={x:-2.5,y:iw,z:0},sw=(e,t)=>({...e,w:1.4,d:nw,turn:t,depth:3.5}),cw=sw($(aw,1,-2.2),0),lw=sw($(ow,1,nw),1);function uw({x:e,y:t,z:n,turn:r,depth:i}){let a=P({x:i,z:i},r);return{x:e+a.x,y:t+i,z:n+a.z}}var dw=uw(cw),fw=uw(lw),pw=$(dw,1,-4.75,0,-1.125),mw=$(fw,1,4.75,0,iw);function hw(e,t,n=!1){let r=n?`light`:void 0,i=bC({...e,turn:1,length:t,rise:iw},nw,{...rw,thickness:.17,needs:r,albedo:n?1.6:1.45}),a=i.props.map(e=>({type:`box`,x:e.x+t/(2*i.props.length)-.06,z:e.z,y:e.y+e.h,w:.12,d:nw,h:.044,albedo:n?1.96:2.5,needs:r}));return{props:[...i.props,...a],decks:i.decks}}var gw=yC(xC(pw,2.5,rw),hw($(pw,1,1.25),3.5),xC($(aw,1,-1.1),nw,rw),hw(aw,5,!0),xC($(ow,1,nw/2),nw,rw),hw(fw,3.5),xC(mw,2.5,rw)),_w=[$(aw,1,-.42,1.13),$(ow,1,.42,1.13)],vw=_w.map(e=>({type:`box`,...e,w:.28,d:.28,h:1.04,albedo:1.48})),yw=(e,t,n)=>({...e,id:t,handler:`turn-view`,unlessTurn:n.turn,radius:.84,prompt:{action:`Turn the view`,y:e.y+.16}}),bw=$(pw,1,-.95),xw=$(mw,1,.95),Sw={id:`inverted-stair`,vista:`stairs`,accent:`red`,turns:!0,ambient:{top:.24,x:.12,z:.16},spawn:{...$(pw,1,.48),facing:-Math.PI/2},entries:{high:{...$(mw,1,-.48),facing:Math.PI/2,turn:1}},grounds:[],decks:gw.decks,props:[...gw.props,...vw],seams:[cw,lw],hooks:_w.map(e=>({...e,y:e.y+1.42})),lights:[{id:`step`,...xw,y:xw.y+1.1,radius:3.6,intensity:.52},{id:`start`,...bw,y:bw.y+1.1,radius:3,intensity:.26}],interactables:[{id:`forward`,...xw,radius:1.2,to:`meridian`,sound:`compass`,prompt:{action:`Step through`,y:xw.y+2.3,width:1.8,notice:5}},{id:`back`,...bw,radius:1.2,to:`split-shore`,entry:`gate`,sound:`compass`,prompt:{action:`Return to shore`,y:bw.y+.76,width:1.8,notice:1.35}},yw($(dw,1,-.36),`first-edge`,cw),yw($(cw,1,.36),`low-edge`,cw),yw($(lw,1,-.36),`high-edge`,lw),yw($(fw,1,.36),`last-edge`,lw)],ambience:`wind`,ambienceVolume:.27,weather:{specks:11}},Cw=3.1,ww={x:Cw,y:.23,z:0,w:4,d:2.16,surface:`wood`};function Tw(){let e=[{...ww,x:1.6,w:1},{...ww,w:2,needs:`light`},{...ww,x:4.6,w:1}],t=mS(ww,1.14);for(let e of t)Math.abs(e.x-Cw)<1?e.needs=`light`:e.albedo*=2.35;let n=[{x:.9300000000000002,y:1.79,z:-1.15},{x:5.27,y:1.79,z:-1.15},{x:Cw,y:1.46,z:-1.43,lightsDeck:!0}];for(let e of n)t.push(..._S(e).map(e=>({...e,reflect:!0})));for(let e of[-1,1]){let n=Cw+e*1.55;t.push({type:`box`,x:n,z:-.92,w:.36,d:.4,h:1.71,albedo:1.33,solid:!0,reflect:!0},{type:`box`,x:n,z:-.92,w:.38,d:.42,y:1.44,h:.15,albedo:2.68},{type:`box`,x:n,z:1.09,w:.24,d:.24,h:.79,albedo:2.46,reflect:!0},{type:`box`,x:n,z:1.09,w:1.25,d:.16,h:.18,y:.49,albedo:2.6})}return{props:t,decks:e,hooks:n,view:{width:11.4,height:11.6,headroom:6.5},water:[{shape:`ellipse`,x:Cw,z:0,w:3.4,d:15.6,albedo:.38,grain:.24,ripples:6}],sounds:[{sound:`water`,x:Cw,z:0,radius:9}]}}var Ew={east:{x:1,z:0,back:`west`},north:{x:0,z:-1,back:`south`},south:{x:0,z:1,back:`north`},west:{x:-1,z:0,back:`east`}};function eT(e){let t=[`brook`,`arch`,`pool`,`well`,`windfall`];for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t}function tT(e,t){let n=[],r=[`fir`,`bent`,`broad`,`spire`];for(let i=0;i<24;i++){let a=(i+.25+t()*.5)*Math.PI/12,o=5.1+t()*2.6,s=Math.cos(a)*o,c=Math.sin(a)*o,l=e.some(e=>{let t=Ew[e];return t.x*s+t.z*c>0&&Math.abs(t.x*c-t.z*s)<1.8}),u=e.some(e=>{let t=Ew[e],n=s-t.x*7.2,r=c-t.z*7.2;return n+r>0&&n+r<7&&Math.abs(n-r)<2.7});if(l||u)continue;let d=(.72+t()*.65)*(s+c>3?.65:1);i%2&&t()<.82?n.push(...fS(s,c,d,r[Math.floor(t()*r.length)])):n.push(pS(s*1.37,c*1.37,d*1.26))}return n}function nT(e,t,n){return[-1,1].flatMap(r=>{let i=e+(n?0:1.09*r),a=t+(n?1.09*r:0);return[{type:`box`,x:i,z:a,h:1.22,w:.245,d:.245,albedo:3.58},{type:`box`,x:i,y:.82,z:a,h:.18,w:.26,d:.26,albedo:9.3}]})}function rT(e,t){let n=[];for(let r of[-1,1])for(let i=0;i<3;i++){let a=i===0?.76:.58;n.push({type:`box`,x:e+r*.81,y:i*.55,z:t-r*.81,w:a,h:.49,d:a,albedo:3.54,grain:.12,solid:i===0,rotation:[0,Math.PI/4,0]})}for(let r=-4;r<=4;r++){let i=r*Math.PI/9;n.push({type:`box`,x:e+Math.sin(i)*.81,y:1.46+Math.cos(i)*1.14,z:t-Math.sin(i)*.81,w:.348,h:r?.54:.74,d:.57,albedo:r?3.29:3.94,grain:.11,rotation:[0,Math.PI/4,-i]})}return n.push({type:`box`,x:e,z:t,y:1.96,h:.61,w:.09,d:.09,albedo:2.7}),n}function iT(e,t){let n=[{type:`cylinder`,x:e,z:t,radius:.94,h:.58,albedo:1.2,solid:!0},{type:`cylinder`,x:e,z:t,y:.59,radius:.76,h:.04,albedo:.02},{type:`gable`,x:e,z:t,y:2.39,w:2.85,d:1.89,h:.86,ridge:`x`,albedo:2.47,grain:.19,finish:`shingles`},{type:`box`,x:e,z:t,y:3.19,w:3.02,h:.14,d:.152,albedo:3.58},{type:`box`,x:e,z:t+.92,y:2.34,w:2.92,h:.16,d:.145,albedo:4.17},{type:`box`,x:e,z:t,y:2.26,w:2.77,h:.15,d:.24,albedo:2.39}];for(let r of[-1,1])n.push(hS(e+r,t,2.6,3.25));for(let r=0;r<12;r++){let i=r*Math.PI/6;n.push({type:`box`,x:e+Math.sin(i)*.86,z:t+Math.cos(i)*.86,y:.55,w:.415,d:.32,h:.24,rotation:[0,i,0],albedo:1.64,grain:.13})}return n}function aT(e,t){let n=[{type:`cylinder`,x:e,z:t,h:.77,radius:.57,topRadius:.45,albedo:1.63,solid:!0},{type:`cylinder`,x:e,z:t,h:.04,y:.77,radius:.38,albedo:1.17}];for(let[r,i,a]of[[-1.38,1.41,.28],[1.25,.36,.34],[1.81,.62,.19]])n.push({type:`cylinder`,x:e+Math.sign(e)*r,z:t-1.15,radius:a,h:i,albedo:2.29,solid:!0});return n.push({type:`cylinder`,x:e,z:t-1.87,y:-1.52,radius:.32,topRadius:.21,h:3.65,rotation:[0,0,Math.PI/2],albedo:1.75,grain:.19}),n}function oT(e,t,n,r){let i={},a=tT(t,r),o=[],s=[],c=[{shape:`ellipse`,x:0,z:0,w:14.6,d:14.6,albedo:.85,grain:.7}];for(let e of t){let{x:t,z:n}=Ew[e];i[e]={x:t*5.5,z:n*5.5,facing:Math.atan2(-t,-n)},c.push({x:t*4.4,z:n*4.4,y:.008,w:t?10.4:1.62,d:n?10.4:1.62,albedo:1.47,grain:.29}),a.push(...nT(t*7.2,n*7.2,!!t))}let l={id:e,entries:i,spawn:{x:0,z:0},grounds:c,accent:`orange`,turns:!0,ambience:`wind`,ambient:{top:.182,x:.092,z:.116}};if(n===`crossing`){let e=Tw();return{...l,...e,props:[...a,...e.props],weather:{specks:12,rain:24}}}let u=r()<.5?-2.45:2.45,d=u>0||r()<.5?-2.48:2.48,f=0;if(n===`brook`){let e=Ew[t[Math.floor(r()*t.length)]],n=e.x*3.21,i=e.z*3.21,c={x:n,z:i,w:e.x?3.55:1.82,d:e.z?3.55:1.82,y:.23,surface:`wood`};s.push(c),a.push(...mS(c,.92)),o.push({shape:`ellipse`,x:n,z:i,w:e.x?2.57:14.8,d:e.z?2.57:14.8,albedo:.26,grain:.34,ripples:4});for(let t of[-1,1])for(let r of[-1,1])a.push({...hS(n+e.x*t*1.52+e.z*r,i+e.z*t*1.52+e.x*r,.97,1.73),reflect:!0});u=n-e.z*1.19,d=i-e.x*1.19,f=.54}else if(n===`pool`){u=Math.sign(u)*3.08,d=Math.sign(d)*3.06,o.push({shape:`ellipse`,x:u,z:d,w:3.98,d:3.89,albedo:.29,grain:.25,ripples:5});for(let e=0;e<7;e++){let e=r()*Math.PI*2;a.push({type:`cylinder`,x:u+Math.cos(e)*1.51,z:d+Math.sin(e)*1.49,y:.032,radius:.16+r()*.25,h:.01,rotation:[0,e,0],finish:`leaf`,albedo:1.29})}u+=u<0?1.38:-1.38,d-=.48,f=.69}else n===`arch`?a.push(...rT(u,d)):n===`well`?a.push(...iT(u,d)):(u=Math.sign(u)*3.12,d=-2.48,a.push(...aT(u,d)));n===`windfall`?f=.81:n===`well`?f=.92:n===`arch`?f=.77:a.push(hS(u,d,f,2.2));let p=f+.72;return a.push(...vS(u,d,p,f)),{...l,decks:s,props:a,water:o,colliders:n===`windfall`?[{x:u,z:d-1.87,w:3.65,d:.52}]:void 0,weather:{specks:8+Math.floor(r()*14),rain:o.length?24:7},lights:[{id:`lamp`,x:u,z:d,y:p,radius:4.69,intensity:.97,body:[.65,.69,.65],glass:`lantern`,accent:!0,flicker:.09,embers:.54}],interactables:[{id:`lamp`,x:u,z:d,radius:1.57,light:`lamp`,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:p+.96}}],sounds:[{sound:`flame`,x:u,z:d,radius:4,light:`lamp`},...o.map(e=>({sound:`water`,x:e.x,z:e.z,radius:9}))]}}var sT={x:3.75,z:0,w:15.5,d:1.5,y:.3,surface:`wood`},cT={x:12.9,z:0,w:2.8,d:3.6,y:.3,surface:`wood`},lT=[[-.6,.85,.6],[2.4,.85,.75],[5.4,.85,.6],[8.4,.85,.8],[.9,-.85,.7],[3.9,-.85,.6],[6.9,-.85,.8],[9.9,-.85,.6],[11.6,1.9,.9],[14.2,1.9,.75],[14.2,-1.9,.9],[1.2,-5.2,.5],[3.7,-5.3,.9],[6.1,-5.1,.35],[8.6,-5.4,.7]],uT=[[-3.1,2,1],[-2.7,2.6,.7],[-3.3,3,1.2],[-2.5,3.4,.9],[-2.9,4.4,1.1],[-2.2,5.1,.8],[-3,-2.3,.9],[-2.6,-3.1,1.2],[-3.1,-3.8,.7],[-2.3,-4.4,1]],dT={id:`lake-jetty`,accent:`red`,turns:!0,vista:`lake`,rings:ux,ambient:{top:.24,x:.02,z:.09},spawn:{x:-11.6,z:0},entries:{west:{x:-11.6,z:0,facing:Math.PI/2},boat:{x:8.75,z:0,facing:Math.PI/2}},grounds:[{shape:`ellipse`,x:-7,z:0,w:12,d:18,albedo:.65,grain:.65},{x:-9.5,z:0,y:.01,w:13,d:1.5,albedo:1.23,grain:.27}],water:[{shape:`ellipse`,x:10,z:0,w:26,d:34,albedo:.12,grain:.49,ripples:2.5}],decks:[sT,cT],props:[...nT(-13.3,0,!0),...mS(sT,1.23),...mS(cT,.64),...lT.map(([e,t,n])=>({...hS(e,t,n,1.45),reflect:!0})),...uT.map(([e,t,n])=>hS(e,t,n,1.8)),...gS.map(e=>({...e,x:e.x+8.72,z:e.z+2.1})),{type:`box`,x:13.7,z:0,w:.2,h:2.2,d:.2,albedo:3.4,solid:!0},...vS(13.7,0,2.35,.3),pS(-13.2,-2.9,1.23),pS(-12.7,-4.6,.92),pS(-11.4,-6.8,1.13),pS(-13.3,2.7,.86),pS(-12.7,4.5,1.14),pS(-11.2,6.8,1.03),...fS(-9.4,-5.2,1.25),...fS(-7,-7,.95,`bent`),...fS(-10.6,4.4,1.1,`broad`),...fS(-7.4,6.6,1.3,`spire`)],lights:[{id:`lamp`,x:13.7,y:2.35,z:0,radius:5.2,intensity:1,body:[.84,.9,.84],glass:`lantern`,accent:!0,flicker:.05}],interactables:[{id:`boat`,x:8.75,z:.36,radius:1.28,to:`city`,entry:`quay`,prompt:{action:`Board boat`,y:1.35,width:2.15,notice:3.7,anchor:{x:8.72,z:2.1}}},{id:`lamp`,x:13.7,z:0,radius:1.7,light:`lamp`,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:3.2,notice:4.2}}],actors:[{id:`watcher`,visual:`bird`,x:-3.9,z:1.9,speed:.5,waypoints:[[-4.4,3.6],[-3.9,1.9]],idle:6,react:{distance:5,behaviour:`watch`}}],weather:{specks:14},ambience:`wind`,sounds:[{sound:`water`,x:7,z:0,radius:18}]},fT={...ox(-3.95,2.85),y:1.87},pT={id:`meridian`,vista:`rings`,ambient:cx,accent:`red`,rings:ux,spawn:{...ox(-1.45,2.62),facing:-Math.PI*.75},entries:{gate:{...ox(0,-1.42),facing:Math.PI/4}},grounds:[{shape:`ellipse`,x:0,z:0,w:10.6,d:10.6,albedo:0}],props:_S(fT),hooks:[fT],colliders:lx.map(({x:e,z:t})=>({x:e,z:t,shape:`ellipse`,w:.96,d:.96})),lights:[...lx.map(({id:e,x:t,z:n})=>({id:e,x:t,z:n,y:1.47,radius:2.42,intensity:.87,off:!0})),{id:`gate`,...ox(0,-3.48),y:1.28,radius:5.3,intensity:.94,off:!0}],interactables:[...lx.map(({id:e,x:t,z:n})=>({id:e,x:t,z:n,radius:1.54,handler:`turn-ring`,sound:`compass`,when:{light:`gate`,on:!1},prompt:{action:e===`middle`?`Turn linked rings`:`Turn ${e} ring`,y:2.46,width:1.22,notice:9}})),{...sx(`forward`,0,-3.48,`Step through`,`far-orbit`),when:{light:`gate`,on:!0}},sx(`back`,0,4.34,`Return to stairs`,`inverted-stair`,`high`)],ambience:`wind`,ambienceVolume:.14},mT={x:5,z:.6,w:7,d:1.7,y:.32,surface:`wood`},hT={x:1.7,y:1.87,z:2.5},gT=[-1,1].flatMap(e=>{let t=mT.z+e*(mT.d/2+.05);return[...[2.3,4.1,5.9,7.7].map(e=>hS(e,t,.95,.8)),{type:`box`,x:5,y:.83,z:t,w:5.5,h:.15,d:.15,albedo:.92}]}),_T=[{type:`box`,x:-5.9,z:-.99,w:1,h:1.65,d:.08,albedo:0},{type:`box`,x:-5.9,z:-.93,y:.08,w:.81,h:1.53,d:.08,albedo:1.42},{type:`box`,x:-5.6,z:-.8,y:.76,w:.15,h:.15,d:.16,albedo:5.5},...[.36,1.31].map(e=>({type:`box`,x:-6.12,z:-.85,y:e,w:.49,h:.12,d:.09,albedo:3.05})),hS(-6.49,-.89,1.65,4.55),hS(-5.31,-.89,1.65,4.55),{type:`box`,x:-5.9,z:-.89,y:1.65,w:1.35,h:.18,d:.2,albedo:4.25},{type:`box`,x:-5.9,z:-.76,w:1.35,h:.08,d:.48,albedo:2.2}],vT=[...[-4.74,-3.46].map(e=>({type:`box`,x:e,z:-.9,y:.68,w:.13,h:1.04,d:.16,albedo:2.25})),{type:`box`,x:-4.1,z:-.82,y:.57,w:1.6,h:.13,d:.31,albedo:.56},{type:`box`,x:-4.1,z:-.86,y:1.68,w:1.49,h:.12,d:.22,albedo:2.4},{type:`box`,x:-4.1,z:-.866,y:.69,w:.115,h:1.04,d:.06,albedo:.32},{type:`box`,x:-4.1,z:-.866,y:1.15,w:1.21,h:.092,d:.06,albedo:.32}],yT=[{type:`box`,x:-5,z:-2.6,w:4.4,h:2.1,d:3.2,albedo:2.7,solid:!0,finish:`siding`},{type:`gable`,x:-5,z:-2.6,y:2.1,w:4.94,h:1.34,d:3.8,ridge:`z`,albedo:1.22,grain:.36,finish:`shingles`},...[-1,1].map(e=>({type:`box`,x:-5+e*1.235,z:-.67,y:2.69,w:2.89,h:.16,d:.18,rotation:[0,0,-e*Math.atan2(1.34,2.47)],albedo:3.85})),{type:`box`,x:-2.53,z:-2.6,y:2,w:.16,h:.16,d:3.83,albedo:3.35},{type:`box`,x:-5,z:-2.6,y:3.39,w:.19,h:.13,d:3.94,albedo:2.85},{type:`box`,x:-5,z:-.88,y:1.91,w:4.5,h:.16,d:.24,albedo:1.04},hS(-7.13,-.97,2.1,3.3),hS(-2.86,-.97,2.1,3.3),hS(-2.86,-4.13,2.1,3.3),..._T,...vT].map(e=>({...e,opens:!0})),bT=[[3.05,5.27,.36,2],[3.59,5.97,.24,1],[3.1,6.35,.39,-1],[4.47,3.47,.47,1.9],[5.04,4.25,.33,.1],[5.8,3.9,.48,3.7],[5.33,3.21,.28,1.2]].map(([e,t,n,r])=>({type:`cylinder`,x:e,z:t,y:.026,h:.01,radius:n,finish:`leaf`,rotation:[0,r,0],albedo:1.57})),xT={id:`night-clearing`,accent:`orange`,turns:!0,ambient:{top:.16,x:.049,z:.1},spawn:{x:.45,z:3.13,facing:Math.PI*.65},entries:{east:{x:13.4,z:.6,facing:-Math.PI/2},west:{x:-8.3,z:.6,facing:Math.PI/2},north:{x:0,z:-8.6},south:{x:0,z:8.6,facing:Math.PI},door:{x:-5.9,z:-.1},well:{x:-7.74,z:2.48,facing:Math.PI}},grounds:[{shape:`ellipse`,x:2,z:0,w:27,d:24,albedo:.88,grain:.64},{x:-2.4,z:.6,y:.01,w:8.4,d:1.5,albedo:1.03,grain:.22},{x:13,z:.6,y:.01,w:9.4,d:1.5,albedo:1.03,grain:.22},{x:-9.5,z:.6,y:.01,w:6.2,d:1.5,albedo:1.12,grain:.31},{x:0,z:-6.4,y:.01,w:1.55,d:12.8,albedo:1.12,grain:.37},{x:0,z:8.1,y:.01,w:1.55,d:9.4,albedo:1.12,grain:.37}],water:[{shape:`ellipse`,x:5,z:2.2,w:5.4,d:13.5,albedo:.18,grain:.6,ripples:3},{shape:`ellipse`,x:5.8,z:5.4,w:6,d:7,albedo:.18,grain:.6}],decks:[mT],props:[...yT,...function(e){return v7([{type:`cylinder`,x:0,z:0,h:.65,radius:.81,solid:!0,albedo:1.6,finish:`stone`},{type:`cylinder`,x:0,z:0,y:.66,h:.06,radius:.78,albedo:0},c9(0,.74,0,.79,.13,2.8,[Math.PI/2,0,0]),...[-1,1].map(e=>Z(e*.78,.56,0,.16,1.8,.19,2.7)),Z(0,2.1,0,2.1,.2,.21,2.1),Z(.04,.7,0,.09,1.48,.09,3.3),c9(.23,1.82,.04,.31,.07,2.54),{type:`gable`,x:0,z:0,y:2.36,w:2.36,h:.68,d:1.23,ridge:`x`,albedo:1.4,finish:`shingles`}],e)}({x:-7.74,z:4.19}),...o9({x:-2.36,z:-2.33,turn:1},5,3),Z(-6.37,2.09,-3.18,.73,1.92,.76,1.61,{finish:`stone`,opens:!0}),Z(-6.37,3.89,-3.18,.91,.21,.92,2.36,{opens:!0}),Z(-6.37,4.1,-3.18,.44,.12,.48,.18),...nT(15.1,.6,!0),...nT(-10,.6,!0),...nT(0,10.3,!1),...nT(0,-10.3,!1),...bT,...mS(mT,.86),...gT.map(e=>({...e,reflect:!0})),..._S(hT),pS(-11.95,.1,1.2),pS(-11.4,3.9,1.3),pS(-9.9,6.5,.92),pS(-8.5,8.1,1.36),pS(-6.1,9.8,1.1),...fS(-9,1.5,1.2,`bent`),...fS(-1.2,-6.6,1.35,`spire`),...fS(1.6,-8,1,`broad`),...fS(9.6,-4.6,1.3),...fS(12,-1.6,1,`bent`),...fS(-4.2,7.4,1.1,`broad`),...fS(10.6,5,1.15,`spire`)],hooks:[hT],lights:[{id:`well`,x:-7.74,z:4.19,y:1.35,radius:3.62,intensity:.83,flag:`cistern/well`,off:!0,accent:!0,body:[.34,.4,.34],glass:`lantern`},{id:`window`,x:-4.1,y:1.2,z:-.95,radius:3.8,intensity:.85,body:[1.18,1.04,.12],slit:{x:-5.9,y:.133,z:-.863,w:.85,h:.104,d:.068},accent:!0,cone:{direction:[0,-.5,1],degrees:100},opens:!0,flag:`small-room/lamp`}],interactables:[{id:`well`,x:-7.74,z:4.19,radius:1.68,to:`bell-cistern`,entry:`well`,sound:`door`,when:{light:`well`,on:!0},prompt:{action:`Go down the well`,y:2.88,width:1.97,notice:3.7,standOff:1.32}},{id:`door`,x:-5.9,z:-.6,radius:1.4,to:`small-room`,entry:`door`,sound:`door`,prompt:{action:`Go inside`,y:2.14,width:1.18,notice:7}}],actors:[{id:`wanderer`,visual:`creature`,x:9.6,z:1.4,speed:.9,waypoints:[[10.6,-1.6],[9.4,-2.6],[9.6,1.4]],idle:3,react:{distance:2.6,behaviour:`retreat`}},{id:`traveler`,visual:`traveler`,interaction:{handler:`talk`,radius:2.15,prompt:{action:`Talk to traveler`,notice:3.15,y:2.3,width:1,standOff:1.1}},x:-4.25,z:3,speed:.92,waypoints:[[-2.78,3.1],[-1.7,6],[-4.9,5.8],[-6.4,3.3],[-4.25,3]],idle:1.3,react:{distance:2.2,behaviour:`watch`}}],weather:{rain:26,specks:10,smoke:[{x:-6.37,y:4.22,z:-3.18}]},ambience:`wind`,sounds:[{sound:`water`,x:5.4,z:4,radius:14},{sound:`flame`,x:hT.x,z:hT.z,radius:5,light:`lantern`}]},ST=.74,CT=.2;function wT(t,n=[]){let i=TT(TT(t)),o=[],s=0,c=0;for(let t=1;t<i.length;t++){let l=i[t-1],u=i[t],d=r(l,u),f=Math.atan2(u.x-l.x,u.z-l.z);for(;c<d;c+=ST){let t=++s%2?CT:-.2,r=e(l.x,u.x,c/d)+t*Math.cos(f),i=e(l.z,u.z,c/d)-t*Math.sin(f);if(n.some(e=>Math.abs(r-e.x)<e.w/2+.2&&Math.abs(i-e.z)<e.d/2+.2))continue;let p=f+Math.sign(t)*.12+(a(s,5)-.5)*.2;o.push({type:`box`,x:r,z:i,y:.014,w:.46,h:.012,d:.68,rotation:[0,p,0],albedo:0,secret:!0})}c-=d}return o}function TT(t){let n=(t,n,r)=>({x:e(t.x,n.x,r),z:e(t.z,n.z,r)}),r=t.length-1;return t.flatMap((e,i)=>i===0||i===r?[e]:[n(t[i-1],e,.75),n(e,t[i+1],.25)])}var ET=.34,eE=(e,t,n,r)=>({x:e,z:t,w:n,d:r,y:ET,surface:`ground`}),tE=[eE(0,1.5,15,2.8),eE(.5,-3,2.8,6.2)],nE=[];for(let e of[-6.91,-3.55,3.55,6.91])nE.push(...u9({x:e,y:ET,z:1.5,turn:1},1.44,2.08));for(let e of[-2.14,-5.67])nE.push(...u9({x:.5,y:ET,z:e},1.44,2.08));var rE={id:`old-aqueduct`,turns:!0,accent:`orange`,music:`Lake`,view:{width:16.2,height:13.8,headroom:7.98},ambient:{top:.29,x:.164,z:.19},spawn:{x:-5.12,z:1.5,facing:Math.PI/2},entries:{charts:{x:.5,z:-4.04},bell:{x:5.12,z:1.5,facing:-Math.PI/2}},grounds:[],decks:tE,water:[{x:0,z:0,w:32,d:25,albedo:.15,grain:.56,ripples:4}],props:[...tE.flatMap(({x:e,z:t,w:n,d:r})=>[Z(e,-.05,t,n-.08,.31,r-.08,.69,{finish:`stone`}),...f9(e,t,n,r,ET).map(e=>({...e,albedo:e.albedo*1.41}))]),...nE.map(e=>({...e,reflect:!0})),...wT([{x:-5.7,z:1.5},{x:.5,z:1.5},{x:.5,z:-5.2}]).map(e=>({...e,y:.36500000000000005})),...[-5.16,1.85,5.2].flatMap(e=>Array.from({length:10},(t,n)=>({...c9(e,.19+n*.31,-1.39,.21,.054,1.48,[0,n%2*1.57,0]),reflect:!0}))),...[.24,.42,.6].map(e=>c9(.5,3.04,-5.35,e,.053,3.13)),...[-1,1].map(e=>Z(.5+e*1.26,ET,-3.86,.18,.2,3.2,1.45)),...[-5,-2,0,2,5].map(e=>Z(e,ET,2.82,.42,.18,.18,1.74)),...[-9.8,-6,-2.41,3.38,7.4,10].map((e,t)=>Z(e,-.13,-6.4,1.02,2.5+t*3%5,1.12,.74,{reflect:!0,finish:`stone`}))],lights:[{id:`west`,x:-6.77,y:1.83,z:1.49,radius:4.1,intensity:.54},{id:`fork`,x:.5,y:3.2,z:1.18,radius:6.1,intensity:.52},{id:`charts`,x:.5,y:1.8,z:-5.36,radius:4.9,intensity:.85,accent:!0,body:[.38,.54,.38],glass:`lantern`,flicker:.08},{id:`bell`,x:6.67,y:2.21,z:1.5,radius:5.2,intensity:.69,body:[.68,.8,.68],glass:`bell`}],interactables:[{id:`cellar`,x:-6.97,y:ET,z:1.5,radius:1.4,to:`root-cellar`,entry:`passage`,sound:`door`,prompt:{action:`Back to cellar`,y:2.78,width:2.18,notice:1.7}},{id:`charts`,x:.5,y:ET,z:-5.57,radius:1.44,to:`chart-room`,sound:`door`,prompt:{action:`Enter chart room`,y:3.45,width:2.13,notice:10.7}},{id:`bell`,x:6.96,y:ET,z:1.5,radius:1.4,to:`bell-cistern`,sound:`door`,prompt:{action:`Enter cistern`,y:2.78,width:2.15,notice:5.5}}],sounds:[{sound:`water`,x:0,z:0,radius:18,volume:.59}],weather:{specks:11}},iE={finish:`stone`},aE=[];for(let e of[.5,1.23,1.96]){aE.push(Z(-4.18,e,-1.2,.6,.1,3.4,1.33));for(let t of[0,1,2,4,5]){let n=-2.55+t*.5,r=.21+t%3*.085;aE.push({type:`cylinder`,x:-4.1,z:n,y:e+.1,h:r,radius:.18,topRadius:.124,albedo:1+t*.18},{type:`cylinder`,x:-4.1,z:n,y:e+r+.1,h:.09,radius:.14,albedo:2.1})}}var oE={id:`root-cellar`,accent:`orange`,view:{width:12.5,height:10.7,headroom:5.9},ambient:{top:.24,x:.12,z:.15},spawn:{x:-2.68,z:2.14,facing:Math.PI*.75},entries:{passage:{x:1.42,z:-1.83}},grounds:[],decks:[{x:0,z:0,w:9,d:7,y:0,surface:`ground`}],props:[...f9(0,0,9,7),Z(-4.64,0,0,.29,3,7.3,.79,iE),Z(-2.1,0,-3.64,5,3,.3,.79,iE),Z(3.55,0,-3.64,2.1,3,.3,.87,iE),Z(1.45,0,-3.68,2.14,3,.12,0),Z(1.45,0,-3.51,2.12,2.94,.22,.94,{...iE,lowerWith:`passage`}),...u9({x:1.45,z:-3.35}),Z(-.62,.9,-3.39,.69,.45,.44,.72,iE),c9(-.62,1.1,-3.04,.255,.074,4.32),...wT([{x:-3.22,z:2.13},{x:-1.4,z:.7},{x:-.6,z:-2.84}]),...l9({x:-4.17,z:2.2,turn:1}),Z(-4.16,0,-1.2,.6,.52,3.42,.65,{solid:!0}),...aE,...o9({x:-2.74,z:-2.93},6,4),...T9(3.69,-2.77,0),...T9(3.62,-1.84,0),...w9(3.87,2.56,0,1.06),...w9(3.85,2.49,1.1,.59),...w9(2.85,2.68,0),...T9(3.59,1.42,0),...T9(-.15,2.24,0),...T9(.57,2.82,0),Z(0,2.96,-3.42,9.46,.19,.3,1.37),Z(-4.48,2.96,0,.32,.19,7.25,1.25),Z(-3.88,1.42,-.99,.65,.13,.6,.9)],lights:[{id:`wick`,x:-3.62,z:-1,y:1.78,body:[.2,.36,.2],glass:`lantern`,radius:4.36,intensity:.52,accent:!0,flicker:.12},{id:`shaft`,x:.36,y:2.8,z:-1.79,radius:4.24,intensity:.63},{id:`crack`,x:-2.6,y:3.2,z:1.95,radius:4.6,intensity:.47},{id:`passage`,x:1.43,z:-3.18,y:.36,radius:4.5,intensity:.8,off:!0}],interactables:[{id:`ladder`,x:-4.12,z:2.19,radius:1.28,to:`small-room`,entry:`cellar`,sound:`door`,prompt:{action:`Climb to cabin`,y:3.18,width:1.18,notice:1.35,standOff:.75}},{id:`stone`,x:-.62,z:-3.1,radius:1.58,light:`passage`,when:{light:`passage`,on:!1},prompt:{action:`Pull iron ring`,y:1.59,width:.92,notice:2.8,standOff:.72},sound:`knock`},{id:`passage`,x:1.45,z:-3.14,radius:1.58,to:`old-aqueduct`,when:{light:`passage`,on:!0},prompt:{action:`Enter tunnel`,y:2.54,width:1.96,notice:6.4,standOff:.61},sound:`door`}],weather:{specks:7},sounds:[{sound:`water`,x:1.45,z:-3.14,radius:6,volume:.52,light:`passage`}]},sE={x:0,z:0,w:7,d:5,y:0,surface:`wood`},cE={x:-1.6,z:2.95,w:1.2,d:.9,y:0,surface:`wood`},lE=[{type:`box`,x:-3.6,z:0,w:.2,h:2.3,d:5.4,albedo:.69,grain:.08,finish:`siding`},{type:`box`,x:0,z:-2.6,w:7.4,h:2.3,d:.2,albedo:.69,grain:.08,finish:`siding`},hS(-3.46,-2.46,2.31,1.62),hS(-3.46,2.5,2.31,1.2),hS(3.5,-2.46,2.31,.83),{type:`box`,x:-3.6,z:0,y:2.3,w:.26,h:.11,d:5.4,albedo:1.32},{type:`box`,x:0,z:-2.6,y:2.3,w:7.4,h:.11,d:.26,albedo:1.32},{type:`box`,x:-3.46,z:0,w:.14,h:.19,d:5.15,albedo:1.22},{type:`box`,x:0,z:-2.46,w:7.05,h:.19,d:.14,albedo:1.07},{type:`box`,x:3.6,z:0,w:.2,h:.16,d:5.4,albedo:.39,grain:.5},{type:`box`,x:-2.95,z:2.6,w:1.5,h:.16,d:.2,albedo:.39,grain:.5},{type:`box`,x:1.35,z:2.6,w:4.7,h:.16,d:.2,albedo:.39,grain:.5}],uE=[hS(-2.25,2.6,1.9,1.62),hS(-.95,2.6,1.9,1.62),{type:`box`,x:-1.6,y:1.9,z:2.6,w:1.47,h:.17,d:.17,albedo:1.83}],dE={x:-1.5,z:-1.59,top:.69},fE=[{type:`box`,x:dE.x,z:dE.z,y:dE.top-.15,w:1,h:.15,d:.86,albedo:.8,solid:!0},...[-.36,.36].flatMap(e=>[-.29,.29].map(t=>hS(dE.x+e,dE.z+t,dE.top-.15,.93))),{type:`box`,x:1.2,z:1,y:.62,w:1.5,h:.12,d:.9,albedo:.83,solid:!0},...[.6,1.8].flatMap(e=>[.68,1.32].map(t=>hS(e,t,.62,2.12))),{type:`box`,x:1.2,z:1.45,y:.59,w:1.52,h:.14,d:.1,albedo:2.4},{type:`box`,x:1.95,z:1,y:.59,w:.1,h:.14,d:.92,albedo:2.12},{type:`cylinder`,x:1.2,z:1,y:.74,radius:.28,topRadius:.14,h:.14,albedo:.49},{type:`cylinder`,x:1.2,z:1,y:.88,radius:.095,h:.47,albedo:2.85},{type:`cylinder`,x:1.2,z:1,y:1.35,radius:.11,topRadius:.32,h:.13,albedo:1.26},{type:`cylinder`,x:1.2,z:1,y:2,radius:.225,topRadius:.085,h:.11,albedo:1.8},{type:`box`,x:1,z:-.3,y:.34,w:.5,h:.12,d:.5,albedo:.81,solid:!0},{type:`box`,x:1,z:-.5,y:.46,w:.5,h:.6,d:.12,albedo:.68,solid:!0},...[.81,1.19].flatMap(e=>[-.48,-.12].map(t=>({type:`box`,x:e,z:t,w:.13,h:t<-.3?1.06:.36,d:.16,albedo:1.87}))),{type:`box`,x:1,z:-.5,y:1.06,w:.61,h:.12,d:.17,albedo:1.52},{type:`box`,x:-2.85,z:-1.4,w:1.1,h:.42,d:2.1,albedo:.96,solid:!0},{type:`box`,x:-2.85,z:-2.15,y:.42,w:.8,h:.14,d:.4,albedo:1.78},{type:`box`,x:-2.85,z:-2.41,y:.4,w:1.15,h:.49,d:.13,albedo:1.45},{type:`box`,x:-2.85,z:-1.03,y:.42,w:1.16,h:.093,d:1.35,albedo:.74},{type:`box`,x:-2.85,z:-1.7,y:.42,w:1.17,h:.13,d:.21,albedo:1.29},{type:`box`,x:-2.85,z:-.45,y:.42,w:1.16,h:.16,d:.14,albedo:1.35},{type:`box`,x:2.7,z:-2.1,w:1.2,h:1.7,d:.7,albedo:.43,solid:!0},{type:`box`,x:2.7,z:-2.1,y:1.7,w:1.32,h:.105,d:.79,albedo:.96},...[-1,1].flatMap(e=>[{type:`box`,x:2.7+e*.29,z:-1.72,y:.14,w:.51,h:1.45,d:.07,albedo:.9},{type:`box`,x:2.7+e*.12,z:-1.64,y:.81,w:.1,h:.16,d:.13,albedo:1.14}])],pE=[Z(2.54,.01,-.62,1.38,.04,1.48,0),...[-1,1].flatMap(e=>[Z(2.54+e*.71,.02,-.62,.13,.1,1.64,1.92),Z(2.54,.02,-.62+e*.77,1.5,.11,.14,1.95)]),...[0,1,2].map(e=>Z(2.54,.054,-.14-e*.27,.91,.035,.08,2.2-e*.6)),Z(2.54,.12,-1.38,1.42,1.22,.12,1.18,{rotation:[-.27,0,0],finish:`plank`}),...[-1,1].map(e=>Z(2.54+e*.48,.14,-1.3,.12,1.18,.13,.56,{rotation:[-.27,0,0]})),c9(2.54,.94,-1.26,.18,.05,3.4)],mE={id:`small-room`,accent:`orange`,ambient:{top:.29,x:.133,z:.166},spawn:{x:-1.6,z:1.6},entries:{door:{x:-1.6,z:1.12,facing:Math.PI},cellar:{x:2.68,z:.81,facing:-Math.PI/2}},exits:[{x:-1.6,z:3.15,w:1.2,d:.5,to:`night-clearing`,entry:`door`}],grounds:[],decks:[sE,cE],props:[...mS(sE,.38),...mS(cE,.65),...lE,...uE,...fE,...pE,...d9(1.65,.74,.89,2),Z(-.42,1.44,-2.32,2.37,.11,.47,1.53),...d9(-.99,1.55,-2.3,3),...d9(-.28,1.55,-2.3,1),c9(.41,1.83,-2.28,.32,.052,2.08),...[0,1,2].map(e=>Z(-2.85,.521,-.68-e*.16,1.16,.04,.07,1.78))],lights:[{id:`lamp`,x:1.2,y:1.75,z:1,radius:5.5,intensity:.85,body:[.75,.54,.75],glass:`shade`,accent:!0,flicker:.1}],interactables:[{id:`door`,x:-1.6,z:2.6,radius:1.56,to:`night-clearing`,entry:`door`,sound:`door`,prompt:{action:`Leave cabin`,y:2.24}},{id:`compass`,x:dE.x,z:dE.z,radius:1.45,prompt:{action:`Take compass`,y:1.55,notice:3.1},pickup:{item:`compass`,y:dE.top},sound:`compass`},{id:`hatch`,x:2.54,z:-.62,radius:1.28,to:`root-cellar`,sound:`door`,prompt:{action:`Go down to cellar`,y:1.21,notice:5.25,width:1.34}},{id:`lamp`,x:1.2,z:1,radius:1.9,light:`lamp`,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:2.38}}],ambience:`wind`,ambienceVolume:.3,sounds:[{sound:`flame`,x:1.2,z:1,radius:5,volume:.6,light:`lamp`}]},hE=[];for(let e of[-1,1]){for(let[t,n,r]of[[5.1,-3,4.4],[6.75,-1.7,2.9],[8.5,1.8,1.63],[5.7,3,.8]]){let i=ox(e*t,n);hE.push({type:`box`,...i,h:r*(e>0?.76:1),w:.8,d:.8,grain:.18,albedo:1.94,reflect:!0})}for(let t=0;t<8;t++){let{x:n,z:r}=ox(e*(5+t*1.2),-8-Math.sin(t*4));hE.push(pS(n,r,.6+t%4*.17))}}var gE={id:`split-shore`,vista:`shore`,ambient:cx,accent:`red`,turns:!0,spawn:{...ox(0,2.55),facing:-Math.PI*.75},entries:{gate:{...ox(0,-1.55),facing:Math.PI/4}},water:[{x:0,z:0,shape:`ellipse`,w:48,d:46,grain:.48,albedo:.13,ripples:5}],grounds:[],decks:[{x:0,z:0,w:8,d:8,y:.28,surface:`ground`}],props:[...hE,{type:`box`,x:0,z:0,w:8,d:8,h:.28,albedo:.68,grain:.17},{type:`box`,...ox(-2.1,4.67),y:.02,w:3.1,h:.72,d:1.27,finish:`hull`,reflect:!0,albedo:3.5}],colliders:[-1,1].map(e=>({...ox(e*1.86,-3.3),w:1.82,d:1.82})),lights:[{id:`split`,...ox(0,-2.9),y:1.7,radius:5,intensity:.94,body:[.15,2.9,.15],accent:!0},{id:`boat`,...ox(-1.9,3.51),y:1,radius:3.1,intensity:.58}],interactables:[sx(`forward`,0,-2.92,`Cross the rift`,`inverted-stair`),sx(`back`,-1.38,3.56,`Row back`,`city`,`landing`,ox(-2.1,4.67))],ambience:`wind`,ambienceVolume:.54,weather:{rain:16,specks:9},sounds:[{sound:`water`,...ox(-1,4),radius:10}]},_E=1.4,vE={x:-7,z:0,w:25,d:23},yE=s9({x:5.2,y:0,z:0,turn:1,rise:_E,run:3.4,width:3.3}),bE=S7({x:-10,z:-5.2,y:_E,w:4.6,d:3.4,h:2.1,roof:1.35,ridge:`x`,door:-1.1,chimney:1.4,panes:[{at:1,lit:`north`},{side:1},{side:2,at:.8},{side:3,lit:!0}]}),xE=S7({x:-8.6,z:5.6,y:_E,turn:2,w:4.2,d:3.3,h:2,roof:1.5,ridge:`z`,door:.9,chimney:-.9,panes:[{at:-.9,lit:`south`,off:!0},{side:1},{side:2,at:.6},{side:3,at:-.2,lit:!0}]}),SE=S7({x:.9,z:-6.5,y:_E,w:5.4,d:3.7,h:3.7,roof:1.6,ridge:`x`,door:-1.5,chimney:-1.9,panes:[{at:.1,lit:`tall`},{at:1.5},{at:-1.5,up:2.35},{at:.1,up:2.35},{at:1.5,up:2.35,lit:!0},{side:1,at:.7},{side:1,at:-.6,up:2.35},{side:2,at:-1.2,up:2.35,lit:!0},{side:2,at:1},{side:3,up:2.35}]}),CE=S7({x:.4,z:6.3,y:_E,turn:2,w:4.4,d:3.2,h:2.1,roof:1.35,ridge:`x`,door:-.9,chimney:1.2,panes:[{at:.9},{side:1,lit:!0},{side:2,at:-.7},{side:2,at:.9,lit:!0},{side:3}]}),wE=S7({x:12.6,z:-5,w:4.4,d:3.6,h:2.1,roof:1.5,ridge:`z`,door:0,panes:[{side:1,at:.3},{side:2,lit:!0},{side:3}]}),TE=S7({x:12.2,z:5.4,turn:2,w:4.6,d:3.2,h:2,roof:1.3,ridge:`x`,door:1,chimney:-1.3,panes:[{at:-.9,lit:`lower`},{side:1,lit:!0},{side:2,at:.8},{side:3}]}),EE=[bE,xE,SE,CE,wE,TE],eD=[r9(`gate`,{x:-14.2,y:_E,z:-1.5}),r9(`steps`,{x:4.6,y:_E,z:2.4,turn:2}),r9(`landing`,{x:9.3,z:-2.3}),r9(`road`,{x:16.3,z:1.7,turn:2})],tD=Array.from({length:39},(e,t)=>{let n=(t-19)/19*2.1,r=vE.x+Math.cos(n)*(vE.w/2-.1),i=Math.sin(n)*(vE.d/2-.1);if(Math.abs(i)<2)return;let a=Math.atan2(Math.sin(n)*vE.w,Math.cos(n)*vE.d),o=Math.min(1,(2.3-Math.abs(n))/1.1);return{type:`box`,x:r,z:i,w:.5,h:1.45+.13*(t*7%3),d:1.36,rotation:[0,-a,0],albedo:(1.25+t%3*.2)*o,grain:.2+.6*(1-o)}}).filter(e=>e!==void 0),nD=tD.map(({x:e,z:t})=>({shape:`ellipse`,x:e,z:t,w:.9,d:.9})),rD=Array.from({length:9},(e,t)=>{let n=(t-4)*1.6,r=Math.abs(n)+.8,i=vE.x+vE.w/2*Math.sqrt(1-(r/(vE.d/2))**2)-.35;return{type:`box`,x:(1.8+i)/2,z:n,w:i-1.8,h:1.2999999999999998,d:1.6,albedo:0,solid:!0}}).filter(({w:e})=>e>0),iD=[{type:`box`,x:16,z:-3.4,y:.42,w:3.1,h:.72,d:1.25,finish:`hull`,albedo:2.2},{type:`box`,x:16,z:-3.4,w:2.2,h:.42,d:.9,albedo:0,solid:!0},...[15,17].flatMap(e=>[hS(e,-3.9,.55,1.6),hS(e,-2.9,.55,1.6)])],aD={id:`village`,accent:`orange`,turns:!0,ambient:{top:.1,x:.036,z:.06},spawn:{x:-16.4,z:0,y:_E,facing:Math.PI/2},entries:{west:{x:-16.4,z:0,y:_E,facing:Math.PI/2},east:{x:19.2,z:0,y:0,facing:-Math.PI/2}},grounds:[{shape:`ellipse`,x:12.6,z:0,w:20,d:20,albedo:.9,grain:.8},{x:14.4,z:0,y:.01,w:12,d:1.7,albedo:1.2,grain:.27},{shape:`ellipse`,...vE,y:_E,albedo:.94,grain:.8},{x:-7.2,z:0,y:1.41,w:25,d:1.9,albedo:1.25,grain:.24},{x:-2.4,z:-1.7,y:1.412,w:7.4,d:5.4,albedo:.92,grain:.3}],decks:[yE.deck],colliders:nD,props:[...EE.flatMap(({props:e})=>e),...eD.flatMap(({props:e})=>e),...yE.props,...tD,...rD,...[...iT(-2.6,-3.1),...vS(-2.6,-3.1,1.62,.98)].map(e=>({...e,y:_E+(e.y??0)})),...a9({x:-7.9,y:_E,z:-2.9}),...o9({x:-6.9,y:_E,z:-4.6,turn:1}),...function(e,t=3){let n=t*.98+.4;return v7([...[-1,1].map(e=>Z(e*n/2,0,0,.17,1.95,.17,1.7,{solid:!0})),Z(0,1.8,0,n,.1,.1,1.5),...Array.from({length:t},(e,n)=>Z((n-(t-1)/2)*.98,1.8-[1.12,.86,1.24][n%3],0,.82,[1.12,.86,1.24][n%3],.08,[3.6,2.8,3.2][n%3],{grain:.1}))],e)}({x:5.2,y:_E,z:-6.4,turn:1}),...i9(-11.4,3,-6.2,3,_E),...i9(-11.4,3,-11.4,6.8,_E),...iD,pS(-18.6,-2.6,1.3),pS(-17.7,3.4,1.15),pS(-16.6,-6.6,1.35),pS(-15,8,1.2),...fS(-14.6,-4.6,1.2,`bent`),...fS(-13.9,5.2,1.1),...fS(-5,-9,1.25,`spire`),...fS(-3.6,9.1,1,`broad`),...fS(8.6,7.4,.95,`bent`),...fS(18.6,5.6,1.1),...fS(8.4,-7.8,1.15,`spire`),...nT(-18.2,0,!0).map(e=>({...e,y:_E+(e.y??0)})),...nT(21,0,!0)],lights:[...eD.map(({light:e})=>e),...EE.flatMap(({lights:e})=>e),{id:`well`,x:-2.6,y:3.02,z:-3.1,radius:4.6,intensity:.95,body:[.6,.64,.6],glass:`lantern`,accent:!0,flicker:.12,embers:.5},{id:`child`,x:0,y:1.7599999999999998,z:2,radius:2.7,intensity:.8,body:[.2,.2,.2],accent:!0,flicker:.1}],interactables:[...eD.map(e=>e.switch),n9(`knock-south`,xE,`south`,_E),n9(`knock-lower`,TE,`lower`),{id:`well`,x:-2.6,z:-3.1,y:_E,radius:1.9,light:`well`,sound:`lamp-switch`,prompt:{action:`Light lantern`,litAction:`Put out lantern`,y:5,notice:4}}],actors:[{id:`water-carrier`,visual:`person`,x:-1,z:-1.7,speed:.85,idle:5,waypoints:[{x:5,z:.4,idle:0},{x:9,z:.4,idle:0},{x:11.2,z:2.6,facing:0},{x:9,z:-.4,idle:0},{x:5,z:-.4,idle:0},{x:-1,z:-1.7,facing:-1.8}],dress:{holds:`yoke`,head:`cap`},react:{distance:2,behaviour:`watch`},interaction:uS()},{id:`neighbor`,visual:`person`,x:-7.9,z:-2.7,speed:0,dress:{pose:`sit`,holds:`stick`,head:`shawl`,coat:`long`},react:{distance:5,behaviour:`glance`},interaction:uS(1.95)},{id:`sweeper`,visual:`person`,x:.7,z:-3.6,speed:.7,idle:9,waypoints:[{x:2.3,z:-3.7,facing:-.4},{x:-.3,z:-3.4,facing:.3},{x:1.2,z:-2.6,facing:2.6}],dress:{holds:`broom`,head:`shawl`,coat:`skirt`,soft:!0},react:{distance:2,behaviour:`glance`},interaction:uS()},{id:`lantern-child`,visual:`person`,x:0,z:2,speed:1.15,idle:2.5,radius:.2,waypoints:[[2.6,1.3],[1.5,-1.6],[-4.4,1.7],[-5.2,-1.4],[-1.6,2.6]],carries:{light:`child`,y:.37},dress:{size:.64,holds:`lamp`,head:`toque`},react:{distance:1.8,behaviour:`watch`},interaction:uS(1.6)},{id:`boat-mender`,visual:`person`,x:16,z:-4.4,speed:0,facing:0,dress:{pose:`lean`,head:`cap`,coat:`long`},react:{distance:3,behaviour:`glance`},interaction:uS()},{id:`passer-by`,visual:`person`,x:18,z:-.5,speed:.8,idle:4,waypoints:[{x:13.2,z:-.6,idle:0},{x:12.6,z:-2.4,idle:9,facing:Math.PI},{x:13.4,z:.5,idle:0},{x:18,z:-.5,facing:1.2}],dress:{holds:`basket`,head:`bun`,coat:`cloak`},react:{distance:2,behaviour:`watch`},interaction:uS()}],weather:{specks:12,rain:9,smoke:[bE,SE,TE].map(({chimney:e})=>e)},ambience:`wind`,sounds:[{sound:`flame`,x:-2.6,z:-3.1,radius:5,light:`well`},{sound:`water`,x:22,z:0,radius:13}]},oD=1.9,sD=(e,t,n)=>fS(t,n,Q(e,.7,1.2),dC(e,[`fir`,`spire`,`broad`,`bent`])).map(e=>({...e,albedo:0,crown:void 0})),cD=(e,t,n)=>[{type:`box`,x:t,z:n,w:Q(e,.5,.85),h:Q(e,.8,2.7),d:Q(e,.4,.7),albedo:0,solid:!0}];function lD(e,{x:t,z:n}){return{props:[{...hS(t-.55,n,1.9,3),solid:!0},{...hS(t+.55,n,1.9,3),solid:!0},{type:`box`,x:t,y:1.86,z:n,w:1.5,h:.17,d:.2,albedo:3}],light:{id:e,x:t,y:1.5,z:n,radius:1.9,intensity:.6,body:[.62,.66,.62],glass:`bell`,accent:!0},target:{id:e,x:t,z:n,radius:1.5,handler:`ring-bell`,sound:`bell`,prompt:{action:`Ring the bell`,y:2.25}}}}var uD=({x:e,y:t,z:n},r)=>({type:`box`,x:e,y:t-11,z:n,...r,h:10.7,albedo:1.1,grain:.2,finish:`siding`}),dD=(e,{x:t,y:n,z:r})=>({id:e,x:t,y:n,z:r,radius:1.1,handler:`turn-view`,prompt:{action:`Turn the view`,y:n+.12}});function fD(e,t,n){return Array.from({length:uC(e,9,17)},()=>{let r=e()*Math.PI*2,i=Q(e,t+1.6,t+9),a=Q(e,.35,.95);return{type:`box`,x:Math.cos(r)*i,z:Math.sin(r)*i,y:Q(e,-5,n+2),w:a,h:a*uC(e,1,4),d:a,rotation:[0,e()*3,0],albedo:1.3,grain:.2}})}var pD=({x:e,y:t,z:n})=>({type:`cylinder`,x:e,y:t,z:n,h:.86,radius:.24,topRadius:.17,albedo:1.4,solid:!0}),mD={bells:function({random:e}){let t=mC(e,{width:1.8,legs:[2,3],length:[3.4,5.6]}),n=_C(t),r=n.map(({x:e})=>e),i=n.map(({z:e})=>e),[a,o,s,c]=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)],l={x:(a+o)/2,z:(s+c)/2,w:o-a+7,d:c-s+7,albedo:0},u=[],d=e();for(let t=l.x-l.w/2+.7;t<l.x+l.w/2;t+=oD)for(let r=l.z-l.d/2+.7;r<l.z+l.d/2;r+=oD){let i=t+Q(e,-.55,.55),a=r+Q(e,-.55,.55);e()<.12||n.some(e=>Math.hypot(e.x-i,e.z-a)<1.35)||u.push(...e()<d?sD(e,i,a):cD(e,i,a))}let f=t.corners.map((n,r)=>lD(`bell-${r}`,$(n,t.legs[Math.min(r,t.legs.length-1)].turn,0,fC(e)*.6)));return{mouths:t.mouths,grounds:[l],colliders:u.filter(e=>e.solid).map(I),props:[...u.map(e=>({...e,solid:!1})),...f.flatMap(e=>e.props)],lights:f.map(e=>e.light),interactables:f.map(e=>e.target),ambient:{top:0,x:0,z:0},ambience:`wind`,ambienceVolume:.3}},causeway:function({random:e}){let t=Q(e,1.5,2),n=mC(e,{width:t,legs:[2,4],length:[3.6,6.4]});for(let e of[...n.legs,...n.corners,...n.mouths])e.y=.24;let r=SC(n,e()<.45?{albedo:1.1,slab:.5,gap:0,thickness:.14,finish:`plank`,surface:`wood`}:{albedo:1.2,grain:.14,slab:Q(e,.8,1.3),gap:.12,thickness:.24}),i=_C(n),a=dC(e,n.legs),o=n.legs.flatMap(n=>{let r=uC(e,+(n===a),2),i=Q(e,t/2+.75,t/2+1.35);return Array.from({length:r},(e,t)=>ew({...$(n,n.turn,n.length*(t+.5)/r),y:.03},n.turn,i))}),s=n.corners.slice(1,-1).filter(()=>e()<.75).map((n,r)=>CC(`lamp-${r}`,$(n,dC(e,[0,1,2,3]),t/2+.12,fC(e)*t*.3))),c=tw(e,i);return{mouths:n.mouths,decks:[...r.decks,...c.decks],actors:c.actors,props:[...r.props,...c.props,...o.flat(),...TC(e,i,uC(e,4,10),!0),...s.flatMap(e=>e.props)],lights:s.map(e=>e.light),water:EC(i),weather:{rain:e()<.5?26:0,specks:uC(e,4,12)},ambience:`wind`,ambienceVolume:.5,sounds:[{sound:`water`,x:n.corners[1].x,z:n.corners[1].z,radius:16}]}},colonnade:function({random:e}){let t=Q(e,3.2,4),n=mC(e,{width:t,legs:[1,2],length:[7,11]}),r=SC(n,{albedo:1.15,slab:1.3,gap:.07,grain:.12}),i=Q(e,1.5,2.2),a=Q(e,2.2,3.8),o=n.legs.flatMap(n=>{let r=Math.floor((n.length+t*.4)/i);return Array.from({length:r},(i,o)=>[-1,1].map(i=>{let s=.46;return{type:`box`,...$(n,n.turn,(o+.5)*(n.length/r),i*(t/2-s/2-.1),-.05),w:s,d:s,h:e()<.22?a*.35:a,albedo:1.25,grain:.14,solid:!0}})).flat()}),s=n.legs.map((n,r)=>{let i=P({x:0,z:-n.length/2},n.turn);return{id:`walker-${r}`,...$(n,n.turn,n.length/2,fC(e)*(t/2+Q(e,1.4,2.4)),Q(e,.8,1.5)),radius:8,intensity:1.05,body:[.3,.36,.3],glass:`lantern`,accent:!0,flicker:.05,drift:{...i,seconds:Q(e,13,22)}}}),c=$(n.legs[0],n.legs[0].turn,n.legs[0].length*.5),l=e()<.5?[]:[{id:`company`,visual:`creature`,x:c.x,z:c.z,speed:.9,waypoints:n.legs.flatMap(n=>[.35,.7].map(r=>{let{x:i,z:a}=$(n,n.turn,n.length*r,fC(e)*t*.15);return[i,a]})),idle:3,react:{distance:2.8,behaviour:`retreat`}}];return{mouths:n.mouths,decks:r.decks,props:[...r.props,...o],lights:s,actors:l,ambient:{top:.07,x:.05,z:.07},view:{width:12,height:13,headroom:6},depth:6,weather:{specks:uC(e,6,16)},ambience:`wind`,ambienceVolume:.5}},ledges:function({random:e}){let t=Q(e,1.6,2),n=uC(e,2,3),r=uC(e,0,3),i=0,a={x:0,y:0,z:0},o={...a,turn:(r+2)%4},s=[],c=[],l=[],u=[];for(let o=0;o<n;o++){let d=Q(e,4.4,6);if(s.push(bC({...a,turn:r,length:d,rise:0},t,{albedo:1.5,slab:1.2,gap:.05})),c.push(uD($(a,r,d/2),pC(r,t*.6,d*.7))),a=$(a,r,d),o===n-1)break;i=(i+uC(e,1,3))%4;let f=fC(e)*uC(e,6,10)*.5;l.push({...a,...pC(r,t,1.4),turn:i,depth:f});let p=P({x:f,z:f},i),m={x:a.x+p.x,y:a.y+f,z:a.z+p.z};u.push(dD(`edge-${o}`,$(a,r,-.5)),dD(`far-edge-${o}`,$(m,r,.5))),a=m}let d=yC(...s),f=[o,{...a,turn:r}],p=-Math.min(...d.decks.map(({y:e})=>e));for(let e of[...d.props,...d.decks,...c,...l,...f])e.y+=p;for(let e of u)e.y+=p,e.prompt.y+=p;let m=d.decks.map((n,i)=>CC(`lamp-${i}`,$(n,r,Q(e,-1,1),fC(e)*(t/2-.12)))).filter(()=>e()<.6);return{mouths:f,seams:l,decks:d.decks,interactables:u,props:[...d.props,...c,...m.flatMap(e=>e.props)],lights:m.map(e=>e.light),ambient:{top:.24,x:.1,z:.14},view:{width:15,height:15,headroom:7},depth:9,weather:{specks:uC(e,4,12)},ambience:`wind`,ambienceVolume:.6}},risers:function({random:e,water:t}){let n=Q(e,1.4,1.9),r=mC(e,{width:n,legs:[2,4],length:[3.4,5.6],rise:t?0:1.3});if(t)for(let e of[...r.legs,...r.corners,...r.mouths])e.y=.3;let i=_C(r),a=Q(e,4.5,7),o=SC(r,{albedo:1.5,slab:Q(e,.7,1.05),gap:.09,thickness:Q(e,.4,2.2),rises:a}),s=r.corners.slice(1,-1).filter(()=>e()<.6).map((t,r)=>{let i=CC(`lamp-${r}`,$(t,uC(e,0,3),n/2+.3,fC(e)*.3));return{...i,props:i.props.map((e,t)=>t?e:{...e,y:e.y-9,h:9+e.h})}}),c=t?tw(e,i):void 0;return{mouths:r.mouths,decks:[...o.decks,...c?.decks??[]],actors:c?.actors,props:[...o.props,...c?.props??[],...TC(e,i,uC(e,5,11),t),...s.flatMap(e=>e.props)],lights:s.map(e=>e.light),water:t?EC(i):void 0,ambient:{top:.21,x:.08,z:.12},depth:a,weather:{specks:uC(e,4,14)},ambience:`wind`,ambienceVolume:.7}},tower:function({random:e}){let t=Q(e,1.3,1.95),n=Q(e,1.25,1.5),r=Q(e,1.15,1.5),i=uC(e,3,6),a=t+n/2,o={albedo:1.5,gap:0},s=i*r,c={x:a,y:0,z:a},l=[xC(c,n,o)],u=[],d=[];for(let s=0;s<i;s++){let c={...P({x:a,z:t},s),y:s*r},f={...P({x:a,z:-a},s),y:(s+1)*r};if(l.push(bC({...c,turn:s,length:t*2,rise:r},n,o),xC(f,n,o)),s<i-1){let e={...$(f,s,n/4),...pC(s,n,n/2)},t={...$(f,s+1,-n/4),...pC(s+1,n,n/2)};u.push({...e,from:s,to:s+1},{...t,from:s+1,to:s})}e()<.45&&d.push(CC(`lamp-${s}`,$(f,s,n/2-.12,n/2-.12),.8))}let{props:f,decks:p}=yC(...l),m={type:`box`,x:0,y:-14,z:0,w:t*2,h:14+s-.1,d:t*2,albedo:.9,grain:.34,solid:!0,finish:`siding`};return{mouths:[{...$(c,0,-n/2),turn:2},{...$({...P({x:a,z:-a},i-1),y:s},i-1,n/2),turn:i-1,view:i-1}],corners:u,decks:p,lights:d.map(e=>e.light),props:[m,...f,...function(e,t,n){return Array.from({length:uC(e,3,7)},()=>{let r=uC(e,0,3);return{type:`box`,...$({x:0,y:Q(e,-4,n-1),z:0},r,t,Q(e,-.6,.6)*t),...pC(r,.32,.06),h:.8,albedo:0}})}(e,t,s),...fD(e,a+n,s),...d.flatMap(e=>e.props)],ambient:{top:.2,x:.1,z:.13},view:{width:11,height:12.5,headroom:5.5},depth:9,turns:!1,weather:{specks:uC(e,4,14)},ambience:`wind`}},unlit:function({random:e,water:t}){let n=Q(e,2.7,3.4),r=mC(e,{width:n,legs:[2,3],length:[2.6,5],rise:t?0:1.1});if(t)for(let e of[...r.legs,...r.corners,...r.mouths])e.y=.24;let i={albedo:.85,slab:.9,grain:.06,needs:`light`},a=[r.corners[0],r.corners.at(-1)],o=yC(SC(r,i),...a.map(e=>({props:[],decks:xC(e,n,{...i,needs:void 0}).decks}))),s=r.legs.flatMap(t=>Array.from({length:uC(e,1,2)},(r,i)=>{let a=Q(e,.42,.62),o=t.length*(i?.78:.3),s=$(t,t.turn,o,fC(e)*(n/2-a/2-.05),t.rise*o/t.length);return{type:`box`,...s,y:s.y-.4,w:a,h:Q(e,1.8,3.6),d:a,albedo:1.1,grain:.1,solid:!0}})),c=r.mouths.map(e=>$(e,e.turn,-.95,-1));return{mouths:r.mouths,decks:o.decks,props:[...o.props,...s,...c.map(pD)],hooks:c.map(({x:e,y:t,z:n})=>({x:e,y:t+1.24,z:n})),water:t?EC(_C(r)):void 0,ambient:{top:0,x:0,z:0},ambience:`wind`,ambienceVolume:.45}}},hD=Object.keys(mD);function gD(e,{id:t,kind:n,water:r,music:i,back:a,onward:o}){let s=e()<.5?`orange`:`red`,{mouths:c,...l}=mD[n]({random:e,accent:s,water:r}),[u,d]=e()<.5?c:[c[1],c[0]],f=[_D(`back`,u,!1),_D(`onward`,d,!0)],p=(l.lights??[]).filter(e=>e.id.startsWith(`lamp`));return{ambient:{top:.19,x:.07,z:.11},view:{width:11.5,height:12.5,headroom:5.5},turns:!0,grounds:[],music:i,...l,id:t,accent:s,spawn:vD(u),entries:{near:vD(u),far:vD(d)},exits:[yD(u,a),yD(d,o)],props:[...l.props??[],...f.flatMap(e=>e.props)],decks:[...l.decks??[],...f.flatMap(e=>e.decks)],lights:[...l.lights??[],...f.map(e=>e.light)],colliders:[...l.colliders??[],...f.flatMap(e=>e.fence)],interactables:[...l.interactables??[],...p.map(({x:e,y:t,z:n,id:r})=>({id:r,x:e,z:n,y:t-1.2,radius:1.35,light:r,sound:`lamp-switch`,prompt:{action:`Light lamp`,litAction:`Put out lamp`,y:t+.6}}))]}}function _D(e,t,n){let{turn:r}=t,i=xC($(t,r,lC/2),lC,{albedo:1.5}),a=$(t,r,1),o=e=>({type:`box`,...$(a,r,0,e),w:.27,h:2.5,d:.27,albedo:2,grain:.1}),s=n?2:1.1;return{props:[...i.props,o(-.68),o(.68),{type:`box`,...$(a,r,0,0,2.5),...pC(r,1.75,.34),h:.27,albedo:2.3,grain:.1}],decks:i.decks,fence:[{...$(t,r,1.3,-.95),...pC(r,.2,1)},{...$(t,r,1.3,.95),...pC(r,.2,1)},{...$(t,r,1.8),...pC(r,2.1,.2)}],light:{id:e,...$(a,r,.3,0,s/2+.25),radius:n?4:2.6,intensity:n?.9:.55,body:[.15,s,.15],accent:n}}}function vD(e){let{x:t,y:n,z:r}=$(e,e.turn,-.5),i=P({x:0,z:1},e.turn);return{x:t,y:n,z:r,facing:Math.atan2(i.x,i.z),turn:e.view}}function yD(e,t){return{...$(e,e.turn,1.1),...pC(e.turn,1.5,.6),...t}}var bD=`night-clearing`,xD=`village`,SD=`lake-jetty`,CD=(e,t)=>e===0&&t===0?bD:`woods-${e+1}-${t+1}`;function wD(e){let t=new Map,n=[];for(let e=-1;e<=2;e++)for(let r=-1;r<=1;r++){let i=CD(e,r);t.set(i,new Map),e<2&&(e!==1||r!==0)&&n.push({from:i,side:`east`,to:CD(e+1,r)}),r<1&&n.push({from:i,side:`south`,to:CD(e,r+1)})}let r=new Set([bD]);function i({from:e,side:n,to:i}){t.get(e).set(n,i),t.get(i).set(Ew[n].back,e),r.add(e),r.add(i)}for(let e of n)(e.from===bD||e.to===bD)&&i(e);for(;r.size<t.size;){let t=n.filter(({from:e,to:t})=>r.has(e)!==r.has(t));i(t[Math.floor(e()*t.length)])}let a=n.filter(({from:e,side:n})=>!t.get(e).has(n));for(let t=0;t<2;t++)i(a.splice(Math.floor(e()*a.length),1)[0]);for(let e of[xD,SD])t.set(e,new Map);return i({from:CD(2,Math.floor(e()*3)-1),side:`east`,to:xD}),i({from:xD,side:`east`,to:SD}),t}function TD(e,t,n){let r=e.get(t).interactables.find(e=>e.id===n),i=new Map([[t,r]]);for(let t of i.keys())for(let{to:n}of e.get(t).exits){if(i.has(n))continue;let r=e.get(n).exits.find(e=>e.to===t);i.set(n,{x:r.x,z:r.z})}return i}function ED(t){let n=(t,n,i)=>{let a=i/r(t,n);return{x:e(t.x,n.x,a),z:e(t.z,n.z,a)}},i=bD,a;for(;;){let e=t.get(i),{junction:o,outward:s}=e.trail,c=t=>{let r=n(o,t,1.6);return e.decks?.some(e=>tt(e,r.x,r.z))?n(o,t,.9):r},l=a?[a,c(a)]:[n(e.hooks[0],o,.6)];i!==xD&&(e.props=[...e.props??[],...wT([...l,c(s),s],e.decks)]);let u=e.exits.find(({x:e,z:t})=>e===s.x&&t===s.z);if(!u)return;let d={x:0,z:0},f=t.get(u.to).entries[u.entry];a=n(d,f,r(d,f)+3),i=u.to}}function eO(e,t){let n=function(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0)/4294967296}(t),r=wD(n),i=new Map(e),a=eT(n);for(let[t,[o,s]]of[...r].entries()){let r=s.get(`east`)===xD?`crossing`:a[t%a.length],c=e.get(o)??oT(o,[...s.keys()],r,n),l=[...c.exits??[]];for(let[e,t]of s){let{x:n,z:r,back:i}=Ew[e],a=c.entries[e];l.push({x:a.x+n*3,z:a.z+r*3,w:n?2.4:3,d:r?2.4:3,to:t,entry:i})}i.set(o,{...c,exits:l})}let o=TD(i,SD,`lamp`),s=TD(i,bD,`door`);for(let e of r.keys())i.get(e).trail={junction:{x:0,z:e===bD?.6:0},outward:o.get(e),homeward:s.get(e)};return ED(i),i}var tO=[{from:`lake-jetty`,to:`city`,music:`Lake`,water:1},{from:`city`,to:`split-shore`,music:`Lake`,water:.7},{from:`split-shore`,to:`inverted-stair`,music:`Lake`,water:.3},{from:`inverted-stair`,to:`meridian`,music:`Lake`,water:.15},{from:`meridian`,to:`far-orbit`,music:`Orbit`,water:0},{from:`far-orbit`,to:`night-clearing`,music:`Orbit`,water:.15}],nO=(e,t)=>t===0?e:{...e,lights:e.lights?.map(n=>({...n,flag:`${e.id}/${n.id}/${t}`}))},rO=e=>tO.some(({from:t,to:n})=>t===e||n===e),iO=class{authored;zones;random;puzzles;scenes=new Map;bag=[];drawn=0;rounds=0;constructor(e,t){this.authored=e,this.random=o(t),this.puzzles=o(t^625341585),this.zones=eO(e,t),this.setRings();for(let e of tO)this.draw(e)}enter(e,t){let[,n]=/^interlude\/([a-z]+)$/.exec(e)??[];if(n===`any`||hD.includes(n))this.sample(e,n);else if(t!==void 0&&rO(e)){let n=tO.at(-1);e===n.to&&this.scenes.get(n).includes(t)&&this.regrow();for(let e of tO)this.scenes.get(e).includes(t)||this.draw(e)}return this.zones.get(e)}draw(e){let{random:t,zones:n}=this,{from:r,to:i,music:a,water:o}=e;for(let t of this.scenes.get(e)??[])n.delete(t);let s=Array.from({length:uC(t,A.interludes.min,A.interludes.max)},()=>{let e=this.nextKind();return{kind:e,id:`interlude/${e}/${++this.drawn}`}});this.scenes.set(e,s.map(({id:e})=>e));let c={to:r,entry:this.wayBetween(i,r)?.entry},l={to:i,entry:this.wayBetween(r,i)?.entry};s.forEach(({id:e,kind:r},i)=>{let u=s[i-1],d=s[i+1];n.set(e,gD(t,{id:e,kind:r,music:a,water:t()<o,back:u?{to:u.id,entry:`far`}:c,onward:d?{to:d.id,entry:`near`}:l}))});let u=s[0],d=s.at(-1);this.redirect(r,i,u?{to:u.id,entry:`near`}:l),this.redirect(i,r,d?{to:d.id,entry:`far`}:c)}nextKind(){return this.bag.length===0&&(this.bag=hD.map(e=>({kind:e,order:this.random()})).sort((e,t)=>e.order-t.order).map(({kind:e})=>e)),this.bag.pop()}wayBetween(e,t){return this.authored.get(e)?.interactables?.find(e=>e.to===t)}redirect(e,t,n){let r=this.wayBetween(e,t);if(!r)return;let i=this.zones.get(e);this.zones.set(e,{...i,interactables:i.interactables.map(e=>e.id===r.id?{...e,...n}:e)})}setRings(){let{rounds:e,zones:t}=this,n=px(this.puzzles,e?`meridian/${e}`:`meridian`);for(let[r,i]of t)i.rings&&t.set(r,{...i.vista===`rings`?nO(i,e):i,rings:n})}regrow(){this.rounds++;let e=eO(this.authored,Math.floor(this.random()*4294967296));for(let[t,n]of e)n.trail&&this.zones.set(t,t.startsWith(`woods-`)?nO(n,this.rounds):n);this.setRings()}sample(e,t){this.zones.set(e,gD(this.random,{id:e,kind:t===`any`?this.nextKind():t,music:`Orbit`,water:this.random()<.3,back:{to:e,entry:`far`},onward:{to:e,entry:`near`}}))}},aO=Object.assign({"./zones/bell-cistern.ts":h9,"./zones/chart-room.ts":nS,"./zones/city.ts":sC,"./zones/far-orbit.ts":cC,"./zones/inverted-stair.ts":Sw,"./zones/lake-jetty.ts":dT,"./zones/meridian.ts":pT,"./zones/night-clearing.ts":xT,"./zones/old-aqueduct.ts":rE,"./zones/root-cellar.ts":oE,"./zones/small-room.ts":mE,"./zones/split-shore.ts":gE,"./zones/village.ts":aD}),oO=new Map;for(let[e,t]of Object.entries(aO)){if(!t?.id)throw Error(`${e} must default-export a zone with an "id"`);if(oO.has(t.id))throw Error(`${e} reuses zone id "${t.id}"`);oO.set(t.id,t)}var sO=typeof location<`u`&&new URLSearchParams(location.search).get(`seed`),cO=new iO(oO,sO&&/^\d{1,10}$/.test(sO)?Number(sO)>>>0:Math.floor(Math.random()*4294967296));[...cO.zones.keys()].filter(e=>!e.startsWith(`interlude/`));var lO=new Map([[`cellar`,`root-cellar`],[`tunnel`,`old-aqueduct`],[`charts`,`chart-room`],[`bell`,`bell-cistern`],[`brook`,cO.zones.get(`village`).exits.find(e=>e.entry===`east`).to],[`village`,`village`],[`lake`,`lake-jetty`],[`city`,`city`],[`shore`,`split-shore`],[`stairs`,`inverted-stair`],[`rings`,`meridian`],[`random`,`interlude/any`],...hD.map(e=>[e,`interlude/${e}`])]);function uO(e,t){let n=cO.enter(e,t);if(!n)throw Error(`Unknown zone "${e}". Known: ${[...cO.zones.keys()].join(`, `)}`);return function(e,t){let n=[...c3(e),...f3(e,`zone`)];if(n.length===0&&n.push(...l3(e),...u3(e,t)),n.length>0)throw Error(`Zone "${e.id}" is invalid:
- ${n.join(`
- `)}`)}(n,cO.zones),n}var dO=class{bus;constructor(e){this.bus=e}update(e,t){for(let n of e.actors){let{state:r,def:{id:i}}=n;n.update(e,t),n.state!==r&&this.bus.emit(`actor:state`,{id:i,from:r,to:n.state}),n.tended!==void 0&&this.bus.emit(`actor:light`,{id:i,light:n.tended,x:n.x,z:n.z})}}},fO=class{input;reduced;current=null;hold=0;constructor(e,t,n={matches:!1}){this.input=e,this.reduced=n,t.on(`interact:trigger`,({target:{pickup:e}})=>{e&&this.open(e.item)})}update(e){let t=this.current;if(!t)return!1;if(this.input.consume(`interact`)||this.input.consume(`close`)||this.input.consume(`inventory`))return this.current=null,this.input.reset(),!0;t.time+=e;let n=this.input.takeRotation();if(n!==void 0)return t.angle+=n,this.hold=1.5,!0;let r=this.input.keys.x||Math.sign(this.input.steer?.x??0);return r?(t.angle+=r*e*2.5,this.hold=1.5):this.hold>0?this.hold-=e:this.reduced.matches||(t.angle+=e*(.37+1.44*Math.sin(t.angle)**2)),!0}open(e){this.current={item:e,angle:-.32,time:+!!this.reduced.matches},this.hold=0,this.input.reset()}},pO=class{input;bus;current=null;handlers=new Map;waiting=new Map;constructor(e,t){this.input=e,this.bus=t}register(e,t){this.handlers.set(e,t)}clear(){this.setCurrent(null),this.input.consume(`interact`),this.input.wanted=void 0,this.waiting.clear()}update(e){for(let[t,n]of this.waiting)e.time<n||(this.waiting.delete(t),e.setLight(t,!e.isLit(t)));let t=this.reached(e);if(this.setCurrent(t??this.nearest(e)),!(this.input.consume(`interact`)||t)||!this.current)return;let n=this.current,{light:r,delay:i,handler:a,hook:o,pickup:s}=n;s&&e.collect(s.item),r!==void 0&&i?this.waiting.set(r,e.time+i):r!==void 0&&e.setLight(r,!e.isLit(r)),o!==void 0&&e.useHook(o),this.bus.emit(`interact:trigger`,{target:n}),a!==void 0&&this.handlers.get(a)?.(n,e),e.available(n)||this.setCurrent(null)}hint(e){let t=this.current??this.nearest(e,!0);if(!t?.prompt)return null;if(t!==this.current)return{target:t};let{action:n,litAction:r}=t.prompt;return{target:t,action:t.light&&e.isLit(t.light)?r??n:n}}reached(e){let{input:t}=this;if(t.wanted===void 0)return;let n=e.interactables.find(({id:e})=>e===t.wanted),i=!!n&&e.available(n)&&!at(n,e.player)&&r(n,e.player)<=n.radius;return i&&(t.destination=void 0),(i||!t.destination)&&(t.wanted=void 0),i?n:void 0}nearest(e,t=!1){let n=null,i=1/0;for(let a of e.interactables){if(!e.available(a)||at(a,e.player))continue;let o=r(a,e.player);o<=(t?a.prompt?.notice??0:a.radius)&&o<i&&(n=a,i=o)}return n}setCurrent(e){e!==this.current&&(this.current&&this.bus.emit(`interact:leave`,{target:this.current}),this.current=e,e&&this.bus.emit(`interact:enter`,{target:e}))}},mO=class{input;bus;constructor(e,t){this.input=e,this.bus=t}update(e){this.input.consume(`lantern`)&&e.switchLantern()&&this.bus.emit(`lantern:switch`,{on:e.hasLight})}},hO=.25,gO=.12,_O=9e3,vO=.5,yO=[[-1,0],[1,0],[0,-1],[0,1]];function bO(e,t,n,r){let{y:i}=n;if(!e.isBlocked(n.x,n.z,r,i))return n;let a=Math.atan2(t.z-n.z,t.x-n.x);for(let t=1;t<=10;t++)for(let o=0;o<16;o++){let s=a+Math.ceil(o/2)*(o%2?1:-1)*Math.PI/8,c=n.x+Math.cos(s)*t*hO/2,l=n.z+Math.sin(s)*t*hO/2;if(!e.isBlocked(c,l,r,i))return{x:c,z:l,y:i}}}function xO(t,n,i,a,o=!1,s=_O){let c=bO(t,n,i,a)??(o?i:void 0);if(!c)return[];let l=(e,t)=>e.y===void 0||t.y===void 0||Math.abs(e.y-t.y)<.5;if(r(n,c)<.08&&l(n,c))return[];let u=(e,n,r)=>r===void 0?void 0:t.floorAt(e,n,r)?.y??r;function d(i,o,s=0){let d=r(i,o),f=A.player.speed*A.loop.step,{y:p,z:m}=i;for(let r=0;r<d;r+=f){let l=Math.min(1,(r+f)/d),h=a+Math.min(s,i===n?r/2:s,o===c?(1-l)*d/2:s),g=e(i.x,o.x,l);if(!t.canEnter(g,m,h,p)||(m=e(i.z,o.z,l),!t.canEnter(g,m,h,p)))return!1;p=u(g,m,p)}return l({x:o.x,z:o.z,y:p},o)}let f=(e,t)=>d(e,t,gO);if(f(n,c))return[c];let p,m=e=>r(e,c)+(e.y===void 0||c.y===void 0?0:2*Math.abs(e.y-c.y)),h=m(n)-vO,g=e=>{let i=new TO;i.push({x:n.x,z:n.z,y:n.y,cost:0,score:0});let o=new Set;for(let l=i.pop();l;l=i.pop()){if(r(l,c)<=e*1.5&&d(l,c))return SO(l,f,r(l,c)<1e-6?void 0:c);let g=m(l);if(g<h&&([p,h]=[l,g]),o.size>s)break;for(let[r,s]of yO){let f=l.x+r*e,p=l.z+s*e,m=Math.round((f-n.x)/e),h=Math.round((p-n.z)/e),g=(m*16384+h)*256+Math.round(l.y??0);if(o.has(g))continue;let _=u(f,p,l.y),v=!t.canEnter(f,p,a+gO,l.y);if(v&&!t.canEnter(f,p,a,l.y)&&(_===l.y||!d(l,{x:f,z:p,y:_}))||!l.parent&&!d(l,{x:f,z:p,y:_}))continue;o.add(g);let y=l.cost+e,b={x:f,z:p,y:_,parent:l,cost:y,score:0},x=_===void 0?void 0:t.seamStep(f,p,_);x&&Object.assign(b,{x:f+x.x,z:p+x.z,y:_+x.y,from:{x:f,z:p,y:_,edge:!0}}),b.score=y+(v?3*e:0)+1.01*(Math.abs(b.x-c.x)+Math.abs(b.z-c.z)),i.push(b)}}},_=g(hO)??(t.isBlocked(c.x,c.z,a,c.y)?void 0:g(hO/2));return _?wO(n,_,d):o&&p?SO(p,d):[]}function SO(e,t,n){let r=[],i=n?[n]:[];for(let n=e;n;n=n.parent)i.push(n),n.from&&(r.unshift(...CO(i,t)),i=[n.from]);return[...CO(i,t),...r]}function CO(e,t){let n=[],r=e.length-1;for(;r>0;){let i=0,a=r-1;for(r<e.length-1&&t(e[r],e[0])&&(a=0);a-i>1;){let n=Math.floor((a+i)/2);t(e[r],e[n])?a=n:i=n}n.push(e[a]),r=a}return n}function wO(t,n,i){if(n.length<2||n.some(e=>e.edge))return n;let a=[];for(let[o,s]of n.entries()){let c=n[o-1]??t,l=n[o+1];if(l&&c.y===s.y&&l.y===s.y){let t=Math.min(.38,r(c,s)*.4,r(s,l)*.4),n=(t,n)=>({x:e(s.x,t.x,n),z:e(s.z,t.z,n),y:s.y});if(t>.1){let e=n(c,t/r(c,s)),o=n(l,t/r(l,s)),u=n({x:(e.x+o.x)/2,z:(e.z+o.z)/2},.5);if(i(e,u)&&i(u,o)){a.push(e,u,o);continue}}}a.push(s)}return a}var TO=class{nodes=[];push(e){let{nodes:t}=this,n=t.length;for(;n>0;){let r=n-1>>1;if(t[r].score<=e.score)break;t[n]=t[r],n=r}t[n]=e}pop(){let{nodes:e}=this,t=e[0],n=e.pop();if(!n||n===t)return t;let r=0;for(;;){let t=2*r+1;if(t>=e.length||(t+1<e.length&&e[t+1].score<e[t].score&&t++,e[t].score>=n.score))break;e[r]=e[t],r=t}return e[r]=n,t}},EO=.6,ek=class{input;bus;request;route=[];mark;retries=0;steering;probeIn=0;constructor(e,t){this.input=e,this.bus=t,t.on(`player:shift`,()=>{this.route[0]?.edge&&this.route.shift()})}get destination(){return this.input.destination&&this.route.at(-1)}update(e,t){let{player:n}=e,{keys:i,steer:a}=this.input,o=this.heading(e.turn,i,a);(o.x||o.z)&&(this.input.destination=void 0);let{destination:s}=this.input,c=s?.target===void 0?void 0:e.interactables.find(({id:e})=>e===s.target);if(this.request!==s||c&&this.mark&&r(c,this.mark)>EO){let t=this.request!==s;this.request=s,this.retries=0,this.steering=void 0,this.mark=c&&{x:c.x,z:c.z};let r=c&&!t?St(c,n):s;this.route=r?xO(e.collision,n,r,n.radius,!0):[],this.route.length||(this.input.destination=void 0)}for(a&&!i.x&&!i.y&&(o.x||o.z)?this.assist(e,o,t):this.steering&&(this.steering=void 0,this.route=[]);this.route[0]&&r(n,this.route[0])<.001;)this.route.shift();let l=this.route[0];l||(this.input.destination=void 0);let{x:u,z:d}=l?{x:l.x-n.x,z:l.z-n.z}:o,f=Math.hypot(u,d);if(n.moving=!1,f>0){let{speed:i,stride:a}=A.player,o=Math.floor(n.walked/a),p=l?Math.min(t,f/i):t,m=n.walk(e,u/f,d/f,i,p);if(l){if(r(n,l)<.001){if(this.route.shift(),!this.route.length&&s&&e.hasLight&&r(n,s)>.5&&e.zone.decks?.some(e=>e.needs===`light`)){let t=xO(e.collision,n,s,n.radius,!0),i=t.at(-1);i&&r(i,s)<r(n,s)-.2&&(this.route=t)}}else m<1e-4&&(this.route=s&&this.retries++<2?xO(e.collision,n,c?St(c,n):s,n.radius,!0):[]);this.route.length||(this.input.destination=void 0)}if(Math.floor(n.walked/a)>o){let t=e.surfaceAt(n.x,n.z,n.y);this.bus.emit(`player:step`,{surface:t,x:n.x,z:n.z})}}n.settle(e,t)}assist(e,t,n){let{player:i,collision:a}=e,o=Math.hypot(t.x,t.z),s=t.x/o,c=t.z/o;if(this.steering&&this.steering.x*s+this.steering.z*c<.8&&(this.route=[],this.probeIn=0),this.steering={x:s,z:c},this.probeIn-=n,this.route.length||this.probeIn>0)return;this.probeIn=.12;let l=e=>({x:i.x+s*e,z:i.z+c*e,y:i.y}),u=e=>a.canEnter(i.x+s*e,i.z+c*e,i.radius,i.y);if(u(.28)&&u(.56)||!u(2.25))return;let d=xO(a,i,l(2.25),i.radius,!1,180),f=0;for(let[e,t]of d.entries())f+=r(t,d[e-1]??i);f<3.6&&!d.some(e=>e.edge)&&(this.route=d)}heading(e,t,n){return t.x!==0||t.y!==0?A.player.movement===`iso`?P({x:t.x,z:-t.y},e):F(t.x,t.y*et,e):n?F(n.x,n.y,e):{x:0,z:0}}},tk=.7,nk=.6,rk=9,ik=class{audio;ambience=null;sources=[];ear={x:0,z:0};constructor(e,t){this.audio=t,e.on(`engine:pause`,({paused:e})=>t.setSuspended(e)),e.on(`zone:loaded`,({zone:e})=>this.enter(e)),e.on(`player:step`,({surface:e})=>{t.play(`footstep-${e}`,{volume:i(.28,.37),rate:i(.94,1.04)})}),e.on(`interact:trigger`,({target:{sound:e}})=>{e!==void 0&&t.play(e,{volume:.6,rate:i(.95,1.05)})}),e.on(`rings:open`,()=>t.play(`bell`,{volume:.7})),e.on(`lantern:switch`,()=>t.play(`lamp-switch`,{volume:.5,rate:i(.95,1.05)})),e.on(`actor:light`,e=>{let n=Math.max(0,1-r(e,this.ear)/rk);n>0&&t.play(`lamp-switch`,{volume:.5*n,rate:i(.95,1.05)})})}update(e,n=!1){let{player:i}=e;this.ear={x:i.x,z:i.z};let a=n?.44:1;this.ambience?.set(tk*(e.zone.ambienceVolume??1)*a);for(let{def:n,loop:o}of this.sources){let s=Math.max(0,1-r(n,i)/n.radius),{x:c,z:l}=P({x:n.x-i.x,z:n.z-i.z},-e.turn),u=(c-l)/n.radius,d=n.light===void 0||e.burnsHere(n.light)?(n.volume??1)*s*s:0;o.set(d*(n.sound===`water`?a:1),t(u,-1,1)*nk)}}enter({ambience:e,ambienceVolume:t=1,sounds:n=[]}){for(let{loop:e}of this.sources)e.stop();this.sources=n.map(e=>({def:e,loop:this.audio.loop(e.sound)})),this.ambience?.id!==e&&(this.ambience?.stop(),this.ambience=e===void 0?null:this.audio.loop(e)),this.ambience?.set(tk*t)}},ak=class{input;bus;inside=new Set;constructor(e,t){this.input=e,this.bus=t}update(e){let{zone:t,player:n}=e,r=Number(this.input.consume(`turn`))-Number(this.input.consume(`reverseTurn`));r&&t.turns&&(e.turn+=r);for(let r of t.corners??[]){let{from:t,to:i}=r;!tt(r,n.x,n.z)||at(r,n)?this.inside.delete(r):this.inside.has(r)||(this.inside.add(r),e.turn===t&&(e.turn=i))}let i=e.collision.seamStep(n.x,n.z,n.y);i&&(e.shift(i),this.bus.emit(`player:shift`,i))}},ok=class{leg=`outward`;bearing;waypoint;update(e){let{zone:{trail:t},player:n}=e;if(this.bearing=void 0,this.waypoint=void 0,!t||!e.hasItem(`compass`)){this.leg=`outward`;return}let i=t[this.leg];if(i.radius!==void 0&&r(n,i)<=i.radius){if(this.leg===`homeward`)return;this.leg=`homeward`}let a=t[this.leg];this.waypoint=a;let o=a.x-n.x,s=Math.abs(o)<=.42,c=t.junction.z-n.z,l=!s&&(a.x===t.junction.x||Math.abs(c)<=.42),{x:u,z:d}=P({x:l?Math.sign(o):0,z:l?0:Math.sign(s?a.z-n.z:c)},-e.turn);this.bearing=Math.atan2((u+d)*et,u-d)}},sk=.8,ck=1.1,lk=class{bus;cover=1;destination=null;wasInExit=!1;constructor(e){this.bus=e,e.on(`zone:request`,e=>this.destination??=e),e.on(`interact:trigger`,({target:{to:t,entry:n}})=>{t!==void 0&&e.emit(`zone:request`,{id:t,entry:n})})}get isLeaving(){return this.destination!==null}update(e,t){if(this.checkExits(e),!this.destination)return this.cover=Math.max(0,this.cover-t/ck),null;if(this.cover=Math.min(1,this.cover+t/sk),this.cover<1)return null;let{destination:n}=this;return this.destination=null,n}checkExits({zone:e,player:t}){let n=e.exits?.find(e=>tt(e,t.x,t.z)&&!at(e,t));n&&!this.wasInExit&&this.bus.emit(`zone:request`,{id:n.to,entry:n.entry}),this.wasInExit=n!==void 0}},uk={homesteader:`You buried your father last winter. Tonight his lamp burns in the empty cabin.`,trapper:`Bare footprints lead from the lake to the cabin. Every print is a left foot.`,lamplighter:`At dusk you took the wick from the cabin lamp. Now it’s burning again.`,hood:`Three times you’ve passed the same empty cabin. This time the lamp is lit.`};function dk(e){let{zone:t}=e;if(t.hooks?.some(e=>e.lightsDeck))return`Watch the boards on the brook as you move the lantern.`;let n=e.hasItem(`compass`),r=e.hasItem(`map`);switch(t.id){case`night-clearing`:return e.hasItem(`lantern`)?n?r?`Follow the colored end of the compass between the banded posts.`:`Your compass fits a map hidden below the cabin. Look for a hatch by the cupboard.`:r?`The compass beside the bed will show you where you are on the map.`:`Try the cabin beside the lit window. Check beside the bed and by the cupboard.`:`Take the lantern by the pond. Ask the traveler whose tracks these are.`;case`small-room`:return n?r?`The bright cross is you. Follow the compass when you get outside.`:`Find the trapdoor beside the cupboard. Eli kept his maps underground.`:`The compass is beside the bed. The trapdoor by the cupboard leads underground.`;case`root-cellar`:return e.isLit(`passage`)?`The opened arch leads to the tunnel. The ladder goes back to the cabin.`:`Look for an iron ring on a loose stone in the back wall.`;case`old-aqueduct`:return r?e.flags.get(`cistern/well`)?`The well in the cistern leads back to the clearing.`:`Follow the pale bell at the far end. There’s a second way home.`:`Take the branch at the middle arch. Look for three circles above an amber light.`;case`chart-room`:return r?n?`The bright cross is you. Try the other end of the tunnel.`:`You have a map of each room. Find the compass by the cabin bed to see your position.`:`Look on the drafting table below the brass rings.`;case`bell-cistern`:return e.isLit(`well`)?`The light marks a ladder up the well. You can come back this way.`:`Pull the rope under the bell and watch the far end of the causeway.`;case`village`:return`Talk to the villagers. The road down the steps leads to the lake.`;case`lake-jetty`:return e.isLit(`lamp`)?`Try the red lamp and watch the water.`:`The rowboat beside the lamp goes across the lake.`;case`city`:return`Cross the canal bridge and look for another boat below the steps.`;case`split-shore`:return`Walk toward the light between the stones.`;case`inverted-stair`:return`Carry the lantern. Turn the view where the stairs break.`;case`meridian`:return e.isLit(`gate`)?`The gate is open. Step through the rings.`:`Watch which rings move when you turn the middle dial.`;case`far-orbit`:return`The light beyond the pillars leads back to a new forest.`;default:return t.trail?n?`Check the compass at each fork.`:`Look for tracks in the lantern light.`:``}}var fk={lantern:`M4 0h4v1H4zM3 1h1v2H3zm5 0h1v2H8zM2 3h8v1H2zM3 4h1v5H3zm5 0h1v5H8zM2 9h8v1H2zm1 1h6v1H3z`,pack:`M4 1h4v2H7V2H5v1H4zM2 3h8v1H2zM1 4h1v6H1zm9 0h1v6h-1zM2 6h3v1H2zm5 0h3v1H7zM5 6h2v2H5zM2 10h8v1H2z`,menu:`M1 2h10v1H1zm0 3h10v1H1zm0 3h10v1H1z`,turn:`M0 4h1V3h1V2h1V1h1v3h5v1h1v1h1v3h-1v1H9v1H5V9h4V6H4v3H3V8H2V7H1V6H0Z`};function pk(e){return`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 12 12"
    fill="currentColor" shape-rendering="crispEdges"><path d="${fk[e]}"/>
    ${e===`lantern`?`<path class="wick" d="M6 5h1v3H5V6h1z"/>`:``}</svg>`}var mk={compass:`Pocket compass`,map:`Field map`,lantern:`Lantern`};function hk(e,t){switch(e){case`lantern`:return`Lantern light reveals hidden tracks and missing boards.`;case`compass`:return`On the trail, the bright end points to the lake, then home.`;case`map`:return t.includes(`compass`)?`Open the map to see your position, people and exits.`:`The map shows each room. A compass will give you your position.`}}var gk=[[`Walk`,`W A S D`,``],[`Walk to a spot`,`Click`,`Tap`],[`Steer`,`Hold or drag`,`Hold or drag`],[`Talk, use or take`,`Enter`,`Tap it`],[`Inventory`,`I`,`Two-finger tap`],[`Compass`,`Lake, then home`,`Lake, then home`],[`Expand map`,`G`,`Tap the map`],[`Map + compass`,`Live position`,`Live position`],[`Turn item`,`A / D or drag`,`Drag or hold`],[`Rotate camera`,`Q / R`,`Tap the arrows`],[`Lantern on / off`,`F`,`Tap lantern`],[`Close / menu`,`Esc`,`Tap close / menu`]];function _k(e){for(let[t,n,r]of gk){let i=document.createElement(`div`);i.className=`binding`,r||i.classList.add(`keys`),i.innerHTML=`<span>${t}</span><span class="keys">${n}</span><span class="touch">${r}</span>`,e.append(i)}}var vk=class{input;audio;inspection;pipeline;score;nav=document.createElement(`nav`);camera;lantern;dialog=document.createElement(`dialog`);portrait=document.createElement(`canvas`);detail=document.createElement(`div`);choices=document.createElement(`div`);title=document.createElement(`h1`);caption=document.createElement(`small`);reply=document.createElement(`p`);conversation;speaker;syllable=0;remaining=0;page=`pause`;nested=!1;hint=``;returnToTitle;returnToBag;items=[];constructor(e,t,n,r,i){this.input=e,this.audio=t,this.inspection=n,this.pipeline=r,this.score=i,this.nav.className=`shortcuts`,this.nav.setAttribute(`aria-label`,`Game controls`),this.nav.innerHTML=`
      <button hidden><kbd class="keys">F</kbd>${pk(`lantern`)}<span>Lantern</span></button>
      <button><kbd class="keys">I</kbd>${pk(`pack`)}<span>Inventory</span></button>
      <button><kbd class="keys">Esc</kbd>${pk(`menu`)}<span>Menu</span></button>
      <div class="camera" hidden>
        <button aria-label="Rotate camera left" title="Rotate camera left (Q)"><kbd class="keys">Q</kbd></button>
        <button aria-label="Rotate camera right" title="Rotate camera right (R)"><kbd class="keys">R</kbd></button>
      </div>`;let[a,o,s,c,l]=this.nav.querySelectorAll(`button`);this.lantern=a,this.lantern.onclick=()=>{this.lantern.blur(),e.press(`lantern`)},this.camera=this.nav.querySelector(`.camera`);for(let t of[c,l])t.insertAdjacentHTML(`beforeend`,pk(`turn`)),t.onclick=()=>{t.blur(),e.press(t===c?`turn`:`reverseTurn`)};o.onclick=()=>e.press(`inventory`),s.onclick=()=>e.press(`close`),this.dialog.className=`game-menu`,this.title.id=`menu-title`,this.dialog.setAttribute(`aria-labelledby`,this.title.id);let u=document.createElement(`section`);this.reply.className=`reply`,this.reply.setAttribute(`aria-live`,`polite`),u.append(this.caption,this.title,this.reply,this.choices),this.portrait.setAttribute(`aria-hidden`,`true`),this.portrait.className=`portrait`,this.dialog.append(u,this.portrait),this.dialog.addEventListener(`keydown`,this.onKey),this.dialog.addEventListener(`cancel`,e=>{e.preventDefault(),this.back()}),this.detail.className=`inspection`,this.detail.innerHTML=`
      <h1></h1><footer>
        <span class="keys"><kbd>A</kbd> <kbd>D</kbd> Turn or drag</span>
        <span class="touch">Drag or hold to turn</span>
        <button><kbd class="keys">Esc</kbd> Close</button>
      </footer>`,this.detail.querySelector(`button`).onclick=()=>e.press(`close`),this.nav.hidden=this.detail.hidden=!0,document.body.append(this.nav,this.dialog,this.detail)}get active(){return this.dialog.open}update(e,t,n){if(this.camera.hidden=!e.zone.turns,this.lantern.hidden=e.lantern?.hook!==null,!this.lantern.hidden&&this.lantern.getAttribute(`aria-pressed`)!==String(e.hasLight)&&(this.lantern.setAttribute(`aria-pressed`,String(e.hasLight)),this.lantern.title=e.hasLight?`Put out lantern`:`Light lantern`),this.active){if(this.conversation&&this.remaining>0){this.remaining-=n;let e=Math.max(0,Math.ceil(this.remaining*7));e!==this.syllable&&(this.syllable=e,this.pipeline.drawPortrait(this.portrait,{speaker:this.speaker,speech:[0,.54,.2,1,.3,.8][e%6]}))}return!0}if(this.inspection.update(n))return!this.inspection.current&&this.returnToBag&&(this.open(`inventory`,this.returnToBag),this.returnToBag=void 0),!0;let r=this.input.consume(`chart`)&&e.hasItem(`map`),i=this.input.consume(`inventory`),a=this.input.consume(`close`);return!t||!i&&!a&&!r?!1:(this.items=e.inventory,this.hint=dk(e),this.nested=!1,this.open(r?`chart`:i?`inventory`:`pause`),!0)}sync(e){let t=this.inspection.current;if(this.nav.hidden=this.active||!!t||!e,this.detail.hidden=!t,t){let e=this.detail.querySelector(`h1`);e.textContent!==mk[t.item]&&(e.textContent=mk[t.item])}}talk(e,t){this.input.reset(),this.nested=!1,this.conversation=e,this.speaker=t,this.dialog.classList.add(`conversation`),this.title.textContent=e.speaker,this.choices.replaceChildren(),e.questions.forEach((t,n)=>{let r=this.add(t.label,()=>{e.ask(n),r.firstChild.textContent=e.questions[n].label,this.say(e.line)},String(n+1));r.querySelector(`span`).className=`keys`}),this.add(`Goodbye`,()=>this.close(),`Esc`),this.dialog.showModal(),this.choices.querySelector(`button`).focus(),this.say(e.line)}say(e){this.reply.textContent=e,this.remaining=matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:Math.min(3,e.length/34),this.syllable=Math.ceil(this.remaining*7),this.pipeline.drawPortrait(this.portrait,{speaker:this.speaker,speech:0})}openFromTitle(e,t){this.returnToTitle=t,this.nested=!1,this.dialog.classList.add(`from-title`),this.open(e)}soundButton(){let e=this.add(`Sound`,()=>{this.audio.muted=!this.audio.muted,e.querySelector(`span`).textContent=this.audio.muted?`Off`:`On`},this.audio.muted?`Off`:`On`);e.className=`sound`}open(e,t){this.input.reset(),this.page===`music`&&this.score.endAudition(),this.page=e,this.dialog.classList.toggle(`bag`,e===`inventory`),this.dialog.classList.toggle(`chart`,e===`chart`),this.dialog.classList.toggle(`trail`,e===`pause`&&!!this.hint),this.dialog.classList.toggle(`character`,e===`character`||e===`prologue`),this.dialog.classList.toggle(`music`,e===`music`),this.dialog.classList.toggle(`controls`,e===`controls`),this.choices.replaceChildren(),this.caption.textContent=this.returnToTitle?`ASCII Night`:`Game paused`;let n=t,r;if(e===`pause`)this.title.textContent=`Menu`,this.reply.textContent=this.hint,this.add(`Resume`,()=>this.close(),`Esc`),this.add(`Inventory`,()=>{this.nested=!0,this.open(`inventory`)},`I`),this.add(`Character`,()=>{this.nested=!0,this.open(`character`)},xe[this.pipeline.look]),this.add(`Controls`,()=>{this.nested=!0,this.open(`controls`)}),this.add(`Music`,()=>{this.nested=!0,this.open(`music`)},this.score.level),this.soundButton();else if(e===`character`||e===`prologue`)this.character();else if(e===`music`){this.title.textContent=`Music`,this.caption.textContent=`Midnight_Classic`,this.soundButton();let e=this.add(`Volume`,()=>{this.score.cycleLevel(),e.querySelector(`span`).textContent=this.score.level},this.score.level);e.className=`level`;for(let e of b){let t=this.add(e,()=>{this.score.cycleTrack(e),t.querySelector(`span`).textContent=this.score.trackTitle(e)},this.score.trackTitle(e))}this.add(`Back`,()=>this.back(),`Esc`)}else if(e===`chart`){let e=this.items.includes(`compass`);this.title.textContent=`Field map`,this.caption.textContent=e?`Map + compass`:`Map only`;let t=document.createElement(`div`);t.className=`legend`,t.innerHTML=e?`<span class="self">You</span><span class="exit">Exit</span><span class="person">Person</span><span class="object">Object</span>`:`<span class="exit">Exit</span>Find the compass to see your position.`,this.choices.append(this.pipeline.expandMap(),t),this.add(`Resume`,()=>this.close(),`Esc`)}else if(e===`inventory`){let e=this.items.length;this.title.textContent=`Inventory`,this.caption.textContent=e===1?`1 item`:`${e} items`,n??=this.items[0],this.reply.textContent=n?hk(n,this.items):`Nothing collected yet.`;for(let e of this.items){let i=this.add(mk[e],()=>{this.close(),this.returnToBag=e,this.inspection.open(e)},`Inspect`);e===t&&(r=i),i.onpointerenter=e=>{e.pointerType===`mouse`&&i.focus({preventScroll:!0})},i.onfocus=()=>{n!==e&&(n=e,this.reply.textContent=hk(e,this.items),this.pipeline.drawPortrait(this.portrait,{item:e}))}}this.add(this.nested?`Back`:`Resume`,()=>this.back(),`Esc`)}else this.title.textContent=`Controls`,_k(this.choices),this.add(`Back`,()=>this.back(),`Esc`);this.dialog.open||this.dialog.showModal();let i=this.choices.querySelector(`button[aria-pressed=true]`);(r??i??this.choices.querySelector(`button`)).focus(),(e===`pause`||e===`inventory`)&&this.pipeline.drawPortrait(this.portrait,{item:n})}character(){this.title.textContent=this.returnToTitle?`Choose a character`:`Character`,this.returnToTitle&&(this.caption.textContent=`At the clearing`);let e=this.pipeline.look,t=!1,n=()=>this.pipeline.drawPortrait(this.portrait,{look:e,outfit:t}),r=t=>{e=t,this.returnToTitle&&(this.reply.textContent=uk[e]),i.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(Se[n]===e))),n()},i=Se.map(e=>this.add(xe[e],()=>r(e),this.pipeline.look===e?`Current`:``)),a=this.add(`View outfit`,()=>{t=!t,a.firstChild.textContent=t?`View face`:`View outfit`,n()});a.className=`outfit`,this.add(this.page===`prologue`?`Enter the woods`:`Choose character`,()=>{this.pipeline.changeLook(e),this.close(!0)}).className=`confirm`,this.add(`Back`,()=>this.back(),`Esc`),r(e)}add(e,t,n=``){let r=document.createElement(`button`);r.textContent=e,r.onclick=t;let i=document.createElement(`span`);return i.textContent=n,(n===`Esc`||n===`I`)&&(i.className=`keys`),r.append(i),this.choices.append(r),r}back(){if(!this.nested)return this.close();this.nested=!1,this.open(`pause`)}close(e=!1){this.page===`music`&&this.score.endAudition(),this.conversation=void 0,this.dialog.classList.remove(`conversation`,`character`,`music`,`controls`,`trail`,`chart`,`bag`,`from-title`),this.input.reset(),this.dialog.querySelector(`:focus`)?.blur(),this.dialog.close(),this.nav.querySelector(`:focus`)?.blur();let t=this.returnToTitle;this.returnToTitle=void 0,t?.(e)}onKey=e=>{if(!this.active||(e.stopPropagation(),e.ctrlKey||e.metaKey||e.altKey))return;let{code:t}=e,n=[...this.dialog.querySelectorAll(`button`)],r=n.findIndex(e=>e===document.activeElement);if(t===`KeyG`&&this.page===`chart`&&!this.conversation)e.preventDefault(),e.repeat||this.close();else if(this.conversation&&/^Digit[1-3]$/.test(t)){e.preventDefault();let r=Number(t.slice(-1))-1;if(!e.repeat&&r<this.conversation.questions.length){let e=n[r];e.focus(),e.click()}}else if([`ArrowUp`,`ArrowDown`,`KeyW`,`KeyS`].includes(t))e.preventDefault(),n[(r+(t===`ArrowUp`||t===`KeyW`?-1:1)+n.length)%n.length]?.focus();else if(t===`Escape`||t===`KeyI`){if(e.preventDefault(),e.repeat)return;this.conversation?this.close():t===`Escape`?this.back():this.returnToTitle||(this.page===`inventory`?this.close():(this.nested=!0,this.open(`inventory`)))}else if(t===`KeyM`&&!e.repeat){let e=this.choices.querySelector(`.sound`);e?e.click():this.audio.muted=!this.audio.muted}else e.repeat&&e.preventDefault()}},yk=class{canvas;marker=document.createElement(`i`);button=document.createElement(`button`);label=document.createElement(`span`);brackets=document.createElement(`i`);pointer;constructor(e,t){this.canvas=t,this.brackets.className=`aim`,this.brackets.setAttribute(`aria-hidden`,`true`),this.brackets.hidden=!0,t.addEventListener(`pointermove`,e=>{this.pointer=e.pointerType===`mouse`&&!e.buttons?{x:e.clientX,y:e.clientY}:void 0});let n=()=>{this.pointer=void 0};t.addEventListener(`pointerleave`,n),t.addEventListener(`pointerdown`,n),window.addEventListener(`keydown`,n),window.addEventListener(`blur`,n),this.marker.className=`landmark`,this.marker.setAttribute(`aria-hidden`,`true`),this.marker.hidden=this.button.hidden=!0,this.button.className=`action`,this.button.setAttribute(`aria-live`,`polite`),this.button.innerHTML=`<kbd class="keys">Enter</kbd><kbd class="touch">Tap</kbd>`,this.button.append(this.label),this.button.onclick=()=>{this.button.blur(),e.press(`interact`)},document.body.append(this.marker,this.brackets,this.button)}show(e,t,n){n||(this.pointer=void 0);let r=this.pointer&&t.thingAt(this.pointer.x,this.pointer.y,!1,e?.target);if(this.brackets.hidden=!r,this.canvas.style.cursor=r?`pointer`:``,r?.prompt){let{x:e,y:n}=t.project({...r.prompt.anchor??r,y:r.prompt.y});this.brackets.style.transform=`translate(${e}px, ${n}px)`}if(this.marker.hidden=!e,this.button.hidden=!e?.action,!e)return;let{target:i,action:a}=e,o=i.prompt,{x:s,y:c}=t.project({...o.anchor??i,y:o.y});this.marker.style.transform=`translate(${s}px, ${c}px) rotate(45deg)`,this.marker.classList.toggle(`ready`,!!a),a&&this.label.textContent!==a&&(this.label.textContent=a)}},bk=class extends e3{constructor(e,t){super(`figure`,e,t,A.player.radius)}},xk=.28,Sk=class{zone;flags;collision;player;actors;interactables;lights;blocks;time=0;corner=0;opening;shutters;wave;lantern;constructor(e,t,n=new Map,r){this.zone=e,this.flags=n;let i=Tk(e,t);this.blocks=ex(e),this.collision=new lt(e,(e,t,n)=>this.lightAt(e,t,n)>=tx),this.turn=r??i.turn??0,this.player=new bk(i.x,i.z),this.player.facing=i.facing??0,this.actors=(e.actors??[]).map(e=>new s3(e)),this.interactables=[...e.interactables??[]];for(let e of this.actors){let{id:t,interaction:n}=e.def;if(!n)continue;let{prompt:r}=n;this.interactables.push({...n,id:t,get x(){return e.x},get y(){return e.y},get z(){return e.z},prompt:r&&{...r,get y(){return e.y+r.y}}})}for(let e of this.bodies()){let{y:t}=e===this.player?i:e.def;e.y=t??this.heightAt(e.x,e.z),e.savePrevious()}this.lights=(e.lights??[]).map(e=>{let t=this.actors.find(({def:{carries:t}})=>t?.light===e.id);return t?this.carry(e,t):Ck(e,this)}),this.lantern=this.bringLantern(),this.shutters=ht(e.props??[]),this.opening=Number(gt(this,this.shutters))}holderOf(e){return e===this.lantern?this.lantern.hook===null?this.player:void 0:this.actors.find(({def:{carries:t}})=>t?.light===e.def.id)}get turn(){return this.corner}set turn(e){if(this.corner=e,this.collision.lookFrom(e),!this.zone.seams||!this.player)return;let{x:n,y:r,z:i,radius:a}=this.player;if(!this.collision.isBlocked(n,i,a,r))return;let o=this.collision.deckAt(n,i);o&&(this.player.x=t(n,o.x-o.w/2+a,o.x+o.w/2-a),this.player.z=t(i,o.z-o.d/2+a,o.z+o.d/2-a))}shift(e){let{player:t,lantern:n}=this,r=[t,t.previous];n?.hook===null&&r.push(n,n.previous);for(let t of r)t.x+=e.x,t.y+=e.y,t.z+=e.z}bringLantern(){let{flags:e,player:t,zone:{hooks:n=[],decks:i=[],accent:a}}=this,{body:o,hung:s,carried:c,pale:l,reach:u,notice:d}=A.lantern,f=n.map(e=>r(e,t)),p=this.hasItem(`lantern`)?null:f.indexOf(Math.min(...f));if(p===-1)return;let{x:m,y:h,z:g}=p===null?this.handOf(t):n[p],_=a===`orange`,v=e=>({id:nn,x:m,y:h,z:g,body:o,accent:_,...e,intensity:e.intensity*(_?1:l)}),y=v(s),b=v(c),x={get def(){return x.hook===null?b:y},x:m,y:h,z:g,previous:{x:m,y:h,z:g},hook:p,get on(){return e.get(`lantern/lit`)??!0},set on(t){e.set(`lantern/lit`,t)}};return i.some(({needs:e})=>e===`light`)&&(x.on=!0),this.lights.push(x),n.forEach((e,t)=>this.interactables.push({id:`hook-${t}`,x:e.x,z:e.z,radius:u,hook:t,sound:`lamp-switch`,data:{steadyFlame:!0},prompt:{get action(){return x.hook===null?`Hang up lantern`:`Take lantern`},get notice(){return x.hook===null?0:d},y:e.y+.86}})),x}get hasLight(){return this.lantern?.hook===null&&this.lantern.on}useHook(e){let{lantern:t,flags:n}=this;t&&(t.hook!==null&&(t.on=!0),t.hook=t.hook===null?e:null,n.set(`item/${nn}`,t.hook===null))}switchLantern(){let{lantern:e,player:t,collision:n}=this;return e?.hook===null&&(e.on=!e.on,e.on||!n.isBlocked(t.x,t.z,t.radius,t.y)?!0:(e.on=!0,!1))}carry(e,t){let n=this.handOf(t),{flags:r}=this,i=e.flag??`${this.zone.id}/${e.id}`;return{def:e,...n,previous:{...n},get on(){return r.get(i)??!e.off},set on(e){r.set(i,e)}}}handOf(e){let t=e.def?.carries,n=t?wk(e.facing,.47*t.y,-.94*t.y):wk(e.facing,.17,.15);return{x:e.x+n.x,y:e.y+(t?.y??1.05),z:e.z+n.z}}moveLights(e){let t=n(13,e);for(let e of this.lights){let{previous:n}=e;if(!n)continue;let r=e,i=this.holderOf(e),a=i?this.handOf(i):this.zone.hooks[this.lantern.hook];Object.assign(n,{x:r.x,y:r.y,z:r.z});for(let e of[`x`,`y`,`z`])r[e]+=(a[e]-r[e])*t}}update(e){this.time+=e,this.moveLights(e);let n=gt(this,this.shutters)?1:-1;this.opening=t(this.opening+n*e/xk,0,1),this.wave&&this.time-this.wave.start>6&&(this.wave=void 0)}lightAt(e,t,n){return nx({x:e,y:t,z:n},this.lights,this.blocks)}bodies(){return[this.player,...this.actors]}heightAt(e,t){return this.collision.heightAt(e,t)}surfaceAt(e,t,n=this.heightAt(e,t)){return this.collision.floorAt(e,t,n)?.surface??`ground`}get inventory(){return rn.filter(e=>this.hasItem(e))}hasItem(e){return this.flags.get(`item/${e}`)===!0}available({hook:e,pickup:t,when:n,unlessTurn:r}){if(r!==void 0&&(this.turn-r)%4==0)return!1;if(e!==void 0){let t=this.lantern?.hook;if(t===null){if(!this.zone.hooks?.[e]?.lightsDeck&&!this.collision.hasPermanentFloor(this.player))return!1}else if(t!==e)return!1}return!(t&&this.hasItem(t.item))&&(!n||this.isLit(n.light)===n.on)}collect(e){this.flags.set(`item/${e}`,!0)}isLit(e){return this.lights.some(t=>t.def.id===e&&t.on)}burnsHere(e){return this.isLit(e)&&(e!==`lantern`||this.lantern?.hook!==null)}setLight(e,t){let n=this.lights.find(t=>t.def.id===e);n&&(n.on=t)}};function Ck(e,t){let n=e.flag??`${t.zone.id}/${e.id}`,{x:r,y:i,z:a,drift:o}=e,s=()=>o?Math.sin(t.time*Math.PI*2/o.seconds):0;return{def:e,get x(){return r+(o?.x??0)*s()},y:i,get z(){return a+(o?.z??0)*s()},get on(){return t.flags.get(n)??!e.off},set on(e){t.flags.set(n,e)}}}function wk(e,t,n){let r=Math.sin(e),i=Math.cos(e);return{x:t*r-n*i,z:t*i+n*r}}function Tk(e,t){if(t===void 0)return e.spawn;let n=e.entries?.[t];if(!n)throw Error(`Zone "${e.id}" has no entry "${t}"`);return n}var Ek=class{audio;bus=new ce;input=new ge((e,t,n)=>this.world&&this.ready&&!this.menu.active&&!this.inspection.current?this.pipeline.pick(e,t,n,this.interactions.hint(this.world)?.target):void 0);interactions=new pO(this.input,this.bus);inspection=new fO(this.input,this.bus,window.matchMedia(`(prefers-reduced-motion: reduce)`));flags=new Map;world=null;player=new ek(this.input,this.bus);viewpoint=new ak(this.input,this.bus);lantern=new mO(this.input,this.bus);actors=new dO(this.bus);guide=new ok;travel=new lk(this.bus);sound;score;pipeline;loop;menu;prompt;dev;constructor(e,t=new re){this.audio=t,this.prompt=new yk(this.input,e),this.sound=new ik(this.bus,t),this.score=new E(t.music),this.pipeline=new g7(e,this.bus,()=>this.input.press(`chart`)),this.interactions.register(`turn-ring`,(e,t)=>{if(!gx(e,t))return;let{x:n,y:r,z:i}=t.zone.lights.find(({id:e})=>e===`gate`);t.wave={from:`gate`,x:n,y:r,z:i,start:t.time},this.bus.emit(`rings:open`,{x:n,z:i})}),this.interactions.register(`turn-view`,(e,t)=>{t.turn++}),this.interactions.register(`ring-bell`,({id:e,x:t,z:n,prompt:r},i)=>{i.wave={from:e,x:t,y:r?.y??1,z:n,start:i.time}}),this.menu=new vk(this.input,this.audio,this.inspection,this.pipeline,this.score),this.interactions.register(`talk`,({id:e,x:t,z:n},r)=>{r.player.turnTowards(t-r.player.x,n-r.player.z),this.menu.talk(lS(e,r,this.pipeline.look),r.actors.find(({def:t})=>t.id===e)?.def)}),this.loop=new ye({...A.loop,update:e=>this.update(e),render:e=>this.render(e)}),this.dev=new ee(this.loop,this.pipeline),v(this.audio),this.unlockAudio(),window.addEventListener(`resize`,()=>this.loop.redraw()),be(this.loop,e=>{e&&this.input.reset(),this.bus.emit(`engine:pause`,{paused:e})})}openSettings(e,t){this.score.playOpening(),this.menu.openFromTitle(e,t)}start(e){this.input.reset(),this.enterZone({id:e}),this.score.update(this.world),this.loop.start()}enterZone({id:e,entry:t}){let n=this.world,r=uO(e,n?.zone.id),i=r.trail&&n?.zone.trail?n.turn:void 0,a=new Sk(r,t,this.flags,i);n&&this.bus.emit(`zone:unloaded`,{zone:n.zone}),this.world=a,this.pipeline.setWorld(a,i===void 0),document.body.style.setProperty(`--accent`,D[r.accent]),this.bus.emit(`zone:loaded`,{zone:r})}update(e){if(!this.world||(this.input.consume(`mute`)&&(this.audio.muted=!this.audio.muted),this.menu.update(this.world,this.ready,e)))return;let t=this.travel.update(this.world,e);t&&this.enterZone(t);let{world:n}=this;this.ready||(this.input.destination=void 0);let r=this.input.destination;for(let e of n.bodies())e.savePrevious();this.player.update(n,e),this.viewpoint.update(n),this.lantern.update(n),n.update(e),this.actors.update(n,e),this.travel.isLeaving||this.travel.cover>0?this.interactions.clear():this.interactions.update(n),this.guide.update(n),this.score.update(n),this.sound.update(n,this.audio.music.playing),this.pipeline.update(e,r)}get ready(){return!this.travel.isLeaving&&this.travel.cover===0}render(e){this.pipeline.render(this.menu.active?1:e,this.travel.cover,this.inspection.current,this.guide,this.menu.active),this.input.inspecting=!!this.inspection.current,this.input.steerOrigin=this.world&&!this.inspection.current?this.pipeline.project(this.world.player):void 0,this.menu.sync(this.ready);let t=this.ready&&!this.inspection.current&&!this.menu.active;this.prompt.show(t&&this.world?this.interactions.hint(this.world):null,this.pipeline,t),this.dev.update()}unlockAudio(){for(let e of[`keydown`,`pointerdown`,`pointerup`,`touchend`])window.addEventListener(e,()=>this.audio.unlock())}};function eA(e){let t=document.createElement(`canvas`),n=[`%#`,`@+`,`\\/`,`=-`,`*`,`.`];t.width=e*n.length,t.height=e*O.length;let r=t.getContext(`2d`),i=document.createElement(`canvas`);i.width=i.height=40;let a=i.getContext(`2d`);return a.font=`700 43px `+A.grid.fontFamily,a.textBaseline=`middle`,a.textAlign=`center`,r.imageSmoothingQuality=`high`,O.forEach((t,o)=>{n.forEach((n,s)=>{a.fillStyle=s>3?`#000`:O[Math.max(0,o-4)],a.fillRect(0,0,40,40),a.fillStyle=t,s>=4&&(a.font=`700 63px `+A.grid.fontFamily),a.fillText(n[0],n.length===1?20:15,s===5?3:22),s>=4&&(a.font=`700 43px `+A.grid.fontFamily),n.length>1&&a.fillText(n[1],25,16),r.drawImage(i,s*e,o*e,e,e)})}),t}var tA=class{view;planes=[];cols;rows;sun;horizon;size;ink;portrait;breadth;lake;reflection=[];constructor(e){this.view=e;let n=e.clientWidth/e.clientHeight;this.portrait=n<1.08,this.rows=Math.round(t(e.clientHeight/(this.portrait?2.2:3.2),208,350)),this.cols=Math.ceil(this.rows*n),this.sun=Math.round((this.portrait?.48:.688)*this.cols),this.horizon=Math.round((this.portrait?.6:.592)*this.rows),this.breadth=Math.min(n/1.36,1.2),this.size=t(Math.ceil(e.clientHeight*devicePixelRatio/this.rows),4,6);let r=Math.min(devicePixelRatio,2,2400/e.clientWidth,1600/e.clientHeight);e.width=Math.round(e.clientWidth*r),e.height=Math.round(e.clientHeight*r),this.ink=eA(this.size),this.sky(),this.mountain(0),this.mountain(1),this.water(),this.shore(0),this.shore(1),this.overlook()}painter(e,n,r=this.rows){let i=document.createElement(`canvas`),a=this.size;i.width=this.cols*a,i.height=(r-n)*a,this.planes.push({canvas:i,depth:e,top:n});let o=i.getContext(`2d`);return(e,r,i,s=0)=>{let c=t(Math.round(i),0,O.length-1);o.drawImage(this.ink,s*a,c*a,a,a,e*a,(r-n)*a,a,a)}}sky(){let e=this.painter(100,0,this.horizon+1),t=this.rows*(this.portrait?Math.min(.138,this.breadth*.257):.153),n=this.horizon-Math.round(t*.92+this.rows*.033);for(let r=0;r<=this.horizon;r++){let i=(r-n)/t,o=a(-45,r);for(let n=0;n<this.cols;n++){let s=(n-this.sun)/t,c=a(n,r),l=s*s+i*i<1,u=x5(s*1.2+.16*o,Math.floor(r/3)+341),d=9+i*3.3-Math.abs(s)*2.1-i*i*1.1+(u-.5)*1.6,f=l?Math.min(15,13-i*3.5):d+c*.85+o*.55;if(u+.25*o>.91&&i>-1.5&&(i>-.1||!l)&&(f-=r%3==2?1:3.5),f>.5)e(n,r,f,+(c>.67));else if(c>.992){let t=c>.9997;e(n,r,t?15:7+o*8,t?4:5),t&&(e(n,r-1,11,5),e(n,r+1,11,5),e(n-1,r,9,5),e(n+1,r,9,5))}}}for(let[r,i,a]of[[-1.24,-.34,2],[-1,-.23,2],[-1.37,-.11,1],[-.78,-.4,1]]){let o=this.sun+Math.round(r*t),s=n+Math.round(i*t);e(o,s,0);for(let t=1;t<=a;t++)e(o-t,s-1,0),e(o+t,s-1,0)}}mountain(e){let t=this.painter(e?28:48,this.horizon-Math.ceil(this.rows*.31),this.horizon+1);for(let n=0;n<this.cols;n++){let r=(n-this.sun)/this.rows/this.breadth,i=Math.abs(r+(e?.02:-.04)),a=Math.min(.215,.034+i*(this.portrait?.28:.37))+S5(r,e?37:14)-e*.048,o=this.horizon-Math.round(a*this.rows);for(let a=o;a<=this.horizon;a++){let s=(a-o)/this.rows,c=x5((r+Math.sign(r)*s*.5)*61,e+193),l=s<.007&&c>.48,u=8.5-e*2.3-i*8-s*15+c*1.6+(l?2:0);t(n,a,u,c<.36?2:0)}}}water(){let e=this.painter(22,this.horizon);this.lake=this.planes[this.planes.length-1];for(let t=this.horizon;t<this.rows;t++){let n=(t-this.horizon)/this.rows,r=a(t,39);for(let i=0;i<this.cols;i++){let o=(i-this.sun)/this.rows,s=x5(i/(4+n*32),t),c=Math.abs(o+(r-.5)*(.02+n*.26))/(.118+n*.24),l=Math.max(0,1-c+(s-.52)*.72),u=6.2-9*Math.abs(o)/this.breadth-n*13+s*3-r*4+l*(12-14*n);u>.5&&(e(i,t,u,u>9&&r<.46?0:3),u>5&&a(i,t)>.91&&this.reflection.push({x:i,y:t,phase:s*13+r*16}))}}}pine(e,t,n,r,i){let o=Math.sign(this.sun-t),s=(.105+a(t,n)*.08)*r;for(let c=0;c<r;c++){let l=c/r,u=(l*9+a(c,t)*.19)%1,d=l>.89?0:Math.round(s*(.04+l)*(.43+u*.7)),f=n-r+c;for(let n=-d;n<=d;n++){let s=n*o>=d-1,c=a(t+n,f),l=s&&c>.39?i+(r>46?5.5:2.9):i;e(t+n,f+Math.floor(Math.abs(n)*.5),l,2)}}}shore(e){let t=this.painter(e?12:18,this.horizon-Math.ceil(this.rows*.26),this.horizon+Math.ceil(this.rows*.07)+1);for(let n=0;n<this.cols;n++){let r=(n-this.sun)/this.rows/this.breadth,i=Math.abs(r-(e?-.012:.04)),o=i-(e?.21:.095);if(o<0)continue;let s=Math.min(.138,o*(this.portrait?.25:.32)+S5(r,75+e)*o*3),c=this.horizon-Math.round(s*this.rows),l=this.horizon+Math.round((e?.065:.022)*this.rows*Math.min(1,o*6)),u=Math.max(0,4.8-e*2.5-i*4);for(let e=c;e<=l;e++)t(n,e,u+a(n,e)-(e-c)*.04);if(a(n,c)>.56){let r=(.01+(.03+e*.07)*a(n,-c))*Math.min(1,o*5);this.pine(t,n,c+1,Math.ceil(this.rows*r),u)}}}overlook(){let e=this.painter(6,Math.floor(this.rows*.19)),n=this.rows,r=this.sun+Math.round(n*Math.min(.096,this.breadth*.145)),i=this.horizon+Math.round(n*(this.portrait?.12:.165));for(let o=0;o<this.cols;o++){let s=(o-r)/n,c=i+Math.round(n*(Math.abs(s)<.042?0:s<0?.008+Math.abs(S5(s,18))+t((-s-.054)*4,0,.27):.016+S5(s,18)-s*.12)),l=.958+S5(s,31)+Math.max(-.24,s*.21),u=Math.min(Math.round(n*l),c);for(let t=u;t<this.rows;t++){let n=a(o,t),r=t===u||t-u<5&&n>.56,i=x5((o-t*.36)/7,Math.floor(t/18)),s=r?1+n*6:i*4+n-.054*(t-u)-1.2;e(o,t,s,2)}if(Math.abs(s)>.066&&a(o,65)>.56){let t=1+Math.round(a(o,67)**2*n*.024);for(let n=1;n<=t;n++)e(o-Math.floor(n/3),u-n,n===t?6:1,2)}}for(let[t,r]of[[.15,.18],[.097,.25],[.055,.31],[.015,.54],[.84,.26],[.9,.42],[.95,.57],[.995,.39]]){let i=t>.5?.78:.87;this.pine(e,Math.floor(t*this.cols),Math.floor(n*i),Math.floor(n*r*(this.portrait?.65:1)),0)}this.traveler(e,r,i)}traveler(e,t,n){let r=`          +++++.         +#####+.        +#######.        +#######.       +#########.       +#########.        +#######.        +######.        +++#######.       +####+++#######.       +#########    ####.      +###########      ###.  ++  +###########. ++##++############.  #+####+##########.  # ### +##########. +++   +###########.#####  +############.#@@@# +#############.#@@@# +##############.#@@@# +##############.##### +###############.  +   +###############.      +#########   ####.         +### +###.         +###  ###.         +##   ###.         +##   ###.         +##   ###.        +###   ####`.split(`.`),i=this.rows*(this.portrait?.099:.123)/r.length;for(let a=0;a<Math.round(r.length*i);a++){let o=r[Math.floor(a/i)];for(let s=0;s<o.length*i;s++){let c=o[Math.floor(s/i)];c!==` `&&e(t+s-Math.round(13*i),n+a-Math.round(r.length*i),c===`@`?15:c===`+`?8:0)}}}draw(e){let t=this.view.getContext(`2d`,{alpha:!1}),{width:n,height:r}=this.view,i=n/this.cols,a=r/this.rows,o=1.18*(1-Math.exp(-e/22));t.fillStyle=`black`,t.fillRect(0,0,n,r);for(let n of this.planes){let r=(1+o*.048)*n.depth/(n.depth-o);if(t.setTransform(i*r,0,0,a*r,this.sun*i*(1-r),this.horizon*a*(1-r)),t.drawImage(n.canvas,0,n.top,this.cols,n.canvas.height/this.size),n===this.lake){let n=this.size;for(let{x:r,y:i,phase:a}of this.reflection)Math.sin(a+e*2.1)>.7&&t.drawImage(this.ink,3*n,14*n,n,n,r,i,1,1)}}t.resetTransform()}};function nA(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=new tA(e),r=0,i=performance.now(),a=0,o=e=>{e-i>=1e3/30&&(r+=Math.min(.1,(e-i)/1e3),n.draw(r),i=e),a=requestAnimationFrame(o)},s=()=>{cancelAnimationFrame(a),n.draw(r),t.matches||(a=requestAnimationFrame(o))},c=()=>{n=new tA(e),s()};return s(),window.addEventListener(`resize`,c),t.addEventListener(`change`,s),()=>{cancelAnimationFrame(a),window.removeEventListener(`resize`,c),t.removeEventListener(`change`,s)}}var rA=`
  <svg aria-hidden="true" viewBox="0 0 78 19" shape-rendering="crispEdges" fill="currentColor">
    <path d="M0 0H6V2H7V4H8V6H9V8H10V10H11V2H9V0H15V2H14V19H11V17H10V15H9V13H8V11H7V9H6V7H5V5H4V17H6V19H0V17H1V2H0Z"/>
    <path d="M17 0H26V2H24V17H26V19H17V17H19V2H17Z"/>
    <path d="M31 0H41V1H42V6H40V4H39V3H38V2H34V3H33V16H34V17H38V11H36V9H44V11H43V18H42V19H31V18H29V16H28V3H29V1H31Z"/>
    <path d="M46 0H53V2H52V8H56V2H55V0H62V2H61V17H62V19H55V17H56V10H52V17H53V19H46V17H47V2H46Z"/>
    <path d="M64 0H78V6H76V4H75V2H73V17H75V19H67V17H69V2H67V4H66V6H64Z"/>
  </svg>`,iA=document.querySelector(`#view`);if(!iA)throw Error(`Missing #view canvas`);var aA=new URLSearchParams(location.search),oA=lO.get(aA.get(`walk`)??``),sA=new re,cA,lA=()=>cA??=function(e){try{return new Ek(e,sA)}catch(e){throw document.body.style.cssText=`color: #bababa; font: 16px/1.5 monospace; padding: 2em`,document.body.textContent=`This needs WebGL 2, which this browser does not offer.`,e}}(iA),uA=()=>{iA.hidden=!1,lA().start(oA??`night-clearing`)};oA||aA.has(`seed`)||aA.has(`play`)?uA():function(e,t,n){let r=document.createElement(`main`);r.id=`title`,r.innerHTML=`
    <canvas aria-label="A traveler above a lake at sunset" role="img"></canvas>
    <div class="opening">
      <h1 aria-label="ASCII Night">
        <span aria-hidden="true"><i></i>ASCII<i></i></span>
        ${rA}
      </h1>
      <nav aria-label="Start">
        <button class="begin"><span>Begin</span></button>
        <div class="settings">
          <button data-page="character">Character</button>
          <button data-page="music">Music</button>
          <button data-page="controls">Controls</button>
        </div>
      </nav>
    </div>
    <button class="volume" aria-label="Mute sound">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 9H6V7H8V5H10V3H12V21H10V19H8V17H6V15H2Z"/>
        <path class="waves" d="M14 8H16V10H18V14H16V16H14V14H16V10H14ZM17 4H19V6H21V8H23V16H21V18H19V20H17V18H19V16H21V8H19V6H17Z"/>
        <path class="mute" d="M15 8L22 16M22 8L15 16" stroke="currentColor" stroke-width="2"/>
      </svg>
    </button>`,document.body.append(r);let i=nA(r.querySelector(`canvas`)),a=r.querySelector(`.volume`),o=!1;for(let n of r.querySelectorAll(`[data-page]`))n.onclick=()=>{e.unlock(),t(n.dataset.page,e=>{o||=e,s()})};function s(){a.setAttribute(`aria-pressed`,String(e.muted)),a.title=e.muted?`Unmute sound`:`Mute sound`}s(),a.onclick=()=>{e.muted=!e.muted,s()};function c(){if(e.unlock(),o)return l();t(`prologue`,e=>{e?l():s()})}function l(){window.removeEventListener(`keydown`,u),i(),r.remove(),n()}function u(e){e.repeat||e.altKey||e.metaKey||e.ctrlKey||(e.code===`KeyM`&&a.click(),e.key!==`Enter`&&e.code!==`Space`||e.target instanceof HTMLButtonElement||(e.preventDefault(),c()))}r.querySelector(`.begin`).onclick=c,window.addEventListener(`keydown`,u)}(sA,(e,t)=>lA().openSettings(e,t),uA);