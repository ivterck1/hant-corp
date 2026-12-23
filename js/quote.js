"use strict";
// HANT QUOTE. The only fixed prices are the approved starting packages
// and the additional music revision blocks. No request is sent automatically.
(function initHantQuote(){
const form=document.getElementById("quote-form");
if(!form)return;
const $=id=>document.getElementById(id);
const wording={
 es:{
 nav:"COTIZA",heroLink:"Configurar cotización",webLink:"Configurar mi sitio",soundLink:"Configurar mi canción",
 heading:"Configura tu proyecto.",intro:"Elige lo que necesitas, consulta el precio inicial y prepara tu solicitud de WhatsApp.",service:"Servicio",package:"Paquete",chooseWeb:"Tipo de sitio",webStarting:"Desde $2,500 MXN",custom:"Por cotizar",essentialScope:"Hasta 5 secciones, 1 idioma, WhatsApp y redes, SEO básico, diseño responsivo y 2 rondas de ajustes.",signatureScope:"Diseño exclusivo, secciones, galerías, animaciones e integraciones según cotización.",experienceScope:"Narrativas visuales, experiencias inmersivas y elementos 3D a medida, según cotización.",
 goal:"Objetivo del sitio",notDefined:"Aún no lo sé",goalLeads:"Generar prospectos",goalBook:"Conseguir reservas o citas",goalSell:"Vender productos o servicios",goalCatalog:"Mostrar un catálogo",goalBrand:"Presentar mi marca o portafolio",goalOther:"Otro objetivo",
 addFeatures:"Características adicionales",addNote:"Estas opciones se cotizan según el alcance.",extraSections:"Más de 5 secciones",extraLanguages:"Más de un idioma",extraCatalog:"Catálogo o pedidos en línea",extraBooking:"Reservas o pagos",extraMotion:"Animaciones e interacciones especiales",extraHosting:"Dominio y hosting",
 business:"Nombre del negocio o proyecto (opcional)",businessShort:"Negocio o proyecto",webNotes:"Cuéntanos qué quieres crear (opcional)",webPlaceholder:"Ej. Una landing de mi restaurante con menú y reservas.",
 chooseSound:"Elige tu paquete musical",song:"Canción",cover:"Canción + portada",video:"Canción + video",songStarting:"Desde $50 MXN",coverStarting:"Desde $75 MXN",videoStarting:"Desde $300 MXN",songScope:"Canción personalizada en MP3 con 3 revisiones incluidas.",coverScope:"Canción en MP3, portada personalizada y 3 revisiones incluidas.",videoScope:"Canción en MP3, portada, video experimental corto en loop y 3 revisiones incluidas.",
 songLanguage:"Idioma de la canción",spanish:"Español",english:"Inglés",french:"Francés",otherLanguage:"Otro idioma",genre:"Estilo musical (opcional)",genreShort:"Estilo musical",genrePlaceholder:"Pop, rock, balada, electrónica…",
 revisions:"Revisiones adicionales",revisionBlock:"Bloques de 3 revisiones",revisionPrice:"$50 MXN por bloque, además de las 3 incluidas.",minus:"Quitar un bloque",plus:"Añadir un bloque",blockCount:"Número de bloques adicionales",revisionError:"Introduce un número entero de 0 a 99 bloques.",soundNotes:"¿Para quién o para qué será la canción? (opcional)",soundPlaceholder:"Ej. Una canción de aniversario; alegre, íntima y en español.",
 summary:"Tu solicitud",initial:"Precio inicial estimado desde",estimate:"Estimación",extraCost:"+ adicionales por cotizar",customNote:"El importe se define según el alcance.",base:"Precio base desde",included:"Revisiones incluidas",additional:"Revisiones adicionales",revisionWord:"revisiones",details:"Detalles",noExtras:"Ninguna seleccionada",webTerms:"Anticipo 50%. Dominio y hosting no incluidos.",customTerms:"Precio, condiciones y tiempos a confirmar según el proyecto.",soundTerms:"Pago anticipado. Entrega en MP3. 3 revisiones incluidas.",send:"Preparar solicitud por WhatsApp",estimateNote:"Estimación orientativa, no es un cobro ni una cotización definitiva. Confirmaremos el alcance contigo por WhatsApp.",preview:"Ver mensaje de WhatsApp",greeting:"Hola, HANT CORP. Quiero solicitar una cotización.",from:"Desde",unknown:"Por definir",invalid:"Revisa las revisiones adicionales",thanks:"¿Podemos confirmar el alcance y el precio final?"
 },
 en:{
 nav:"QUOTE",heroLink:"Build a quote",webLink:"Configure my website",soundLink:"Configure my song",
 heading:"Configure your project.",intro:"Choose what you need, see the starting price and prepare your WhatsApp request.",service:"Service",package:"Package",chooseWeb:"Website type",webStarting:"From $2,500 MXN",custom:"Custom quote",essentialScope:"Up to 5 sections, 1 language, WhatsApp and social links, basic SEO, responsive design and 2 rounds of revisions.",signatureScope:"Exclusive design, sections, galleries, animations and integrations quoted according to scope.",experienceScope:"Visual storytelling, immersive experiences and bespoke 3D elements, subject to quote.",
 goal:"Website goal",notDefined:"Not sure yet",goalLeads:"Generate leads",goalBook:"Get bookings or appointments",goalSell:"Sell products or services",goalCatalog:"Show a catalogue",goalBrand:"Present my brand or portfolio",goalOther:"Another goal",
 addFeatures:"Additional features",addNote:"These options are quoted according to scope.",extraSections:"More than 5 sections",extraLanguages:"More than one language",extraCatalog:"Catalogue or online ordering",extraBooking:"Bookings or payments",extraMotion:"Special animations and interactions",extraHosting:"Domain and hosting",
 business:"Business or project name (optional)",businessShort:"Business or project",webNotes:"Tell us what you want to create (optional)",webPlaceholder:"E.g. a restaurant landing page with menu and reservations.",
 chooseSound:"Choose your music package",song:"Song",cover:"Song + cover",video:"Song + video",songStarting:"From $50 MXN",coverStarting:"From $75 MXN",videoStarting:"From $300 MXN",songScope:"Personalized MP3 song with 3 revisions included.",coverScope:"MP3 song, personalized cover and 3 revisions included.",videoScope:"MP3 song, cover, short experimental video loop and 3 revisions included.",
 songLanguage:"Song language",spanish:"Spanish",english:"English",french:"French",otherLanguage:"Another language",genre:"Music style (optional)",genreShort:"Music style",genrePlaceholder:"Pop, rock, ballad, electronic…",
 revisions:"Extra revisions",revisionBlock:"Blocks of 3 revisions",revisionPrice:"$50 MXN per block, in addition to the 3 included.",minus:"Remove one block",plus:"Add one block",blockCount:"Number of extra revision blocks",revisionError:"Enter a whole number from 0 to 99 blocks.",soundNotes:"Who or what is the song for? (optional)",soundPlaceholder:"E.g. an upbeat, intimate anniversary song in Spanish.",
 summary:"Your request",initial:"Estimated starting price",estimate:"Estimate",extraCost:"+ additional features to be quoted",customNote:"Price depends on the scope.",base:"Starting base price",included:"Revisions included",additional:"Extra revisions",revisionWord:"revisions",details:"Details",noExtras:"None selected",webTerms:"50% deposit. Domain and hosting not included.",customTerms:"Price, terms and timing to be confirmed for your project.",soundTerms:"Payment in advance. MP3 delivery. 3 revisions included.",send:"Prepare request on WhatsApp",estimateNote:"Indicative estimate, not a charge or a final quote. We will confirm the scope with you on WhatsApp.",preview:"View WhatsApp message",greeting:"Hello HANT CORP, I would like to request a quote.",from:"From",unknown:"To be defined",invalid:"Check the extra revisions",thanks:"Can we confirm the scope and final price?"
 },
 fr:{
 nav:"DEVIS",heroLink:"Configurer mon devis",webLink:"Configurer mon site",soundLink:"Configurer ma chanson",
 heading:"Configurez votre projet.",intro:"Choisissez vos besoins, consultez le prix de départ et préparez votre demande sur WhatsApp.",service:"Service",package:"Formule",chooseWeb:"Type de site",webStarting:"Dès 2 500 $ MXN",custom:"Sur devis",essentialScope:"Jusqu’à 5 sections, 1 langue, WhatsApp et réseaux sociaux, SEO de base, design responsive et 2 séries de retouches.",signatureScope:"Design exclusif, sections, galeries, animations et intégrations sur devis selon le projet.",experienceScope:"Narration visuelle, expériences immersives et éléments 3D sur mesure, sur devis.",
 goal:"Objectif du site",notDefined:"À définir",goalLeads:"Générer des prospects",goalBook:"Obtenir des réservations ou rendez-vous",goalSell:"Vendre des produits ou services",goalCatalog:"Présenter un catalogue",goalBrand:"Présenter ma marque ou mon portfolio",goalOther:"Un autre objectif",
 addFeatures:"Fonctionnalités supplémentaires",addNote:"Ces options sont chiffrées selon le projet.",extraSections:"Plus de 5 sections",extraLanguages:"Plus d’une langue",extraCatalog:"Catalogue ou commandes en ligne",extraBooking:"Réservations ou paiements",extraMotion:"Animations et interactions spéciales",extraHosting:"Domaine et hébergement",
 business:"Nom de l’entreprise ou du projet (facultatif)",businessShort:"Entreprise ou projet",webNotes:"Parlez-nous de votre projet (facultatif)",webPlaceholder:"Ex. une landing page pour mon restaurant, avec menu et réservations.",
 chooseSound:"Choisissez votre formule musicale",song:"Chanson",cover:"Chanson + pochette",video:"Chanson + vidéo",songStarting:"Dès 50 $ MXN",coverStarting:"Dès 75 $ MXN",videoStarting:"Dès 300 $ MXN",songScope:"Chanson personnalisée au format MP3 avec 3 retouches incluses.",coverScope:"Chanson MP3, pochette personnalisée et 3 retouches incluses.",videoScope:"Chanson MP3, pochette, courte vidéo expérimentale en boucle et 3 retouches incluses.",
 songLanguage:"Langue de la chanson",spanish:"Espagnol",english:"Anglais",french:"Français",otherLanguage:"Une autre langue",genre:"Style musical (facultatif)",genreShort:"Style musical",genrePlaceholder:"Pop, rock, ballade, électronique…",
 revisions:"Retouches supplémentaires",revisionBlock:"Lots de 3 retouches",revisionPrice:"50 $ MXN par lot, en plus des 3 incluses.",minus:"Retirer un lot",plus:"Ajouter un lot",blockCount:"Nombre de lots de retouches supplémentaires",revisionError:"Saisissez un nombre entier de 0 à 99 lots.",soundNotes:"À qui ou à quoi sera destinée la chanson ? (facultatif)",soundPlaceholder:"Ex. une chanson d’anniversaire, joyeuse et intime, en espagnol.",
 summary:"Votre demande",initial:"Prix de départ estimé",estimate:"Estimation",extraCost:"+ options supplémentaires sur devis",customNote:"Le prix dépend du projet.",base:"Prix de base à partir de",included:"Retouches incluses",additional:"Retouches supplémentaires",revisionWord:"retouches",details:"Détails",noExtras:"Aucune sélection",webTerms:"Acompte de 50 %. Domaine et hébergement non inclus.",customTerms:"Prix, conditions et délai à confirmer selon votre projet.",soundTerms:"Paiement préalable. Livraison MP3. 3 retouches incluses.",send:"Préparer la demande sur WhatsApp",estimateNote:"Estimation indicative, ni paiement ni devis définitif. Nous confirmerons le projet avec vous sur WhatsApp.",preview:"Voir le message WhatsApp",greeting:"Bonjour HANT CORP, je souhaite demander un devis.",from:"Dès",unknown:"À définir",invalid:"Vérifiez les retouches supplémentaires",thanks:"Pouvons-nous confirmer le projet et le prix final ?"
 }
};
const approvedMusic={song:50,cover:75,video:300},webNames={essential:"Essential",signature:"Signature",experience:"Experience"};
const featureKeys={sections:"extraSections",languages:"extraLanguages",catalog:"extraCatalog",booking:"extraBooking",motion:"extraMotion",hosting:"extraHosting"};
const webFields=$("quote-web"),soundFields=$("quote-sound"),rev=$("quote-revision-count"),minus=$("quote-rev-minus"),plus=$("quote-rev-plus"),send=$("quote-send");
let lang="es",t=wording.es;
const selected=name=>form.querySelector('input[name="'+name+'"]:checked')?.value;
const selectedLabel=id=>{const el=$(id);return el.value?el.options[el.selectedIndex].textContent:t.unknown};
const clean=id=>$(id).value.trim();
const number=n=>new Intl.NumberFormat({es:"es-MX",en:"en-US",fr:"fr-FR"}[lang]).format(n);
const displayAmount=n=>lang==="fr"?number(n)+" $":"$"+number(n);
const cash=n=>displayAmount(n)+" MXN";
function write(id,value){const el=$(id);if(el.textContent!==value)el.textContent=value}
function row(label,values){
 const d=document.createElement("div"),dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=label;
 for(const value of (Array.isArray(values)?values:[values])){const p=document.createElement("p");p.textContent=value;dd.append(p)}
 d.append(dt,dd);return d;
}
function setAmount(total,info="",custom=false){
 write("quote-amount-label",custom?t.estimate:t.initial);
 write("quote-total",custom?t.custom:displayAmount(total));
 $("quote-total").classList.toggle("is-custom",custom);
 $("quote-currency").hidden=custom;
 $("quote-amount-extra").hidden=!info;write("quote-amount-extra",info);
}
function setMode(mode){
 const isWeb=mode==="web";webFields.hidden=!isWeb;webFields.disabled=!isWeb;soundFields.hidden=isWeb;soundFields.disabled=isWeb;
}
function showRequest(){
 const mode=selected("quote-mode")||"web";setMode(mode);
 const rows=[],lines=[t.greeting],service=mode==="web"?"HANT WEB":"HANT SOUND";
 const add=(label,values,include=true)=>{rows.push(row(label,values));if(include)lines.push(label+": "+(Array.isArray(values)?values.join("; "):values))};
 add(t.service,service);
 let note="",valid=true,estimate="";
 if(mode==="web"){
  const plan=selected("web-package")||"essential",name=webNames[plan],extras=Array.from(form.querySelectorAll('input[name="web-extra"]:checked'),input=>t[featureKeys[input.value]]);
  write("quote-web-scope",t[plan+"Scope"]);add(t.package,name);
  if(plan==="essential"){
   setAmount(2500,extras.length?t.extraCost:"");add(t.base,cash(2500),false);
   estimate=t.from+" "+cash(2500)+(extras.length?" "+t.extraCost:"");
   note=t.webTerms;
  }else{
   setAmount(0,t.customNote,true);estimate=t.custom;note=t.customTerms;
  }
  add(t.goal,selectedLabel("quote-goal"));
  add(t.addFeatures,extras.length?extras:t.noExtras);
  const business=clean("quote-web-name"),details=clean("quote-web-notes");
  if(business)add(t.businessShort,business);
  if(details)lines.push(t.details+": "+details);
 }else{
  const plan=selected("sound-package")||"song",base=approvedMusic[plan],blocks=Number(rev.value);
  valid=rev.value.trim()!==""&&rev.validity.valid&&Number.isSafeInteger(blocks);
  rev.setAttribute("aria-invalid",String(!valid));$("quote-revision-error").hidden=valid;
  minus.disabled=valid&&blocks<=0;plus.disabled=valid&&blocks>=99;
  write("quote-sound-scope",t[plan+"Scope"]);add(t.package,t[plan]);
  if(valid){
   const extra=blocks*50;setAmount(base+extra);
   add(t.base,cash(base),false);add(t.included,"3",false);
   add(t.additional,blocks*3+" "+t.revisionWord+(blocks?" · "+cash(extra):""));
   estimate=t.from+" "+cash(base+extra);
  }else{setAmount(0,t.invalid,true);write("quote-total","—");add(t.base,cash(base),false)}
  add(t.songLanguage,selectedLabel("quote-song-language"));
  const genre=clean("quote-genre"),details=clean("quote-sound-notes");
  if(genre)add(t.genreShort,genre);
  if(details)lines.push(t.details+": "+details);
  note=t.soundTerms;
 }
 $("quote-breakdown").replaceChildren(...rows);
 write("quote-terms",note);
 if(valid){
  lines.push(t.estimate+": "+estimate,t.thanks);
  const message=lines.join("\n");write("quote-message",message);
  send.href="https://wa.me/525531148654?text="+encodeURIComponent(message);
  send.removeAttribute("aria-disabled");send.removeAttribute("tabindex");
 }else{
  write("quote-message",t.invalid);send.removeAttribute("href");send.setAttribute("aria-disabled","true");send.setAttribute("tabindex","-1");
 }
}
function translate(){
 lang=wording[document.documentElement.lang]?document.documentElement.lang:"es";t=wording[lang];
 document.querySelectorAll("[data-q]").forEach(el=>{const value=t[el.dataset.q];if(value!==undefined)el.textContent=value});
 document.querySelectorAll("[data-q-placeholder]").forEach(el=>{el.placeholder=t[el.dataset.qPlaceholder]});
 document.querySelectorAll("[data-q-aria]").forEach(el=>{el.setAttribute("aria-label",t[el.dataset.qAria])});
 showRequest();
}
form.addEventListener("input",showRequest);
form.addEventListener("change",showRequest);
form.addEventListener("submit",event=>event.preventDefault());
function changeBlocks(delta){
 const val=Number(rev.value),current=Number.isFinite(val)?Math.trunc(val):0;
 rev.value=String(Math.max(0,Math.min(99,current+delta)));showRequest();
}
minus.addEventListener("click",()=>changeBlocks(-1));plus.addEventListener("click",()=>changeBlocks(1));
document.querySelectorAll(".quote-shortcut[data-quote-mode]").forEach(link=>link.addEventListener("click",()=>{
 const option=form.querySelector('input[name="quote-mode"][value="'+link.dataset.quoteMode+'"]');
 if(option){option.checked=true;showRequest()}
}));
document.addEventListener("hant:language",translate);
translate();
})();
