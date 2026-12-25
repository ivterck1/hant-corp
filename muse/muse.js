/* HANT MUSE: editorial motion, fully localized, no new third-party scripts. */
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(pointer: fine)');
 const art=document.getElementById('muse-art');
 const toggle=document.getElementById('muse-motion');
 const portrait=art?.querySelector('img');
 const animated=art?.querySelector('#muse-hero-animated');
 const hero=art?.closest('.muse-hero');
 const heroRect=hero?.getBoundingClientRect();
 const intro=Boolean(heroRect&&heroRect.top<innerHeight&&heroRect.bottom>0&&!motion.matches&&!document.hidden);
 let introReady=!intro;
 let animationFailed=false, shattering=false;
 const connection=navigator.connection;
 const canAnimate=()=>enabled&&!shattering&&visible&&!document.hidden&&!motion.matches&&!connection?.saveData&&!document.body.classList.contains('menu-open');
 function showAnimation(){
  const show=introReady&&canAnimate()&&!animationFailed&&animated?.complete&&animated.naturalWidth>0;
  if(animated)animated.hidden=!show;
  art?.classList.toggle('has-rotation',Boolean(show));
 }
 animated?.addEventListener('load',showAnimation);
 animated?.addEventListener('error',()=>{animationFailed=true;if(animated) animated.hidden=true;art?.classList.remove('has-rotation')});
 const artRect=art?.getBoundingClientRect();
 let enabled=!motion.matches, visible=Boolean(artRect&&artRect.bottom>0&&artRect.top<innerHeight), frame=0, nextX=0,nextY=0;
 const copy={
  es:{motion:'Animación del inicio',on:'Pausar animación del inicio',off:'Activar animación del inicio',active:'Activa',inactive:'Inactiva',alt:'Escultura de mármol con flores y cintas naranjas'},
  en:{motion:'Hero animation',on:'Pause hero animation',off:'Enable hero animation',active:'On',inactive:'Off',alt:'Marble sculpture with orange flowers and ribbons'},
  fr:{motion:'Animation d’accueil',on:'Mettre l’animation d’accueil en pause',off:'Activer l’animation d’accueil',active:'Active',inactive:'Inactive',alt:'Sculpture de marbre avec fleurs et rubans orange'}
 };
 function translate(){
  const l=document.documentElement.lang,c=copy[l]||copy.es;
  document.querySelectorAll('[data-muse-es]').forEach(el=>{el.textContent=el.getAttribute('data-muse-'+l)||el.getAttribute('data-muse-es')});
  if(portrait)portrait.alt=c.alt;
  if(toggle){toggle.setAttribute('aria-label',c.motion);toggle.title=enabled?c.on:c.off;toggle.setAttribute('aria-pressed',String(enabled));toggle.lastElementChild.textContent=' · '+(enabled?c.active:c.inactive)}
 }
 function sync(){
  const active=canAnimate();
  art?.classList.toggle('motion-active',active);
  art?.classList.toggle('motion-off',!active);
  if(toggle)toggle.hidden=motion.matches||Boolean(connection?.saveData);
  if(animated){
   if(active&&!animationFailed){if(!animated.getAttribute('src'))animated.src=animated.dataset.src;showAnimation();}
   else{animated.hidden=true;animated.removeAttribute('src');art?.classList.remove('has-rotation');}
  }
  if(!active){art?.style.setProperty('--rx','0deg');art?.style.setProperty('--ry','0deg')}
  translate();
 }
 function tilt(x,y){
  if(!enabled||shattering||motion.matches||!fine.matches)return;
  nextX=x;nextY=y;
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0;art?.style.setProperty('--ry',nextX+'deg');art?.style.setProperty('--rx',nextY+'deg');
  });
 }
 art?.addEventListener('pointermove',event=>{
  if(!fine.matches||event.pointerType==='touch'||event.target.closest('button'))return;
  const r=art.getBoundingClientRect();tilt(Math.max(-7,Math.min(7,(event.clientX-r.left-r.width/2)/r.width*14)),Math.max(-4,Math.min(4,-(event.clientY-r.top-r.height/2)/r.height*8)));
 },{passive:true});
 art?.addEventListener('pointerleave',()=>tilt(0,0),{passive:true});
 toggle?.addEventListener('click',()=>{enabled=!enabled;sync()});
 document.addEventListener('hant:muse-shatter',event=>{
  const next=Boolean(event.detail?.active);
  if(shattering===next)return;
  shattering=next;sync();
 });
 document.addEventListener('hant:language',translate);
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('hant:mobile-menu',sync);
 motion.addEventListener('change',()=>{enabled=!motion.matches;sync()});
 connection?.addEventListener?.('change',sync);
 if(art&&'IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.05}).observe(art);
 // Let the sharp original sculpture establish the first impression before
 // swapping to the existing lower-resolution turning study in the hero.
 if(intro){
  hero.classList.add('muse-intro');
  setTimeout(()=>{introReady=true;hero.classList.remove('muse-intro');sync()},1050);
 }
 // Legacy browsers without the observer must still be able to play the study.
 if(!('IntersectionObserver' in window))visible=true;
 sync();
 // The sculpture's actual vinyl is the main playback surface.
 const disc=document.getElementById('muse-disc-play');
 const recordStation=document.querySelector('.muse-record-station');
 const player=document.getElementById('audio');
 const transport=document.getElementById('pop-play');
 const playCopy={
  es:['Reproducir','Pausar','Toca el vinilo para escuchar','Toca el vinilo para pausar','Escultura de mármol con audífonos y un disco de vinilo'],
  en:['Play','Pause','Tap the record to listen','Tap the record to pause','Marble sculpture wearing headphones and holding a vinyl record'],
  fr:['Écouter','Mettre en pause','Touchez le vinyle pour écouter','Touchez le vinyle pour mettre en pause','Sculpture de marbre avec un casque et un disque vinyle']
 };
 const discHint=recordStation?.querySelector('.muse-disc-hint-text');
 const discArt=recordStation?.querySelector('img');
 function syncDisc(){
  if(!disc||!player)return;
  const requested=!player.paused&&!player.ended;
  const wording=playCopy[document.documentElement.lang]||playCopy.es;
  const label=wording[requested?1:0];
  if(discHint)discHint.textContent=wording[requested?3:2];
  if(discArt)discArt.alt=wording[4];
  disc.setAttribute('aria-label',label);
  disc.setAttribute('aria-pressed',String(requested));
  disc.title=label;
  disc.classList.toggle('is-playing',requested);
 }
 if(disc&&player){
  disc.addEventListener('click',()=>{if(transport&&!transport.disabled)transport.click();else if(player.paused||player.ended)player.play().catch(()=>{});else player.pause();});
  ['play','playing','pause','ended','error','emptied','loadedmetadata'].forEach(type=>player.addEventListener(type,syncDisc));
  document.addEventListener('hant:language',syncDisc);
  syncDisc();
 }
 // Visible volume readout and mute reuse the original range and single audio element.
 const volumeControl=document.getElementById('pop-volume');
 const muteButton=document.getElementById('muse-mute');
 const volumeValue=document.getElementById('muse-volume-value');
 const volumeWords={es:['Silenciar','Activar sonido'],en:['Mute','Unmute'],fr:['Couper le son','Rétablir le son']};
 if(player&&volumeControl&&muteButton&&volumeValue){
  let lastAudible=player.volume>0?player.volume:1;
  function syncVolume(){
   const silent=player.muted||player.volume===0;
   if(!silent)lastAudible=player.volume;
   const n=silent?0:Math.round(player.volume*100);
   const words=volumeWords[document.documentElement.lang]||volumeWords.es;
   volumeValue.textContent=n+'%';
   muteButton.setAttribute('aria-pressed',String(silent));
   muteButton.setAttribute('aria-label',words[0]);
   muteButton.title=words[silent?1:0];
  }
  muteButton.addEventListener('click',()=>{
   if(player.muted||player.volume===0){
    if(player.volume===0)player.volume=lastAudible;
    player.muted=false;
   }else{player.muted=true}
   syncVolume();
  });
  volumeControl.addEventListener('input',syncVolume);
  player.addEventListener('volumechange',syncVolume);
  document.addEventListener('hant:language',syncVolume);
  syncVolume();
 }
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
  strip.innerHTML='<div class="quote-quick-reading"><span class="quote-quick-label"></span><strong class="quote-quick-price"></strong><small class="quote-quick-extra" hidden></small></div><button type="button" class="quote-quick-jump" aria-controls="quote-summary" data-muse-es="Ver resumen ↘" data-muse-en="View summary ↘" data-muse-fr="Voir le détail ↘">Ver resumen ↘</button>';
  const quickLabel=strip.querySelector('.quote-quick-label');
  const quickPrice=strip.querySelector('.quote-quick-price');
  const quickExtra=strip.querySelector('.quote-quick-extra');
  const jump=strip.querySelector('button');
  quoteForm.querySelector('.quote-mode-field').after(strip);
  let previousAmount=null,priceEffect=null,quickEffect=null;
  function syncQuickQuote(){
   const lang=document.documentElement.lang;
   const labels={es:'Desde',en:'From',fr:'À partir de'};
   const extras={es:'+ extras por cotizar',en:'+ extras to be quoted',fr:'+ options sur devis'};
   quickLabel.textContent=amountCurrency.hidden?amountLabel.textContent:(labels[lang]||labels.es);
   const amount=amountTotal.textContent+(amountCurrency.hidden?'':' '+amountCurrency.textContent);
   const signature=amount+'|'+(amountExtra.hidden?'':amountExtra.textContent);
   if(quickPrice.textContent!==amount)quickPrice.textContent=amount;
   if(previousAmount!==null&&signature!==previousAmount&&!motion.matches){
    const amountBox=summary.querySelector('.quote-amount');
    priceEffect?.cancel();
    quickEffect?.cancel();
    // Animate only the changed reading and its rule, not the controls or layout.
    priceEffect=amountBox?.animate?.([{borderBottomColor:'#ff9c68'},{borderBottomColor:'#f7ecdc42'}],
      {duration:480,easing:'ease-out'});
    quickEffect=quickPrice.animate?.([{opacity:.58,transform:'translateY(2px)'},{opacity:1,transform:'none'}],
      {duration:200,easing:'ease-out'});
   }
   previousAmount=signature;
   quickExtra.hidden=amountExtra.hidden||amountCurrency.hidden;
   quickExtra.textContent=extras[lang]||extras.es;
   jump.textContent=jump.getAttribute('data-muse-'+lang)||jump.getAttribute('data-muse-es');
  }
  new MutationObserver(syncQuickQuote).observe(summary.querySelector('.quote-amount'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('hant:language',syncQuickQuote);
  syncQuickQuote();
  jump.addEventListener('click',()=>{

   const offset=document.querySelector('.header').getBoundingClientRect().height+12;
   const target=window.scrollY+summary.getBoundingClientRect().top-offset;
   summaryTitle.focus({preventScroll:true});
   window.scrollTo({top:Math.max(0,target),behavior:motion.matches?'instant':'smooth'});
  });
 }
 // Selection feedback is CSS-only; keyboard focus is not animated away.

})();

