"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const base={}; $$("[data-t]").forEach(el=>base[el.dataset.t]=el.dataset.es||el.textContent.trim());
const dictionary={
en:{desktopView:"Desktop",mobileView:"Mobile",menuHome:"HOME",skip:"Skip to content",projects:"PROJECTS",process:"PROCESS",quote:"Get a WhatsApp quote",studio:"Independent creative studio in Mexico",tagline1:"Design you can see.",tagline2:"Music you can feel.",heroSub:"We create memorable websites and personalized music with AI.",webFrom:"From $2,500 MXN",soundFrom:"From $50 MXN",portfolio:"PORTFOLIO",selected:"Projects with personality.",projectNote:"Explore our test sites and original concepts.",demo:"Open demo",categoryCafe:"Coffee shop",categorySeafood:"Seafood",categorySushi:"Sushi",testProjects:"Test sites",originalConcepts:"Original concepts",categoryFood:"Gastronomy",categoryTravel:"Travel",categoryArch:"Architecture",webTitle:"Make your brand stand out.",webIntro:"We design custom landing pages and websites for businesses in Mexico.",from:"From",essentialTitle:"Your landing page, ready to connect.",w1:"Up to 5 sections",w2:"Mobile and desktop design",w3:"One language",w4:"WhatsApp and social links",w5:"Basic technical SEO",w6:"2 rounds of revisions",terms:"Estimated delivery: 5 to 7 business days after receiving materials. 50% deposit. Domain and hosting not included.",webCta:"Request my landing page",signature:"Exclusive design, additional sections, galleries, animations and special integrations.",customQuote:"Custom quote ↗",experience:"Visual storytelling, immersive experiences and bespoke 3D elements.",soundTitle:"Your story, turned into music.",soundIntro:"Personalized AI songs in MP3, cover art and short experimental video loops.",originalCover:"Original cover",watchVideo:"Watch music video",fullVideo:"Come a Little Closer · 2:56",playlist:"Playlist",trackCount:"8 tracks",catalog:"MUSIC CATALOG",catalogPending:"Coming soon",audioPending:"The studio's full songs will be available here.",testAudio:"Test a local MP3",testNote:"For this preview only. Your audio is not uploaded to any server.",song:"SONG",songDesc:"Personalized song in MP3.",cover:"SONG + COVER",coverDesc:"Song and personalized cover artwork.",motion:"SONG + VIDEO",motionDesc:"Song, cover and short experimental video loop.",request:"Request",soundTerms:"Starting prices. Payment in advance. 3 revisions included; 3 additional revisions for $50 MXN. Songs in multiple languages.",processTitle:"From idea to result.",p1:"Tell us your idea.",p1d:"We learn about your business, goals and style.",p2:"Define the scope.",p2d:"We agree on price, timing and creative direction.",p3:"Create and deliver.",p3d:"We review the result with you before final delivery.",contact:"CONTACT",contactTitle:"Let's make something different.",contactCopy:"Tell us what you want to create. We work with projects throughout Mexico.",backTop:"Back to top ↑",close:"Close"},
fr:{desktopView:"Ordinateur",mobileView:"Mobile",menuHome:"ACCUEIL",skip:"Aller au contenu",projects:"PROJETS",process:"MÉTHODE",quote:"Devis par WhatsApp",studio:"Studio créatif indépendant au Mexique",tagline1:"Un design qui se voit.",tagline2:"Une musique qui se ressent.",heroSub:"Nous créons des sites web mémorables et des chansons personnalisées avec l'IA.",webFrom:"À partir de 2 500 $ MXN",soundFrom:"À partir de 50 $ MXN",portfolio:"PORTFOLIO",selected:"Des projets avec du caractère.",projectNote:"Explorez nos sites de test et nos concepts originaux.",demo:"Ouvrir la démo",categoryCafe:"Café",categorySeafood:"Fruits de mer",categorySushi:"Sushi",testProjects:"Sites de test",originalConcepts:"Concepts originaux",categoryFood:"Gastronomie",categoryTravel:"Tourisme",categoryArch:"Architecture",webTitle:"Donnez du caractère à votre marque.",webIntro:"Nous concevons des landing pages et des sites web sur mesure pour les entreprises au Mexique.",from:"Dès",essentialTitle:"Votre landing page, prête à vous connecter.",w1:"Jusqu'à 5 sections",w2:"Design mobile et ordinateur",w3:"Une langue",w4:"WhatsApp et réseaux sociaux",w5:"SEO technique de base",w6:"2 séries de retouches",terms:"Délai estimé : 5 à 7 jours ouvrés après réception des contenus. Acompte de 50 %. Domaine et hébergement non inclus.",webCta:"Créer ma landing page",signature:"Design exclusif, sections supplémentaires, galeries, animations et intégrations.",customQuote:"Devis personnalisé ↗",experience:"Narration visuelle, expériences immersives et éléments 3D sur mesure.",soundTitle:"Votre histoire, transformée en musique.",soundIntro:"Chansons personnalisées avec l’IA au format MP3, pochettes et courtes vidéos expérimentales en boucle.",originalCover:"Pochette originale",watchVideo:"Voir le clip",fullVideo:"Come a Little Closer · 2:56",playlist:"Liste de lecture",trackCount:"8 titres",catalog:"CATALOGUE MUSICAL",catalogPending:"Bientôt disponible",audioPending:"Les chansons complètes du studio seront disponibles ici.",testAudio:"Tester un MP3 local",testNote:"Pour cette prévisualisation uniquement. Aucun fichier n'est envoyé à un serveur.",song:"CHANSON",songDesc:"Chanson personnalisée au format MP3.",cover:"CHANSON + POCHETTE",coverDesc:"Chanson et pochette personnalisée.",motion:"CHANSON + VIDÉO",motionDesc:"Chanson, pochette et courte vidéo expérimentale en boucle.",request:"Commander",soundTerms:"Prix à partir de. Paiement préalable. 3 retouches incluses ; 3 retouches supplémentaires pour 50 $ MXN. Chansons en plusieurs langues.",processTitle:"De l'idée au résultat.",p1:"Parlez-nous de votre idée.",p1d:"Nous découvrons votre activité, vos objectifs et votre style.",p2:"Définissons le projet.",p2d:"Nous convenons du prix, du délai et du concept créatif.",p3:"Créons et livrons.",p3d:"Nous validons le résultat ensemble avant la livraison.",contact:"CONTACT",contactTitle:"Créons quelque chose de différent.",contactCopy:"Parlez-nous de votre projet. Nous travaillons dans tout le Mexique.",backTop:"Retour en haut ↑",close:"Fermer"}
};
const projects=[{"name":"Mireka Café","img":"img/project-mireka.webp","url":"https://ivterck1.github.io/MirekaCafe/","kind":["CAFETERÍA / DEMOSTRACIÓN","COFFEE SHOP / DEMO","CAFÉ / DÉMONSTRATION"],"desc":["Una identidad editorial cálida con menú por categorías, especialidades y carrito para preparar pedidos por WhatsApp.","A warm editorial identity with menu categories, specialties and a cart for WhatsApp orders.","Une identité éditoriale chaleureuse, avec menu par catégories, spécialités et panier pour préparer les commandes WhatsApp."],"short":["Cafetería","Coffee shop","Café"],"key":"categoryCafe","height":649,"mobileImg":"img/project-mireka-mobile.webp"},{"name":"El Cangrejo Cevichero","img":"img/project-cangrejo.webp","url":"https://ivterck1.github.io/LandingPedidosEnLinea/","kind":["MARISCOS / DEMOSTRACIÓN","SEAFOOD / DEMO","FRUITS DE MER / DÉMONSTRATION"],"desc":["Diseño gastronómico de alto contraste, menú digital, selección de productos y flujo de pedidos por WhatsApp.","High-contrast restaurant design, digital menu, product selection and WhatsApp order flow.","Design gastronomique contrasté, menu numérique, sélection de produits et parcours de commande WhatsApp."],"short":["Mariscos","Seafood","Fruits de mer"],"key":"categorySeafood","height":593,"mobileImg":"img/project-cangrejo-mobile.webp"},{"name":"SUSHI NGADA","img":"img/project-sushi.webp","url":"https://ivterck1.github.io/Sushingada/","kind":["SUSHI / DEMOSTRACIÓN","SUSHI / DEMO","SUSHI / DÉMONSTRATION"],"desc":["Identidad japonesa urbana en negro y rojo, promociones, catálogo de prueba y carrito. Los pedidos están desactivados en la demo.","Urban Japanese identity in black and red, promotions, sample catalog and cart. Ordering is disabled in the demo.","Identité japonaise urbaine en noir et rouge, promotions, catalogue de test et panier. Les commandes sont désactivées dans la démo."],"short":["Sushi","Sushi","Sushi"],"key":"categorySushi","height":593,"mobileImg":"img/project-sushi-mobile.webp"},{"name":"Casa Loma","img":"img/casa-loma.webp","url":"demos/casa-loma.html","kind":["GASTRONOMÍA / CONCEPTO","GASTRONOMY / CONCEPT","GASTRONOMIE / CONCEPT"],"desc":["Una experiencia gastronómica de estética editorial.","An editorial-style dining experience.","Une expérience gastronomique au style éditorial."],"short":["Gastronomía","Gastronomy","Gastronomie"],"key":"categoryFood","height":720,"concept":true},{"name":"Ruta Centro","img":"img/ruta-centro.webp","url":"demos/ruta-centro.html","kind":["TURISMO / CONCEPTO","TRAVEL / CONCEPT","TOURISME / CONCEPT"],"desc":["Un viaje visual por los paisajes de México.","A visual journey through Mexico's landscapes.","Un voyage visuel à travers les paysages du Mexique."],"short":["Turismo","Travel","Tourisme"],"key":"categoryTravel","height":720,"concept":true},{"name":"Patios","img":"img/patios.webp","url":"demos/patios.html","kind":["ARQUITECTURA / CONCEPTO","ARCHITECTURE / CONCEPT","ARCHITECTURE / CONCEPT"],"desc":["Diseño editorial inspirado en la luz y la arquitectura.","Editorial design inspired by light and architecture.","Un design éditorial inspiré de la lumière et de l'architecture."],"short":["Arquitectura","Architecture","Architecture"],"key":"categoryArch","height":720,"concept":true}];
const messages={
es:{general:"Hola, HANT CORP. Me interesa conocer sus servicios creativos.",web:"Hola, HANT CORP. Quiero información sobre la landing page Essential desde $2,500 MXN.",signature:"Hola, HANT CORP. Quiero cotizar un proyecto Signature.",experience:"Hola, HANT CORP. Quiero cotizar una experiencia web personalizada.",song:"Hola, HANT SOUND. Me interesa una canción personalizada desde $50 MXN.",cover:"Hola, HANT SOUND. Me interesa una canción con portada desde $75 MXN.",motion:"Hola, HANT SOUND. Me interesa una canción con portada y video loop desde $300 MXN."},
en:{general:"Hello HANT CORP, I would like information about your creative services.",web:"Hello HANT CORP, I am interested in the Essential landing page from $2,500 MXN.",signature:"Hello HANT CORP, I would like a quote for a Signature project.",experience:"Hello HANT CORP, I would like a quote for a custom web experience.",song:"Hello HANT SOUND, I would like a personalized song from $50 MXN.",cover:"Hello HANT SOUND, I would like a song with custom cover from $75 MXN.",motion:"Hello HANT SOUND, I would like a song, cover and video loop from $300 MXN."},
fr:{general:"Bonjour HANT CORP, je souhaite découvrir vos services créatifs.",web:"Bonjour HANT CORP, je souhaite une landing page Essential à partir de 2 500 $ MXN.",signature:"Bonjour HANT CORP, je souhaite un devis pour un projet Signature.",experience:"Bonjour HANT CORP, je souhaite un devis pour une expérience web sur mesure.",song:"Bonjour HANT SOUND, je souhaite une chanson personnalisée à partir de 50 $ MXN.",cover:"Bonjour HANT SOUND, je souhaite une chanson avec pochette à partir de 75 $ MXN.",motion:"Bonjour HANT SOUND, je souhaite une chanson avec pochette et vidéo en boucle à partir de 300 $ MXN."}
};
let lang="es", currentProject=0, currentTrack=0;
const deviceMedia=matchMedia("(max-width: 767px)");
let currentDevice=deviceMedia.matches?"mobile":"desktop",deviceChosen=false;
const deviceCopy={
 es:{label:"Vista del proyecto",desktop:"Vista de escritorio de ",mobile:"Vista móvil de "},
 en:{label:"Project view",desktop:"Desktop preview of ",mobile:"Mobile preview of "},
 fr:{label:"Vue du projet",desktop:"Vue ordinateur de ",mobile:"Vue mobile de "}
};
const tracks=[{"title":"Come a Little Closer – Baila Conmigo","slug":"come-a-little-closer","duration":"2:55","cover":"img/come-a-little-closer-cover.webp"},{"title":"Qué bonito coincidir","slug":"que-bonito-coincidir","duration":"2:56","cover":"img/que-bonito-coincidir-cover.webp"},{"title":"Qué tiene diciembre (Remix)","slug":"que-tiene-diciembre-remix","duration":"3:29","cover":"img/que-tiene-diciembre-remix-cover.webp"},{"title":"Siete años","slug":"siete-anos","duration":"3:30","cover":null},{"title":"Qué rápido pasó","slug":"que-rapido-paso","duration":"2:55","cover":"img/que-rapido-paso-cover.webp"},{"title":"Volver al mar","slug":"volver-al-mar","duration":"2:55","cover":"img/volver-al-mar-cover.webp"},{"title":"Quédate este invierno","slug":"quedate-este-invierno","duration":"3:25","cover":"img/quedate-este-invierno-cover.webp"},{"title":"Éramos invencibles","slug":"eramos-invencibles","duration":"2:56","cover":"img/eramos-invencibles-cover.webp"}];

