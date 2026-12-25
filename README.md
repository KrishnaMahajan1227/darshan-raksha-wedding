# Darshan & Dr. Raksha · The Painted Courtyard 7.5

Extract the ZIP and open `index.html`. Images, fonts, music and animations are included. The website runs without external libraries. Directions and the optional YouTube Music fallback need an internet connection.

## Performance update

This package contains the active invitation source, its assets and a fresh production build in `invitation-dist`. The Vercel project root is the folder containing `vercel.json`. Vercel builds this folder directly. No additional packages or image services are required.

Both orientations of the opening illustration use the updated portrait of Dr. Raksha, including the previews. The page requests a single cover size for the current screen and starts rendering without waiting for later chapters. Each chapter has an embedded preview while its full image loads. The original reading times, event details and music cue are unchanged.

The supplied `assets/fast` pictures, `first-paint.css` and `studies.js` are already encoded. If you change the artwork in the future, update its optimized copies and previews together. Run `npm test` after changes. For a local preview of the production build, run `npm run preview` from the extracted folder.

## The invitation

Darshan and Dr. Raksha will celebrate their wedding at The Tamarind Tree, Bengaluru, on 21 and 22 February 2027. Their reception is on 26 February 2027 at Balani Resorts, Near Raymond Square, Behind Sakal Press, Jalgaon, Maharashtra 425003. Each ceremony screen includes the invitation, date, time, venue and a calendar link. The wedding ceremony is listed as Muhurtham. Earlier links to `#muhurtham` open that screen.

The wedding venue screen leads to the reception, followed by a short farewell with the couple’s names, a replay link and the design credit. Guests can open directions for either venue and save all six events or just one. The closing stays on screen until a guest navigates or replays.

The invitation advances automatically. Swipe vertically, use the mouse wheel or press an arrow key to change chapters. Use the playback control to pause or resume automatic changes. The music control is independent. With reduced motion enabled, guests start in manual mode. The monogram and replay link restart the invitation. Enlarged text can be read by scrolling the page.

The page requests music with the cover. Chrome, Safari and other browsers may require a gesture on a fresh visit. A tap on the cover, a supported keypress or the music control starts the same player. A manual pause stays in effect during navigation. Sangeet lighting remains synchronized to the original recording.

The lightweight playback copy in `assets/audio/entry.mp3` begins at the 20-second cue. The original `assets/audio/song.mp3` remains available as a fallback. If replacing the song, update the audio path in `config.js` and the file list in `publish.json`. The prepared copy is used only with the original file path and 20-second start time. If replacing the file under its existing name, regenerate the playback copy too.

## Schedule and text

The first five events take place in Bengaluru. The reception takes place in Jalgaon. All times use IST.

| Date | Celebration | Start |
| --- | --- | --- |
| Sunday, 21 February 2027 | Haldi | 9:00 AM onwards |
| Sunday, 21 February 2027 | Mehendi | 12:00 PM onwards |
| Sunday, 21 February 2027 | Bangle Ceremony | 3:00 PM onwards |
| Sunday, 21 February 2027 | Sangeet | 6:30 PM onwards |
| Monday, 22 February 2027 | Muhurtham | Muhurtham at 10:00 AM onwards |
| Friday, 26 February 2027 | Reception | 6:00 PM onwards |

- Each event in `config.js` supplies a date and start in 24-hour India time. Leave `end` blank unless the family confirms an end time. Set `onwards` to true for an open-ended start. The calendar uses the equivalent UTC start so guests see the time in their calendar’s time zone.
- Edit the invitation copy in `index.html`. Keep the dates and times there in sync with `config.js` for the first paint. A downloaded calendar or standalone HTML preview keeps the details it had when it was generated.
- The `timing` settings in `config.js` set reading time in seconds. The countdown runs to midnight at the start of the wedding day in Bengaluru.

## Deploy from Git to Vercel

1. Copy the extracted files into the folder serving as the Vercel project root. That folder must contain `index.html`, `vercel.json`, `package.json` and `assets/` side by side.
2. After each local rebuild, refresh any open preview tabs so they load the new release. Run `npm test` with Node.js 20 or newer. Run `npm run preview` to inspect the production output at http://127.0.0.1:4173/. Use `npm run dev` to rebuild and start the local server after changes.
3. Keep ZIP archives outside the repository. Commit the extracted source files, including all media, script files and styles. Push to the production branch connected to the project. The supplied Vercel configuration builds with `node build.cjs` and serves `invitation-dist`. Use the Other framework setting and clear any dashboard override pointing to an older output directory.
4. Check `/version.json` on the deployed URL and on the shared domain. The edition should read “The Painted Courtyard 7.5”. For this package, the release is `8cc12e92952c74b2`. The release changes whenever published content changes. Where available, the commit should match the Git commit you pushed.
5. If the two URLs return different releases, check the project linked to the custom domain and the production deployment. If both are old, check the production branch, root directory, build log and output directory.

The build uses the source index and only the files listed in `publish.json`. Each build places its assets in a content-versioned directory. The HTML is revalidated on load. For a different static host, publish the contents of `invitation-dist` after running `npm run build`.
