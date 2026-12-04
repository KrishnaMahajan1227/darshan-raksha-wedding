# Layout refinement — December 2026

Changes requested from screenshot review:
- Invitation shape is retained, but internal names, message, dates and venue are sized relative to the folio width so they remain within its decorative border.
- Removed centered logo from the invitation card. Opening chapter retains the centered hero mark; other chapters show it in the top-left header.
- Welcome typography reduced, grouped and spaced to prevent collision with the fixed navigation.
- Venue credits moved **below** navigation and anchored to the absolute bottom on the final chapter only.
- Venue chapter stage is shortened to accommodate the extra credits without overlaying controls.
- Narrow screens have a two-column CTA grid and responsive card scaling.

Validation completed: `node scripts/check.mjs`, `node tests/content.mjs`, `node scripts/compile-offline.cjs`. Full browser screenshot testing was attempted, but Chromium was nonresponsive in this environment; please verify in the target browsers before deployment.

Use `PREVIEW_NO_INSTALL.bat` for the included offline preview or `npm install && npm run dev` for the React source.
