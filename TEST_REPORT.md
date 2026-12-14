# Invitation checks · Courtyard Nocturne 3.0

The production release ID for this archive is `b275785d19678694`. Tests used Node 24.24.0 and headless Chromium 131.0.6778.0 with Playwright on Linux. This is a local test with simulated screen sizes. A physical phone, Safari, mobile in-app browsers and the public Vercel domain were not tested.

## Rendering and interaction

- Visually inspected the opening, temple, invitation, date, portrait, five events and closing at 390×844 and 1366×768. Checked the secondary event photos and the wedding in landscape. Corrected a double image of the altar and separated the wedding copy from the fire on short landscape screens.
- Measured chapter height, horizontal overflow, headings and action rows at 320×568, 360×740, 375×667, 375×812, 390×844, 430×932, 768×1024, 844×390, 1024×768, 1366×768, 1440×900 and 1920×1080. The final checks with the supplied content and default text sizes found no chapter overflow. Larger accessibility text may require scrolling.
- Played a full automatic journey through to the venue at 390×844. The last chapter remained open. The companion video is a screen recording of this run with the supplied music mixed in from its configured cue. Small scheduling and particle-count adjustments followed the recording. The HTML preview uses the final code.
- Tested opening tap, rapid successive touch swipes during a reveal, reverse swipe, chapter menu, automatic pause, replay, keyboard navigation, reduced motion and date reveal. Two early swipes queued one move. The date showed four countdown units. Checked forward and reverse wheel navigation through all sections in manual reduced-motion mode. Checked a direct wedding link both on load and when the same tab was already open.
- Verified downloads of all five individual calendars and one combined calendar with five VEVENT entries. Times remain unspecified, so the entries use all-day dates. Checked the Google Maps URL, clipboard address, clipboard link, native share payload using a simulated share handler and the Alottt link target. No messages were sent and no external route was navigated.
- Confirmed the original photo and MP3 match the supplied bytes. When audible autoplay was blocked, the first tap started playback near 20 seconds. Checked music pause, resume, replay and the external fallback link with a deliberately missing MP3. The song was not timed through a full 331-second loop.
- Opened the portable HTML from disk, activated sound and verified the portrait, all main images and all five secondary event images. No normal-path JavaScript exceptions were reported in the completed browser checks.

## Timing measurements

One paired opening test compared the root invitation in the supplied src.zip with the revised motion system before final preloading adjustments. The simulated phone used a 390×844 viewport, 4× CPU slowdown, 100 ms latency and 4 Mbps download. Automatic advances were paused for repeatability. Measurements cover 5.5 seconds from the opening trigger. Long tasks are browser main-thread observations, and frame gaps are intervals between animation callbacks.

| Observation | Original | Revised |
| --- | ---: | ---: |
| Main-thread long tasks | 22 | 6 |
| Sum of long tasks | 4,032 ms | 418 ms |
| 95th percentile frame interval | 333 ms | 83 ms |
| Largest frame interval | 600 ms | 150 ms |
| Intervals longer than 50 ms | 27 | 24 |

In a separate run without CPU throttling the revised opening had no main-thread long tasks over the sampled interval, with 9 frame intervals over 50 ms. This is one run. Host load and software rendering affect the results.

In the final unthrottled 6.3-second transition samples, Haldi had 9 intervals over 50 ms, with a maximum of 183 ms. Sangeet had 14, with a maximum of 200 ms. Both reached the second image. The site avoids the previous continuous full-screen canvas draw loop, warms the next chapter and reduces effects on constrained devices. Slowdowns are still possible during decoding, scene changes or screen recording. These samples do not establish a guaranteed frame rate on any phone.

## Build and deployment

The production build generated a release-specific URL for all 48 files in publish.json. The source page, two stylesheets and five scripts passed the local build checks. Running npm ci and npm test on a copy of the uploaded project with the ZIP contents overlaid produced the same output tree as a clean build. The old dist/index.html still existed outside the published tree. A simulated commit environment variable reached version.json, and a change to the lighting CSS produced a different release ID.

No Git push or public deployment was made. A live domain, branch configuration, build logs and actual CDN responses were unavailable. See README.md to compare the deployed release and shared URL.