/* V6.1 — observe the unmasked headings, then start their one-time reveal. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window)||
    !window.CSS?.supports('clip-path','inset(0 100% 0 0)'))return;
 const ids=['proyectos','web','cotizador','sound','proceso','faq','contacto'];
 const titles=ids.map((id,index)=>{
  const section=document.getElementById(id);
  const heading=section?.querySelector('.section-head h2')||section?.querySelector('h2');
  return heading?{heading,direction:index%2===0?'left':'right'}:null;
 }).filter(Boolean);
 if(!titles.length)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const heading=entry.target;
   // The target must remain unclipped while observed. Unobserve first, then animate.
   observer.unobserve(heading);
   heading.classList.add('muse-title-entered');
  }
 },{threshold:0.02,rootMargin:'-50px 0px 0px 0px'});
 for(const {heading,direction} of titles){
  heading.classList.add('muse-title-reveal');
  heading.dataset.museDirection=direction;
  observer.observe(heading);
 }
 // Switching to reduced motion must immediately restore every title.
 function restoreTitles(){
  if(!reduced.matches)return;
  observer.disconnect();
  titles.forEach(({heading})=>heading.classList.remove('muse-title-entered'));
 }
 reduced.addEventListener?.('change',restoreTitles);
})();

/* V7: start the contact collage's single arrival only when the artwork itself
   is visible (important on mobile, where it sits below the copy). */
(()=>{
 const art=document.querySelector('#contacto .muse-contact-artwork');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!art||reduced.matches||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  observer.disconnect();
  art.classList.add('muse-contact-arrived');
 },{threshold:.18});
 observer.observe(art);
 reduced.addEventListener?.('change',()=>{if(reduced.matches){observer.disconnect();art.classList.remove('muse-contact-arrived')}});
})();

/* V9: reveal one real portfolio link at a time, without hiding links before
   observation or shifting the layout. Keep navigation native. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const cards=[...document.querySelectorAll('#proyectos .work-option')];
 if(!cards.length)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   entry.target.classList.add('muse-work-entered');
  }
 },{threshold:.14,rootMargin:'-50px 0px 0px 0px'});
 cards.forEach(card=>observer.observe(card));
 reduced.addEventListener?.('change',()=>{
  if(!reduced.matches)return;
  observer.disconnect();
  cards.forEach(card=>card.classList.remove('muse-work-entered'));
 });
})();
