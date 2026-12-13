# Darshan & Raksha · The Courtyard · Release checks

13 December 2026. Tested on Linux using Playwright and headless Chromium 141.0.7390.0 with local HTTP hosting and file URLs.

## Interaction and layout

- Checked 320×568, 360×740, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080 and 844×390 viewports. The reduced-motion run covered opening, skipping, navigation and the pull-down date. It found no horizontal overflow or browser exceptions.
- Reviewed rendered images at 320×568, 390×844 and 1366×768, including the gates, invitation, parchment, portrait, five events and venue. Also checked compact landscape and the closing screen. Short viewports retain vertical scrolling when needed.
- Checked the opening and closing sequence, touch and mouse interaction, chapter jumps, forward and reverse scrolling, logo replay, venue replay, manual top reset, keyboard access to the five ceremony calendar buttons and direct chapter URLs. Tested switching orientation and motion preference during a visit.
- Downloaded the five individual and two combined calendars. Checked event counts, all-day fields, line lengths and exclusive end dates. Confirmed that directions links match the supplied Maps URL. Verified clipboard address copy and the share fallback on localhost.
- Opened the extracted package and standalone HTML. Checked that the live 3D transform runs, the scroll responds to a touch drag and all ten scenes decode. Followed the calendar actions during normal motion with a 390×844 touch viewport. Confirmed replay resets the parchment.

## Music and personalisation

- The local instrumental started automatically with permissive playback settings. Under the gesture requirement, opening the invitation started playback. Checked looping, pause, resume, replay and persistence of a manual pause.
- Confirmed the supplied YouTube Music link and 20-second hint, absence of a video iframe, pausing the instrumental on external link selection and the fallback for a missing audio file. The external app controls playback and seeking.
- Imported test MP3 and M4A files. Verified their exported bytes and configuration. Checked offset validation, both autoplay policies, 20-second looping, fade-in, pause and replay with a replacement MP3.
- Tested a portrait alone and a portrait with an M4A file. Verified the image bytes, saved focal position and local rendering of the exported site. The sample images used for these checks are excluded from the release.
- Verified ZIP integrity and matched its files byte for byte against both the release folder and the assets bundled with the personalisation utility.
- The separate 33-second walkthrough is a scripted capture of the rendered layout at 780×1688 with the included instrumental. It demonstrates the sequence. Timing measurements below come from separate real-time runs.

## Performance samples

390×844 mobile viewport, DPR 2, touch enabled, GPU disabled. The load run simulated 120 ms latency, 1.6 Mbps downstream and 0.72 Mbps upstream. Initial non-audio transfer reported by the browser was 726,264 bytes. The separate soundtrack is 1,098,188 bytes. The browser can buffer it during page load.

| Measurement | Normal CPU | 4× CPU slowdown |
|---|---:|---:|
| Largest contentful paint | 2.420 s | 2.432 s |
| Sum of unexpected layout shifts | 0.00136 | 0.00136 |
| Long tasks during load and chapter jumps, ms | 64 | 172 |
| Longest sampled interaction event | 56 ms | 64 ms |
| Opening intervals above 25 ms in 1.8 seconds | 2 of 106 | 2 of 107 |

The gate image is now requested before the courtyard behind it. A comparable earlier run had a largest contentful paint of 4.876 seconds on the normal CPU. The final measurements above include this optimisation and a lighter encoding of the same artwork. A few slow opening frames remained in the test.

A separate local run moved through all chapters over 7.2 seconds in each direction without network throttling. The table counts requestAnimationFrame callback intervals.

| CPU | Scroll | Intervals | Above 25 ms | Longest interval | Long tasks, ms |
|---|---|---:|---:|---:|---|
| Normal | To venue | 432 | 0 | 17 ms | None |
| Normal | To cover | 432 | 0 | 17 ms | None |
| 4× slowdown | To venue | 430 | 1 | 50 ms | None |
| 4× slowdown | To cover | 432 | 0 | 17 ms | None |

## Scope

These single lab runs cannot establish field INP, guarantee presented frame rates or reproduce every phone and embedded browser. A slow connection may show a soft colour preview while detailed pictures decode. Physical devices, Safari, Firefox, native share sheets, real calendar imports, external YouTube playback, Maps navigation and public hosting were outside these checks.
