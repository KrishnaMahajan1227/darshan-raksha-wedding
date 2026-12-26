# Darshan & Dr. Raksha · The Painted Courtyard 7.5

## Review · 26 December 2026

- The family card now shows (B.Des Product Design) below Darshan and (MD Radiologist) below Dr. Raksha. Smaller type and more space separate the family names, invitation, couple and date.
- The opening loads the full set of characters used in the names before the reveal. The cover fades from its current frame on an early tap, and the next heading uses a single animation.
- In the back pose, the second review lowers Dr. Raksha a little further than the first review. The adjustment is confined to the right side of the painting and fades out before the joined hands. The source paintings, music and chapter timings are unchanged.

Production build `0b2123592d8b72ef` passed `npm test`. Checked the three revised scenes in a local, silent preview with desktop and simulated phone layouts, including replay and comparison of the two heights. Physical devices and live hosting were outside this review.

## Earlier checks from the supplied package

Production release `8cc12e92952c74b2` passed `npm run build`, `npm test`, and the source content checks. The active production directory is `invitation-dist`.

## Invitation and reception

- The earlier card displayed each degree above the name. The current layout is documented at the top of this report.
- The wedding heading and calendar summary use Muhurtham. The #muhurtham link still opens the wedding chapter.
- The reception has a separate painting with mobile and full-size AVIF images, a WebP fallback and an embedded preview. The venue and farewell keep their original painting.
- The six individual calendar downloads and the combined download were checked in the production preview and local source. The wedding starts on 22 February 2027 at 10:00 AM IST and the reception on 26 February 2027 at 6:00 PM IST.
- The invitation share text was checked with a simulated share action. Both directions links retain their original destinations.

## Local Chromium checks

- Checked the cover and all 12 chapters at 77 simulated viewport sizes with reduced motion enabled. All 1,001 checks passed for text and control bounds. The checks also covered the degree and name alignment on the card.
- Checked the automatic sequence with a simulated clock and the final hold. Checked replay, manual navigation, music continuity and pause and resume. Motion checks used 390 × 844 and 1366 × 768 viewports.
- Checked the reception light effects and responsive image selection after orientation changes. Tested the WebP and embedded preview by simulating image request failures.

These tests used local browser previews. Physical devices, native calendar apps and live hosting were outside the test environment.
