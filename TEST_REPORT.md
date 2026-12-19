# Darshan & Raksha · The Painted Courtyard 6.6

The local checks used Node.js 24.24.0 and Chromium 131.0.6778.0 with Playwright on Linux. Tests used emulated screen sizes. Physical phones, Safari, embedded messaging browsers and the production domain remain unverified.

## Opening and replay

A test server delayed the cover by 1.2 seconds, the paper mask by 1.4 seconds, the script font by 0.7 seconds and the courtyard by 4.35 seconds. An early tap kept the cover in place through the delay. The small embedded illustration appeared first. At the start of the paper transition the larger courtyard image was available. Opening, handoff and letter frames were reviewed in portrait orientation. A replay returned to the illustrated swing and restarted the configured song cue.

The swing, monogram, courtyard walk, Haldi, wedding, original framed portrait and closing courtyard assets match the 6.5 release byte for byte. The MP3 and framed JPG match the supplied files. Each of the three revised ceremonies has one WebP image and one lighting layer. A simulated 1.6-second delay on the Mehendi painting kept the previous scene visible while it loaded.

## Petals and light

At 390 × 844, a browser test sampled the petal canvas 2.49 seconds after entering each scene. Haldi, Mehendi and the wedding showed petals. The bangle ceremony, Sangeet and venue returned a completely clear canvas. The standard motion setting displayed 19 timed highlights for Bangles, 20 bulbs and three audio-driven light sources for Sangeet and four reflections on the courtyard floor. Five simulated song positions between 77.13 and 78.89 seconds produced different brightness values on the chandeliers and central backlight. Leaving Sangeet removed the active music lights. With the economy setting, 10 bulbs, two beams and all three musical sources remained active. A portrait-to-landscape rotation retained a single painting and light layer for Sangeet.

The portrait and wide layouts were visually checked with both daylight paper backgrounds and the evening colours. A simulated slow load tested the transition from the swing to the courtyard. Local timing measurements do not predict frame rates on individual phones.

## Website and assets

The build validated 38 published files, the HTML entry point, script syntax, local paper masks and CSS assets. Release ID for this build is `fc31a7f1fdef0d7a`.

The locally served production build, the raw index.html and the separate portable HTML each displayed the opening illustration and the five event scenes. The browser reported full-size artwork for each ceremony in all three modes. The source-only stylesheet embeds the paper masks to support local file origins. The standalone HTML loaded both cover sizes, the original photo, the music and all scene images.

Applying the new source to a copy of the original project with its older React dist folder produced a byte-identical output directory. A simulated commit appeared in version.json. A CSS change generated a new release ID. The project was tested locally. No Git push or production deployment was performed.

## Guest experience

The automatic walkthrough at 390 × 844 reached the venue in about 75 seconds. Every checkpoint showed a single active section. Replay restored the swing, lettering and configured music cue. Two early swipe requests queued a single chapter. Touch input, wheel, menu, keyboard, replay, pause, scroll reveal and the countdown were checked. Reduced motion started in manual mode and reported zero running animations.

The song played at the configured 20-second cue in an autoplay-enabled browser. With autoplay blocked, the first tap started playback. The audio control paused and resumed music. A simulated missing recording activated the external song link.

The preview film is a 30 fps browser rendering of the portrait layout with the original recording mixed from that cue. It hides the floating controls and uses the video clock for the song lighting. Its countdown reflects the capture date. Animation pacing on the website depends on the device and the browser.

## Layout checks

Section height, title position, action placement and page width were checked with the default text scale at 320 × 568, 360 × 740, 375 × 667, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 844 × 390, 1024 × 768, 1366 × 768, 1440 × 900 and 1920 × 1080. These layouts passed. Enlarged text or extra copy may require scrolling.

## Dates, calendar and sharing

The five time fields remain blank and display “Time to follow”. Each individual calendar file had one entry. The combined file contained all five date-only entries. A temporary configuration tested specific times, including midnight, events without an end time and an overnight finish. The downloaded calendar correctly converted those times to UTC and handled the date change. Sample times are excluded from the published schedule.

Checked the venue links, copied address, shared invitation URL, native share payload with a simulated share handler, direct wedding link, designer credit and menu. No invitations were sent.
