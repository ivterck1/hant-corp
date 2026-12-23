# HANT CORP — base SEO, GEO, AEO y medición
## Intenciones prioritarias (investigación cualitativa, sin volúmenes estimados)
- Diseño de landing pages en México / cuánto cuesta una landing page: servicio, Essential desde $2,500 MXN, alcance, plazos, CTA.
- Landing page con WhatsApp y diseño responsivo / sitios web personalizados: características, proyectos de prueba, Signature y Experience, cotizador.
- Canción personalizada con IA México / canción personalizada en MP3 / canción para aniversario o regalo: HANT SOUND, catálogo, precios desde $50 MXN, portada y video, revisiones.
- Las versiones EN y FR responden las mismas preguntas en su idioma. Se prioriza claridad, no densidad artificial de palabras clave.
- Las consultas descriptivas y comerciales deben llevar a una acción verificable. No se afirma disponibilidad física, reseñas, premios, clientes ni ventas reales sin evidencia.
## Implementación
HTML traducido estático en tres URLs, canonical individual, alternates recíprocos, metadatos sociales, datos estructurados Organization/WebSite/WebPage/Service y ofertas con precios mínimos reales en MXN. FAQ visible, no se promete un resultado enriquecido. OG usa provisionalmente la nave original; preparar una tarjeta social dedicada para producción.
## Lanzamiento autorizado
1. Confirmar dominio/hosting, privacidad, contacto y redes oficiales.
2. Cambiar seoBase en js/seo.js al dominio final con barra final; regenerar mediante python tools/build-locales.py (requiere Python lxml y Node).
3. Eliminar noindex,nofollow **del generador** y volver a generar las tres páginas solo con autorización. Mantener noindex de demos de prueba. Verificar enlaces, HTTPS, canonical, alternates, indexabilidad y robots.txt en la raíz del dominio.
4. Copiar tools/sitemap.xml.template como sitemap.xml, reemplazar BASE_URL y añadir la línea Sitemap en robots.txt. Enviar en Google Search Console y Bing; no incluir demos noindex.
5. Configurar analítica real (GA4/GTM) y consentimiento/privacy según proceda. Los eventos actuales son solo dataLayer local, sin transmisión ni almacenamiento de datos personales. Confirmar conversiones completadas con registro real; clic WhatsApp no equivale a prospecto recibido.
6. Medir impresiones, clics, CTR, interacción con cotizador, clics WhatsApp, prospectos reales y ventas; establecer línea base antes de fijar objetivos.
## Documentación oficial
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/crawling-indexing/block-indexing
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/appearance/structured-data/faqpage
- https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead
