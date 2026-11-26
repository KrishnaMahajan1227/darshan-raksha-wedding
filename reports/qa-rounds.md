# QA rounds and evidence

## Round 1 — composition and story

Reviewed reference imagery and previous rejections. Removed repeated full-screen courtyard backdrop from the five ceremony states. Created independent optimized visuals for ceremony chapters and authored independent editorial framing. Added venue and future YouTube/video chapter to make the narrative broader than a wedding card sequence. Captured scene screenshots.

## Round 2 — component and responsive rendering

Chromium in-memory React compatibility preview run at **1440×900** and **390×844**, 11 states each. No JavaScript page errors, broken displayed images, or horizontal overflow reported. The portrait files used are byte-for-byte identical to the supplied JPG originals. Stage content is allowed to overflow internally on unusually short screens. Full browser-localhost navigation was blocked by the hosted browser environment, so components were rendered with in-memory image bindings and a React compatibility adapter. These are real Chromium screenshots, but they are not a hosted production test.

## Round 3 — content, files and feature audit

- Dates: 21 February 2027 for Haldi, Mehendi, Bangles, Sangeet; 22 February 2027 for Wedding.
- Venue: The Tamarind Tree, Bengaluru.
- Timings blank; calendar buttons disabled until valid start/end times.
- YouTube URL and MP4 supported; no video currently supplied.
- Generic invitation share via Web Share/clipboard fallback.
- No RSVP, attendance tracking or guest counting.
- `npm run check` and `npm run test` passed.
- Offline static compiler passed, and HTTP requests for HTML, JS, CSS, images, original portraits and OG artwork returned 200.

## Open verification

The standard Vite production build, real YouTube playback, screen reader behavior across assistive technologies, and physical mobile browser performance remain unverified in this environment. A live hosted domain is not configured; an absolute OG image URL depends on setting `website.siteUrl` before production deployment. Do not advertise a hosted live link until deployed and tested.
