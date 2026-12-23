"""Recreate POP previews from the approved root pages. Run from any directory."""
from pathlib import Path
from lxml import html, etree
import re, json
root=Path(__file__).resolve().parent.parent
out=root/'pop'
src=(root/'js/site.js').read_text()
# Preserve interactive features but omit Pulso 99's spatial flight and stars.
src=src[:src.index('// Decorative scrolling companion.')]+'''const reduce=matchMedia("(prefers-reduced-motion: reduce)");\n'''+src[src.index('function fitPreview()'):src.index('// Spatial flight:')]
src=src.replace('for(const sel of [".pulse-track","#visualizer"])','for(const sel of ["#visualizer"])').replace('[$(".pulse-track"),visualizer]','[visualizer]')
src=re.sub(r'"(img/|audio/|pulse/|demos/)',r'"../\1',src)
src=src.replace('localStorage.getItem("hant-music-pulse")','localStorage.getItem("hant-pop-music-pulse")').replace('localStorage.setItem("hant-music-pulse"','localStorage.setItem("hant-pop-music-pulse"')
# Additional translated POP-specific labels.
src=src.replace('en:{desktopView:', 'en:{popHead1:"WEB DESIGN",popHead2:"THAT WON’T GO",popHead3:"UNNOTICED.",popSub:"Landing pages and websites that surprise.",popCTA:"Get a website quote",popWork:"View projects",popAlt:"Visual composition of a website on a laptop and phone",popMainLabel:"Creative studio in Mexico",popVariant:"View Pulso 99",desktopView:')
src=src.replace('fr:{desktopView:', 'fr:{popHead1:"DES SITES WEB",popHead2:"QUI NE PASSENT",popHead3:"PAS INAPERÇUS.",popSub:"Landing pages et sites web qui surprennent.",popCTA:"Devis pour mon site",popWork:"Voir les projets",popAlt:"Composition visuelle d’un site sur ordinateur et téléphone",popMainLabel:"Studio créatif au Mexique",popVariant:"Voir Pulso 99",desktopView:')
# POP's six portfolio cards are now ordinary links to their demos. Remove the
# selected-project preview machinery, retaining the projects data for the hero.
project_data=json.loads(re.search(r'const projects=(\[.*?\]);\nconst messages=',src,re.S).group(1))
src=src.replace('let lang="es", currentProject=0, currentTrack=0;', 'let lang="es", currentTrack=0;')
src=src[:src.index('const deviceMedia=')]+src[src.index('const tracks='):]
src=src[:src.index('function selectProject(')]+src[src.index('function setLanguage('):]
src=src[:src.index('$$("[data-project]")')]+src[src.index('setLanguage(document.documentElement.lang||"es");'):]
src=src[:src.index('function fitPreview()')]+src[src.index('if("IntersectionObserver"in window&&!reduce.matches)'):]
src=src.replace('   if(el.dataset.fx==="showcase")scanProject();\n','')
# Update descriptive alternative text while preserving the live language switch.
src=src.replace('selectProject(currentProject,false);\n refreshTrackText();',' $$("[data-demo-project]").forEach(a=>{const p=projects[Number(a.dataset.demoProject)];if(p)a.setAttribute("aria-label",({es:"Abrir demo de ",en:"Open demo for ",fr:"Ouvrir la démo de "}[l])+p.name+({es:" (nueva pestaña)",en:" (new tab)",fr:" (nouvel onglet)"}[l]));});\n const heroArt=$("#pop-hero-art");if(heroArt)heroArt.alt=l==="es"?"Composición visual de un sitio web en computadora y celular":dictionary[l].popAlt;\n refreshTrackText();')
# POP-only stable dock controller: no shared root behavior changes.
src=src[:src.index('let miniEngaged=')]+(out/'player.js').read_text()+(out/'mini-controls.js').read_text()+src[src.index('const reduce=matchMedia'):]
# Keep the existing dataLayer event contract for direct demo links.
src+='''
// Direct portfolio demo links. Only a local analytics event; no transmission.
document.addEventListener("click",e=>{
 const link=e.target.closest?.("a[data-demo-project]");
 if(!link||e.defaultPrevented||e.button!==0||!(/^[0-5]$/.test(link.dataset.demoProject)))return;
 (window.dataLayer=window.dataLayer||[]).push({event:"hant_demo_click",site_language:lang,project_id:link.dataset.demoProject});
});
'''
# Add optional screen work carousel: visual previews only, no external navigations.
src+=(out/'hero-preview.js').read_text()
src+=(out/'vinyl.js').read_text()
src+=(out/'polish.js').read_text()
(out/'site.js').write_text(src)
seo=(root/'js/seo.js').read_text().replace('https://ivterck1.github.io/hant-corp/','https://ivterck1.github.io/hant-corp/pop/').replace('Nave espacial retro de HANT CORP','Diseño web de HANT CORP en laptop y celular').replace('HANT CORP retro spaceship','HANT CORP web design on laptop and phone').replace('Vaisseau spatial rétro de HANT CORP','Design web HANT CORP sur ordinateur et téléphone')
(out/'seo.js').write_text(seo)
locales={
'es': ['DISEÑO WEB','QUE NO PASA','DESAPERCIBIDO.','Landing pages y sitios web que sorprenden.','Cotiza tu sitio','Ver proyectos','Composición visual de un sitio web en computadora y celular','Estudio creativo en México','Ver Pulso 99'],
'en': ['WEB DESIGN','THAT WON’T GO','UNNOTICED.','Landing pages and websites that surprise.','Get a website quote','View projects','Visual composition of a website on a laptop and phone','Creative studio in Mexico','View Pulso 99'],
'fr': ['DES SITES WEB','QUI NE PASSENT','PAS INAPERÇUS.','Landing pages et sites web qui surprennent.','Devis pour mon site','Voir les projets','Composition visuelle d’un site sur ordinateur et téléphone','Studio créatif au Mexique','Voir Pulso 99'],
}
names=['popHead1','popHead2','popHead3','popSub','popCTA','popWork','popAlt','popMainLabel','popVariant']
for lang, filename in [('es','index.html'),('en','en.html'),('fr','fr.html')]:
 page=html.parse(str(root/filename)).getroot()
 head=page.find('head')
 for x in page.xpath('//*[@src or @href or @data-src or @data-poster]'):
  for attr in ['src','href','data-src','data-poster']:
   v=x.get(attr,'')
   if v.startswith(('img/','audio/','video/','fonts/','demos/','css/','js/')):x.set(attr,'../'+v)
 for x in head.xpath('./link[@href="../img/nave.webp"]'):x.getparent().remove(x)
 for x in head.xpath('./meta[@name="color-scheme" or @name="theme-color"]'):
  x.set('content','light' if x.get('name')=='color-scheme' else '#fdfbf4')
 for script in head.xpath('./script[@src]'):
  s=script.get('src')
  if s.startswith('../js/site.js'):script.set('src','site.js?v=7')
  if s.startswith('../js/seo.js'):script.set('src','seo.js?v=1')
 # POP stylesheet is loaded after shared styling. Shared assets stay at the root.
 etree.SubElement(head,'link',rel='stylesheet',href='pop.css?v=7')
 etree.SubElement(head,'link',rel='preload',href='display.woff',attrib={'as':'font','type':'font/woff','crossorigin':''})
 etree.SubElement(head,'link',rel='preload',href='hero.webp',attrib={'as':'image','fetchpriority':'high'})
 for x in head.xpath('./link[@rel="canonical" or @rel="alternate"]|./meta[@property="og:url"]'):
  attr='href' if x.tag=='link' else 'content'
  x.set(attr,x.get(attr).replace('/hant-corp/','/hant-corp/pop/'))
 for x in head.xpath('./meta[@property="og:image" or @name="twitter:image"]'):x.set('content','https://ivterck1.github.io/hant-corp/pop/hero.webp')
 for x in head.xpath('./meta[@property="og:image:width" or @property="og:image:height" or @property="og:image:alt" or @name="twitter:image:alt"]'):
  x.set('content',str(1200 if x.get('property')=='og:image:width' else 900 if x.get('property')=='og:image:height' else locales[lang][6]))
 schema=page.get_element_by_id('hant-schema')
 schema.text=schema.text.replace('/hant-corp/','/hant-corp/pop/')
 for selector in ['travel-stars','scroll-ship','footer-flight','star-toggle']:
  e=page.get_element_by_id(selector);e.getparent().remove(e)
 hero=page.get_element_by_id('inicio')
 for child in list(hero):hero.remove(child)
 hero.set('class','hero pop-hero')
 d={k:v for k,v in zip(names,locales[lang])}
 def tx(key,tag='span'):
  e=etree.Element(tag,attrib={'data-t':key,'data-es':dict(zip(names,locales['es']))[key]});e.text=d[key];return e
 layout=etree.SubElement(hero,'div',attrib={'class':'pop-hero-grid'})
 copy=etree.SubElement(layout,'div',attrib={'class':'pop-copy'})
 copy.append(tx('popMainLabel','p'));copy[-1].set('class','pop-studio')
 title=etree.SubElement(copy,'h1',attrib={'class':'pop-headline'})
 for key in names[:3]:title.append(tx(key))
 copy.append(tx('popSub','p'));copy[-1].set('class','hero-sub')
 acts=etree.SubElement(copy,'div',attrib={'class':'hero-actions'})
 a=etree.SubElement(acts,'a',attrib={'class':'button primary quote-shortcut','href':'#cotizador','data-quote-mode':'web'})
 a.append(tx('popCTA'));a[-1].tail=' ↗'
 a=etree.SubElement(acts,'a',attrib={'class':'pop-text-link','href':'#proyectos'});a.append(tx('popWork'));a[-1].tail=' ↘'
 visual=etree.SubElement(layout,'div',attrib={'class':'pop-visual'})
 artwork=etree.SubElement(visual,'div',attrib={'class':'pop-artwork'})
 etree.SubElement(artwork,'img',attrib={'id':'pop-hero-art','src':'hero.webp','alt':d['popAlt'],'width':'1200','height':'900','fetchpriority':'high','decoding':'async'})
 # Real project screenshots are projected into the device screens on request / auto rotation.
 for kind in ['desktop','mobile']:
  screen=etree.SubElement(artwork,'div',attrib={'class':'pop-screen '+kind,'aria-hidden':'true','hidden':''})
  etree.SubElement(screen,'img',attrib={'alt':'','decoding':'async'})
 controls=etree.SubElement(visual,'div',attrib={'class':'pop-preview-controls'})
 btn=etree.SubElement(controls,'button',attrib={'type':'button','id':'pop-preview-next'})
 btn.text={'es':'Siguiente diseño ↗','en':'Next design ↗','fr':'Design suivant ↗'}[lang]
 pause=etree.SubElement(controls,'button',attrib={'type':'button','id':'pop-preview-pause','aria-pressed':'false'})
 pause.text={'es':'Pausar','en':'Pause','fr':'Pause'}[lang]
 name=etree.SubElement(controls,'span',attrib={'id':'pop-preview-name','aria-live':'off'})
 name.text='HANT CORP'
 # POP-only record sleeve and independent rotating disc. Preserve the
 # original image element, fallback, caption and all playback bindings.
 cover=page.xpath('//div[@class="cover-wrap"]')[0]
 cover_img=page.get_element_by_id('track-cover')
 cover_fallback=page.get_element_by_id('track-cover-fallback')
 record_layout=etree.Element('div',attrib={'class':'pop-record-layout'})
 cover.insert(0,record_layout)
 vinyl=etree.SubElement(record_layout,'div',attrib={'class':'pop-vinyl','aria-hidden':'true'})
 etree.SubElement(vinyl,'div',attrib={'class':'pop-vinyl-disc'})
 record_layout.append(cover_img)
 record_layout.append(cover_fallback)
 # Native audio remains the fallback until the custom controller initializes.
 audio=page.get_element_by_id('audio')
 player=etree.Element('div',attrib={'id':'pop-player','class':'pop-player','role':'group','hidden':'','aria-label':{'es':'Reproductor HANT SOUND','en':'HANT SOUND player','fr':'Lecteur HANT SOUND'}[lang]})
 audio.getparent().insert(audio.getparent().index(audio)+1,player)
 controls=etree.SubElement(player,'div',attrib={'class':'pop-player-transport'})
 for ident,label in [
 ('previous',{'es':'Canción anterior','en':'Previous track','fr':'Titre précédent'}[lang]),
 ('play',{'es':'Reproducir','en':'Play','fr':'Écouter'}[lang]),
 ('next',{'es':'Siguiente canción','en':'Next track','fr':'Titre suivant'}[lang])]:
  b=etree.SubElement(controls,'button',attrib={'type':'button','id':'pop-'+ident,'class':'pop-player-button pop-'+ident,'aria-label':label,'title':label})
  etree.SubElement(b,'span',attrib={'class':'pop-player-icon','aria-hidden':'true'})
 progress=etree.SubElement(player,'div',attrib={'class':'pop-player-progress'})
 etree.SubElement(progress,'span',attrib={'id':'pop-elapsed','class':'pop-player-time'}).text='0:00'
 etree.SubElement(progress,'input',attrib={'type':'range','id':'pop-seek','min':'0','max':'1','step':'0.1','value':'0','disabled':'','aria-label':{'es':'Posición de reproducción','en':'Playback position','fr':'Position de lecture'}[lang]})
 etree.SubElement(progress,'span',attrib={'id':'pop-duration','class':'pop-player-time'}).text='2:55'
 vol=etree.SubElement(player,'div',attrib={'class':'pop-player-volume'})
 etree.SubElement(vol,'label',attrib={'for':'pop-volume'}).text='VOL'
 etree.SubElement(vol,'input',attrib={'type':'range','id':'pop-volume','min':'0','max':'100','step':'1','value':'100','aria-label':{'es':'Volumen','en':'Volume','fr':'Volume'}[lang]})
 # Compact descriptive metadata for each existing link, never a second preview.
 briefs=[
 ('Menú digital y carrito por WhatsApp.','Digital menu and WhatsApp order cart.','Menu numérique et panier WhatsApp.'),
 ('Menú digital y flujo de pedidos.','Digital menu and order flow.','Menu numérique et parcours de commande.'),
 ('Promociones y carrito de demostración.','Promotions and demo cart.','Promotions et panier de démonstration.'),
 ('Identidad gastronómica editorial.','Editorial dining identity.','Identité gastronomique éditoriale.'),
 ('Narrativa visual para turismo.','Visual storytelling for travel.','Narration visuelle pour le tourisme.'),
 ('Arquitectura, luz y diseño editorial.','Architecture, light and editorial design.','Architecture, lumière et design éditorial.')
 ]
 li=['es','en','fr'].index(lang)
 def pop_text(node,strings):
  for code,txt in zip(['es','en','fr'],strings):node.set('data-pop-'+code,txt)
  node.text=strings[li]
 # Clearer service labels, preserving existing input names and behavior.
 for label in page.xpath('//div[@class="quote-mode"]/label'):
  inp=label.xpath('./input')[0];name=label.xpath('./span')[0]
  name.set('class','pop-service-title')
  wrap=etree.Element('span',attrib={'class':'pop-service-copy'})
  label.insert(label.index(name),wrap);wrap.append(name)
  small=etree.SubElement(wrap,'small')
  pop_text(small,('Landing pages y sitios web','Landing pages and websites','Landing pages et sites web') if inp.get('value')=='web' else ('Canciones personalizadas con IA','Personalized AI songs','Chansons personnalisées avec IA'))
 # Direct links on each miniatura; no secondary preview or desktop/mobile switch.
 work=page.xpath('//div[@class="work-layout"]')[0]
 feature=work.xpath('./article[@class="work-feature"]')[0]
 work.remove(feature)
 group=work.xpath('./div[@class="work-selector"]')[0]
 group.attrib.pop('data-s-aria',None);group.attrib.pop('aria-label',None)
 for card in group.xpath('.//*[@data-project]'):
  idx=int(card.attrib.pop('data-project'))
  proj=project_data[idx]
  card.tag='a';card.set('class','work-option');card.set('href',proj['url'])
  card.set('target','_blank');card.set('rel','noopener')
  card.set('data-demo-project',str(idx))
  card.set('aria-label',{'es':'Abrir demo de ','en':'Open demo for ','fr':'Ouvrir la démo de '}[lang]+proj['name']+{'es':' (nueva pestaña)','en':' (new tab)','fr':' (nouvel onglet)'}[lang])
  for attr in ['aria-pressed','type']:card.attrib.pop(attr,None)
  image=card.find('img')
  frame=etree.Element('div',attrib={'class':'pop-card-image'})
  card.insert(0,frame);frame.append(image)
  meta=card.xpath('./span')[0]
  detail=etree.SubElement(meta,'small',attrib={'class':'pop-work-detail','id':'pop-work-detail-'+str(idx)})
  pop_text(detail,briefs[idx])
  card.set('aria-describedby',detail.get('id'))

 announce=page.get_element_by_id('project-announcement')
 announce.getparent().remove(announce)
 # One bottom dock keeps the miniplayer and the WhatsApp button on the same
 # baseline throughout mobile scroll and browser toolbar changes.
 mini=page.get_element_by_id('mini-player')
 wa=page.xpath('//a[contains(concat(" ",normalize-space(@class)," ")," floating-wa ")]')[0]
 body=mini.getparent()
 dock=etree.Element('div',attrib={'class':'pop-bottom-dock'})
 body.insert(body.index(wa),dock)
 dock.append(mini);dock.append(wa)
 # Add direct compare link just to footer; no changes to the original root.
 footer=page.xpath('//div[@class="footer-links"]')[0]
 a=etree.SubElement(footer,'a',href='../'+('' if lang=='es' else filename));a.append(tx('popVariant'))
 (out/filename).write_text(html.tostring(page,encoding='unicode',method='html',doctype='<!doctype html>')+'\n')
