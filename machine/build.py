"""Build HANT MACHINE from the approved POP functional baseline, without writing to POP or Pulso."""
from pathlib import Path
from lxml import html, etree
import re
root=Path(__file__).resolve().parent.parent
out=root/'machine'
pop=root/'pop'
labels={
'es': ['FABRICAMOS','EXPERIENCIAS','DIGITALES.','Landing pages y sitios web a medida.','Estudio creativo independiente en México','Máquina de ensamblaje digital','Proyectos terminados','Ver Pulso 99','Ver HANT POP','Siguiente proyecto','Pausar','Abrir demo'],
'en': ['WE BUILD','DIGITAL','EXPERIENCES.','Custom landing pages and websites.','Independent creative studio in Mexico','Digital assembly machine','Completed projects','View Pulso 99','View HANT POP','Next project','Pause','Open demo'],
'fr': ['NOUS CRÉONS','DES EXPÉRIENCES','DIGITALES.','Landing pages et sites web sur mesure.','Studio créatif indépendant au Mexique','Machine d’assemblage numérique','Projets réalisés','Voir Pulso 99','Voir HANT POP','Projet suivant','Pause','Ouvrir la démo']}
keys=['popHead1','popHead2','popHead3','popSub','popMainLabel','popAlt','selected','popVariant']
for lang,filename in [('es','index.html'),('en','en.html'),('fr','fr.html')]:
 p=html.parse(str(pop/filename)).getroot()
 lbl=labels[lang]
 p.set('class','machine-page')
 p.get_element_by_id('inicio').set('class','hero pop-hero machine-hero')
 for x in p.xpath('//*[@data-t]'):
  k=x.get('data-t')
  if k in keys:
   i=keys.index(k);x.text=lbl[i];x.set('data-es',labels['es'][i])
 for x in p.xpath('//head/link[@href]'):
  href=x.get('href')
  if href.startswith('pop.css'):x.set('href','base.css?v=1')
  if href=='display.woff':x.set('href','../pop/display.woff')
  if href=='hero.webp':x.set('href','machine.webp')
  if 'ivterck1.github.io/hant-corp/pop/' in href:x.set('href',href.replace('/pop/','/machine/'))
 for x in p.xpath('//head/script[@src]'):
  if x.get('src').startswith('site.js'):x.set('src','site.js?v=1')
  if x.get('src').startswith('seo.js'):x.set('src','seo.js?v=1')
 for x in p.xpath('//head/meta[@content]'):
  v=x.get('content')
  if '/hant-corp/pop/' in v:x.set('content',v.replace('/pop/','/machine/').replace('/hero.webp','/machine.webp'))
  if x.get('name')=='theme-color':x.set('content','#071b1d')
  if x.get('name')=='color-scheme':x.set('content','dark')
  if x.get('property')=='og:image:width':x.set('content','1440')
  if x.get('property')=='og:image:height':x.set('content','960')
  if x.get('property')=='og:image:alt' or x.get('name')=='twitter:image:alt':x.set('content',lbl[5])
 p.get_element_by_id('hant-schema').text=p.get_element_by_id('hant-schema').text.replace('/hant-corp/pop/','/hant-corp/machine/')
 head=p.find('head'); etree.SubElement(head,'link',rel='stylesheet',href='machine.css?v=1')
 title=head.find('title'); title.text='HANT MACHINE | '+title.text
 visual=p.xpath('//div[@class="pop-visual"]')[0]
 visual.set('class','machine-visual')
 for child in list(visual):visual.remove(child)
 art=etree.SubElement(visual,'div',attrib={'class':'machine-art','id':'machine-art'})
 etree.SubElement(art,'img',attrib={'src':'machine.webp','class':'machine-photo','alt':lbl[5],'width':'1440','height':'960','fetchpriority':'high','decoding':'async'})
 stage=etree.SubElement(art,'div',attrib={'class':'machine-screen','id':'machine-screen'})
 etree.SubElement(stage,'img',attrib={'id':'machine-screen-image','src':'../img/project-sushi.webp','alt':'SUSHI NGADA','width':'1200','height':'593','decoding':'async'})
 for i in range(4):
  etree.SubElement(stage,'span',attrib={'class':'machine-part','aria-hidden':'true','style':f'--part:{i};--travel:{(-1 if i%2==0 else 1)*(20+i*12)}%'})
 etree.SubElement(stage,'span',attrib={'class':'machine-scan','aria-hidden':'true'})
 controls=etree.SubElement(visual,'div',attrib={'class':'machine-controls'})
 etree.SubElement(controls,'span',attrib={'id':'machine-project','class':'machine-project'}).text='SUSHI NGADA'
 controls2=etree.SubElement(controls,'div',attrib={'class':'machine-actions'})
 etree.SubElement(controls2,'button',type='button',id='machine-next').text=lbl[9]+' ↗'
 etree.SubElement(controls2,'button',type='button',id='machine-pause',attrib={'aria-pressed':'false'}).text=lbl[10]
 etree.SubElement(controls2,'a',href='https://ivterck1.github.io/Sushingada/',target='_blank',rel='noopener',id='machine-demo').text=lbl[11]+' ↗'
 # Highlight one authentic project and stack two smaller units on desktop.
 group=p.xpath('//div[@class="project-group-options"]')[0]
 sushi=group.xpath('./a[@data-demo-project="2"]')[0]
 group.remove(sushi);group.insert(0,sushi)
 # Analog audio deck framing around the existing functional vinyl and player.
 stage=p.xpath('//div[contains(concat(" ",normalize-space(@class)," ")," sound-stage ")]')[0]
 stage.set('class',stage.get('class')+' machine-deck')
 # Footer links to prior design variants; maintain locale.
 footer=p.xpath('//div[@class="footer-links"]')[0]
 a=etree.SubElement(footer,'a',href='../pop/'+('' if lang=='es' else filename),attrib={'data-machine-es':labels['es'][8],'data-machine-en':labels['en'][8],'data-machine-fr':labels['fr'][8]})
 a.text=lbl[8]
 (out/filename).write_text(html.tostring(p,encoding='unicode',method='html',doctype='<!doctype html>')+'\n')
