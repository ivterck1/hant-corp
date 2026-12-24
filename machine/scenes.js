/* Scene router preserves real hash URLs and browser back/forward.
   Only the selected room is exposed to keyboard and assistive technologies. */
(()=>{
 const sections=Array.from(document.querySelectorAll('#main > [data-scene]'));
 const roomFor=(id)=>{
  if(!id||id==='main')return 'entry';
  return document.getElementById(id)?.closest('[data-scene]')?.dataset.scene||'entry';
 };
 const main=document.querySelector('#main');
 const rooms=[
  {room:'entry',id:'inicio',es:'Inicio',en:'Home',fr:'Accueil'},
  {room:'web',id:'web',es:'HANT WEB',en:'HANT WEB',fr:'HANT WEB'},
  {room:'portfolio',id:'proyectos',es:'Proyectos',en:'Projects',fr:'Projets'},
  {room:'configure',id:'cotizador',es:'Configura tu web',en:'Build your website',fr:'Configurez votre site'},
  {room:'sound',id:'sound',es:'HANT SOUND',en:'HANT SOUND',fr:'HANT SOUND'},
  {room:'contact',id:'contacto',es:'Contacto',en:'Contact',fr:'Contact'}
 ];
 const nextRoom=document.createElement('a');
 nextRoom.className='room-next';
 nextRoom.href='#web';
 nextRoom.innerHTML='<span class="room-next-label"></span><strong class="room-next-name"></strong><span class="room-next-arrow" aria-hidden="true">↓</span>';
 main.append(nextRoom);
 const prevRoom=document.createElement('a');
 prevRoom.className='room-prev';
 prevRoom.href='#inicio';
 prevRoom.innerHTML='<span class="room-prev-label"></span><strong class="room-prev-name"></strong><span class="room-prev-arrow" aria-hidden="true">↑</span>';
 main.prepend(prevRoom);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 // Sharp edge pulse. It never captures pointer events or covers the dock.
 const pulse=document.createElement('div');
 pulse.className='machine-pulse';
 pulse.hidden=true;
 pulse.setAttribute('aria-hidden','true');
 document.body.append(pulse);

 // One muted, device-specific video. Never request either file outside the entry.
 const heroVideo=document.getElementById('entry-video');
 const videoToggle=document.getElementById('entry-video-toggle');
 const mobileVideo=matchMedia('(max-width: 767px)');
 const videoLabels={es:['Pausar video','Reproducir video'],en:['Pause video','Play video'],fr:['Mettre la vidéo en pause','Lire la vidéo']};
 let videoReady=document.readyState==='complete',videoVisible=true,userPaused=false,videoRequested='',playPending=false;
 function labelVideo(){
  if(!videoToggle)return;
  const playing=!userPaused;
  const label=(videoLabels[document.documentElement.lang]||videoLabels.es)[playing?0:1];
  videoToggle.setAttribute('aria-label',label);
  videoToggle.title=label;
  videoToggle.firstElementChild.textContent=playing?'Ⅱ':'▶';
 }
 function syncHeroVideo(){
  if(!heroVideo||!videoToggle)return;
  const permitted=!motion.matches&&!navigator.connection?.saveData;
  const active=videoReady&&permitted&&current==='entry'&&!document.hidden&&videoVisible;
  videoToggle.hidden=!videoReady||!permitted||current!=='entry';
  if(!permitted){
   heroVideo.pause();heroVideo.hidden=true;
   if(videoRequested){videoRequested='';heroVideo.removeAttribute('src');heroVideo.load();}
   labelVideo();return;
  }
  if(!active||userPaused){heroVideo.pause();labelVideo();return;}
  const source=mobileVideo.matches?'media/hero-mobile.mp4':'media/hero-desktop.mp4';
  if(videoRequested!==source){
   heroVideo.hidden=true;
   heroVideo.muted=true;
   heroVideo.src=source;
   videoRequested=source;
   playPending=false;
  }
  if(heroVideo.paused&&!playPending){
   playPending=true;
   const requested=videoRequested;
   heroVideo.play().catch(err=>{
    if(err.name==='AbortError'||requested!==videoRequested)return;
    heroVideo.hidden=true;userPaused=true;labelVideo();
   }).finally(()=>{if(requested===videoRequested)playPending=false;});
  }
  labelVideo();
 }
 heroVideo?.addEventListener('playing',()=>{
  if(current==='entry'&&!userPaused&&!motion.matches&&!document.hidden&&videoVisible)heroVideo.hidden=false;
 });
 heroVideo?.addEventListener('error',()=>{heroVideo.hidden=true;userPaused=true;labelVideo();});
 videoToggle?.addEventListener('click',()=>{userPaused=!userPaused;syncHeroVideo();});
 document.addEventListener('visibilitychange',syncHeroVideo);
 mobileVideo.addEventListener('change',syncHeroVideo);
 motion.addEventListener('change',syncHeroVideo);
 navigator.connection?.addEventListener?.('change',syncHeroVideo);
 if(!videoReady)window.addEventListener('load',()=>{videoReady=true;syncHeroVideo();},{once:true});
 if('IntersectionObserver' in window&&heroVideo){
  new IntersectionObserver(entries=>{videoVisible=entries[0].isIntersecting;syncHeroVideo();},{threshold:0}).observe(document.getElementById('inicio'));
 }

 let current='',transitioning=false,ignoreUntil=0,lastY=window.scrollY,scrollFrame=0;
 let pulseAnimation=null,incomingAnimations=[],transitionEpoch=0,pendingSwap=null,navigationEpoch=0;
 function adjacentInfo(direction){
  const i=rooms.findIndex(r=>r.room===current);
  return i<0?null:rooms[i+direction]||null;
 }
 function updateBoundaries(){
  const lang=document.documentElement.lang;
  for(const [gate,direction,prefix,labels] of [
   [nextRoom,1,'next',{es:'Siguiente',en:'Next',fr:'Suivant'}],
   [prevRoom,-1,'prev',{es:'Anterior',en:'Previous',fr:'Précédent'}]
  ]){
   const adjacent=adjacentInfo(direction);
   gate.hidden=!adjacent;
   if(!adjacent)continue;
   gate.href='#'+adjacent.id;
   gate.querySelector('.room-'+prefix+'-label').textContent=labels[lang]||labels.es;
   gate.querySelector('.room-'+prefix+'-name').textContent=adjacent[lang]||adjacent.es;
  }
 }
 // The previous boundary is real scrollable content, but is just above the
 // first scene frame when arriving from the menu or moving forward.
 function roomStart(){return prevRoom.hidden?0:prevRoom.offsetHeight;}
 function roomEnd(){
  if(nextRoom.hidden)return document.documentElement.scrollHeight-document.documentElement.clientHeight;
  const boundaryY=nextRoom.getBoundingClientRect().top+window.scrollY;
  return Math.max(roomStart(),boundaryY-document.documentElement.clientHeight);
 }
 function cancelTransition(){
  transitionEpoch++;
  if(pulseAnimation)pulseAnimation.cancel();
  pulseAnimation=null;pendingSwap=null;
  incomingAnimations.forEach(animation=>animation.cancel());incomingAnimations=[];
  transitioning=false;pulse.hidden=true;
 }
 function revealPulse(epoch){
  if(epoch!==transitionEpoch||!transitioning)return;
  if(motion.matches){cancelTransition();return;}
  pulseAnimation?.cancel();
  pulseAnimation=pulse.animate(
   [{opacity:1},{opacity:0}],
   {duration:210,easing:'cubic-bezier(.18,.65,.35,1)',fill:'forwards'}
  );
  pulseAnimation.finished.then(()=>{
   if(epoch===transitionEpoch)cancelTransition();
  },()=>{});
 }
 function runTransition(swap){
  cancelTransition();
  if(motion.matches||typeof pulse.animate!=='function'){swap(false);return;}
  const epoch=transitionEpoch;
  pendingSwap=swap;transitioning=true;pulse.hidden=false;
  pulseAnimation=pulse.animate(
   [{opacity:0},{opacity:1}],
   {duration:105,easing:'ease-out',fill:'forwards'}
  );
  pulseAnimation.finished.then(()=>{
   if(epoch!==transitionEpoch)return;
   pendingSwap=null;swap(true);
  },()=>{});
 }
 function hashId(){
  try{return decodeURIComponent(location.hash.slice(1)||'inicio')}catch{return 'inicio'}
 }
 function navigate(direction=0,animated=false){
  if(!animated)cancelTransition();
  const navigation=++navigationEpoch,epoch=transitionEpoch;
  const id=hashId(),room=roomFor(id);
  const changed=current!==room;
  const travel=direction||Math.sign(rooms.findIndex(r=>r.room===room)-rooms.findIndex(r=>r.room===current))||1;
  const gateFocused=direction&&(document.activeElement===nextRoom||document.activeElement===prevRoom);
  current=room;
  // Suppress route-triggered scrolling and residual momentum before arming the next gate.
  ignoreUntil=performance.now()+850;
  sections.forEach(section=>section.hidden=section.dataset.scene!==room);
  document.body.dataset.machineRoom=room;
  updateBoundaries();
  document.querySelectorAll('#nav a[href^="#"]').forEach(a=>{
   if(roomFor(a.hash.slice(1))===room)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  });
  const target=document.getElementById(id);
  const lead=sections.find(s=>s.dataset.scene===room);
  requestAnimationFrame(()=>{
   if(navigation!==navigationEpoch)return;
   if(direction<0)window.scrollTo({top:roomEnd(),behavior:'instant'});
   else if(direction>0)window.scrollTo({top:roomStart(),behavior:'instant'});
   else if(target&&target!==lead&&id!=='main'&&id!=='contacto')target.scrollIntoView({block:'start',behavior:'instant'});
   else if(changed||id==='inicio'||id==='contacto'||target===lead)window.scrollTo({top:roomStart(),behavior:'instant'});
   lastY=window.scrollY;
   if(gateFocused){
    const visible=sections.filter(section=>!section.hidden);
    const heading=visible[direction<0?visible.length-1:0]?.querySelector('h1,h2');
    if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
   }
   if(animated&&epoch===transitionEpoch){
    // A six-pixel directional entrance, keeping text sharp and the dock stationary.
    if(!motion.matches){
     for(const section of sections.filter(s=>!s.hidden)){
      if(typeof section.animate!=='function')continue;
      const animation=section.animate(
       [{translate:'0 '+(6*travel)+'px',opacity:.96},{translate:'0 0px',opacity:1}],
       {duration:190,easing:'cubic-bezier(.18,.65,.35,1)'}
      );
      animation.finished.catch(()=>{});
      incomingAnimations.push(animation);
     }
    }
    requestAnimationFrame(()=>revealPulse(epoch));
   }
  });
  syncHeroVideo();
 }
 function goAdjacent(direction){
  const adjacent=adjacentInfo(direction);
  if(!adjacent||transitioning)return;
  runTransition(animated=>{
   // Keep browser back/forward navigation intact without an intermediate anchor jump.
   history.pushState(null,'','#'+adjacent.id);
   navigate(direction,animated);
  });
 }
 function routeChanged(){
  const targetRoom=roomFor(hashId());
  if(!current||targetRoom===current){navigate();return;}
  runTransition(animated=>navigate(0,animated));
 }
 motion.addEventListener('change',()=>{
  if(!motion.matches||!transitioning)return;
  const swap=pendingSwap;
  cancelTransition();
  if(swap)swap(false);
 });
 function canAdvance(){
  if(transitioning||performance.now()<ignoreUntil)return false;
  if(document.body.classList.contains('menu-open')||document.querySelector('dialog[open]'))return false;
  if(document.activeElement?.matches('input,select,textarea,[contenteditable="true"]'))return false;
  if(document.querySelector('#cotizador .quote-select[data-open="true"]'))return false;
  return true;
 }
 function atRoomEnd(){
  if(!canAdvance()||nextRoom.hidden)return false;
  const rect=nextRoom.getBoundingClientRect();
  const height=document.documentElement.clientHeight;
  return window.scrollY>roomStart()+10&&rect.top<=height-Math.min(100,rect.height*.6)&&rect.bottom>0;
 }
 function atRoomStart(){
  if(!canAdvance()||prevRoom.hidden)return false;
  const rect=prevRoom.getBoundingClientRect();
  const headerBottom=document.querySelector('.header').getBoundingClientRect().bottom;
  return window.scrollY<roomStart()-Math.min(48,rect.height*.45)&&rect.bottom>headerBottom+Math.min(48,rect.height*.45);
 }
 function testRoomBoundary(){
  scrollFrame=0;
  const y=window.scrollY,down=y>lastY+.5,up=y<lastY-.5;
  lastY=y;
  if(down&&atRoomEnd())goAdjacent(1);
  else if(up&&atRoomStart())goAdjacent(-1);
 }
 // Lock/unlock can change scrollY without any intentional room-boundary
 // gesture. Ignore that restoration and re-arm from the actual position.
 document.addEventListener('hant:mobile-menu',()=>{
  ignoreUntil=Math.max(ignoreUntil,performance.now()+650);
  lastY=window.scrollY;
  lastTouchY=null;
 });
 // Native scrolling reaches real boundary links. No blocked wheel/touch events.
 window.addEventListener('scroll',()=>{
  if(!scrollFrame)scrollFrame=requestAnimationFrame(testRoomBoundary);
 },{passive:true});
 window.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  if(e.deltaY>0&&atRoomEnd())goAdjacent(1);
  else if(e.deltaY<0&&atRoomStart())goAdjacent(-1);
 },{passive:true});
 let lastTouchY=null;
 window.addEventListener('touchstart',e=>{lastTouchY=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
 window.addEventListener('touchmove',e=>{
  if(e.touches.length!==1||lastTouchY===null)return;
  const y=e.touches[0].clientY,down=y<lastTouchY-5,up=y>lastTouchY+5;
  lastTouchY=y;
  if(down&&atRoomEnd())goAdjacent(1);
  else if(up&&atRoomStart())goAdjacent(-1);
 },{passive:true});
 window.addEventListener('touchend',()=>{lastTouchY=null;},{passive:true});
 window.addEventListener('touchcancel',()=>{lastTouchY=null;},{passive:true});
 for(const [gate,direction] of [[nextRoom,1],[prevRoom,-1]])gate.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();goAdjacent(direction);
 });
 function localize(){
  const l=document.documentElement.lang;
  document.querySelectorAll('[data-machine-es]').forEach(node=>{
   node.textContent=node.getAttribute('data-machine-'+l)||node.getAttribute('data-machine-es');
  });
  updateBoundaries();
  labelVideo();
 }
 document.addEventListener('hant:language',localize);
 window.addEventListener('hashchange',routeChanged);
 // Clicking the current room again returns to its start, even when the hash is unchanged.
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href^="#"]');
  if(a&&!e.defaultPrevented&&a.hash===location.hash)routeChanged();
 });
 localize();navigate();
 const screen=document.getElementById('machine-screen');
 const image=document.getElementById('machine-screen-image');
 const label=document.getElementById('machine-project');
 const demo=document.getElementById('machine-demo');
 const options=Array.from(document.querySelectorAll('[data-machine-project]'));
 const assembly=document.getElementById('assembly-stage');
 const projectKind=document.getElementById('machine-project-kind');
 const projectDesc=document.getElementById('machine-project-desc');
 const projectState=document.getElementById('machine-project-state');
 const stateCopy={
  es:{loading:'Cargando vista…',assembling:'Ensamblando vista…',error:'No se pudo cargar la vista. Intenta nuevamente.'},
  en:{loading:'Loading preview…',assembling:'Assembling preview…',error:'Could not load the preview. Please try again.'},
  fr:{loading:'Chargement de l’aperçu…',assembling:'Assemblage de l’aperçu…',error:'Impossible de charger l’aperçu. Réessayez.'}
 };
 let seq=0,finishTimer,selectedIndex=2,assemblyState='';
 function syncProjectCopy(){
  const p=projects[selectedIndex],lang=document.documentElement.lang;
  const langIndex=({es:0,en:1,fr:2})[lang]??0;
  projectKind.textContent=p.kind[langIndex];
  projectDesc.textContent=p.desc[langIndex];
  demo.setAttribute('aria-label',(({es:'Abrir demo de ',en:'Open demo for ',fr:'Ouvrir la démo de '})[lang]||'Abrir demo de ')+p.name);
  projectState.textContent=(stateCopy[lang]||stateCopy.es)[assemblyState]||'';
 }
 function setAssemblyState(state){
  assemblyState=state;
  assembly.dataset.assembly=state||'ready';
  projectState.textContent=(stateCopy[document.documentElement.lang]||stateCopy.es)[state]||'';
 }
 async function selectProject(index){
  const p=projects[index];if(!p)return;
  const version=++seq;clearTimeout(finishTimer);screen.classList.remove('is-assembling');
  setAssemblyState('loading');
  const preload=new Image();preload.src=p.img;
  try{await preload.decode()}catch{
   if(version===seq)setAssemblyState('error');
   return;
  }
  if(version!==seq)return;
  selectedIndex=index;
  image.src=p.img;image.alt=p.name;label.textContent=p.name;demo.href=p.url;
  demo.dataset.demoProject=String(index);
  options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.machineProject)===index)));
  screen.style.setProperty('--screen-image','url("'+p.img+'")');
  syncProjectCopy();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   setAssemblyState('assembling');screen.classList.add('is-assembling');
   finishTimer=setTimeout(()=>{screen.classList.remove('is-assembling');setAssemblyState('');},1150);
  }else setAssemblyState('');
 }
 options.forEach(b=>b.addEventListener('click',()=>selectProject(Number(b.dataset.machineProject))));
 document.addEventListener('hant:language',syncProjectCopy);
 syncProjectCopy();setAssemblyState('');
 demo.dataset.demoProject='2';

 // Progressive enhancement for the two native quote selects. Keep their IDs,
 // names, option values and change events intact for quote.js and no-JS fallback.
 const quoteSelectors=[];
 function enhanceQuoteSelect(id){
  const native=document.getElementById(id);
  const fieldLabel=document.querySelector('label[for="'+id+'"]');
  if(!native||!fieldLabel||native.multiple||!native.options.length)return;
  const root=document.createElement('div');
  root.className='quote-select';root.dataset.open='false';
  const trigger=document.createElement('button');
  trigger.type='button';trigger.className='quote-select-trigger';trigger.id=id+'-trigger';
  fieldLabel.id=fieldLabel.id||id+'-label';
  const value=document.createElement('span');value.className='quote-select-value';value.id=id+'-value';
  const arrow=document.createElement('span');arrow.className='quote-select-arrow';arrow.setAttribute('aria-hidden','true');
  trigger.append(value,arrow);
  trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-labelledby',fieldLabel.id+' '+value.id);
  const panel=document.createElement('div');panel.className='quote-select-panel';
  panel.setAttribute('aria-hidden','true');panel.setAttribute('inert','');
  const clip=document.createElement('div');clip.className='quote-select-clip';
  const list=document.createElement('div');list.className='quote-select-options';list.id=id+'-options';
  list.setAttribute('role','listbox');list.setAttribute('aria-labelledby',fieldLabel.id);list.tabIndex=-1;
  trigger.setAttribute('aria-controls',list.id);
  const choices=Array.from(native.options,(option,index)=>{
   const choice=document.createElement('div');
   choice.className='quote-select-option';choice.id=id+'-option-'+index;
   choice.dataset.index=String(index);choice.setAttribute('role','option');
   choice.setAttribute('aria-selected','false');
   const title=document.createElement('span');title.className='quote-option-title';title.textContent=option.textContent.trim();
   const check=document.createElement('span');check.className='quote-select-check';check.setAttribute('aria-hidden','true');
   choice.append(title,check);list.append(choice);
   return choice;
  });
  clip.append(list);panel.append(clip);root.append(trigger,panel);
  let opened=false,active=Math.max(0,native.selectedIndex),search='',searchTimer;
  const available=index=>!!native.options[index]&&!native.options[index].disabled;
  function sync(){
   value.textContent=native.options[native.selectedIndex]?.textContent.trim()||'';
   choices.forEach((choice,index)=>{
    const option=native.options[index];
    choice.firstElementChild.textContent=option.textContent.trim();
    choice.setAttribute('aria-selected',String(index===native.selectedIndex));
    choice.setAttribute('aria-disabled',String(option.disabled));
   });
  }
  function activeTo(index,ensureVisible=false){
   if(!available(index))return;
   active=index;
   choices.forEach((choice,i)=>choice.classList.toggle('is-active',i===active));
   list.setAttribute('aria-activedescendant',choices[active].id);
   if(ensureVisible){
    const choice=choices[active],top=choice.offsetTop,bottom=top+choice.offsetHeight;
    if(top<list.scrollTop)list.scrollTop=top;
    else if(bottom>list.scrollTop+list.clientHeight)list.scrollTop=bottom-list.clientHeight;
   }
  }
  function close(restore=false){
   if(!opened)return;
   opened=false;root.dataset.open='false';
   trigger.setAttribute('aria-expanded','false');
   if(restore||panel.contains(document.activeElement))trigger.focus({preventScroll:true});
   panel.setAttribute('inert','');panel.setAttribute('aria-hidden','true');
   clearTimeout(searchTimer);search='';
   ignoreUntil=Math.max(ignoreUntil,performance.now()+350);
  }
  function open(){
   if(opened||native.disabled||native.closest('fieldset:disabled'))return;
   quoteSelectors.forEach(control=>{if(control.root!==root)control.close()});
   opened=true;root.dataset.open='true';trigger.setAttribute('aria-expanded','true');
   panel.removeAttribute('inert');panel.setAttribute('aria-hidden','false');
   sync();
   const selected=available(native.selectedIndex)?native.selectedIndex:choices.findIndex((_,i)=>available(i));
   activeTo(selected);
   list.focus({preventScroll:true});
   requestAnimationFrame(()=>{if(opened)activeTo(active,true)});
   ignoreUntil=Math.max(ignoreUntil,performance.now()+350);
  }
  function choose(index){
   if(!available(index))return;
   const changed=native.selectedIndex!==index;
   native.selectedIndex=index;sync();close(true);
   if(changed)native.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function move(delta){
   for(let i=active+delta;i>=0&&i<choices.length;i+=delta){
    if(available(i)){activeTo(i,true);break}
   }
  }
  function edge(last){
   const indexes=choices.map((_,i)=>i).filter(available);
   if(indexes.length)activeTo(last?indexes[indexes.length-1]:indexes[0],true);
  }
  trigger.addEventListener('click',()=>opened?close(true):open());
  trigger.addEventListener('keydown',event=>{
   if(event.key==='ArrowDown'||event.key==='ArrowUp'){
    event.preventDefault();open();
   }
  });
  list.addEventListener('click',event=>{
   const option=event.target.closest('[role="option"]');
   if(option&&list.contains(option))choose(Number(option.dataset.index));
  });
  list.addEventListener('keydown',event=>{
   switch(event.key){
    case 'ArrowDown':event.preventDefault();move(1);break;
    case 'ArrowUp':event.preventDefault();move(-1);break;
    case 'Home':event.preventDefault();edge(false);break;
    case 'End':event.preventDefault();edge(true);break;
    case 'Enter':case ' ':event.preventDefault();choose(active);break;
    case 'Escape':event.preventDefault();event.stopPropagation();close(true);break;
    case 'Tab':close(true);break;
    default:{
     if(event.key.length!==1||event.ctrlKey||event.altKey||event.metaKey)break;
     search+=event.key.toLocaleLowerCase();clearTimeout(searchTimer);
     searchTimer=setTimeout(()=>search='',600);
     const match=choices.findIndex((choice,i)=>available(i)&&choice.firstElementChild.textContent.toLocaleLowerCase().startsWith(search));
     if(match>=0){event.preventDefault();activeTo(match,true)}
    }
   }
  });
  native.addEventListener('change',sync);
  // Commit the enhancement only after the new controls are ready.
  native.after(root);fieldLabel.htmlFor=trigger.id;native.hidden=true;native.tabIndex=-1;
  sync();
  quoteSelectors.push({root,close,sync});
 }
 enhanceQuoteSelect('quote-goal');
 enhanceQuoteSelect('quote-song-language');
 document.addEventListener('pointerdown',event=>{
  quoteSelectors.forEach(control=>{if(!control.root.contains(event.target))control.close()});
 },{passive:true});
 document.addEventListener('focusin',event=>{
  quoteSelectors.forEach(control=>{if(!control.root.contains(event.target))control.close()});
 });
 document.addEventListener('hant:language',()=>quoteSelectors.forEach(control=>{control.close();control.sync()}));
 window.addEventListener('hashchange',()=>quoteSelectors.forEach(control=>control.close()));
 document.getElementById('quote-form')?.addEventListener('change',event=>{
  if(event.target.name==='quote-mode')quoteSelectors.forEach(control=>control.close());
 });

 // Mobile price readout follows the form, without adding any fixed overlay.
 // Read the actual quote output so price rules and localized messages stay in sync.
 const quoteForm=document.getElementById('quote-form');
 const summary=document.querySelector('#cotizador .quote-summary');
 const summaryTitle=document.getElementById('quote-summary-title');
 const amountLabel=document.getElementById('quote-amount-label');
 const amountTotal=document.getElementById('quote-total');
 const amountCurrency=document.getElementById('quote-currency');
 const amountExtra=document.getElementById('quote-amount-extra');
 if(quoteForm&&summary&&summaryTitle&&amountLabel&&amountTotal&&amountCurrency&&amountExtra){
  summary.id='quote-summary';
  summaryTitle.tabIndex=-1;
  const strip=document.createElement('div');
  strip.className='quote-mobile-summary';
  strip.innerHTML='<div class="quote-quick-reading"><span class="quote-quick-label"></span><strong class="quote-quick-price"></strong><small class="quote-quick-extra" hidden></small></div><button type="button" class="quote-quick-jump" aria-controls="quote-summary" data-machine-es="Ver resumen ↘" data-machine-en="View summary ↘" data-machine-fr="Voir le détail ↘">Ver resumen ↘</button>';
  const quickLabel=strip.querySelector('.quote-quick-label');
  const quickPrice=strip.querySelector('.quote-quick-price');
  const quickExtra=strip.querySelector('.quote-quick-extra');
  const jump=strip.querySelector('button');
  quoteForm.querySelector('.quote-mode-field').after(strip);
  function syncQuickQuote(){
   const lang=document.documentElement.lang;
   const labels={es:'Desde',en:'From',fr:'À partir de'};
   const extras={es:'+ extras por cotizar',en:'+ extras to be quoted',fr:'+ options sur devis'};
   quickLabel.textContent=amountCurrency.hidden?amountLabel.textContent:(labels[lang]||labels.es);
   quickPrice.textContent=amountTotal.textContent+(amountCurrency.hidden?'':' '+amountCurrency.textContent);
   quickExtra.hidden=amountExtra.hidden||amountCurrency.hidden;
   quickExtra.textContent=extras[lang]||extras.es;
   jump.textContent=jump.getAttribute('data-machine-'+lang)||jump.getAttribute('data-machine-es');
  }
  new MutationObserver(syncQuickQuote).observe(summary.querySelector('.quote-amount'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('hant:language',syncQuickQuote);
  syncQuickQuote();
  jump.addEventListener('click',()=>{
   ignoreUntil=Math.max(ignoreUntil,performance.now()+1200);
   lastY=window.scrollY;
   const offset=document.querySelector('.header').getBoundingClientRect().height+12;
   const target=window.scrollY+summary.getBoundingClientRect().top-offset;
   summaryTitle.focus({preventScroll:true});
   window.scrollTo({top:Math.max(0,target),behavior:motion.matches?'instant':'smooth'});
  });
 }
 // Brief user-triggered highlights reinforce real switches, without moving controls.
 quoteForm?.addEventListener('change',event=>{
  if(motion.matches||!event.target.matches('input[type="radio"],input[type="checkbox"]'))return;
  const control=event.target.closest('label');
  if(!control?.animate)return;
  control.animate([{outlineColor:'#ffd4a1b3',outlineOffset:'-2px'},{outlineColor:'#ff762f00',outlineOffset:'-2px'}],{duration:270,easing:'ease-out'});
 });

 // Highlight a real price change, never a simulated status or loading effect.
 const quoteReadout=document.querySelector('#cotizador .quote-amount');
 const quoteTotal=document.getElementById('quote-total');
 if(quoteReadout&&quoteTotal&&typeof MutationObserver!=='undefined'){
  let displayedPrice=quoteTotal.textContent.trim(),readoutAnimation;
  new MutationObserver(()=>{
   const next=quoteTotal.textContent.trim();
   if(next===displayedPrice)return;
   displayedPrice=next;
   if(document.body.dataset.machineRoom!=='configure'||motion.matches||!quoteReadout.animate)return;
   readoutAnimation?.cancel();
   readoutAnimation=quoteReadout.animate([
    {borderColor:'#ffae70',boxShadow:'inset 0 0 18px #ff762f2e, 0 0 16px #ff762f25'},
    {borderColor:'#bdb19a44',boxShadow:'inset 0 0 12px #0006'}
   ],{duration:360,easing:'ease-out'});
  }).observe(quoteTotal,{childList:true,subtree:true,characterData:true});
 }
})();
