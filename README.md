# HANT CORP / Pulso 99 — borrador 0.2

Landing estática de pruebas: https://ivterck1.github.io/hant-corp/ — No publicar aún en producción.

## Abrir
- Descomprime la carpeta y abre index.html directamente en el navegador (no necesita instalación).
- O ejecuta desde la carpeta: python -m http.server 8000 y visita http://localhost:8000.
- Para probar en otro dispositivo de tu red local, usa la IP de tu equipo y el puerto 8000.

## Estructura
- index.html: portada y secciones WEB, SOUND, proyectos, proceso y contacto.
- css/site.css: estilos responsivos, animación y reducción de movimiento.
- js/site.js: navegación, ES/EN/FR, selección de proyectos, WhatsApp, vuelo opcional y reproductores multimedia.
- demos/: tres sitios conceptuales independientes de la versión inicial, conservados como archivo de trabajo.
- img/: recursos originales generados con IA, optimizados en WebP. El portafolio utiliza capturas ligeras en WebP de Mireka Café, El Cangrejo Cevichero y SUSHI NGADA, con enlaces a los sitios de prueba originales.
- audio/ y video/: canción y videoclip completos de Come a Little Closer – Baila Conmigo, proporcionados por el usuario.
- fonts/: subconjuntos WOFF locales de Montserrat y Space Grotesk (tipografías open source).
- robots.txt y meta robots bloquean indexación mientras se revisa el borrador.

## Nave
La nave es una imagen low-poly animada en CSS, no un modelo 3D real. Pilotar es opcional: flechas/WASD en escritorio; arrastrar en móvil. Al acercarte a un destino WEB/SOUND, navegas a esa sección. El diálogo se puede cerrar sin completar el vuelo; movimiento ambiental se desactiva mediante la preferencia de reducción de movimiento.

## Música
Escucha la canción completa Come a Little Closer – Baila Conmigo (ivterck). La portada procede del MP3 original. El video completo se abre en un diálogo y se carga a petición; la música se pausa cuando comienza el video. El visualizador es una animación estética, no un análisis espectral real.

## Antes de producción
- Confirmar dominio y hosting; el repositorio GitHub y Pages ya están configurados para pruebas.
- Ampliar el portafolio autorizado y el catálogo cuando haya más recursos propios.
- Añadir enlaces oficiales de redes y enlaces de pago reales si procede.
- Configurar GA4, eventos de conversión, Search Console, canonical, Open Graph completo, sitemap, aviso de privacidad y liberar indexación. No existen aún IDs reales.
- Verificar textos de traducción y el alcance comercial; HANT Essential incluye hasta 5 secciones, 2 rondas, un idioma, WhatsApp y redes, SEO básico; 50% anticipo, dominio/hosting independientes.
- Validación final en dispositivos reales y aprobación antes de publicar.

No hay HANT LAB, presencia del fundador ni simulador de diseño. Los proyectos mostrados son sitios de prueba; no se presentan como clientes contratantes.

El repositorio GitHub es la fuente central del código. Los cambios en main se despliegan en el ambiente de pruebas por GitHub Pages. Se conserva noindex. Las pruebas visuales completas en dispositivos y las mediciones Lighthouse/Core Web Vitals permanecen pendientes.
