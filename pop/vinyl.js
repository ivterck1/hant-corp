
 // POP only: the record spins when audio actually plays, and retains its
 // angle on pause, buffering, or when the album is out of view.
 (()=> {
  const sleeve=$(".pop-record-layout");
  if(!sleeve)return;
  let visible=true,playing=!audio.paused&&!audio.ended&&audio.readyState>=3;
  const sync=()=>soundStage.classList.toggle("vinyl-playing",playing&&visible);
  audio.addEventListener("playing",()=>{playing=true;sync()});
  ["pause","ended","error","emptied","waiting","seeking"].forEach(event=>audio.addEventListener(event,()=>{playing=false;sync()}));
  audio.addEventListener("seeked",()=>{playing=!audio.paused&&!audio.ended&&audio.readyState>=3;sync()});
  if("IntersectionObserver" in window){
   const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
   observer.observe(sleeve);
  }
  sync();
 })();
