# Royal Stable — Smooth Floral Performance Revision

Base: `Darshan_Raksha_Royal_Stable_No_Floral_Final.zip` (the previous stable release).

## Preserved exactly
- Nine-chapter flow and chapter labels, original temple artwork and photo slots.
- Original large scalloped wedding invitation shape and royal couple-photo frame.
- Event details, directions, calendar, sharing and final clickable Alottt (`https://alottt.com`) footer.
- Manual music control; no automatic YouTube iframe request on page load.

## Changes
- Added **CSS-only** jasmine accents and 8 softly falling dimensional petals. There is **no floral image overlay**. On phones, only 5 petals animate. Reduced-motion preferences disable the animation.
- Single floral overlay is mounted once outside the changing chapter slides (not duplicated during transitions).
- Backgrounds are still 1600x900 desktop and 900x1600 mobile, but the 18 active WebP images were re-encoded to reduce combined transfer bytes from ~4,566 KiB to ~3,541 KiB (**22.4% smaller**). Images were checked for decoding after conversion.
- Added a small LRU cache for nearby chapter images, nonblocking warm requests and idle decoding of next/previous art. Preloading no longer relies exclusively on an idle opportunity for the immediate next chapter.
- Scene change fades in 300 ms and wheel navigation throttle is 320 ms; chapter buttons respond immediately.
- Converted the CSS Google Fonts import to explicit preconnected stylesheet request, retaining `display=swap` for fallback typography.
- Added `decoding="async"`, explicit intrinsic dimensions and priority for the first scene image.

## Open the project
- Windows: double-click `PREVIEW_NO_INSTALL.bat` to serve the bundled offline preview; or run `npm run preview:offline`.
- For normal React development: `npm install`, then `npm run dev`.
- For production: `npm run build` (requires dev dependencies installed).
- To change the combined couple photo, update `togetherPhoto` in `src/config/invitation.ts`.

## Verification and limitations
- `npm run check`, `npm run test`, `npm run build:offline` passed.
- Offline preview JS syntax check passed; every WebP asset verified with Pillow.
- Standard Vite build could not be run because this environment cannot download the npm dependencies (`ENOTCACHED`).
- Headless Chromium local navigation was blocked by environment policy (`ERR_BLOCKED_BY_ADMINISTRATOR`); a successful real-device FPS or visual QA result is **not** claimed.
- Load speed also depends on deployment hosting, network, device capabilities and the optional YouTube music source.
