/* HANT MUSE V11 — the original artwork becomes tangible, reversible fragments.
   The texture is the existing transparent portrait; no proxy 3D model. */
(()=>{
 'use strict';
 const art=document.getElementById('muse-art');
 const picture=art?.querySelector('.muse-portrait');
 const source=picture?.querySelector('img:first-child');
 const toggle=document.getElementById('muse-motion');
 if(!art||!picture||!source||!toggle)return;
 const base=new URL('.',document.currentScript.src);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const compact=matchMedia('(max-width:767px)');
 const connection=navigator.connection;
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
 const permitted=()=>!motion.matches&&!connection?.saveData;
 const enabled=()=>permitted()&&toggle.getAttribute('aria-pressed')==='true'&&!document.hidden&&!document.body.classList.contains('menu-open');
 let stage=null,context=null,shards=[],layout=null,active=false,loading=false,near=false,failed=false,ratio=1,meshCompact=null;
 const state={progress:0};
 let driver=null, resizeFrame=0;
 function signal(next){
  if(active===next)return;
  active=next;
  art.classList.toggle('muse-shattering',next);
  document.dispatchEvent(new CustomEvent('hant:muse-shatter',{detail:{active:next}}));
 }
 function reset(){
  signal(false);
  art.style.removeProperty('--muse-still-opacity');
  stage?.removeAttribute('data-progress');
  if(context&&layout)context.clearRect(0,0,layout.w,layout.h);
 }
 function randomSeed(seed){
  let n=seed>>>0;
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
 }
 function makeParts(){
  const W=source.naturalWidth,H=source.naturalHeight;
  if(!W||!H)return [];
  const small=compact.matches;
  const nx=small?6:10,ny=small?5:8;
  const rand=randomSeed(99417);
  const vertices=Array.from({length:ny+1},(_,y)=>Array.from({length:nx+1},(_,x)=>[
   (x+(x===0||x===nx?0:(rand()-.5)*.74))*W/nx,
   (y+(y===0||y===ny?0:(rand()-.5)*.74))*H/ny
  ]));
  const result=[];
  function add(points){
   const x=Math.max(0,Math.floor(Math.min(...points.map(p=>p[0]))));
   const y=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1]))));
   const w=Math.min(W-x,Math.ceil(Math.max(...points.map(p=>p[0])))-x);
   const h=Math.min(H-y,Math.ceil(Math.max(...points.map(p=>p[1])))-y);
   if(w<1||h<1)return;
   const tile=document.createElement('canvas');
   tile.width=w;tile.height=h;
   const c=tile.getContext('2d',{willReadFrequently:true});
   if(!c)return;
   c.beginPath();
   for(let i=0;i<3;i++){const p=points[i];i?c.lineTo(p[0]-x,p[1]-y):c.moveTo(p[0]-x,p[1]-y)}
   c.closePath();c.clip();c.drawImage(source,-x,-y);
   const pixels=c.getImageData(0,0,w,h).data;
   let solid=false;
   for(let i=3;i<pixels.length;i+=4){if(pixels[i]>24){solid=true;break}}
   if(!solid)return;
   const cx=points.reduce((a,p)=>a+p[0],0)/3,cy=points.reduce((a,p)=>a+p[1],0)/3;
   const px=(cx-W*.52)/(W*.5),py=(cy-H*.53)/(H*.5);
   const r=rand();
   result.push({tile,x:x-cx,y:y-cy,cx,cy,w,h,
    dx:(px*(.18+.19*r)+(rand()-.5)*.18),
    dy:py*(.19+.18*rand())+.14+.08*r,
    spin:(rand()-.5)*2.6,
    delay:.018+.115*(1-cx/W)+.115*rand(),
    fade:.55+rand()*.23,shrink:.13+.22*rand()
   });
  }
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   const a=vertices[y][x],b=vertices[y][x+1],c=vertices[y+1][x],d=vertices[y+1][x+1];
   if(rand()>.5){add([a,b,c]);add([b,d,c])}
   else{add([a,b,d]);add([a,d,c])}
  }
  // Always paint in the same order; reverse scrolling exactly assembles the image.
  meshCompact=small;
  art.dataset.museShards=String(result.length);
  return result;
 }
 function fit(){
  if(!stage||!context)return;
  const w=art.clientWidth,h=art.clientHeight;
  if(w<1||h<1||picture.offsetWidth<1)return;
  const next={w,h,x:picture.offsetLeft,y:picture.offsetTop,
   fw:picture.offsetWidth,fh:picture.offsetHeight};
  ratio=Math.min(devicePixelRatio||1,compact.matches?1.25:1.5);
  const bw=Math.round(w*ratio),bh=Math.round(h*ratio);
  if(stage.width!==bw||stage.height!==bh){stage.width=bw;stage.height=bh}
  context.setTransform(ratio,0,0,ratio,0,0);
  context.imageSmoothingEnabled=true;
  layout=next;
 }
 function render(progress){
  if(!stage||!context||!layout||!shards.length)return;
  const p=clamp(progress);
  if(!enabled()||p<.021){if(active)reset();return}
  signal(true);
  const label=p.toFixed(2);
  if(stage.dataset.progress!==label)stage.dataset.progress=label;
  const mix=smooth(.021,.084,p);
  art.style.setProperty('--muse-still-opacity',String(1-mix));
  const {x,y,w,h,fw,fh}=layout;
  const ctx=context;
  ctx.clearRect(0,0,w,h);
  if(p>=.999)return;
  const sx=fw/source.naturalWidth,sy=fh/source.naturalHeight;
  // Real texture, rigid fragments and individual rotations. Stagger opens
  // irregular negative space rather than moving a flat portrait as a unit.
  for(const part of shards){
   const q=clamp((p-part.delay)/(1-part.delay));
   const travel=1-Math.pow(1-q,1.65);
   const opacity=mix*(1-smooth(part.fade,1,p));
   if(opacity<.004)continue;
   const scale=1-part.shrink*travel;
   ctx.save();
   ctx.globalAlpha=opacity;
   ctx.translate(x+part.cx*sx+fw*part.dx*travel,
                 y+part.cy*sy+fh*part.dy*travel);
   ctx.rotate(part.spin*travel);
   ctx.scale(scale,scale);
   ctx.drawImage(part.tile,part.x*sx,part.y*sy,part.w*sx,part.h*sy);
   ctx.restore();
  }
 }
 function script(path,test){
  if(test())return Promise.resolve();
  return new Promise((resolve,reject)=>{
   const el=document.createElement('script');
   el.src=new URL(path,base).href;
   el.onload=()=>test()?resolve():reject(new Error('Motion library unavailable'));
   el.onerror=reject;
   document.head.append(el);
  });
 }
 async function start(){
  if(driver||loading||failed||!near||!enabled())return;
  loading=true;
  try{
   if(!source.complete||!source.naturalWidth){
    await new Promise((resolve,reject)=>{source.addEventListener('load',resolve,{once:true});source.addEventListener('error',reject,{once:true})});
   }
   if(source.decode)await source.decode();
   if(!enabled())return;
   await script('vendor/gsap.min.js',()=>Boolean(window.gsap));
   await script('vendor/ScrollTrigger.min.js',()=>Boolean(window.ScrollTrigger));
   if(!enabled())return;
   stage=document.createElement('canvas');
   stage.className='muse-shard-canvas';stage.setAttribute('aria-hidden','true');
   context=stage.getContext('2d',{alpha:true});
   if(!context)throw new Error('Canvas unavailable');
   shards=makeParts();
   if(!shards.length)throw new Error('No artwork fragments');
   art.insertBefore(stage,toggle);
   fit();
   const {gsap,ScrollTrigger}=window;
   gsap.registerPlugin(ScrollTrigger);
   ScrollTrigger.config({ignoreMobileResize:true});
   driver=gsap.to(state,{
    progress:1,duration:1,ease:'none',onUpdate:()=>render(state.progress),
    scrollTrigger:{
     trigger:art,
     start:()=>{
      const header=document.querySelector('.header')?.offsetHeight||0;
      const line=compact.matches?Math.max(header+16,innerHeight*.42):header+7;
      return Math.max(0,window.scrollY+art.getBoundingClientRect().top-line);
     },
     end:()=>'+='+Math.max(160,Math.min(compact.matches?290:440,art.offsetHeight*(compact.matches?.78:.7))),
     scrub:.16,invalidateOnRefresh:true,onRefresh:()=>{fit();render(state.progress)}
    }
   });
   if('ResizeObserver' in window)new ResizeObserver(scheduleFit).observe(art);
   else window.addEventListener('resize',scheduleFit,{passive:true});
   render(state.progress);
  }catch(error){
   failed=true;driver?.scrollTrigger?.kill();driver?.kill();driver=null;
   reset();stage?.remove();stage=null;context=null;shards=[];
   console.warn('HANT MUSE: original hero retained; scroll effect unavailable.');
  }finally{loading=false}
 }
 function scheduleFit(){
  if(!driver||resizeFrame)return;
  resizeFrame=requestAnimationFrame(()=>{
   resizeFrame=0;
   if(meshCompact!==compact.matches)shards=makeParts();
   fit();window.ScrollTrigger.refresh();render(state.progress);
  });
 }
 function preferences(){
  if(!enabled()){reset();return}
  if(!driver){start();return}
  render(state.progress);
 }
 toggle.addEventListener('click',preferences);
 document.addEventListener('visibilitychange',preferences);
 document.addEventListener('hant:mobile-menu',preferences);
 motion.addEventListener('change',preferences);
 connection?.addEventListener?.('change',preferences);
 compact.addEventListener('change',scheduleFit);
 window.addEventListener('pageshow',()=>{if(driver)scheduleFit();else preferences()});
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   near=entries[0].isIntersecting;
   if(near)start();
   if(driver)observer.disconnect();
  },{rootMargin:'150px 0px'});
  observer.observe(art);
 }else{near=true;start()}
})();
