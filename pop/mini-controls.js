// Stable mobile dock: prefer CSS small viewport units. In legacy browsers,
// capture the visible height once per width/orientation instead of following
// each address-bar resize. On desktop CSS uses the usual bottom edge.
const popDock=$(".pop-bottom-dock");
const handheld=matchMedia("(max-width:767px)");
let dockWidth=0;
function updateLegacyDock(){
 if(!handheld.matches||CSS.supports("height","100svh")){
  dockWidth=0;popDock.style.removeProperty("--dock-stable-height");return;
 }
 const width=document.documentElement.clientWidth;
 if(width===dockWidth)return;
 dockWidth=width;
 popDock.style.setProperty("--dock-stable-height",Math.round(window.visualViewport?.height||window.innerHeight)+"px");
}
updateLegacyDock();
window.addEventListener("resize",updateLegacyDock,{passive:true});
// Hysteresis avoids repeated visibility changes near the main audio player.
const mainControl=$("#pop-player:not([hidden])")||audio;
let miniEngaged=false,playerVisible=false,visibilityTimer=0,lastCandidate=null;
function updateMiniProgress(){
 const progress=Number.isFinite(audio.duration)&&audio.duration>0?Math.min(1,audio.currentTime/audio.duration):0;
 mini.style.setProperty("--mini-progress",String(progress));
}
function applyMiniVisibility(){
 const hidden=!miniEngaged||playerVisible||videoDialog.open;
 if(mini.hidden!==hidden)mini.hidden=hidden;
}
function updateMini(){
 const track=tracks[currentTrack],playing=!audio.paused&&!audio.ended,labels=miniLabels[lang]||miniLabels.es;
 mini.setAttribute("aria-label",labels.region);
 $("#mini-title").textContent=track.title;$("#mini-title").title=track.title;
 $("#mini-track-link").setAttribute("aria-label",labels.returnTo+track.title);
 miniArt.hidden=!track.cover;miniFallback.hidden=!!track.cover;
 if(track.cover&&miniArt.getAttribute("src")!==track.cover)miniArt.src=track.cover;
 miniPlay.classList.toggle("playing",playing);
 miniPlay.setAttribute("aria-label",(playing?musicCopy[lang].pause:musicCopy[lang].play)+" "+track.title);
 miniPlay.title=miniPlay.getAttribute("aria-label");
 miniClose.setAttribute("aria-label",labels.close);miniClose.title=labels.close;
 updateMiniProgress();
 applyMiniVisibility();
}
function mainPlayerRatio(){
 const r=mainControl.getBoundingClientRect(),header=$(".header").getBoundingClientRect();
 // A constant lower exclusion prevents the dock itself changing eligibility.
 const top=Math.max(0,header.bottom)+5;
 const stableBottom=handheld.matches?popDock.getBoundingClientRect().top-10:window.innerHeight-90;
 const bottom=Math.max(top,stableBottom);
 return r.height>0?Math.max(0,Math.min(r.bottom,bottom)-Math.max(r.top,top))/r.height:0;
}
function candidateVisibility(){
 const ratio=mainPlayerRatio();
 // Hide the mini only when the regular controls are largely in view.
 // Restore it only once those controls are virtually offscreen.
 return playerVisible?ratio>.12:ratio>=.75;
}
function observePlayer(immediate=false){
 const candidate=candidateVisibility();
 if(immediate){
  clearTimeout(visibilityTimer);visibilityTimer=0;lastCandidate=null;
  playerVisible=mainPlayerRatio()>=.5;
  applyMiniVisibility();return;
 }
 if(candidate===playerVisible){
  clearTimeout(visibilityTimer);visibilityTimer=0;lastCandidate=null;return;
 }
 if(visibilityTimer&&lastCandidate===candidate)return;
 clearTimeout(visibilityTimer);lastCandidate=candidate;
 visibilityTimer=setTimeout(()=>{
  visibilityTimer=0;lastCandidate=null;
  if(candidateVisibility()===candidate){playerVisible=candidate;applyMiniVisibility()}
 },180);
}
audio.addEventListener("play",()=>{const wasEngaged=miniEngaged;miniEngaged=true;if(!wasEngaged)observePlayer(true);updateMini()});
["playing","pause","ended","durationchange","loadedmetadata","emptied"].forEach(event=>audio.addEventListener(event,updateMini));
audio.addEventListener("timeupdate",updateMiniProgress);
audio.addEventListener("error",()=>{miniEngaged=false;updateMini()});
miniPlay.addEventListener("click",()=>{if(audio.paused||audio.ended)playSelectedTrack();else audio.pause()});
miniClose.addEventListener("click",()=>{miniEngaged=false;audio.pause();updateMini()});
video.addEventListener("play",()=>{miniEngaged=false;updateMini()});
videoOpen.addEventListener("click",updateMini);
videoDialog.addEventListener("close",updateMini);
document.addEventListener("hant:language",updateMini);
if("IntersectionObserver" in window){
 const audioObserver=new IntersectionObserver(()=>observePlayer(),{threshold:[0,.12,.5,.75,1],rootMargin:"-75px 0px -90px 0px"});
 audioObserver.observe(mainControl);
}else{
 let miniFrame=0;
 window.addEventListener("scroll",()=>{if(!miniFrame)miniFrame=requestAnimationFrame(()=>{miniFrame=0;observePlayer()})},{passive:true});
}
window.addEventListener("resize",()=>observePlayer(),{passive:true});

observePlayer(true);updateMini();