const musicCopy={
 es:{play:"Reproducir",pause:"Pausar",cover:"Portada de ",original:"Portada original",missing:"Sin portada original",list:"Canciones del catálogo",error:"No se pudo reproducir la canción.",ready:"Pulsa reproducir para escuchar la canción."},
 en:{play:"Play",pause:"Pause",cover:"Cover of ",original:"Original cover",missing:"No original cover",list:"Songs in the catalogue",error:"Unable to play the song.",ready:"Press play to listen to the song."},
 fr:{play:"Écouter",pause:"Mettre en pause",cover:"Pochette de ",original:"Pochette originale",missing:"Sans pochette originale",list:"Titres du catalogue",error:"Impossible de lire la chanson.",ready:"Appuyez sur lecture pour écouter le titre."}
};
function refreshTrackText(){
 const t=tracks[currentTrack],copy=musicCopy[lang],player=$("#audio"),playing=!player.paused&&!player.ended;
 $("#track-name").textContent=t.title;
 $("#track-detail").textContent="ivterck · "+t.duration;
 player.setAttribute("aria-label",t.title);
 $("#track-cover").alt=copy.cover+t.title;
 $("#cover-caption").textContent=t.cover?copy.original:copy.missing;
 $("#track-list").setAttribute("aria-label",copy.list);
 $$(".track-option").forEach((b,i)=>{
  const selected=i===currentTrack,active=selected&&playing;
  b.classList.toggle("active",selected);b.classList.toggle("playing",active);
  b.setAttribute("aria-pressed",String(selected));
  b.setAttribute("aria-label",(active?copy.pause:copy.play)+" "+tracks[i].title);
 });
}

