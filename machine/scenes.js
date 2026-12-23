/* Scene router preserves real hash URLs and browser back/forward.
   Only the selected room is exposed to keyboard and assistive technologies. */
(()=>{
 const sections=Array.from(document.querySelectorAll('#main > [data-scene]'));
 const roomFor=(id)=>{
  if(!id||id==='main')return 'entry';
  return document.getElementById(id)?.closest('[data-scene]')?.dataset.scene||'entry';
 };
 let current='';
 function navigate(){
  let id='inicio';try{id=decodeURIComponent(location.hash.slice(1)||'inicio')}catch{}
  const room=roomFor(id);
  const changed=current!==room;
  current=room;
  sections.forEach(section=>section.hidden=section.dataset.scene!==room);
  document.body.dataset.machineRoom=room;
  document.querySelectorAll('#nav a[href^="#"]').forEach(a=>{
   if(roomFor(a.hash.slice(1))===room)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  });
  const target=document.getElementById(id);
  const lead=sections.find(s=>s.dataset.scene===room);
  requestAnimationFrame(()=>{
   if(target&&target!==lead&&id!=='main')target.scrollIntoView({block:'start',behavior:'instant'});
   else if(changed||id==='inicio')window.scrollTo({top:0,behavior:'instant'});
  });
  // Future Flow video is only loaded after a source is explicitly supplied.
  const video=document.getElementById('entry-video');
  if(video?.getAttribute('src')) {
   if(room==='entry'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    video.hidden=false;video.play().catch(()=>video.hidden=true);
   }else{video.pause();video.hidden=true;}
  }
 }
 function localize(){
  const l=document.documentElement.lang;
  document.querySelectorAll('[data-machine-es]').forEach(node=>{
   node.textContent=node.getAttribute('data-machine-'+l)||node.getAttribute('data-machine-es');
  });
 }
 document.addEventListener('hant:language',localize);
 window.addEventListener('hashchange',navigate);
 // Clicking the current room again returns to its start, even when the hash is unchanged.
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href^="#"]');
  if(a&&!e.defaultPrevented&&a.hash===location.hash)navigate();
 });
 localize();navigate();
 const screen=document.getElementById('machine-screen');
 const image=document.getElementById('machine-screen-image');
 const label=document.getElementById('machine-project');
 const demo=document.getElementById('machine-demo');
 const options=Array.from(document.querySelectorAll('[data-machine-project]'));
 let seq=0,finishTimer;
 async function selectProject(index){
  const p=projects[index];if(!p)return;
  const version=++seq;clearTimeout(finishTimer);screen.classList.remove('is-assembling');
  const preload=new Image();preload.src=p.img;
  try{await preload.decode()}catch{return}
  if(version!==seq)return;
  image.src=p.img;image.alt=p.name;label.textContent=p.name;demo.href=p.url;
  demo.dataset.demoProject=String(index);
  const lang=document.documentElement.lang;
  demo.setAttribute('aria-label',({es:'Abrir demo de ',en:'Open demo for ',fr:'Ouvrir la démo de '})[lang]+p.name);
  options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.machineProject)===index)));
  screen.style.setProperty('--screen-image','url("'+p.img+'")');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   screen.classList.add('is-assembling');
   finishTimer=setTimeout(()=>screen.classList.remove('is-assembling'),1850);
  }
 }
 options.forEach(b=>b.addEventListener('click',()=>selectProject(Number(b.dataset.machineProject))));
 demo.dataset.demoProject='2';
})();
