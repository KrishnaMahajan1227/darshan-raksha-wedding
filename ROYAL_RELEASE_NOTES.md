# Royal Heritage / Performance Revision — 4 December 2026

### Preserved
The Darshan–Dr. Raksha mark, the reference scalloped invitation card's shape, the event sequence, wedding details, one navigation bar, calendar links, venue last, and clickable Alottt website credit.

### Performance architecture
- Background transitions: 430ms opacity-only crossfade; old scene rendered briefly for continuity and promptly released.
- Gesture throttle: 330ms instead of the earlier 820–1170ms wait; nav buttons change chapter immediately.
- No permanent scaled/zooming full-screen backgrounds or viewport-wide blur filters.
- One persistent flower layer; three tiny petals; generated flower cut-outs optimised as WebP, no character-emoji flower rain.
- Third-party YouTube music deferred until guest requests playback.
- Responsive background artwork (desktop 1600×900 and mobile 900×1600) preserved.

### Visual architecture
- Invitation: the original scalloped SVG silhouette is unchanged. Enlarged folio and stronger hierarchy.
- Couple: completely new imperial folio with antique-brass edging, ornamental engraving, a single photo mat, an image-backed placeholder, and a personal plaque. It is deliberately not a second scalloped invite.
- The former layered/cascading CSS patch stack was replaced by one consistent stylesheet.
- Alottt appears below Venue navigation at bottom edge of final scene only.

### QA transparency
Static source tests, syntax compilation, CSS parse and offline preview compilation passed. Browser-level visual and interaction testing could not run in this environment (Chromium blocked navigation). Full Vite production build requires `npm install`.
