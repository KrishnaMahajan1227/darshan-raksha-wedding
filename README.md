# Darshan & Raksha · The Painted Courtyard 7.1

Extract the ZIP and open `index.html`. Images, fonts, music and animations are included. The website runs without external libraries. Directions and the optional YouTube Music fallback need an internet connection.

## The invitation

The celebration takes place at The Tamarind Tree in Bengaluru on 21 and 22 February 2027. Each ceremony carries its own invitation, time, venue and calendar link. The last painting brings together directions, sharing, the note to guests, RSVP wording and the couple’s closing message. RSVP is a request from the families. No contact details were supplied.

The invitation moves forward automatically. On shorter screens, long passages move up in stages, keeping the painting in view. Swiping or scrolling through the words pauses that automatic movement so guests can read at their own pace. At the end of a passage, swipe again, use the mouse wheel or press an arrow key to change chapters. Use the playback control to pause or resume automatic changes. With reduced motion enabled, guests start in manual mode. The monogram and the replay link return to the beginning. A choice to pause music is respected through replay.

The original MP3 starts at its 20-second cue with a short fade. The site asks for audible playback when it loads. If blocked by the browser, a tap, swipe or supported keypress retries it without an extra welcome screen. The music control also works directly. Sangeet lights follow accents from this recording. Ambient light continues if the song is paused.

## Schedule and text

The five events are in `config.js`. Muhurtham is set to **10:00 AM IST, Monday 22 February 2027**. The four events on Sunday are marked “Time to be announced” and download as all-day entries until times are confirmed.

- Set `start` and optional `end` in 24-hour India time, for example `start:"16:30"`. Leaving the end blank avoids inventing a duration. An end earlier than the start is interpreted as the following day.
- Changes to start times appear on screen and in newly downloaded calendars. Previously saved calendars and the standalone HTML preview keep their original contents.
- Edit the ceremony paragraphs and Muhurtham wording in `config.js`. The opening, celebrations, venue, guest note and closing copy are in `index.html`. The family wording is in `invitation.js`.
- For motion timing, edit `timing` in `config.js`. The individual light placements in `atmosphere.js` track the painted objects. Review the coordinates if you change an image.
- The countdown is to the beginning of the wedding day in India. The timed wedding calendar entry is for the Muhurtham.

## Deploy from Git to Vercel

1. Copy the extracted files into the folder serving as the Vercel project root. That folder must contain `index.html`, `vercel.json`, `package.json` and `assets/` side by side.
2. After each local rebuild, refresh any open preview tabs so they load the new release. Run `npm test` with Node.js 20 or newer. Run `npm run preview` to inspect the production output at http://127.1.0.1:4173/. Use `npm run dev` to rebuild and start the local server after changes.
3. Commit the extracted source files, including all media, script files and styles. Push to the production branch connected to the project. The supplied Vercel configuration builds with `node build.cjs` and serves `invitation-dist`. Use the Other framework setting and clear any dashboard override pointing to an older output directory.
4. Check `/version.json` on the deployed URL and on the shared domain. The edition should read “The Painted Courtyard 7.1”. For this package, the release is `57bf458477586963`. The release changes whenever published content changes. Where available, the commit should match the Git commit you pushed.
5. If the two URLs return different releases, check the project linked to the custom domain and the production deployment. If both are old, check the production branch, root directory, build log and output directory.

The build uses the source index and only the files listed in `publish.json`. Each build places its assets in a content-versioned directory. The HTML is revalidated on load. For a different static host, publish the contents of `invitation-dist` after running `npm run build`.
