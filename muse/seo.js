"use strict";
// Preview URLs are intentional. Set the final domain only during authorized launch.
const seoBase="https://ivterck1.github.io/hant-corp/muse/";
const seoLocales={
 es:{title:"Diseño de landing pages en México y canciones con IA | HANT CORP",description:"Estudio creativo independiente en México. Landing pages desde $2,500 MXN y canciones personalizadas con IA desde $50 MXN. Cotiza por WhatsApp.",ogTitle:"HANT CORP | Diseño web y música que se siente",locale:"es_MX",languageLabel:"Idioma",projectLabel:"Seleccionar proyecto",floatingLabel:"Contactar por WhatsApp",phoneLabel:"Llamar al +52 55 3114 8654",imageAlt:"Escultura de mármol con flores y cintas naranjas",webService:"Diseño de landing pages y sitios web",soundService:"Creación de canciones personalizadas con IA",essential:"Landing page Essential",song:"Canción personalizada en MP3",cover:"Canción con portada",video:"Canción con portada y video corto en loop",country:"México"},
 en:{title:"Landing page design in Mexico and custom AI songs | HANT CORP",description:"Independent creative studio in Mexico. Landing pages from MXN $2,500 and personalized AI songs from MXN $50. Request a quote on WhatsApp.",ogTitle:"HANT CORP | Web design and music you can feel",locale:"en_US",languageLabel:"Language",projectLabel:"Select a project",floatingLabel:"Contact via WhatsApp",phoneLabel:"Call +52 55 3114 8654",imageAlt:"Marble sculpture with orange flowers and ribbons",webService:"Landing page and website design",soundService:"Personalized AI song creation",essential:"Essential landing page",song:"Personalized MP3 song",cover:"Song with custom cover",video:"Song with cover and short video loop",country:"Mexico"},
 fr:{title:"Création de landing pages au Mexique et chansons IA | HANT CORP",description:"Studio créatif indépendant au Mexique. Landing pages dès 2 500 $ MXN et chansons personnalisées avec l’IA dès 50 $ MXN. Devis par WhatsApp.",ogTitle:"HANT CORP | Design web et musique qui se ressent",locale:"fr_FR",languageLabel:"Langue",projectLabel:"Choisir un projet",floatingLabel:"Contacter par WhatsApp",phoneLabel:"Appeler le +52 55 3114 8654",imageAlt:"Sculpture de marbre avec fleurs et rubans orange",webService:"Création de landing pages et de sites web",soundService:"Création de chansons personnalisées avec l’IA",essential:"Landing page Essential",song:"Chanson personnalisée en MP3",cover:"Chanson avec pochette personnalisée",video:"Chanson avec pochette et courte vidéo en boucle",country:"Mexique"}
};
const faqCopy={
 es:{faqKicker:"PREGUNTAS FRECUENTES",faqHeading:"Resolvemos tus dudas.",faqIntro:"Lo que necesitas saber para contratar tu sitio web o canción personalizada.",faqLink:"Preguntas frecuentes",faqCta:"Configurar mi proyecto",
 qWebPrice:"¿Cuánto cuesta una landing page?",aWebPrice:"El paquete Essential comienza en $2,500 MXN para una landing de hasta 5 secciones y un idioma. Los proyectos Signature, Experience y las funciones especiales se cotizan según su alcance.",
 qWebIncludes:"¿Qué incluye el paquete Essential?",aWebIncludes:"Incluye diseño responsivo para celular y computadora, hasta 5 secciones, un idioma, WhatsApp y redes sociales, SEO técnico básico y dos rondas de ajustes. El dominio y el hosting no están incluidos.",
 qWebDelivery:"¿Cuánto tarda en estar lista mi landing?",aWebDelivery:"El plazo estimado de Essential es de 5 a 7 días hábiles después de recibir los materiales. Se solicita un anticipo del 50%; los tiempos de proyectos especiales se acuerdan en la cotización.",
 qWebExtras:"¿Pueden crear catálogos, reservas o sitios multilingües?",aWebExtras:"Sí. Podemos definir catálogos, pedidos en línea, reservas, varios idiomas, animaciones e integraciones según tu proyecto. Estas características se cotizan por separado cuando no forman parte del paquete acordado.",
 qCoverage:"¿Trabajan con negocios de todo México?",aCoverage:"Sí. HANT CORP es un estudio creativo independiente con cobertura en México. Puedes solicitar una cotización por WhatsApp sin importar el estado en el que esté tu negocio.",
 qSongPrice:"¿Cuánto cuesta una canción personalizada con IA?",aSongPrice:"Los precios comienzan en $50 MXN por una canción en MP3, $75 MXN con portada personalizada y $300 MXN con portada y video experimental corto en loop.",
 qSongRevisions:"¿Cuántas revisiones incluye mi canción?",aSongRevisions:"Incluye tres revisiones y entrega en MP3. Si necesitas más ajustes, puedes solicitar tres revisiones adicionales por $50 MXN, por cada bloque.",
 qSongStyle:"¿Puedo escoger el género y el idioma de mi canción?",aSongStyle:"Sí. Cuéntanos la historia, emoción o motivo de la canción y el estilo e idioma que buscas. Puedes indicar estas preferencias en el cotizador y confirmar los detalles por WhatsApp.",
 qPayment:"¿Cómo puedo pagar mi proyecto o canción?",aPayment:"Aceptamos transferencia y enlaces de pago de Mercado Pago. Essential requiere 50% de anticipo y las canciones se pagan por anticipado. Confirmamos el alcance, importe y datos de pago por WhatsApp.",
 qQuote:"¿Cómo solicito una cotización?",aQuote:"Abre HANT QUOTE, elige un paquete y las opciones que necesitas. El cotizador prepara una solicitud con un precio inicial orientativo; el precio y alcance definitivos se acuerdan por WhatsApp."},
 en:{faqKicker:"FREQUENTLY ASKED QUESTIONS",faqHeading:"Your questions, answered.",faqIntro:"What to know before ordering your website or personalized song.",faqLink:"Frequently asked questions",faqCta:"Configure my project",
 qWebPrice:"How much does a landing page cost?",aWebPrice:"Essential starts at MXN $2,500 for a landing page with up to 5 sections and one language. Signature, Experience and special features are quoted according to scope.",
 qWebIncludes:"What is included in Essential?",aWebIncludes:"It includes responsive design for mobile and desktop, up to 5 sections, one language, WhatsApp and social links, basic technical SEO, and two rounds of revisions. Domain and hosting are not included.",
 qWebDelivery:"How long does a landing page take?",aWebDelivery:"Essential takes an estimated 5 to 7 business days after we receive your materials. A 50% deposit is required; timelines for special projects are agreed during the quote.",
 qWebExtras:"Can you build catalogues, bookings or multilingual sites?",aWebExtras:"Yes. We can define catalogues, online ordering, bookings, additional languages, animations and integrations for your project. Features outside the agreed package are quoted separately.",
 qCoverage:"Do you work with businesses throughout Mexico?",aCoverage:"Yes. HANT CORP is an independent creative studio serving Mexico. You can request a quote through WhatsApp from any Mexican state.",
 qSongPrice:"How much does a personalized AI song cost?",aSongPrice:"Starting prices are MXN $50 for an MP3 song, MXN $75 with personalized cover art, and MXN $300 with a cover and short experimental video loop.",
 qSongRevisions:"How many song revisions are included?",aSongRevisions:"Three revisions and MP3 delivery are included. If you need more changes, each additional block of three revisions costs MXN $50.",
 qSongStyle:"Can I choose the genre and language of my song?",aSongStyle:"Yes. Tell us the story, feeling or occasion behind your song, and the style and language you want. Enter your preferences in the quote builder and confirm the details by WhatsApp.",
 qPayment:"How can I pay for my project or song?",aPayment:"We accept bank transfers and Mercado Pago payment links. Essential requires a 50% deposit and songs are paid in advance. Scope, price and payment details are confirmed through WhatsApp.",
 qQuote:"How do I request a quote?",aQuote:"Open HANT QUOTE, select your package and the options you need. The quote builder prepares a request with an indicative starting price; final scope and price are agreed via WhatsApp."},
 fr:{faqKicker:"QUESTIONS FRÉQUENTES",faqHeading:"Toutes vos questions.",faqIntro:"Ce qu’il faut savoir avant de commander votre site web ou votre chanson personnalisée.",faqLink:"Questions fréquentes",faqCta:"Configurer mon projet",
 qWebPrice:"Combien coûte une landing page ?",aWebPrice:"La formule Essential commence à 2 500 $ MXN pour une landing page de 5 sections maximum et une langue. Les projets Signature, Experience et les fonctionnalités spéciales sont sur devis selon le périmètre.",
 qWebIncludes:"Que comprend la formule Essential ?",aWebIncludes:"Elle comprend un design responsive pour mobile et ordinateur, jusqu’à 5 sections, une langue, WhatsApp et les réseaux sociaux, le SEO technique de base et deux séries de retouches. Le domaine et l’hébergement ne sont pas inclus.",
 qWebDelivery:"Quel est le délai de création d’une landing page ?",aWebDelivery:"Pour Essential, comptez environ 5 à 7 jours ouvrés après réception des contenus. Un acompte de 50 % est demandé ; les délais des projets spéciaux sont définis dans le devis.",
 qWebExtras:"Créez-vous des catalogues, réservations ou sites multilingues ?",aWebExtras:"Oui. Nous pouvons définir des catalogues, commandes en ligne, réservations, langues supplémentaires, animations et intégrations selon votre projet. Les options hors de la formule convenue sont chiffrées séparément.",
 qCoverage:"Travaillez-vous avec des entreprises dans tout le Mexique ?",aCoverage:"Oui. HANT CORP est un studio créatif indépendant qui travaille au Mexique. Vous pouvez demander un devis par WhatsApp quel que soit votre État au Mexique.",
 qSongPrice:"Combien coûte une chanson personnalisée avec l’IA ?",aSongPrice:"Les prix commencent à 50 $ MXN pour une chanson MP3, 75 $ MXN avec une pochette personnalisée et 300 $ MXN avec une pochette et une courte vidéo expérimentale en boucle.",
 qSongRevisions:"Combien de retouches sont incluses pour ma chanson ?",aSongRevisions:"Trois retouches et la livraison au format MP3 sont incluses. Si vous souhaitez davantage de modifications, chaque lot supplémentaire de trois retouches coûte 50 $ MXN.",
 qSongStyle:"Puis-je choisir le genre et la langue de ma chanson ?",aSongStyle:"Oui. Racontez-nous l’histoire, l’émotion ou l’occasion de la chanson, ainsi que le style et la langue souhaités. Vous pouvez indiquer vos préférences dans le configurateur et confirmer les détails par WhatsApp.",
 qPayment:"Comment payer mon projet ou ma chanson ?",aPayment:"Nous acceptons les virements et les liens de paiement Mercado Pago. Essential nécessite un acompte de 50 % et les chansons sont payées à l’avance. Le périmètre, le prix et les modalités de paiement sont confirmés par WhatsApp.",
 qQuote:"Comment demander un devis ?",aQuote:"Ouvrez HANT QUOTE, choisissez votre formule et les options souhaitées. Le configurateur prépare une demande avec un prix de départ indicatif ; le périmètre et le prix définitifs sont convenus par WhatsApp."}
};
function seoUrl(lang,base=seoBase){return base+({es:"",en:"en.html",fr:"fr.html"}[lang]||"")}
function seoSchema(lang,base=seoBase){
 const copy=seoLocales[lang],url=seoUrl(lang,base),org=base+"#organization",site=base+"#website";
 // Only confirmed services and starting prices. No unverified address, ratings, or logo.
 const offer=(name,minPrice,hash)=>({"@type":"Offer",name,url:url+hash,priceSpecification:{"@type":"PriceSpecification",minPrice,priceCurrency:"MXN"}});
 return {"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":org,name:"HANT CORP",url:base,telephone:"+525531148654",areaServed:{"@type":"Country",name:copy.country}},
  {"@type":"WebSite","@id":site,name:"HANT CORP",url:base,publisher:{"@id":org},inLanguage:["es","en","fr"]},
  {"@type":"WebPage","@id":url+"#page",url,name:copy.title,description:copy.description,inLanguage:lang,isPartOf:{"@id":site},about:[{"@id":url+"#web-service"},{"@id":url+"#sound-service"}]},
  {"@type":"Service","@id":url+"#web-service",name:copy.webService,url:url+"#web",provider:{"@id":org},areaServed:{"@type":"Country",name:copy.country},offers:[offer(copy.essential,2500,"#web")]},
  {"@type":"Service","@id":url+"#sound-service",name:copy.soundService,url:url+"#sound",provider:{"@id":org},areaServed:{"@type":"Country",name:copy.country},offers:[offer(copy.song,50,"#sound"),offer(copy.cover,75,"#sound"),offer(copy.video,300,"#sound")]}
 ]};
}
if(typeof module!=="undefined"&&module.exports)module.exports={seoBase,seoLocales,faqCopy,seoUrl,seoSchema};
if(typeof document!=="undefined"){
 const applySEO=()=>{
  const lang=seoLocales[document.documentElement.lang]?document.documentElement.lang:"es",copy=seoLocales[lang],faq=faqCopy[lang];
  const set=(selector,attr,value)=>{const el=document.querySelector(selector);if(el)el.setAttribute(attr,value)};
  document.title="HANT MUSE | "+copy.title;
  set('meta[name="description"]',"content",copy.description);
  set('meta[property="og:title"]',"content",copy.ogTitle);
  set('meta[property="og:description"]',"content",copy.description);
  set('meta[property="og:locale"]',"content",copy.locale);
  set('meta[property="og:url"]',"content",seoUrl(lang));
  set('meta[property="og:image:alt"]',"content",copy.imageAlt);
  set('meta[name="twitter:title"]',"content",copy.ogTitle);
  set('meta[name="twitter:description"]',"content",copy.description);
  set('meta[name="twitter:image:alt"]',"content",copy.imageAlt);
  set('link[rel="canonical"]',"href",seoUrl(lang));
  const alternates=Array.from(document.querySelectorAll('meta[property="og:locale:alternate"]'));
  Object.values(seoLocales).filter(x=>x!==copy).forEach((x,i)=>{if(alternates[i])alternates[i].content=x.locale});
  const schema=document.getElementById("hant-schema");if(schema)schema.textContent=JSON.stringify(seoSchema(lang));
  document.querySelectorAll("[data-s]").forEach(el=>{if(faq[el.dataset.s])el.textContent=faq[el.dataset.s]});
  document.querySelectorAll("[data-s-aria]").forEach(el=>{if(copy[el.dataset.sAria])el.setAttribute("aria-label",copy[el.dataset.sAria])});
 };
 document.addEventListener("hant:language",applySEO);applySEO();
}
