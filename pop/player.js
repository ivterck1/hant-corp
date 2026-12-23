// HANT POP: progressive enhancement of the one existing HTMLAudioElement.
// If this panel is unavailable, leave the accessible native controls intact.
(()=>{
 const panel=$("#pop-player"),prev=$("#pop-previous"),play=$("#pop-play"),next=$("#pop-next"),seek=$("#pop-seek"),volume=$("#pop-volume"),elapsed=$("#pop-elapsed"),duration=$("#pop-duration");
 if(!panel||!prev||!play||!next||!seek||!volume||!elapsed||!duration)return;
 const words={
  es:{group:"Reproductor HANT SOUND",previous:"Canción anterior",next:"Siguiente canción",seek:"Posición de reproducción",volume:"Volumen"},
  en:{group:"HANT SOUND player",previous:"Previous track",next:"Next track",seek:"Playback position",volume:"Volume"},
  fr:{group:"Lecteur HANT SOUND",previous:"Titre précédent",next:"Titre suivant",seek:"Position de lecture",volume:"Volume"}
 };
 const clock=seconds=>{const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")};
 const hasDuration=()=>Number.isFinite(audio.duration)&&audio.duration>0;
 const setText=(el,text)=>{if(el.textContent!==text)el.textContent=text};
 let scrubbing=false,seenTrack=currentTrack;
 function paintSeek(value){
  const max=Number(seek.max)||1,pct=Math.max(0,Math.min(100,value/max*100));
  seek.style.setProperty("--fill",pct+"%");
  seek.setAttribute("aria-valuetext",clock(value)+" / "+duration.textContent);
  setText(elapsed,clock(value));
 }
 function updatePlayback(){
  const labels=words[lang]||words.es,playing=!audio.paused&&!audio.ended,track=tracks[currentTrack];
  if(seenTrack!==currentTrack){seenTrack=currentTrack;scrubbing=false}
  panel.setAttribute("aria-label",labels.group);
  prev.setAttribute("aria-label",labels.previous);prev.title=labels.previous;
  next.setAttribute("aria-label",labels.next);next.title=labels.next;
  prev.disabled=currentTrack===0;next.disabled=currentTrack===tracks.length-1;
  const label=(playing?musicCopy[lang].pause:musicCopy[lang].play)+" "+track.title;
  play.setAttribute("aria-label",label);play.title=label;play.classList.toggle("is-playing",playing);
  seek.setAttribute("aria-label",labels.seek);
  volume.setAttribute("aria-label",labels.volume);
  const ready=hasDuration();seek.disabled=!ready;
  setText(duration,ready?clock(audio.duration):track.duration);
  seek.max=ready?String(audio.duration):"1";
  if(!scrubbing){seek.value=ready?String(audio.currentTime):"0";paintSeek(Number(seek.value))}
 }
 function updateVolume(){
  const val=audio.muted?0:Math.round(audio.volume*100);
  volume.value=String(val);volume.style.setProperty("--fill",val+"%");volume.setAttribute("aria-valuetext",val+"%");
 }
 play.addEventListener("click",()=>{if(audio.paused||audio.ended){if(audio.ended)audio.currentTime=0;playSelectedTrack()}else audio.pause()});
 prev.addEventListener("click",()=>{if(currentTrack>0)selectTrack(currentTrack-1)});
 next.addEventListener("click",()=>{if(currentTrack<tracks.length-1)selectTrack(currentTrack+1)});
 seek.addEventListener("input",()=>{scrubbing=true;paintSeek(Number(seek.value))});
 seek.addEventListener("change",()=>{if(hasDuration())audio.currentTime=Math.min(audio.duration,Math.max(0,Number(seek.value)));scrubbing=false;updatePlayback()});
 seek.addEventListener("pointercancel",()=>{scrubbing=false;updatePlayback()});
 seek.addEventListener("blur",()=>{if(scrubbing){scrubbing=false;updatePlayback()}});
 volume.addEventListener("input",()=>{audio.muted=false;audio.volume=Number(volume.value)/100;updateVolume()});
 audio.addEventListener("volumechange",updateVolume);
 ["play","playing","pause","ended","loadedmetadata","durationchange","emptied","error","seeked","timeupdate"].forEach(event=>audio.addEventListener(event,updatePlayback));
 audio.addEventListener("ended",()=>{
  const finished=currentTrack;
  // Play the next track only after a natural ending, not a manual pause.
  // Stop after the last song, rather than replaying forever.
  if(finished<tracks.length-1)setTimeout(()=>{if(audio.ended&&currentTrack===finished)selectTrack(finished+1)},0);
 });
 document.addEventListener("hant:language",updatePlayback);
 updatePlayback();updateVolume();
 panel.hidden=false;
 audio.controls=false;audio.hidden=true;
 $("#mini-track-link").setAttribute("href","#pop-player");
})();
