# Darshan & Dr. Raksha — Atelier Edition

## Revisions
1. Original scalloped outer card silhouette is unchanged; enlarged to use available viewport height instead of being constrained to a narrow fixed card.
2. Enlarged title, invitation copy, dates, venue with container-based sizing for responsive scaling.
3. Completely replaced double-photo Couple section with one elegant framed portrait placeholder. Set `media.togetherPhoto` in `src/config/invitation.ts` to show the final photo without changing component code.
4. Retained ceremony artwork and site navigation, current content, music controls, calendar, and bottommost Alottt credit.

## Checks
- `npm run check`: passed.
- `npm run test`: passed.
- `npm run build:offline`: passed.
- Full Vite build: blocked by missing dev dependencies in current execution environment. Run `npm install` then `npm run build` on your machine.
- Full-browser visual QA: not completed; device testing required.
