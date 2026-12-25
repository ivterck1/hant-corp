/* HANT MUSE — Original geometry built in Blender; real WebGL rendering.
   Only this independent experiment loads Three.js and its model. */
const chapter=document.querySelector('#chapter');
const art=document.querySelector('#art');
const slot=document.querySelector('#canvas-slot');
const phase=document.querySelector('#phase');
const status=document.querySelector('#status');
const instructions=document.querySelector('#instructions');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,model,scene,camera,frame=0,observer,trigger,visible=true,ready=false;
let parts=[],ribbon,manual=0,drag=null;
const state={p:0};
const clamp=(x)=>Math.min(1,Math.max(0,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
function revealError(){
 status.textContent='Vista estática · 3D no disponible en este dispositivo.';
 instructions.textContent='Puedes descargar el modelo 3D al final de la página.';
 chapter.classList.add('no-3d');art.classList.remove('ready');art.removeAttribute('tabindex');
 trigger?.scrollTrigger?.kill();trigger?.kill();renderer?.dispose();
}
function updateScene(){
 if(!ready||!visible||document.hidden)return;
 const p=reduce.matches?0:state.p;
 const breakApart=smooth(.36,.66,p)*(1-smooth(.73,1,p));
 const spin=-.35+Math.PI*2*p;
 model.rotation.set(.04*Math.sin(p*Math.PI*2),spin+manual,.035*Math.sin(p*Math.PI*2));
 for(let i=0;i<parts.length;i++){
  const {node,base,axis,dir,orientation}=parts[i];
  node.position.copy(base).addScaledVector(dir,.57*breakApart);
  node.quaternion.copy(orientation);
  node.rotateOnAxis(axis,breakApart*(i%2===0?.39:-.32));
 }
 if(ribbon){ribbon.position.set(0,.10*breakApart,.18*breakApart);ribbon.rotation.set(.17*breakApart,-.36*breakApart,.11*breakApart)}
 const text=p<.055?'La forma original':p<.38?'Giro en el espacio':p<.73?'Separación de volúmenes':'Reconstrucción';
 if(phase.textContent!==text)phase.textContent=text;
 renderer.render(scene,camera);
}
function requestRender(){
 if(frame||!ready||!visible||document.hidden)return;
 frame=requestAnimationFrame(()=>{frame=0;updateScene()});
}
async function init(){
 try{
  const [THREE,loaderModule]=await Promise.all([import('three'),import('./vendor/loaders/GLTFLoader.js')]);
  const {GLTFLoader}=loaderModule;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(31,1,.1,60);
  let software=false;
  try{
   const webCanvas=document.createElement('canvas');
   const opts={alpha:true,antialias:true,powerPreference:'high-performance'};
   const gl=webCanvas.getContext('webgl2',opts)||webCanvas.getContext('webgl',opts);
   if(!gl)throw new Error('WebGL indisponible');
   renderer=new THREE.WebGLRenderer({canvas:webCanvas,context:gl,...opts});
   renderer.setClearColor(0x000000,0);
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<768?1.3:1.6));
   renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
   renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;revealError()},{once:true});
  }catch(e){
   const {makeCanvasRenderer}=await import('./canvas-renderer.js');
   renderer=makeCanvasRenderer(THREE);software=true;
  }
  slot.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xfff4e7,0x8b7560,1.75));
  const key=new THREE.DirectionalLight(0xffede0,2.6);key.position.set(-3,5,5);key.castShadow=true;
  key.shadow.mapSize.set(innerWidth<768?512:1024,innerWidth<768?512:1024);
  Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:0.1,far:17});
  key.shadow.normalBias=.025;key.shadow.bias=-.0005;key.shadow.radius=3;scene.add(key);
  const fill=new THREE.DirectionalLight(0xf2f4ff,.85);fill.position.set(4,1,3);scene.add(fill);
  const rim=new THREE.DirectionalLight(0xffc8a2,1.6);rim.position.set(2,4,-4);scene.add(rim);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.19}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-2.32;floor.receiveShadow=true;scene.add(floor);
  const gltf=await new GLTFLoader().loadAsync(software?'./materia-lite.glb':'./materia.glb');
  model=gltf.scene;
  model.traverse(node=>{
   if(node.isMesh){node.castShadow=true;node.receiveShadow=true;node.userData.cpuArt=true}
   if(/^Marble_\d+/.test(node.name)){
    const direction=node.position.clone();direction.z*=.5;direction.normalize();
    parts.push({node,base:node.position.clone(),dir:direction,orientation:node.quaternion.clone(),axis:new THREE.Vector3(.24,.55,.8).normalize()});
   }else if(node.name==='Ribbon')ribbon=node;
  });
  if(parts.length!==5||!ribbon)throw new Error('Model does not contain expected solid parts');
  scene.add(model);
  function fit(){
   const w=art.clientWidth,h=art.clientHeight;if(!w||!h)return;
   camera.aspect=w/h;
   const distance=Math.max(1,.87/camera.aspect);
   camera.position.set(2.1*distance,2.45*distance,9.5*distance);
   camera.lookAt(0,-.1,0);camera.updateProjectionMatrix();
   renderer.setSize(w,h,false);requestRender();
  }
  ready=true;fit();updateScene();art.classList.add('ready');status.textContent='';
  document.documentElement.dataset.modelReady='true';
  document.documentElement.dataset.renderMode=software?'canvas':'webgl';
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(art);else window.addEventListener('resize',fit,{passive:true});
  if('IntersectionObserver' in window){
   observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)requestRender()},{rootMargin:'80px'});observer.observe(art);
  }
  document.addEventListener('visibilitychange',requestRender);
  function bindScroll(){
   trigger?.scrollTrigger?.kill();trigger?.kill();trigger=null;
   if(reduce.matches){state.p=0;instructions.textContent='Arrastra la pieza o usa las flechas para girarla de forma manual.';requestRender();return}
   instructions.textContent='Desplázate para transformar. Arrastra la pieza para verla desde otro ángulo.';
   if(!window.gsap||!window.ScrollTrigger){requestRender();return}
   gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
   trigger=gsap.to(state,{p:1,duration:1,ease:'none',onUpdate:requestRender,scrollTrigger:{
    trigger:chapter,start:()=> 'top top+='+document.querySelector('.header').offsetHeight,end:'bottom bottom',scrub:.18,invalidateOnRefresh:true
   }});
   ScrollTrigger.refresh();
  }
  reduce.addEventListener('change',bindScroll);bindScroll();
  art.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:manual,active:false}});
  art.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.active){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){drag=null;return}if(Math.abs(dx)<8)return;drag.active=true;art.setPointerCapture(e.pointerId)}
   manual=drag.angle+dx*.009;requestRender();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>art.addEventListener(type,()=>{drag=null}));
  art.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();manual+=(e.key==='ArrowLeft'?-.22:.22);requestRender()}});
 }catch(e){console.warn('HANT MUSE 3D preview:',e);revealError()}
}
init();
