# HANT CORP / Pulso 99 — borrador 0.13

Landing estática de pruebas: https://ivterck1.github.io/hant-corp/ — No publicar aún en producción.

## Abrir
- Descomprime la carpeta y abre index.html directamente en el navegador (no necesita instalación).
- O ejecuta desde la carpeta: python -m http.server 8000 y visita http://localhost:8000.
- Para probar en otro dispositivo de tu red local, usa la IP de tu equipo y el puerto 8000.

## Estructura
- index.html: portada y secciones WEB, SOUND, proyectos, proceso y contacto.
- css/site.css: estilos responsivos, animación y reducción de movimiento.
- js/site.js: navegación, ES/EN/FR, selección de proyectos, WhatsApp, nave acompañante y reproductores multimedia.
- demos/: tres conceptos originales seleccionables en el portafolio (Casa Loma, Ruta Centro y Patios), con vista previa y enlace a su demo.
- img/: recursos originales generados con IA, optimizados en WebP. El portafolio utiliza capturas ligeras en WebP de Mireka Café, El Cangrejo Cevichero y SUSHI NGADA, con enlaces a los sitios de prueba originales.
- audio/ y video/: ocho canciones completas y el videoclip de Come a Little Closer – Baila Conmigo, proporcionados por el usuario.
- fonts/: subconjuntos WOFF locales de Montserrat y Space Grotesk (tipografías open source).
- Meta robots noindex,nofollow en las tres versiones y demos; robots.txt permite rastreo para que los buscadores puedan leer noindex. No es un control de acceso.

## Nave
La nave low-poly acompaña el desplazamiento de la página, se reduce al salir del hero y cambia su inclinación al subir o bajar. Al llegar al footer desacelera, crece, se dirige a su estación y permanece anclada en el arco final; al subir vuelve a despegar. Es decorativa y no contiene controles ni un minijuego. La preferencia de movimiento reducido desactiva el seguimiento. El salto al hiperespacio añade un impulso breve de 560–840 ms al seleccionar destinos del menú, enlaces de servicios del hero o volver al inicio: estelas más largas, aceleración del campo estelar y una cola de propulsión de la misma nave. No intercepta enlaces ni desplaza el foco; se cancela al navegar manualmente y respeta tanto la preferencia de movimiento reducido como la pausa de estrellas. La nave conserva el estacionamiento en el hero y el footer.

## Navegación móvil
Menú de pantalla completa con transición descendente, tipografía editorial, accesos directos a inicio/contacto y cotización por WhatsApp. El encabezado conserva su color y selector ES/EN/FR. Se cierra al seleccionar una sección o pulsar Escape, bloquea el fondo mientras está abierto y respeta la preferencia de movimiento reducido. La navegación de escritorio se conserva.

## Efectos de sección
Animaciones de entrada individuales, barrido del portafolio al seleccionarlo, líneas de acento en paquetes y proceso y luz del reproductor mientras el audio está activo. Los efectos son decorativos, no bloquean el contenido, y respetan la reducción de movimiento. El header y theme-color coinciden con el fondo de la página. Fondo de estrellas 3D proyectadas sobre un solo canvas: movimiento suave, estelas y aceleración según el desplazamiento; 30 FPS aproximados y densidad reducida en móviles. El botón del pie permite pausar el movimiento, la preferencia del sistema de movimiento reducido mantiene las estrellas estáticas y la animación se detiene cuando la pestaña está oculta.

## Portafolio
Selector de escritorio y móvil para los seis proyectos. Los tres sitios de prueba usan capturas reales WebP de sus vistas móviles; los conceptos locales ajustan el viewport del iframe a 390 px. El modo inicial sigue el ancho de pantalla y la selección manual se conserva al cambiar de proyecto.

