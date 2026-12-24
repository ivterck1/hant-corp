# HANT MACHINE 2.0 (test)

Navigation is room-based and respects URL fragments and back/forward navigation.
- Entry: responsive cinematic Flow video with a matching first-frame poster and independent live headline and CTAs.
- Portfolio: real screenshots in the physical machine screen, six selectable projects, one direct demo link.
- Configurator: existing real web/music quote form, approved package conditions below it.
- Sound: all eight tracks, turntable, playlist, video, mini player, stable dock.
- Contact: WhatsApp, phone, process, FAQ. ES/EN/FR and noindex retained.

Version 1 is retained in repository history. Shared assets and POP/Pulso files are unchanged.


The old build.py is the v1 generator; do not run it on v2. The three HTML documents and scenes.css/scenes.js are the current source of truth.

Room navigation (v2.1): native scrolling into a visible next-room boundary automatically advances with a fade. The explicit next link also works with keyboard; the footer follows the final room. Movement is skipped with reduced motion, and the scroll trigger does not fire while editing form controls or using a dialog/menu.

Room navigation (v2.2): reverse scrolling reveals the previous-room boundary and returns to the preceding room's end, with the same transition. Forward arrivals start below the previous boundary, keeping the original scene framing.

Mobile menu (v2.3): cinematic machine background, route imagery, larger type, and priority order consistent with desktop. All three locales retain working navigation. The browser theme color is set to the same #071b1d background as MACHINE's header; external browser chrome remains controlled by the browser/app.

Hero video (v2.4): original user-supplied landscape and portrait clips transcoded to silent H.264 MP4, 10 seconds, faststart, with final 0.65-second blend into the first frame. Each viewport selects just one file after page load and only in the entry room. Reduced motion and data saver retain the still; the video pauses outside the entry and on hidden tabs. The pause/play control is localized. Original workshop.webp remains available as fallback and menu background.

Scene transition (v2.5): a fast, directional orange-edged industrial shutter (200 ms cover, 260 ms reveal) runs for room boundary scroll, explicit links, menu/CTA navigation and hash history. Actual room/scroll restoration occurs only while covered. Native scrolling, keyboard links, header and fixed dock remain unchanged; reduced motion and unsupported Web Animations API fall back to instant navigation.

Scene transition (v2.6): replaces the opaque shutter with a transparent 155 ms focus/glow onset and 210 ms refocus fade. The viewport-local backdrop softly blurs at the swap, with a restrained orange edge glow. No layout movement or extra media; browsers without backdrop-filter retain the glow. Existing route and scroll behavior is preserved, including reduced-motion instant transitions.

Scene transition (v2.7): removes backdrop blur completely. Only a translucent orange edge glow remains (105 ms onset, 210 ms fade) and incoming room sections settle by 6 px in the travel direction, with 96% to 100% opacity. No solid overlay, filters or changes to the fixed dock.

Room order (v2.8): Entry → HANT WEB packages → portfolio → configurator → SOUND → contact. The existing web offer becomes an independent room before projects; the new menu link and compact mobile rows match the route sequence. The hero “View projects” and “Get a quote” shortcuts continue to link directly to their intended destinations. All package prices and terms are unchanged.

Desktop navigation (v2.9): the five room links form a continuous segmented industrial console, using the existing display typeface, subtle metal dividers, persistent orange active state and a short animated light indicator. Keyboard focus and reduced motion are supported. The mobile selector, links, locales and route JS are unchanged.

Immersive stations (v3.0): fabrication bay now combines the real project viewer, localized category and description, a physical conveyor selector and laser reveal with explicit loading/error feedback. Configuration console emphasizes real switches and the live price readout without modifying price calculations, form fields or WhatsApp messages. HANT SOUND receives an original optimized studio photograph and a rack-style playback surface; the same eight tracks, video, vinyl and mini player remain intact. Contact returns to the entry workshop photograph with a separate live telephone panel and mobile-specific composition. Room routing, header, mobile dock, package terms, existing demos and locales are preserved. All new motion respects reduced motion.

Quote selectors (v3.1): website goal and song language use custom inline listboxes styled to match the industrial palette, with the original native selects retained for the existing quote calculations and as the fallback if JavaScript is unavailable. Options, values and translations are unchanged. Selected and keyboard-active states, Arrow/Home/End/typeahead, Escape, Tab and outside-click dismissal are supported; room transitions are suppressed while a list is open. All new motion honors reduced-motion settings. No changes to the other HANT variants.

Mobile menu stability (v3.2): menu opening now freezes the background document at its actual scroll offset and fixes the header and navigation to the viewport. The navigation can scroll internally on short screens and resets to the top on each opening. Closing restores the document offset before ordinary room navigation; route-boundary gestures are briefly suppressed during restoration. The desktop navigation, mobile menu art/links and combined music/WhatsApp dock remain unchanged.

Console polish (v3.3): the mobile configurator has an in-form sticky estimate and a direct jump to the request summary. It mirrors the real quote result in ES/EN/FR (including custom quotes and extras), leaves the existing summary and WhatsApp calculation untouched, and introduces no overlapping floating controls. Brief switch/press highlights reinforce genuine actions and respect reduced motion. Removed an obsolete preload of the 124 KB workshop photograph: the responsive first-frame picture remains high-priority, while workshop.webp remains available to its existing consumers. Portfolio layout, projects, demos and controls are unchanged.
