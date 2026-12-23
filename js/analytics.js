"use strict";
// Analytics-ready, not a tracking integration. This in-memory data layer sends
// nothing over the network. Configure a real container and consent before launch.
(function initHantAnalytics(){
 const queue=window.dataLayer=window.dataLayer||[];
 const modes=new Set(),played=new Set(),faqOpened=new Set();
 let videoPlayed=false;
 const getMode=()=>document.querySelector('input[name="quote-mode"]:checked')?.value==="sound"?"sound":"web";
 function emit(event,parameters={}){
  queue.push({event,site_language:["es","en","fr"].includes(document.documentElement.lang)?document.documentElement.lang:"es",...parameters});
 }
 const placement=el=>el.closest(".floating-wa")?"floating":el.closest(".mobile-nav-convert")?"mobile_menu":el.closest(".header")?"header":el.closest("#inicio")?"hero":el.closest("#web")?"web":el.closest("#sound")?"sound":el.closest("#cotizador")?"quote":el.closest("#contacto")?"contact":"other";
 function quoteParameters(){
  const mode=getMode(),selected=document.querySelector('input[name="'+(mode==="web"?"web-package":"sound-package")+'"]:checked')?.value;
  const packages=mode==="web"?["essential","signature","experience"]:["song","cover","video"];
  return {service:mode,package:packages.includes(selected)?selected:"unknown"};
 }
 function beginQuote(){
  const mode=getMode();
  if(modes.has(mode))return;
  modes.add(mode);emit("hant_quote_start",{service:mode});
 }
 // A single delegated listener means quote clicks cannot also count as generic
 // WhatsApp clicks. Never record composed messages, URLs, names, or notes.
 document.addEventListener("click",e=>{
  if(e.defaultPrevented||e.button!==0)return;
  const a=e.target.closest?.("a[href]");
  if(!a)return;
  if(a.id==="quote-send"){
   if(a.getAttribute("aria-disabled")!=="true"){
    beginQuote();emit("hant_quote_whatsapp_click",quoteParameters());
   }
   return;
  }
  if(a.hasAttribute("data-wa")){
   const key=a.dataset.wa;
   if(["general","web","signature","experience","song","cover","motion"].includes(key))emit("hant_whatsapp_click",{placement:placement(a),service:key});
   return;
  }
  if(a.matches('a[href^="tel:"]')){emit("hant_phone_click",{placement:placement(a)});return}
  if(a.id==="project-link"||a.id==="project-image-link"){
   const project=document.querySelector('[data-project][aria-pressed="true"]')?.dataset.project;
   if(/^[0-5]$/.test(project||""))emit("hant_demo_click",{project_id:project});
   return;
  }
  if(a.getAttribute("href")==="#cotizador")emit("hant_quote_open",{placement:placement(a),service:a.dataset.quoteMode==="sound"?"sound":a.dataset.quoteMode==="web"?"web":"unspecified"});
 });
 // Language links prevent default intentionally; listen directly, rather than
 // treating a language change as a navigation or a conversion.
 document.querySelectorAll("[data-lang]").forEach(a=>a.addEventListener("click",e=>{
  if(e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&["es","en","fr"].includes(a.dataset.lang))emit("hant_language_change",{language_selected:a.dataset.lang});
 }));
 const form=document.getElementById("quote-form");
 if(form){
  form.addEventListener("input",beginQuote);form.addEventListener("change",beginQuote);
  form.querySelectorAll("#quote-rev-plus,#quote-rev-minus").forEach(b=>b.addEventListener("click",beginQuote));
 }
 const audio=document.getElementById("audio");
 audio?.addEventListener("playing",()=>{
  const track=document.querySelector('.track-option[aria-pressed="true"]')?.dataset.track;
  if(!/^[0-7]$/.test(track||"")||played.has(track))return;
  played.add(track);emit("hant_audio_play",{track_id:track});
 });
 document.getElementById("music-video")?.addEventListener("playing",()=>{if(!videoPlayed){videoPlayed=true;emit("hant_video_play")}});
 document.querySelectorAll("details[data-faq]").forEach(item=>item.addEventListener("toggle",()=>{
  const id=item.dataset.faq;
  if(item.open&&!faqOpened.has(id)){faqOpened.add(id);emit("hant_faq_open",{faq_id:id})}
 }));
})();
