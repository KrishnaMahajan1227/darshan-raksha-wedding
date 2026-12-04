# Heritage Edition — December 2026

## Improvements
- Same original scalloped SVG invitation silhouette, now scaled toward the available viewport height and protected from navigation overlap.
- Redesigned single-photo Couple section: gilded arch frame with editorial heading and initial-based placeholder. To insert a couple portrait: place an optimized image in `public/media/couple/` and update `media.togetherPhoto` in `src/config/invitation.ts`.
- Ambient petal drift, gentle light glimmers and long soft-focus temple movement. CSS-driven, no additional media downloads; reduced-motion users receive static scenes.
- Chapter changes use soft cross-dissolves instead of vertical push transitions. Existing section-specific artworks remain; these are visually blended, not one continuous 3D camera film.
- Alottt credit exists only in Venue and links to `https://alottt.com` at the very bottom beneath navigation.

## Run
- `npm install`, `npm run dev` for editing; `npm run build` for production after installing dependencies.
- The included `dist/` contains the offline self-contained preview: run `PREVIEW_NO_INSTALL.bat` on Windows to open it. The offline preview is not a substitute for testing the production Vite bundle.

## Verification status
- Source/config checks and content tests passed.
- Offline preview transpilation passed.
- Standard production build blocked because npm dependencies were not fully available in the authoring environment.
- Browser screenshot checks attempted but browser did not finish launching; desktop/mobile visual clearance remains unverified.

## Important
- Background music autoplay is browser-dependent; modern browsers often restrict audio autoplay.
- Future combined portrait is currently a decorative placeholder, as requested.
