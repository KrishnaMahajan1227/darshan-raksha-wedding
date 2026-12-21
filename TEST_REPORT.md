# Darshan & Raksha · The Painted Courtyard 7.4

Release `46249df8b2bb8e9d` was tested locally. Run `npm test` in the project root to rebuild and check the published files and invitation markup.

## Closing

- The venue now leads straight to the farewell. The message, signatures, replay link and design credit share one centre line. The guest note appears as a single sentence on the farewell.
- Checked text bounds and alignment on 30 emulated screen sizes including 1890 × 836, 390 × 844, 320 × 568 and 568 × 320. No overlapping text or horizontal or vertical overflow appeared on the closing screen.
- Checked the Alottt credit text and its link target. Verified keyboard navigation between venue and farewell, and replay from the final screen.

## Invitation

- Compared the markup from the first invitation through the venue and the media files with the 7.3 ZIP. They are unchanged.
- Checked the 11 chapters in Chromium with reduced motion, loaded fonts and 14 emulated viewports from 320 × 568 through 1920 × 1080. No overflow was detected.
- Verified all five displayed start times, the direct link to the Muhurtham, the calendar download, first-tap audio and replay on both the locally served production build and the extracted website.
- Verified the five calendar entries. The 21 February starts are 03:30, 06:30, 09:30 and 13:00 UTC. The wedding starts on 22 February at 04:30 UTC.
- Used a controlled browser clock with audio allowed at 320 × 568. The invitation advanced from the cover through all 11 chapters in order, with one active painting per chapter and the final screen left open.

These checks cover local Chromium emulation. Physical devices, native calendar applications, external services and the production domain were outside the test.
