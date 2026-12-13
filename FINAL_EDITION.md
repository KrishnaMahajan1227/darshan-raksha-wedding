# Royal Folio edition

Base: Royal Smooth Floral Optimized project. No changes to the original temple imagery, scalloped invitation shape, ceremony schedule, venue, or logo. The couple chapter now uses a burgundy silk-bound portrait folio, with a single placeholder and hand-drawn engraved corner details. Set `invitation.media.togetherPhoto` in `src/config/invitation.ts` to `/media/couple/together.webp` after placing your photograph in `public/media/couple/`. Rebuild if editing the offline preview.

## Performance changes
- Persistent responsive picture nodes; sequential background warm-up begins after the active image decodes. Only the selected responsive source is requested by each picture. The last available backdrop remains on screen until the new background decodes; text/navigation responds immediately even if the network is slow.
- No navigation cooldown timer; wheel events are grouped by gesture rather than blocking all input for a fixed duration. Separate horizontal navigation and native scroll when content overflows.
- Background-only opacity dissolve and small content-only reveal; no moving full-screen backgrounds, no external floral artwork, no per-frame JavaScript animation. Single persistent edge-petal overlay, with fewer petals on mobile. Respect reduced motion.
- Font stylesheet loads non-blocking; fallback fonts may appear briefly. Music stays opt-in as in the previous revision.
- Original 1600×900 desktop / 900×1600 mobile chapter backgrounds preserved byte-for-byte from the already optimized prior release.
- Final venue footer links to https://alottt.com.

## Running
`npm install` then `npm run dev` for editable Vite project. For the included precompiled preview (no installation required), run `npm run preview:offline` and open the printed localhost URL. The `dist` folder contains static preview assets. Standard production build: `npm run build` after installing dependencies.

## QA and limitations
Source/content tests and offline preview compiler passed. Headless Chromium rendered all nine chapters at 1440×900, 390×844, and 320×568 using in-memory local assets and bundled preview React runtime. Rapid seven-click navigation sequence reached the intended couple chapter without page errors; sampled requestAnimationFrame gaps in that short test: desktop max 50 ms, both mobile viewports max 17 ms (rounded). These are headless timing samples, not device FPS certification. Actual network URL navigation was blocked by browser policy in this environment, and the external Google fonts and YouTube playback were not tested. Vite production build not verified because npm dependencies are not installed. Real-device/network performance depends on device, network and hosting. No guarantee of zero dropped frames.
