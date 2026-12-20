# The Painted Courtyard 7.1

The release checked was `57bf458477586963`. Run `npm test` from the project root to rebuild the site and verify the entry point, all 40 published files, the five ceremonies and the closing copy.

## Content

The main invitation now carries the supplied wording. Browser checks matched the opening, couple introduction, ceremony paragraphs, Muhurtham, venue, guest note, RSVP and sign-off against the supplied text. The family card retains its wording. The Save the Date markup, all artwork, fonts, original recording and map URL match the previous edition.

## Local browser checks

- Chromium tested the production build at 320 × 568, 360 × 800, 375 × 667, 390 × 844, 412 × 915, 428 × 926, 568 × 320, 667 × 375, 844 × 390, 768 × 1024, 810 × 810, 912 × 1368, 1024 × 768, 1366 × 768, 1440 × 900 and 1920 × 1080.
- The timed playback test used a controlled browser clock at 320 × 568. It traversed the cover and all ten scenes, including longer passages, and verified the replay, images and audio cue.
- Checks on the hosted local build and offline HTML covered blocked autoplay, first tap, pause and resume, keyboard navigation, automatic date reveal, calendar download, closing, and replay.
- Calendar verification found four all-day entries on 21 February 2027 and one event on 22 February at 04:30 UTC, equivalent to 10:00 AM in Bengaluru.

Tests used emulated viewports. Physical devices, native calendar apps, external map routing and the live domain were outside this check.