function selectProject(i,announce=true){
 const p=projects[i];if(!p)return;
 const changed=currentProject!==i;currentProject=i;
 const n={es:0,en:1,fr:2}[lang],preview=$("#project-preview"),frame=$("#project-frame"),wrap=$("#preview-wrap");
 const isMobile=currentDevice==="mobile",copy=deviceCopy[lang];
 wrap.classList.toggle("is-mobile",isMobile);
 $("#device-switch").setAttribute("aria-label",copy.label);
 $$("[data-device]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.device===currentDevice)));
 preview.alt=copy[currentDevice]+p.name;
 preview.hidden=Boolean(p.concept);frame.hidden=!p.concept;
 if(p.concept){
   frame.title=copy[currentDevice]+p.name;
   if(frame.getAttribute("src")!==p.url)frame.src=p.url;
 }else{
   if(frame.hasAttribute("src"))frame.removeAttribute("src");
   const image=isMobile?p.mobileImg:p.img;
   if(preview.getAttribute("src")!==image)preview.src=image;
   preview.width=isMobile?376:1200;preview.height=isMobile?813:p.height;
 }
 $("#project-image-link").setAttribute("aria-label",{es:"Abrir demostración de ",en:"Open demo for ",fr:"Ouvrir la démo de "}[lang]+p.name);
 $("#project-image-link").href=p.url;$("#project-link").href=p.url;$("#project-name").textContent=p.name;$("#project-kind").textContent=p.kind[n];$("#project-desc").textContent=p.desc[n];
 $$(".work-option").forEach((el,j)=>{el.classList.toggle("active",j===i);el.setAttribute("aria-pressed",String(j===i))});
 fitPreview();
 if(announce){$("#project-announcement").textContent=p.name+" - "+p.kind[n];if(changed)scanProject()}
}
function selectDevice(mode,userAction=true){
 if(!["desktop","mobile"].includes(mode))return;
 if(userAction)deviceChosen=true;
 if(mode===currentDevice)return;
 currentDevice=mode;selectProject(currentProject,false);
 $("#project-announcement").textContent=deviceCopy[lang][mode]+projects[currentProject].name;
 if(userAction)scanProject();
}
function setLanguage(l){
 if(!["es","en","fr"].includes(l))return;lang=l;document.documentElement.lang=l;
 $$("[data-t]").forEach(el=>{el.textContent=(dictionary[l]||base)[el.dataset.t]||base[el.dataset.t]||el.textContent;});
 $$("[data-lang]").forEach(b=>{if(b.dataset.lang===l)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 $$("[data-wa]").forEach(a=>a.href="https://wa.me/525531148654?text="+encodeURIComponent(messages[l][a.dataset.wa]||messages[l].general));
 selectProject(currentProject,false);
 refreshTrackText();
 document.dispatchEvent(new Event("hant:language"));

}
$$("[data-lang]").forEach(b=>b.addEventListener("click",event=>{
 if(event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.defaultPrevented)return;
 event.preventDefault();
 const url=new URL(b.getAttribute("href"),location.href);
 url.search=location.search;url.hash=location.hash;
 try{history.replaceState(history.state,"",url.href)}catch{}
 setLanguage(b.dataset.lang);
}));
$$("[data-project]").forEach(b=>b.addEventListener("click",()=>selectProject(Number(b.dataset.project))));
$$("[data-device]").forEach(b=>b.addEventListener("click",()=>selectDevice(b.dataset.device)));
const syncDevice=()=>{if(!deviceChosen)selectDevice(deviceMedia.matches?"mobile":"desktop",false)};
if(deviceMedia.addEventListener)deviceMedia.addEventListener("change",syncDevice);
else if(deviceMedia.addListener)deviceMedia.addListener(syncDevice);
setLanguage(document.documentElement.lang||"es");
// A full-height mobile navigation with accessible open/close state.
const menu=$(".menu-toggle"),nav=$("#nav"),menuHeader=$(".header");
const menuMedia=matchMedia("(max-width: 767px)");
const menuBackground=$$("main,footer,.floating-wa,.skip,.mini-player");
const menuLabels={
 es:{open:"Abrir menú",close:"Cerrar menú",navigation:"Navegación"},
 en:{open:"Open menu",close:"Close menu",navigation:"Navigation"},
 fr:{open:"Ouvrir le menu",close:"Fermer le menu",navigation:"Navigation"}
};
function updateMenuLabel(){
 const labels=menuLabels[lang]||menuLabels.es;
 menu.setAttribute("aria-label",menu.getAttribute("aria-expanded")==="true"?labels.close:labels.open);
 nav.setAttribute("aria-label",labels.navigation);
}
function setMenu(open,restoreFocus=false){
 const wasOpen=menu.getAttribute("aria-expanded")==="true";
 open=Boolean(open&&menuMedia.matches);
 menu.setAttribute("aria-expanded",String(open));
 nav.classList.toggle("open",open);
 document.body.classList.toggle("menu-open",open);
 nav.inert=menuMedia.matches&&!open;
 menuBackground.forEach(el=>{el.inert=open});
 updateMenuLabel();
 if(restoreFocus&&wasOpen&&menuMedia.matches)menu.focus({preventScroll:true});
}
menu.addEventListener("click",()=>setMenu(menu.getAttribute("aria-expanded")!=="true",true));
nav.addEventListener("click",e=>{if(e.target.closest("a")&&menuMedia.matches)setMenu(false,true)});
menuHeader.querySelector(".small-logo").addEventListener("click",()=>{if(menuMedia.matches)setMenu(false)});
document.addEventListener("keydown",e=>{
 if(menu.getAttribute("aria-expanded")!=="true")return;
 if(e.key==="Escape"){e.preventDefault();setMenu(false,true);return}
 if(e.key!=="Tab")return;
 const items=Array.from(menuHeader.querySelectorAll("a[href],button:not([disabled])")).filter(el=>el.getClientRects().length&&!el.closest("[inert]"));
 if(!items.length)return;
 const first=items[0],last=items[items.length-1],active=document.activeElement;
 if(e.shiftKey&&(active===first||!menuHeader.contains(active))){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&(active===last||!menuHeader.contains(active))){e.preventDefault();first.focus()}
});
if(menuMedia.addEventListener)menuMedia.addEventListener("change",()=>setMenu(false));
else if(menuMedia.addListener)menuMedia.addListener(()=>setMenu(false));
document.addEventListener("hant:language",updateMenuLabel);
setMenu(false);
for(const sel of [".pulse-track","#visualizer"]){const box=$(sel);for(let i=0;i<56;i++){const b=document.createElement("i");b.style.setProperty("--h",Math.round(10+85*Math.abs(Math.sin(i*1.2)*Math.cos(i*.19)))+"%");b.style.setProperty("--delay",(-i*.04)+"s");box.appendChild(b)}}
const audio=$("#audio"),visualizer=$("#visualizer");
const videoDialog=$("#music-video-dialog"),video=$("#music-video"),videoOpen=$("#video-open");
const soundStage=$(".sound-stage");
audio.addEventListener("play",()=>{visualizer.classList.add("playing");soundStage.classList.add("music-playing");$("#audio-status").textContent="";video.pause();refreshTrackText()});
["pause","ended","error","emptied"].forEach(x=>audio.addEventListener(x,()=>{visualizer.classList.remove("playing");soundStage.classList.remove("music-playing");refreshTrackText()}));
audio.addEventListener("error",()=>{$("#audio-status").textContent=musicCopy[lang].error});
function playSelectedTrack(){
 const selected=currentTrack;
 audio.play().catch(err=>{if(err.name==="AbortError"||currentTrack!==selected)return;$("#audio-status").textContent=err.name==="NotAllowedError"?musicCopy[lang].ready:musicCopy[lang].error;refreshTrackText()});
}
function selectTrack(index){
 const track=tracks[index];if(!track)return;
 if(index===currentTrack){if(audio.paused||audio.ended)playSelectedTrack();else audio.pause();return}
 audio.pause();currentTrack=index;
 $("#audio-status").textContent="";
 const image=$("#track-cover"),fallback=$("#track-cover-fallback");
 image.hidden=!track.cover;fallback.hidden=!!track.cover;
 if(track.cover)image.src=track.cover;
 $("#track-cover-title").textContent=track.title;
 audio.src="audio/"+track.slug+".mp3";
 refreshTrackText();
 playSelectedTrack();
}
$$(".track-option").forEach(b=>b.addEventListener("click",()=>selectTrack(Number(b.dataset.track))));
refreshTrackText();
videoOpen.addEventListener("click",()=>{
 audio.pause();
 $("#video-error").textContent="";
 if(!video.getAttribute("src")){video.poster=video.dataset.poster;video.src=video.dataset.src;video.load()}
 videoDialog.showModal();video.play().catch(()=>{});
});
$("#video-close").addEventListener("click",()=>videoDialog.close());
videoDialog.addEventListener("close",()=>{video.pause();video.removeAttribute("src");video.load();videoOpen.focus({preventScroll:true})});
video.addEventListener("play",()=>audio.pause());
video.addEventListener("error",()=>{if(videoDialog.open)$("#video-error").textContent={es:"No se pudo reproducir el video.",en:"Unable to play the video.",fr:"Impossible de lire la vidéo."}[lang]});
window.addEventListener("pagehide",()=>{audio.pause();video.pause()});
// Compact now-playing controls. This uses the existing audio element, not a second player.
const mini=$("#mini-player"),miniPlay=$("#mini-play"),miniClose=$("#mini-close"),miniArt=$("#mini-cover"),miniFallback=$("#mini-cover-fallback");
const miniLabels={
 es:{region:"Reproductor de música",close:"Cerrar y pausar reproductor",returnTo:"Ir al reproductor: "},
 en:{region:"Music player",close:"Close and pause player",returnTo:"Go to player: "},
 fr:{region:"Lecteur de musique",close:"Fermer et mettre en pause",returnTo:"Aller au lecteur : "}
};
let miniEngaged=false,playerVisible=false;
function updateMiniProgress(){
 const progress=Number.isFinite(audio.duration)&&audio.duration>0?Math.min(1,audio.currentTime/audio.duration):0;
 mini.style.setProperty("--mini-progress",String(progress));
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
 mini.hidden=!miniEngaged||playerVisible||videoDialog.open;
}
function observePlayer(){
 const r=audio.getBoundingClientRect();
 playerVisible=r.bottom>75&&r.top<window.innerHeight-25;
 updateMini();
}
audio.addEventListener("play",()=>{miniEngaged=true;observePlayer()});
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
 const audioObserver=new IntersectionObserver(entries=>{
  playerVisible=entries[0].isIntersecting&&entries[0].intersectionRatio>.05;updateMini()
 },{threshold:[0,.05,.15],rootMargin:"-75px 0px -25px 0px"});
 audioObserver.observe(audio);
}else{
 let miniFrame=0;
 const queueMini=()=>{if(!miniFrame)miniFrame=requestAnimationFrame(()=>{miniFrame=0;observePlayer()})};
 window.addEventListener("scroll",queueMini,{passive:true});window.addEventListener("resize",queueMini,{passive:true});
}
observePlayer();

// Decorative scrolling companion. Only one ship; it travels from the
// hero to the right edge and pitches up/down with natural scroll direction.
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const companion=$("#scroll-ship"),anchor=$("#ship-anchor"),footerAnchor=$("#footer-ship-anchor"),footerFlight=$("#footer-flight");
let direction=1,lastScroll=window.scrollY,shipFrame=0;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const smooth=n=>n*n*(3-2*n);
// A short, non-blocking hyperspace impulse on intentional section navigation.
// Native anchors retain scrolling, hash/history, focus and keyboard behavior.
let warp=null;
function warpStrength(now=performance.now()){
 if(!warp||reduce.matches||document.hidden)return 0;
 const elapsed=now-warp.start;
 if(elapsed>=warp.duration)return 0;
 const p=clamp(elapsed/warp.duration,0,1);
 return smooth(clamp(p/.15,0,1))*(1-smooth(clamp((p-.34)/.66,0,1)));
}
function warpActive(now=performance.now()){
 return Boolean(warp&&!reduce.matches&&!document.hidden&&now-warp.start<warp.duration);
}
function stopWarp(){
 if(warp){warp=null;queueCompanion()}
}
function startWarp(target){
 if(reduce.matches||document.hidden||!target)return;
 const scroller=document.scrollingElement||document.documentElement;
 const padding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
 const destination=clamp(window.scrollY+target.getBoundingClientRect().top-padding,0,Math.max(0,scroller.scrollHeight-window.innerHeight));
 const delta=destination-window.scrollY;
 if(Math.abs(delta)<64){stopWarp();return}
 warp={start:performance.now(),duration:clamp(510+Math.abs(delta)*.075,560,840),direction:delta>0?1:-1};
 queueCompanion();
}
document.addEventListener("click",event=>{
 if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
 const link=event.target.closest?.('#nav a[href^="#"], .small-logo[href="#inicio"], .pulse-links a[href^="#"], .footer-links a[href="#inicio"], .quote-shortcut[href="#cotizador"]');
 if(!link)return;
 const target=document.getElementById(link.getAttribute("href").slice(1));
 startWarp(target);
});
// Cancel the special impulse on deliberate manual scroll, not native scrolling.
window.addEventListener("wheel",stopWarp,{passive:true});
window.addEventListener("touchstart",stopWarp,{passive:true});
document.addEventListener("keydown",event=>{
  if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)&&!event.target.closest?.("button,a,input,textarea,select,audio,video"))stopWarp();
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopWarp()});
function updateCompanion(now=performance.now()){
 shipFrame=0;
 const sy=window.scrollY,mobile=document.documentElement.clientWidth<=767,activeWarp=warpActive(now),boost=warpStrength(now);
 if(!activeWarp)warp=null;
 if(Math.abs(sy-lastScroll)>1)direction=sy>lastScroll?1:-1;
 lastScroll=sy;
 const r=anchor.getBoundingClientRect(),f=footerAnchor.getBoundingClientRect(),w=document.documentElement.clientWidth,h=window.innerHeight;
 const anchorX=r.left+r.width/2,anchorY=r.top+r.height/2;
 const launchDistance=Math.max(100,Math.min(260,anchorY+sy-100));
 const flight=smooth(clamp((sy-16)/launchDistance,0,1));
 const remaining=Math.max(0,document.documentElement.scrollHeight-h-sy);
 const approachDistance=clamp(h*.48,180,390);
 const dockThreshold=Math.min(56,approachDistance*.18);
 const arrival=smooth(clamp((approachDistance-remaining)/(approachDistance-dockThreshold),0,1));
 const stationX=f.left+f.width/2,stationY=f.top+f.height/2;
 const travelX=w-(mobile?17:27),travelY=clamp(h*.46+(warp?.direction||0)*boost*(mobile?13:23),96,Math.max(97,h-94));
 let x,y,width,angle,parked=false;
 if(reduce.matches){
   // With reduced motion, the ship is anchored at either end of the page;
   // no animated scroll following and no second ship.
   const atFooter=f.bottom>0&&f.top<h&&r.bottom<=0;
   x=atFooter?stationX:anchorX;y=atFooter?stationY:anchorY;
   width=atFooter?f.width:r.width;angle=-9;parked=atFooter;
   companion.style.visibility=(atFooter||(r.bottom>0&&r.top<h))?"visible":"hidden";
 }else{
   const mix=(a,b,p)=>a+(b-a)*p;
   const cruiseAngle=direction*76+(warp?.direction||0)*boost*9;
   x=mix(mix(anchorX,travelX,flight),stationX,arrival);
   y=mix(mix(anchorY,travelY,flight),clamp(stationY,80,Math.max(81,h-52)),arrival);
   width=mix(mix(r.width,mobile?37:56,flight),f.width,arrival);
   angle=mix(mix(-9,cruiseAngle,flight),-9,arrival);
   parked=remaining<=dockThreshold;
   if(parked){x=stationX;y=stationY;width=f.width;angle=-9}
   companion.style.visibility="visible";
 }
 const size=width/(companion.offsetWidth||r.width||1);
 companion.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${angle}deg) scale(${size})`;
 companion.classList.toggle("docked",!reduce.matches&&flight>.95&&arrival<.05);
 companion.classList.toggle("parked",parked);
 footerFlight.classList.toggle("arrived",parked);
 const thrust=parked?0:boost*Math.min(1,flight*1.8)*(1-arrival);
 companion.classList.toggle("warping",thrust>.025);
 if(thrust>.025)companion.style.setProperty("--warp-thrust",thrust.toFixed(3));
 else companion.style.removeProperty("--warp-thrust");
 if(activeWarp)queueCompanion();
}
function queueCompanion(){if(!shipFrame)shipFrame=requestAnimationFrame(updateCompanion)}
window.addEventListener("scroll",queueCompanion,{passive:true});
window.addEventListener("resize",queueCompanion,{passive:true});
document.addEventListener("hant:language",queueCompanion);
if(reduce.addEventListener)reduce.addEventListener("change",()=>{if(reduce.matches)stopWarp();queueCompanion()});
else if(reduce.addListener)reduce.addListener(()=>{if(reduce.matches)stopWarp();queueCompanion()});
updateCompanion();
if(document.fonts?.ready)document.fonts.ready.then(queueCompanion);
function fitPreview(){
 const device=$("#preview-device");if(device)device.style.setProperty("--preview-scale",device.clientWidth/(currentDevice==="mobile"?390:1200));
}
fitPreview();
if("ResizeObserver"in window)new ResizeObserver(fitPreview).observe($("#preview-device"));
else window.addEventListener("resize",fitPreview);
// Motion system: each element animates once when it enters the viewport.
// Content remains visible by default, even with JavaScript or motion disabled.
function scanProject(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const sweep=$(".project-sweep");
 if(!sweep?.animate)return;
 sweep.getAnimations().forEach(a=>a.cancel());
 sweep.animate([
  {transform:"translate3d(-160%,0,0) skewX(-16deg)",opacity:0},
  {transform:"translate3d(-48%,0,0) skewX(-16deg)",opacity:.66,offset:.28},
  {transform:"translate3d(245%,0,0) skewX(-16deg)",opacity:0}
 ],{duration:740,easing:"cubic-bezier(.22,.68,.25,1)"});
}
if("IntersectionObserver"in window&&!reduce.matches){
 const groups=[
  {selector:".section-head, .contact>div:first-child",kind:"title"},
  {selector:".work-image",kind:"showcase"},
  {selector:".feature-meta",kind:"rise"},
  {selector:".project-group",kind:"stack"},
  {selector:".essential, .custom-offers article",kind:"pricing"},
  {selector:".cover-wrap",kind:"cover"},
  {selector:".music-console",kind:"rise"},
  {selector:".music-prices article",kind:"pricing"},
  {selector:".process-list li",kind:"step"},
  {selector:".contact-number",kind:"contact"}
 ];
 const ob=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   const el=entry.target;
   el.classList.add("fx-seen");
   if(el.dataset.fx==="showcase")scanProject();
   ob.unobserve(el);
  })
 },{threshold:.14,rootMargin:"0px 0px -2% 0px"});
 for(const group of groups){
   $$(group.selector).forEach((el,i)=>{
    el.dataset.fx=group.kind;
    el.style.setProperty("--fx-delay",Math.min(i%3,2)*65+"ms");
    ob.observe(el);
   })
 }
}
// Highlight only the relevant navigation entry; no layout changes or scroll interception.
const navSections=$$('#nav a[href^="#"]').map(a=>({link:a,section:document.getElementById(a.getAttribute("href").slice(1))})).filter(x=>x.section);
let navFrame=0;
function updateNavHighlight(){
 navFrame=0;
 const line=Math.min(window.innerHeight*.38,210);
 let active=null;
 for(const item of navSections){const r=item.section.getBoundingClientRect();if(r.top<=line&&r.bottom>line)active=item}
 navSections.forEach(({link})=>{if(active?.link===link)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")});
}
function queueNavHighlight(){if(!navFrame)navFrame=requestAnimationFrame(updateNavHighlight)}
window.addEventListener("scroll",queueNavHighlight,{passive:true});
window.addEventListener("resize",queueNavHighlight,{passive:true});
updateNavHighlight();



// Music-responsive spectrum. Pre-analyzed PCM from the eight original MP3s;
// use the native audio clock, so seeking and playback-rate changes stay aligned.
// No AudioContext is needed and the audio signal is never intercepted.
const musicPulse={energy:0,beat:0};
(function initMusicPulse(){
 const button=$("#pulse-toggle"),label=$("#pulse-label");
 if(!button||!label)return;
 const boxes=[$(".pulse-track"),visualizer].map(el=>({el,bars:Array.from(el.children),visible:true}));
 const cache=new Map();
 let enabled=true,pending=null,frame=0,last=0,waiting=true,live=false;
 try{enabled=localStorage.getItem("hant-music-pulse")!=="0"}catch{}
 const copies={
  es:{label:"Pulso musical",static:"Pulso estático",on:"Desactivar efectos musicales",off:"Activar efectos musicales"},
  en:{label:"Music pulse",static:"Static pulse",on:"Disable music effects",off:"Enable music effects"},
  fr:{label:"Pulsation musicale",static:"Pulsation statique",on:"Désactiver les effets musicaux",off:"Activer les effets musicaux"}
 };
 function updateLabel(){
  const c=copies[lang]||copies.es,allowed=enabled&&!reduce.matches;
  button.setAttribute("aria-pressed",String(allowed));
  button.disabled=reduce.matches;
  label.textContent=reduce.matches?c.static:c.label;
  button.title=reduce.matches?c.static:allowed?c.on:c.off;
 }
 function eligible(){
  return enabled&&!reduce.matches&&!document.hidden&&!audio.paused&&!audio.ended&&!audio.seeking&&!waiting&&audio.readyState>=2;
 }
 function reset(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;last=0;musicPulse.energy=0;musicPulse.beat=0;
  if(!live)return;
  live=false;
  for(const box of boxes)box.el.classList.remove("reacting");
  soundStage.classList.remove("pulse-live");
  soundStage.style.removeProperty("--pulse-glow");
 }
 function abortPending(){
  if(pending){pending.controller.abort();pending=null}
 }
 function dataFor(slug){return cache.get(slug)}
 function requestData(){
  const slug=tracks[currentTrack].slug;
  if(dataFor(slug))return;
  if(pending?.slug===slug)return;
  abortPending();
  const controller=new AbortController(),job={slug,controller};pending=job;
  fetch("pulse/"+slug+".bin?v=1",{signal:controller.signal}).then(r=>{
   if(!r.ok)throw Error("Pulse data unavailable");return r.arrayBuffer();
  }).then(buffer=>{
   if(pending!==job)return;
   const bytes=new Uint8Array(buffer),fps=bytes[4],bands=bytes[5],stride=bands+2;
   if(bytes.length<8+stride||String.fromCharCode(...bytes.subarray(0,4))!=="HPS1"||fps!==20||bands!==24||(bytes.length-8)%stride)throw Error("Invalid pulse data");
   cache.set(slug,{bytes,fps,bands,stride,count:(bytes.length-8)/stride});
   pending=null;sync();
  }).catch(()=>{if(pending===job){pending=null;reset()}});
 }
 function render(now){
  frame=0;
  const data=dataFor(tracks[currentTrack].slug);
  if(!eligible()||!data){reset();return}
  if(!last||now-last>=32){
   const dt=last?Math.min(.12,(now-last)/1000):.04;last=now;
   const pos=Math.min(data.count-1,Math.max(0,audio.currentTime*data.fps));
   const a=Math.floor(pos),b=Math.min(data.count-1,a+1),fraction=pos-a;
   const sample=i=>(data.bytes[8+a*data.stride+i]*(1-fraction)+data.bytes[8+b*data.stride+i]*fraction)/255;
   const bass=sample(data.bands),energy=sample(data.bands+1);
   // Short, damped accents: stars surge gently instead of flashing.
   musicPulse.energy+=(energy-musicPulse.energy)*Math.min(1,dt*6);
   musicPulse.beat+=(bass-musicPulse.beat)*Math.min(1,dt*(bass>musicPulse.beat?13:5));
   for(const box of boxes){
    if(!box.visible)continue;
    const count=box.bars.length;
    for(let i=0;i<count;i++){
     // Mirrored bass-to-treble spectrum: low frequencies meet in the center.
     const distance=Math.abs((i-(count-1)/2)/((count-1)/2));
     const index=distance*(data.bands-1),lo=Math.floor(index),hi=Math.min(data.bands-1,lo+1);
     const amplitude=sample(lo)*(1-(index-lo))+sample(hi)*(index-lo);
     const level=.055+amplitude*.9;
     box.bars[i].style.setProperty("--level",level.toFixed(3));
     box.bars[i].style.setProperty("--level-opacity",(.22+amplitude*.75).toFixed(2));
    }
    box.el.classList.add("reacting");
    if(box.el===visualizer)soundStage.style.setProperty("--pulse-glow",(.04+musicPulse.energy*.15).toFixed(3));
   }
   live=true;soundStage.classList.add("pulse-live");
  }
  frame=requestAnimationFrame(render);
 }
 function sync(){
  updateLabel();
  if(!eligible()){reset();return}
  if(!dataFor(tracks[currentTrack].slug)){reset();requestData();return}
  if(!frame)frame=requestAnimationFrame(render);
 }
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{for(const e of entries){const box=boxes.find(x=>x.el===e.target);if(box)box.visible=e.isIntersecting}});
  for(const box of boxes){box.visible=false;observer.observe(box.el)}
 }
 button.hidden=false;updateLabel();
 button.addEventListener("click",()=>{
  enabled=!enabled;
  try{localStorage.setItem("hant-music-pulse",enabled?"1":"0")}catch{}
  if(!enabled)abortPending();
  sync();
 });
 audio.addEventListener("play",()=>{waiting=audio.readyState<2;if(enabled&&!reduce.matches&&!document.hidden)requestData();sync()});
 audio.addEventListener("playing",()=>{waiting=false;sync()});
 for(const event of ["waiting","seeking","pause","ended","error","emptied"]){
  audio.addEventListener(event,()=>{waiting=true;reset();if(event!=="waiting"&&event!=="seeking")abortPending()});
 }
 audio.addEventListener("seeked",()=>{waiting=audio.readyState<2;sync()});
 audio.addEventListener("canplay",()=>{if(!audio.paused){waiting=false;sync()}});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)abortPending();sync()});
 document.addEventListener("hant:language",updateLabel);
 if(reduce.addEventListener)reduce.addEventListener("change",()=>{if(reduce.matches)abortPending();sync()});
 else if(reduce.addListener)reduce.addListener(()=>{if(reduce.matches)abortPending();sync()});
})();

// Spatial flight: a lightweight, non-interactive 3D-projected star field.
// Only one canvas; independent of the document layout and existing scroll companion.
(function initStarfield(){
 const canvas=$("#travel-stars"),toggle=$("#star-toggle");
 if(!canvas||!toggle)return;
 let ctx;
 try{ctx=canvas.getContext("2d",{alpha:true})}catch{return}
 if(!ctx)return;
 let width=0,height=0,dpr=1,stars=[],raf=0,last=0,impulse=0,lastScrollY=window.scrollY,scrollAt=0,scrollSign=0,heading=0;
 let paused=false;
 try{paused=localStorage.getItem("hant-stars-paused")==="1"}catch{}
 const copy={
  es:{pause:"Pausar estrellas",resume:"Animar estrellas",reduced:"Estrellas estáticas"},
  en:{pause:"Pause stars",resume:"Animate stars",reduced:"Static stars"},
  fr:{pause:"Mettre les étoiles en pause",resume:"Animer les étoiles",reduced:"Étoiles statiques"}
 };
 const running=()=>!paused&&!reduce.matches&&!document.hidden;
 function updateToggle(){
  const label=copy[lang]||copy.es;
  toggle.textContent=reduce.matches?label.reduced:paused?label.resume:label.pause;
  toggle.disabled=reduce.matches;
 }
 function resetStar(star,initial=false){
  star.z=initial ? .20+Math.random()*.80 : .88+Math.random()*.12;
  // Seed evenly in screen space. New stars emerge towards the vanishing point.
  const spread=initial?star.z:.76;
  star.x=(Math.random()-.5)*width*spread;
  star.y=(Math.random()-.5)*height*spread;
  star.size=.68+Math.random()*.85;
  star.brightness=.39+Math.random()*.59;
  star.color=Math.random()<.105?"255,8,127":Math.random()<.30?"187,202,226":"245,246,255";
  return star;
 }
 function draw(dt,boost,staticFrame=false,hyper=0){
  const rhythm=staticFrame?0:musicPulse.beat,energy=staticFrame?0:musicPulse.energy;
  ctx.clearRect(0,0,width,height);
  // Slow interstellar drift accelerates briefly on scroll. The vanishing
  // point gently follows the direction of the companion ship.
  const cx=width*.5,cy=height*(.46+heading*.045);
  for(const star of stars){
   if(!staticFrame)star.z-=(.034+boost*.21+rhythm*.075+hyper*.48)*dt;
   if(star.z<.085){resetStar(star)}
   let x=cx+star.x/star.z,y=cy+star.y/star.z;
   if(x<-16||x>width+16||y<-16||y>height+16){
    resetStar(star);x=cx+star.x/star.z;y=cy+star.y/star.z;
   }
   const depth=1-star.z,alpha=Math.min(.97,star.brightness*(.60+depth*.40)*(1+energy*.16));
   // Nearer points lengthen into thin motion streaks under acceleration.
   const tail=star.z+(staticFrame?0:.006+boost*.067+rhythm*.025+hyper*.20)*(0.5+depth);
   let tx=cx+star.x/tail,ty=cy+star.y/tail;
   if(hyper>0){
    const length=Math.hypot(x-tx,y-ty),limit=Math.min(124,width*.19);
    if(length>limit){const factor=limit/length;tx=x+(tx-x)*factor;ty=y+(ty-y)*factor}
   }
   const radius=Math.min(1.8,star.size*(.72+depth*.68));
   ctx.fillStyle="rgba("+star.color+","+alpha.toFixed(3)+")";
   if(!staticFrame&&Math.hypot(x-tx,y-ty)>1.35){
    ctx.strokeStyle="rgba("+star.color+","+(alpha*.72).toFixed(3)+")";
    ctx.lineWidth=Math.max(.85,radius*.95);ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();
   }
   ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
  }
 }
 function size(){
  // Cap resolution and particle budget for mobile GPUs and responsive Safari.
  const rect=canvas.getBoundingClientRect();
  width=Math.max(1,Math.round(rect.width));height=Math.max(1,Math.round(rect.height));
  dpr=Math.min(window.devicePixelRatio||1,1.5);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const mobile=width<=767,count=Math.max(mobile?46:90,Math.min(mobile?70:150,Math.round(width*height/(mobile?8200:8500))));
  stars=Array.from({length:count},()=>resetStar({},true));
  draw(0,0,true);
 }
 function tick(now){
  raf=0;
  if(!running())return;
  if(!last)last=now;
  // Limit redraws to about 30 FPS and avoid jumps after a hidden tab.
  if(now-last>=1000/30){
   const dt=Math.min(.06,(now-last)/1000);last=now;
   impulse*=Math.exp(-dt*3.5);
   const hyper=warpStrength(now);
   const course=hyper>.02?(warp?.direction||scrollSign):scrollSign;
   heading+=(course*Math.min(1,impulse+hyper*.8)-heading)*Math.min(1,dt*4);
   draw(dt,impulse,false,hyper);
  }
  raf=requestAnimationFrame(tick);
 }
 function sync(){
  updateToggle();
  if(running()){
   if(!raf){last=0;raf=requestAnimationFrame(tick)}
  }else{
   if(raf)cancelAnimationFrame(raf);
   raf=0;last=0;impulse=0;heading=0;draw(0,0,true);
  }
 }
 function scrollBoost(){
  const y=window.scrollY,now=performance.now(),delta=y-lastScrollY;
  if(running()&&Math.abs(delta)>.5){
   const elapsed=Math.min(80,Math.max(12,now-scrollAt));
   impulse=Math.min(1.15,Math.max(impulse,Math.abs(delta)/elapsed*.68));
   scrollSign=delta>0?1:-1;
  }
  lastScrollY=y;scrollAt=now;
 }
 canvas.hidden=false;toggle.hidden=false;document.body.classList.add("starfield-ready");
 size();sync();
 window.addEventListener("scroll",scrollBoost,{passive:true});
 window.addEventListener("resize",size,{passive:true});
 document.addEventListener("visibilitychange",sync);
 document.addEventListener("hant:language",updateToggle);
 if(reduce.addEventListener)reduce.addEventListener("change",sync);
 else if(reduce.addListener)reduce.addListener(sync);
 toggle.addEventListener("click",()=>{
  paused=!paused;
  try{localStorage.setItem("hant-stars-paused",paused?"1":"0")}catch{}
  sync();
 });
})();
