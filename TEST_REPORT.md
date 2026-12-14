# Darshan & Raksha · The Painted Courtyard 6.0

The local checks used Node.js 24.24.0 and Chromium 131.0.6778.0 with Playwright on Linux. Tests used emulated screen sizes. Physical phones, Safari, embedded messaging browsers and the production domain remain unverified.

## Website and assets

The build validated 37 published files, the HTML entry point, script syntax, local paper masks and CSS assets. The supplied photo and recording have the same SHA-256 hashes as in the previous package.

The production site, the raw index.html and the separate portable HTML each displayed the opening illustration and Haldi painting. The source-only stylesheet embeds the paper masks to support local file origins. The standalone HTML loaded both cover sizes, the original photo, the music and all scene images.

Applying the new source to a copy of the original project with its older React dist folder produced a byte-identical output directory. A simulated commit appeared in version.json. A CSS change generated a new release ID. The project was tested locally. No Git push or production deployment was performed.

## Guest experience

The automatic walkthrough at 390 × 844 reached the venue in about 74 seconds. Every checkpoint showed a single active section. Replay restored the swing, lettering and configured music cue. Two early swipe requests queued a single chapter. Touch input, wheel, menu, keyboard, replay, pause, scroll reveal and the countdown were checked. Reduced motion started in manual mode and reported zero running animations.

The song played at the configured 20-second cue in an autoplay-enabled browser. With autoplay blocked, the first tap started playback. The audio control paused and resumed music. A simulated missing recording activated the external song link.

The preview film is a 25 fps browser rendering of the portrait layout with the original recording mixed from that cue. Its countdown reflects the capture date. Animation pacing on the website depends on the device and the browser.

## Layout checks

Section height, title position, action placement and page width were checked with the default text scale at 320 × 568, 360 × 740, 375 × 667, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 844 × 390, 1024 × 768, 1366 × 768, 1440 × 900 and 1920 × 1080. These layouts passed. Enlarged text or extra copy may require scrolling.

## Dates, calendar and sharing

The five time fields remain blank and display “Time to follow”. Each individual calendar file had one entry. The combined file contained all five date-only entries. A temporary configuration tested specific times, including midnight, events without an end time and an overnight finish. The downloaded calendar correctly converted those times to UTC and handled the date change. Sample times are excluded from the published schedule.

Checked the venue links, copied address, shared invitation URL, native share payload with a simulated share handler, direct wedding link, designer credit and menu. No invitations were sent.
