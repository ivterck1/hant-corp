# HANT CORP / Pulso 99 — borrador 0.1

Landing estática de pruebas. No publicar aún en producción.

## Abrir
- Descomprime la carpeta y abre index.html directamente en el navegador (no necesita instalación).
- O ejecuta desde la carpeta: python -m http.server 8000 y visita http://localhost:8000.
- Para probar en otro dispositivo de tu red local, usa la IP de tu equipo y el puerto 8000.

## Estructura
- index.html: portada y secciones WEB, SOUND, proyectos, proceso y contacto.
- css/site.css: estilos responsivos, animación y reducción de movimiento.
- js/site.js: navegación, ES/EN/FR, selección de proyectos, WhatsApp, vuelo opcional y audio local.
- demos/: tres sitios conceptuales independientes en español, sin negocios ni reservas reales.
- img/: recursos originales generados con IA, optimizados en WebP. La vista de proyecto muestra la demo HTML real en un iframe no interactivo; se abre completa al hacer clic.
- audio/ y video/: carpetas para incorporar recursos propios.
- fonts/: subconjuntos WOFF locales de Montserrat y Space Grotesk (tipografías open source).
- robots.txt y meta robots bloquean indexación mientras se revisa el borrador.

## Nave
La nave es una imagen low-poly animada en CSS, no un modelo 3D real. Pilotar es opcional: flechas/WASD en escritorio; arrastrar en móvil. Al acercarte a un destino WEB/SOUND, navegas a esa sección. El diálogo se puede cerrar sin completar el vuelo; movimiento ambiental se desactiva mediante la preferencia de reducción de movimiento.

## Música
Usa “Probar un MP3 local” para validar el audio. No sube archivos ni los conserva después de recargar. La portada es arte conceptual. El visualizador es una animación estética, no un análisis espectral real. Falta integrar el catálogo definitivo con archivos MP3 y sus metadatos.

## Antes de producción
- Confirmar dominio y hosting; crear repositorio GitHub y pipeline de pruebas.
- Incorporar portafolio real autorizado, canciones propias, portadas y videos; confirmar licencia de uso.
- Añadir enlaces oficiales de redes y enlaces de pago reales si procede.
- Configurar GA4, eventos de conversión, Search Console, canonical, Open Graph completo, sitemap, aviso de privacidad y liberar indexación. No existen aún IDs reales.
- Verificar textos de traducción y el alcance comercial; HANT Essential incluye hasta 5 secciones, 2 rondas, un idioma, WhatsApp y redes, SEO básico; 50% anticipo, dominio/hosting independientes.
- Validación final en dispositivos reales y aprobación antes de publicar.

No hay HANT LAB, presencia del fundador ni simulador de diseño. Los demos son proyectos conceptuales y no se presentan como clientes.

La versión portátil HTML se entrega aparte del ZIP: contiene los recursos embebidos para abrirla sin descomprimir. Para editar, usar la carpeta del ZIP.

Validación inicial: sintaxis JavaScript y referencias locales/identificadores comprobados. No se pudo ejecutar Chromium en el entorno porque faltaba su binario; las pruebas visuales reales, de gestos y de audio deben realizarse en un navegador del usuario. No se ha publicado ni medido Lighthouse/Core Web Vitals.
