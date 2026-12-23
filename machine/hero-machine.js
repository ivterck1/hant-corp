// HANT MACHINE: compose the actual project screenshots in four moving panels.
// No WebGL, video downloads, or scroll lock. Auto assembly pauses offscreen.
(()=>{
 const art=$("#machine-art"),stage=$("#machine-screen"),image=$("#machine-screen-image"),
  next=$("#machine-next"),pause=$("#machine-pause"),label=$("#machine-project"),demo=$("#machine-demo");
 if(!art||!stage||!image||!next||!pause||!label||!demo)return;
 const choices=[2,0,1];
 const copy={
  es:{next:"Siguiente proyecto ↗",pause:"Pausar",resume:"Reanudar",demo:"Abrir demo ↗"},
  en:{next:"Next project ↗",pause:"Pause",resume:"Resume",demo:"Open demo ↗"},
  fr:{next:"Projet suivant ↗",pause:"Pause",resume:"Reprendre",demo:"Ouvrir la démo ↗"}
 };
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let index=0,visible=true,paused=reduced.matches,timer=0,version=0,busy=false,finishTimer=0;
 const text=()=>{
  const c=copy[document.documentElement.lang]||copy.es;
  next.textContent=c.next;pause.textContent=paused?c.resume:c.pause;
  demo.textContent=c.demo;pause.setAttribute("aria-pressed",String(paused));
 };
 function sync(){
  clearTimeout(timer);timer=0;
  if(!paused&&!reduced.matches&&visible&&!document.hidden&&!busy)timer=setTimeout(()=>show((index+1)%choices.length),7200);
 }
 function finish(){clearTimeout(finishTimer);stage.classList.remove("is-assembling");busy=false;next.disabled=false;sync();}
 async function show(i,initial=false){
  if(busy&&!initial)return;
  const request=++version,p=projects[choices[i]];
  busy=true;next.disabled=true;clearTimeout(timer);
  const preload=new Image();preload.src=p.img;
  try{await preload.decode()}catch{if(request===version){busy=false;next.disabled=false;sync();}return}
  if(request!==version)return;
  index=i;image.src=p.img;image.alt=p.name;stage.style.setProperty("--screen-image",`url("${p.img}")`);label.textContent=p.name;demo.href=p.url;
  if(paused||reduced.matches||!visible||document.hidden){finish();return}
  stage.classList.remove("is-assembling");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(request!==version)return;
   if(paused||reduced.matches||!visible||document.hidden){finish();return}
   stage.classList.add("is-assembling");finishTimer=setTimeout(finish,1850);
  }));
 }
 next.addEventListener("click",()=>show((index+1)%choices.length));
 pause.addEventListener("click",()=>{paused=!paused;if(paused&&busy)finish();text();sync()});
 if("IntersectionObserver" in window)new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  if(!visible&&busy)finish();sync();
 },{threshold:.12}).observe(art);
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&busy)finish();sync()});
 document.addEventListener("hant:language",text);
 reduced.addEventListener?.("change",()=>{if(reduced.matches){paused=true;finish()}text();sync()});
 function localize(){document.querySelectorAll("[data-machine-es]").forEach(node=>node.textContent=node.getAttribute("data-machine-"+document.documentElement.lang)||node.getAttribute("data-machine-es"))}
 document.addEventListener("hant:language",localize);
 text();localize();
 if(!reduced.matches&&visible)show(0,true);else sync();
})();
