# HANT MACHINE 2.0 (test)

Navigation is room-based and respects URL fragments and back/forward navigation.
- Entry: cinematic image (workshop.webp), independent live headline and CTAs. The hidden video element is ready for a genuine Flow video, intentionally no network request yet.
- Portfolio: real screenshots in the physical machine screen, six selectable projects, one direct demo link.
- Configurator: existing real web/music quote form, approved package conditions below it.
- Sound: all eight tracks, turntable, playlist, video, mini player, stable dock.
- Contact: WhatsApp, phone, process, FAQ. ES/EN/FR and noindex retained.

Version 1 is retained in repository history. Shared assets and POP/Pulso files are unchanged.
To add Flow later, set an actual MP4 source on #entry-video and choose appropriate responsive sources; keep the still as poster. 

The old build.py is the v1 generator; do not run it on v2. The three HTML documents and scenes.css/scenes.js are the current source of truth.

Room navigation (v2.1): native scrolling into a visible next-room boundary automatically advances with a fade. The explicit next link also works with keyboard; the footer follows the final room. Movement is skipped with reduced motion, and the scroll trigger does not fire while editing form controls or using a dialog/menu.

Room navigation (v2.2): reverse scrolling reveals the previous-room boundary and returns to the preceding room's end, with the same transition. Forward arrivals start below the previous boundary, keeping the original scene framing.

Mobile menu (v2.3): cinematic machine background, route imagery, larger type, and priority order consistent with desktop. All three locales retain working navigation. The browser theme color is set to the same #071b1d background as MACHINE's header; external browser chrome remains controlled by the browser/app.
