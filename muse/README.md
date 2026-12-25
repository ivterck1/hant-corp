# HANT MUSE (test draft)

Concept: neo-classical pop editorial, ivory/ink/vermilion, original generated marble art with orange ribbons and flowers.
- Continuous natural page scroll; no scene routing or scroll hijacking.
- Real portfolio screenshots and links, all existing pricing/terms, eight authorized local music demos and existing video, quote messages, ES/EN/FR. Independent code and styles; other variants remain untouched.
- Hero: full-resolution transparent WebP. Subtle floating/tilt on fine pointers, paused on inactivity/offscreen/reduced motion. The optional “Ver giro” panel loads a separate 12-frame transparent animated WebP on demand; intentionally a lower-resolution movement study, not a full-quality 3D/video hero.
- Mobile menu uses MACHINE's viewport locking; dock and music controls follow the approved POP implementation. Custom inline quote selects and sticky mobile readout use MACHINE's proven controls with a new palette.
- No autoplay audio. Test noindex retained. Shared assets and price logic are not modified.
- First draft, pending visual approval and higher-resolution animated hero if requested.

## V2
- The original 12-frame turn study now loads directly in the hero only when it is visible and motion is enabled. The high-resolution source stays available as a still fallback; the experimental 352px loop is visibly softer at desktop sizes, pending a future higher-resolution video or 3D animation.
- The female sculpture is integrated into the existing HANT SOUND player. The record itself is a keyboard-accessible play/pause button, with a rotating reflected highlight and progress indicator linked to the existing audio element. The original cover is retained as a smaller now-playing thumbnail. No new songs or playback streams are introduced.

## V3
- Preserve the original vinyl artwork and label, remove the artificial outer/center rings, and keep a subtle reflection only while the track plays. Play/pause remains interactive, with keyboard focus visible on the central label.
- The volume control is now a full-width visible row on desktop and mobile, with a mute toggle and percentage readout synchronized to the existing audio element. Shared player, tracks and other themes are unchanged.

## V4
- The museum-style sculpture is displayed exactly as illustrated. No transparent rotation layer, focus ring or transport icon is drawn on the vinyl. A single accessible button covers the artwork and a concise play/pause caption below it; focus is shown on the caption only. The existing waveform and volume control retain their behavior.

## V5
- Expanded the neoclassical editorial language to the existing gallery, web offers, quote, process, FAQ, contact and footer. Four original sculpture cutouts, with individually optimized lazy-loaded WebP assets, mark selected chapters without competing with demo thumbnails.
- Existing routes, section order, form fields, calculation logic, prices, track list, player, mobile dock, and navigation remain unchanged. New artwork is decorative and excluded from accessibility names. One-time entry animations respect reduced motion.

## V6
- Seven main section headings are revealed behind a horizontal mask, alternating from left and right once per visit. Independent gallery artwork motion and interactive feedback remain intact.
- The surrounding section and header do not translate or disappear as a whole. Uses a single heading observer and CSS animation with no additional library, reduced-motion fallback, and visible headings on browsers without scripting or clip-path.

## V6.1
- Fix: completely clipping an observed heading prevented IntersectionObserver from reporting a visible intersection. Keep every heading normally visible until its real entry, unobserve it, and then animate the mask. Titles cannot remain hidden because a reveal did not trigger.

## V7 — Closing chapters
- Editorial footer with a localized, clearly separated navigation to PULSO 99, POP and MACHINE. Each link preserves the active language and has a distinct theme accent; the fixed dock is unchanged.
- Contact collage enters once when the artwork itself is in view. The original image remains intact; no simulated independent limb or ribbon movement.
- Native accessible FAQ disclosures gain a short animated indicator and smooth opening/closing on browsers with native details-content interpolation; older browsers retain native disclosure and opening feedback.
- Process counters restored to their intended grid cells. The inherited fuchsia gradient is removed and replaced by a short vermilion rule with sequential copy reveals.
- No changes to the hero, demos, prices, quote logic, audio player, shared CSS/JS or other variants. Reduced-motion and no-script fallbacks remain visible.

## V8 — Studio services
- HANT SOUND: distinguish real selected/playing states from hover; correct the selected-track duration and video preview contrast, warm playback accents and immediate tactile feedback. Original sculpture, audio, catalogue, volume, transport and dock remain intact.
- HANT QUOTE: clear vermilion selection states, accessible persistent focus, stable native controls, and a short price-readout response triggered only when the actual estimate or extra-cost status changes. All pricing and WhatsApp logic remain unchanged.
- HANT WEB: Essential stays the lead offer, Signature uses a light editorial plaque, Experience a vermilion commission panel; remove duplicated arrow ornament and inherited pink scan lines. No additional commercial claims or price changes.
- Styles localized to these three sections; no changes to V7 closing chapters, demo links, shared assets or other versions.

## V8.1 — Mobile dock position
- Replace the fixed smallest-viewport top offset with a native fixed bottom inset for the shared mobile dock, retaining its independent horizontal grid slots, safe-area clearance and existing keyboard/menu/modal behavior. This removes the toolbar-height gap when the browser bars retract.
- Compact the mini player's pause glyph with an explicit border-box width and two 3px bars. No change to audio playback, visibility logic or shared code. Android physical-device validation remains required.

## V8.2 — Consistent pause icons
- The vinyl hint and primary music transport now use compact, centered border-box pause glyphs, matching the mini player proportions at their respective sizes. All controls retain their dimensions and playback behavior.

## V9 — Portfolio exhibition
- On wide desktop, Mireka Café is the exhibition lead and the two other live demos form a compact companion column. Original concepts retain a separate three-work gallery. Mobile stays single-column with legible full-width thumbnails.
- Each real link opens its existing demo immediately. Native focus, warm caption/arrow feedback and one-time artwork/caption entrance replace the inherited POP hover panel and whole-group animation. No added previews, new assets or links; reduced-motion and no-script fallbacks remain visible.

## V10 — First impression and editorial navigation
- The hero introduces the full-resolution original sculpture before showing the existing inline turning study. Short, nonblocking typography and artwork entrances respect reduced motion. The study stops when the mobile menu covers it; the existing pause/play control and pointer tilt remain. The 352px study is unchanged and still softer than the original artwork.
- Desktop navigation uses a more legible, consistent editorial active state. Mobile uses a compact, sculpture-accented index with the same DOM and visual order, active-section emphasis and stable full-height viewport-lock logic. The ivory #f7ecdc site header and browser theme-color remain identical in all languages. No changes to shared code, portfolio, prices, quote logic, audio or fixed dock.

## V11 — Metamorphosis experiment
- On downward scroll, the original transparent hero portrait separates into individually rotating, irregular textured pieces; upward scroll reconstructs it. Real 3D geometry is not simulated or claimed. The existing hero layout and resting motion stay unchanged.
- GSAP and ScrollTrigger 3.15.1 are vendored locally (original headers and standard-license reference retained). They load only when the artwork approaches the viewport and motion is enabled. The animation releases naturally with no pinning or scroll hijacking, uses fewer pieces and capped pixel ratio on mobile, and falls back to the original artwork if unsupported. The Motion button, reduced motion, data saver and menu state also control the effect.
- No changes to other variants, prices, music, portfolio, responsive dock, or site/browser header color. All three languages receive cache version 11.

## V12 — Clear hero
- Remove the visible motion control from the hero completely, on all viewport sizes and locales. The existing animation preference becomes a discreet, accessible footer text control. The portrait, reversible fragments, reduced-motion support and all other features are unchanged.

## V13 — Clean metamorphosis
- Remove the decorative diagonal line from the hero in all languages. The motion and layout remain untouched.