## Música
Catálogo de ocho canciones completas de ivterck con una lista de reproducción y un único reproductor. Cada pista se carga solo al solicitarla. Un minirreproductor sincronizado con el mismo audio aparece fuera de la vista del reproductor principal, permite pausar/reanudar y regresar al catálogo; cerrarlo pausa la reproducción. No se superpone al menú móvil ni al videoclip. Se conservan las portadas incluidas en los MP3; Siete años utiliza una ficha tipográfica porque el M4A no incluye portada y se convirtió a MP3 por compatibilidad. El video completo se abre en un diálogo y se carga a petición; la música se pausa cuando comienza el video. El pulso musical está sincronizado con el análisis espectral real de las ocho canciones: 24 bandas, energía y acentos graves, muestreados 20 veces por segundo. Los archivos binarios de pulse/ se cargan bajo demanda; el reloj del reproductor nativo controla el espectro de HANT SOUND, la onda del hero y las estrellas. No requiere Web Audio ni modifica la señal de audio. Puede desactivarse desde el botón Pulso musical; respeta la preferencia de movimiento reducido y se detiene al pausar, cambiar de canción, esperar datos o esconder la pestaña. El botón del footer sigue controlando el campo de estrellas independientemente. Para regenerar los datos después de añadir o editar MP3: python tools/generate-pulse.py (requiere numpy y ffmpeg).

## Cotizador HANT QUOTE
Cotizador accesible en ES/EN/FR con modalidades WEB y SOUND. Essential muestra un precio inicial desde $2,500 MXN; las funciones especiales, Signature y Experience se indican como pendientes de cotización sin inventar tarifas. La modalidad SOUND calcula el precio inicial de la canción ($50), canción con portada ($75) o canción con portada y video corto ($300), más $50 MXN por cada bloque adicional de 3 revisiones. Las 3 revisiones habituales permanecen incluidas. Incluye objetivo, características, idioma de canción, género y detalles opcionales, resumen en vivo y vista previa del mensaje. La CTA abre WhatsApp con texto preconfigurado; no cobra, envía automáticamente ni almacena datos en un servidor. Los enlaces directos existentes de WhatsApp se conservan. El selector de revisiones admite 0–99 bloques y valida cantidades inválidas.

## SEO, GEO, AEO y medición
- Tres páginas estáticas localizadas (index.html, en.html, fr.html): canonical propio, hreflang recíproco, títulos, descripciones, Open Graph y Twitter, JSON-LD Organization, WebSite, WebPage y Service con precios iniciales confirmados. Cambiar idioma actualiza la URL y el contenido sin recargar.
- FAQ de diez preguntas, agrupadas por servicio, precios, tiempos, cobertura, pagos y proceso. El contenido es visible y no promete resultados enriquecidos.
- Para regenerar traducciones y metadatos: python tools/build-locales.py (Python lxml + Node). Editar index.html, js/site.js, js/quote.js y js/seo.js como fuentes. No editar en.html/fr.html a mano.
- js/analytics.js prepara dataLayer local: hant_whatsapp_click, hant_quote_open, hant_quote_start, hant_quote_whatsapp_click, hant_demo_click, hant_phone_click, hant_audio_play, hant_video_play, hant_faq_open y hant_language_change. No carga GA4/GTM ni transmite información. No registra textos de solicitud o datos personales ni confunde clics con ventas.
- Estrategia y pasos de lanzamiento: tools/seo-plan.md; plantilla de sitemap pendiente de dominio definitivo (tools/sitemap.xml.template).

## Antes de producción
- Confirmar dominio y hosting; el repositorio GitHub y Pages ya están configurados para pruebas.
- Ampliar el portafolio autorizado y el catálogo cuando haya más recursos propios.
- Añadir enlaces oficiales de redes y enlaces de pago reales si procede.
- Configurar GA4/GTM con IDs reales, consentimiento cuando corresponda, Search Console, dominio definitivo en canonical/OG, tarjeta social dedicada, sitemap y aviso de privacidad; liberar indexación solo con autorización.
- Verificar textos de traducción y el alcance comercial; HANT Essential incluye hasta 5 secciones, 2 rondas, un idioma, WhatsApp y redes, SEO básico; 50% anticipo, dominio/hosting independientes.
- Validación final en dispositivos reales y aprobación antes de publicar.

No hay HANT LAB, presencia del fundador ni simulador de diseño. Los proyectos mostrados son sitios de prueba; no se presentan como clientes contratantes.

El repositorio GitHub es la fuente central del código. Los cambios en main se despliegan en el ambiente de pruebas por GitHub Pages. Se conserva noindex. Las pruebas visuales completas en dispositivos y las mediciones Lighthouse/Core Web Vitals permanecen pendientes.
