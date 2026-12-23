// Project slideshow only manipulates the decorative screens, not the portfolio selection.
(function popHeroPreview(){
 const next=$("#pop-preview-next"),pause=$("#pop-preview-pause"),label=$("#pop-preview-name"),art=$("#pop-hero-art");
 const screens=$$(".pop-screen");
 if(!next||!pause||screens.length!==2)return;
 let index=-1, userPaused=false, visible=true, timer=0, request=0;
 const copy={es:{next:"Siguiente diseño ↗",pause:"Pausar",resume:"Reanudar",label:"Pausar cambio de diseños"},en:{next:"Next design ↗",pause:"Pause",resume:"Resume",label:"Pause design previews"},fr:{next:"Design suivant ↗",pause:"Pause",resume:"Reprendre",label:"Mettre en pause les aperçus"}};
 const updateText=()=>{const c=copy[lang];next.textContent=c.next;pause.textContent=userPaused?c.resume:c.pause;pause.setAttribute("aria-pressed",String(userPaused));pause.hidden=reduce.matches};
 function stop(){if(timer)clearInterval(timer);timer=0}
 function sync(){stop();if(!reduce.matches&&!userPaused&&visible&&!document.hidden)timer=setInterval(advance,6500)}
 async function advance(){
  index=(index+1)%4;
  if(index===3){screens.forEach(x=>x.hidden=true);label.textContent="HANT CORP";return}
  let job=++request;const p=projects[index],assets=[p.img,p.mobileImg];
  try{
   await Promise.all(assets.map(src=>{const i=new Image();i.src=src;return i.decode()}));
   if(job!==request||index===3)return;
   screens.forEach((x,i)=>{x.querySelector("img").src=assets[i];x.hidden=false;if(!reduce.matches&&x.animate)x.animate([{opacity:0},{opacity:1}],{duration:350,easing:"ease-out"})});
   label.textContent=p.name;
  }catch{}
 }
 next.addEventListener("click",()=>{advance();sync()});
 pause.addEventListener("click",()=>{userPaused=!userPaused;updateText();sync()});
 if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.1}).observe(art);
 document.addEventListener("visibilitychange",sync);document.addEventListener("hant:language",updateText);
 reduce.addEventListener?.("change",()=>{updateText();sync()});
 updateText();sync();
})();
