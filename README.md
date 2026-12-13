# Darshan & Raksha · The Courtyard

The invitation is a static website. Its source files are the deployable version. All visuals, fonts and the included instrumental are local. The invitation ends at the venue, with a single Alottt credit.

## Preview

Extract the ZIP and open index.html in a current browser. For a local server, run `python -m http.server 8000` in this folder and open http://localhost:8000/. No npm install, database or build command is required.

Tap the doors to enter, or choose Skip opening. Scroll at your own pace. Pull or tap the tassel to unroll the wedding date. The top-right menu opens a list of chapters. The top-left monogram and the return link at the venue replay the invitation. Scrolling to the very top after leaving the entrance also resets the gates, paper and music position. Deliberately pausing the music keeps it paused through replay.

## Personalise before you share

The separate Darshan_Raksha_Courtyard_Personalise.html utility creates a new deployable ZIP from this edition. Open it in a browser to add one shared portrait, a permitted song or both. It works offline. Check the crop in the frame. Select the music start time, then download the ZIP. The selected files are copied as supplied, so choose web-sized copies with any private metadata removed. The utility starts with the original settings each time. Make manual edits to the resulting ZIP after using it.

For changes by hand, edit config.js in a text editor.

- The first four celebrations are on Sunday 21 February 2027. The wedding is on Monday 22 February 2027. No start times or dress codes were confirmed. Each calendar download uses an all-day entry until you set a time. The countdown runs to the start of 22 February in Asia/Kolkata.
- Set each event's start and end as 24-hour Indian local times in HH:MM format. Use an end time later on the same date. Fill dress and colour together if a dress code is confirmed. Keep the event IDs and order unchanged. Use trusted plain text for the copy.
- The swing with two flower garlands stands in for the final portrait. To replace it, put one joint portrait inside assets/photos/ and set `photo` to its path, for example `"assets/photos/together.jpg"`. Create the folder if needed. A vertical composition around 4:5, with space above both heads, fits best. Adjust `position` to control the crop. Keep the swing file as the fallback.
- The wedding chapter and the venue use the supplied Google Maps link. Directions leave the invitation. A hosted invitation shares the current page without the chapter fragment. Set `siteUrl` to the full public HTTPS address to override it. A local preview shares the wedding details and map when a public URL is absent.
- The combined calendar includes all five ceremonies. The wedding contains the venue and the map. Individual celebrations only include their own details. If you change names or dates, also check the static description in index.html.

## Audio

This edition uses a short original instrumental, courtyard.mp3, unless you exported a personalised version with your own track. It attempts playback on load and tries again on interaction where a gesture is required. The sound control pauses or resumes the loop. Music playback depends on the browser, device and format.

The supplied YouTube Music track is available through “Our song on YouTube Music” in the menu with a 20-second start hint. Opening it pauses the local music. The destination app decides whether to honour that hint. There is no embedded video player. If the local audio fails to play because the source is missing or unsupported, a song link replaces its control.

To change the audio by hand, put your authorised MP3 or AAC-encoded M4A in assets/audio/. Set `audio` to its relative path and `localStartSeconds` to 20 for the preferred start or 0 for pre-trimmed audio. Remove unused tracks from the folder before publishing. A guest can download any public asset you host.

## Deployment

1. Extract the website ZIP. Keep index.html, style.css, the four JavaScript files and the assets directory together, preserving their names and case.
2. On Netlify, use the extracted directory as the site folder. On Vercel, choose a static project and serve this folder directly with no build command. On conventional hosting, copy the same contents into the intended web directory. The Markdown documents can stay private.
3. Open the HTTPS address in a new tab and on a phone. Check the preferred song, opening, portrait crop, dates, directions, downloads and share link. Keep the separate preview, walkthrough and personalisation page off the guest site.

## Files

- index.html and style.css define the page, stationery artwork, perspective doors and responsive layouts.
- config.js holds the editable invitation data.
- details.js draws the engraving, ceremony marks and points of light.
- invitation.js renders the copy, music, countdown, parchment, calendar and share actions.
- journey.js controls responsive image loading, chapter navigation, motion and replay.
- ASSET_CREDITS.md records sources and artwork status. TEST_REPORT.md records the release checks and their limits.