# Independent CSS snapshot keeps the approved POP design unaffected by future changes.
(out/'base.css').write_text((pop/'pop.css').read_text().replace("url('display.woff')","url('../pop/display.woff')").replace('/* HANT POP. Independent editorial redesign; shared components retain behavior. */','/* Functional layout baseline snapshot for HANT MACHINE. */'))
src=(pop/'site.js').read_text()
src=src.replace((pop/'hero-preview.js').read_text(),(out/'hero-machine.js').read_text())
for lang in ['en','fr']:
 # Replace only the named locale dictionary values.
 start=src.index(lang+':{popHead1:')
 end=src.index('desktopView:',start)
 current=src[start:end]
 for i,k in enumerate(keys[:6]):
  current=re.sub(r'\b'+k+r':"[^"]*"',k+':"'+labels[lang][i]+'"',current)
 src=src[:start]+current+src[end:]
 # selected is further in the same dictionary entry.
 start=src.index(lang+':{popHead1:')
 end=src.index('};\nconst projects=',start) if lang=='fr' else src.index('\nfr:{',start)
 part=src[start:end]
 part=re.sub(r'\bselected:"[^"]*"', 'selected:"'+labels[lang][6]+'"',part)
 src=src[:start]+part+src[end:]
src=src.replace('hant-pop-music-pulse','hant-machine-music-pulse')
src=src.replace('const heroArt=$("#pop-hero-art");if(heroArt)heroArt.alt=l==="es"?"Composición visual de un sitio web en computadora y celular":dictionary[l].popAlt;', 'const heroArt=$(".machine-photo");if(heroArt)heroArt.alt=l==="es"?"Máquina de ensamblaje digital":dictionary[l].popAlt;')
# Keep all song, quote, dock and language behavior inherited from the approved baseline.
(out/'site.js').write_text(src)
(out/'seo.js').write_text((pop/'seo.js').read_text().replace('/hant-corp/pop/','/hant-corp/machine/').replace('/hero.webp','/machine.webp').replace('Diseño web de HANT CORP en laptop y celular','Máquina de ensamblaje digital HANT CORP').replace('HANT CORP web design on laptop and phone','HANT CORP digital assembly machine').replace('Design web HANT CORP sur ordinateur et téléphone','Machine d’assemblage numérique HANT CORP'))
