// Localized static details and restrained one-time editorial flourishes.
(()=>{
 const translate=()=>document.querySelectorAll("[data-pop-es]").forEach(node=>{
  node.textContent=node.getAttribute("data-pop-"+document.documentElement.lang)||node.getAttribute("data-pop-es");
 });
 document.addEventListener("hant:language",translate);
 translate();
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 if("IntersectionObserver" in window&&!reduced.matches){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.closest(".section").classList.add("pop-entered");
    observer.unobserve(entry.target);
   });
  },{threshold:.12});
  document.querySelectorAll("main .section").forEach(section=>{
   const target=section.querySelector(".section-head")||section.querySelector("h2");
   if(target)observer.observe(target);
  });
 }
 const total=$("#quote-total");
 if(total&&"MutationObserver" in window&&typeof total.animate==="function"){
  let effect=null;
  const observer=new MutationObserver(()=>{
   if(reduced.matches)return;
   effect?.cancel();
   effect=total.animate([{opacity:.66,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:210,easing:"ease-out"});
  });
  observer.observe(total,{childList:true,characterData:true,subtree:true});
 }
})();
