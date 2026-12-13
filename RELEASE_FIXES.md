# Royal Stable Restoration — December 2026

This edition returns to the **pre-floral Heritage invitation** and makes targeted stability/finish changes. It does not replace the temple imagery, ceremony copy, chapter order, reference scalloped invitation silhouette, or venue/Alottt finishing section.

## What changed

- **Removed the newly generated floral overlays entirely.** No `floral-corner.webp`, `floral-petal.webp`, animated garland, or drifting floral particle runs on any page. Existing flowers **in the scene artwork** are unchanged.
- **Removed slow chapter navigation locks.** Direct chapter-button navigation updates immediately; wheel transitions use a short guard to avoid accidentally skipping multiple chapters from a single trackpad gesture.
- **Simplified transitions** to a 350ms opacity crossfade; outgoing section reuses only the previous background image instead of rendering another full interactive page.
- **Stopped heavy background zoom, large filter animations, folio float and moving ornaments** to reduce GPU work and avoid visible judder.
- **Kept the reference scalloped ivory card at the large Heritage scale**, with no replacement silhouette.
- **Kept the single-photo royal portrait treatment** with subtle static antique-gold mat and foil detail. To add a real couple photograph, change `invitation.media.togetherPhoto` in `src/config/invitation.ts`.
- **Kept the Alottt link** at the physical bottom of the Venue chapter: `https://alottt.com`.
- **Music starts OFF by default** so the YouTube iframe does not load during initial page rendering. The visitor can start it using the existing music control; browser autoplay policies also vary.
- **Small-screen layout fixes** for 320×568 phones prevent couple portrait, welcome call-to-action and venue buttons being hidden behind bottom navigation.

## Tested here

- Content/source checks: `node scripts/check.mjs` and `node tests/content.mjs`.
- Offline preview: `node scripts/compile-offline.cjs`.
- Chromium in-memory layout/functionality checks (real mounted React components with original static assets): 1440×900, 768×1024, 390×844, 360×740 and 320×568; all nine chapters, and no JS runtime errors observed.

**Limitations:** This environment cannot run a standard Vite production build until `npm install` resolves the dependencies; live network browser navigation is blocked, so deployment timing and real-phone GPU frame rates are not certified.

## Run

**Without installation:** open `PREVIEW_NO_INSTALL.bat` on Windows, or run `node scripts/serve.mjs` and visit `http://localhost:4173`.

**Normal development:** run `npm install`, `npm run dev`.

**Production:** run `npm run build` after installing dependencies. Deploy the Vite-generated `dist/` folder, not the standalone offline preview, when practical.
