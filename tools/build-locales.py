#!/usr/bin/env python3
"""Generate crawlable ES/EN/FR staging pages from the Spanish source and JS translations."""
from pathlib import Path
from copy import deepcopy
from urllib.parse import quote
import subprocess
import json
from lxml import html, etree

root = Path(__file__).resolve().parent.parent
data = json.loads(subprocess.check_output(["node", "-e", r"""
const fs=require('fs'),vm=require('vm'), seo=require('./js/seo.js');
const site=fs.readFileSync('js/site.js','utf8'), q=fs.readFileSync('js/quote.js','utf8');
function extract(s,start,end){return vm.runInNewContext('('+s.split(start)[1].split(end)[0].trim().replace(/;$/,'')+')')}
console.log(JSON.stringify({
 dictionary:extract(site,'const dictionary=','\nconst projects='),
 projects:extract(site,'const projects=','\nconst messages='),
 messages:extract(site,'const messages=','\nlet lang='),
 music:extract(site,'const musicCopy=','\nfunction refreshTrackText'),
 wording:extract(q,'const wording=','\nconst approvedMusic='),
 ...seo, schemas:Object.fromEntries(['es','en','fr'].map(l=>[l,seo.seoSchema(l)])),
 urls:Object.fromEntries(['es','en','fr'].map(l=>[l,seo.seoUrl(l)]))
}))
"""], cwd=root, text=True))
source = html.document_fromstring((root / 'index.html').read_text())
paths = dict(es='index.html', en='en.html', fr='fr.html')
for idx, (lang, filename) in enumerate(paths.items()):
    page = deepcopy(source)
    page.set('lang', lang)
    head = page.find('head')
    c = data['seoLocales'][lang]
    # Use the existing Spanish markup as source of truth for visible Spanish copy.
    for node in page.xpath('//*[@data-t]'):
        key = node.get('data-t')
        original = node.get('data-es') or node.text_content().strip()
        if lang != 'es':
            node.set('data-es', original)
            node.text = data['dictionary'][lang].get(key, original)
        else:
            node.attrib.pop('data-es',None)
    for attr, mapping, target in (
        ('data-q', data['wording'][lang], None),
        ('data-q-placeholder', data['wording'][lang], 'placeholder'),
        ('data-q-aria', data['wording'][lang], 'aria-label'),
        ('data-s', data['faqCopy'][lang], None),
        ('data-s-aria', c, 'aria-label'),
    ):
        for node in page.xpath('//*[@'+attr+']'):
            value = mapping[node.get(attr)]
            if target: node.set(target, value)
            else: node.text = value
    for a in page.xpath('//*[@data-wa]'):
        msg = data['messages'][lang].get(a.get('data-wa'),data['messages'][lang]['general'])
        a.set('href','https://wa.me/525531148654?text='+quote(msg,safe=''))
    for a in page.xpath('//*[@data-lang]'):
        a.attrib.pop('aria-current',None)
        if a.get('data-lang') == lang: a.set('aria-current','page')
    p = data['projects'][0]
    for id,key in [('project-kind','kind'),('project-desc','desc')]:
        page.get_element_by_id(id).text = p[key][idx]
    music=data['music'][lang]
    page.get_element_by_id('track-list').set('aria-label',music['list'])
    page.get_element_by_id('cover-caption').text=music['original']
    page.get_element_by_id('track-cover').set('alt',music['cover']+page.get_element_by_id('track-name').text_content())
    for item in page.xpath('//*[@data-track]'):
        names=item.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," track-option-name ")]')
        if names: item.set('aria-label',music['play']+' '+names[0].text_content())
    for id,values in {
        'nav':['Navegación','Navigation','Navigation'],
        'device-switch':['Vista del proyecto','Project view','Vue du projet'],
        'project-image-link':['Abrir demostración de Mireka Café','Open Mireka Café demo','Ouvrir la démo de Mireka Café'],
        'mini-player':['Reproductor de música','Music player','Lecteur de musique'],
        'mini-play':['Reproducir','Play','Écouter'],
        'mini-close':['Cerrar reproductor','Close player','Fermer le lecteur'],
    }.items():
        page.get_element_by_id(id).set('aria-label',values[idx])
    page.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," menu-toggle ")]')[0].set('aria-label',['Abrir menú','Open menu','Ouvrir le menu'][idx])
    page.get_element_by_id('quote-total').text=['$2,500','$2,500','2 500 $'][idx]
    page.get_element_by_id('quote-send').set('href','https://wa.me/525531148654?text='+quote(data['messages'][lang]['web'],safe=''))
    # Remove generated metadata to make builds repeatable.
    for node in head.xpath('./title|./meta[@name="description" or @name="robots" or starts-with(@name,"twitter:") or starts-with(@property,"og:")]|./link[@rel="canonical" or @rel="alternate"]|./script[@id="hant-schema"]'):
        head.remove(node)
    def element(tag, **attrs):
        node=etree.Element(tag,**attrs)
        head.append(node)
        return node
    element('title').text=c['title']
    for name,content in {'description':c['description'],'robots':'noindex,nofollow','twitter:card':'summary_large_image','twitter:title':c['ogTitle'],'twitter:description':c['description'],'twitter:image':data['seoBase']+'img/nave.webp','twitter:image:alt':c['imageAlt']}.items():
        element('meta',name=name,content=content)
    for prop,content in {'og:type':'website','og:site_name':'HANT CORP','og:title':c['ogTitle'],'og:description':c['description'],'og:url':data['urls'][lang],'og:locale':c['locale'],'og:image':data['seoBase']+'img/nave.webp','og:image:width':'900','og:image:height':'600','og:image:type':'image/webp','og:image:alt':c['imageAlt']}.items():
        element('meta',property=prop,content=content)
    for other in paths:
        if other != lang: element('meta',property='og:locale:alternate',content=data['seoLocales'][other]['locale'])
    element('link',rel='canonical',href=data['urls'][lang])
    for language in paths:
        element('link',rel='alternate',hreflang=language,href=data['urls'][language])
    element('link',rel='alternate',hreflang='x-default',href=data['urls']['es'])
    element('script',type='application/ld+json',id='hant-schema').text=json.dumps(data['schemas'][lang],ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    (root / filename).write_text(html.tostring(page,encoding='unicode',method='html',doctype='<!doctype html>')+'\n',encoding='utf-8')
    print('Generated',filename)
