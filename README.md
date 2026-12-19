# Darshan & Raksha · The Painted Courtyard 6.6

The invitation opens directly from index.html after you extract the ZIP. It has no runtime dependencies. To see the production build locally, run `npm run dev` with a recent Node.js installation. Open http://127.0.0.1:4173/ in a browser. Restart this command after edits. Run `npm test` for a fresh build and file checks.

## Changes in 6.6

The five celebrations form one painted sequence. Mehendi, the Bangle Ceremony and Sangeet each use one full illustration of the couple, with their photographs as references. The swing, monogram, courtyard walk, letter, date scroll, framed photograph, Haldi and wedding paintings, venue, audio and schedule are unchanged from 6.5.

| Ceremony | Moment | Movement |
| --- | --- | --- |
| Haldi | A little turmeric on his cheek | Morning light filters through the flowers. A burst of saffron petals becomes a slower shower. |
| Mehendi | She keeps him guessing, one fingertip at her lip | Light follows the curls of henna from her wrist to the blue butterfly ring. Jasmine petals drift along the outer edges. |
| Bangle Ceremony | A shared laugh on a flowered swing | Reflections travel across the green glass bangles and their gold edges. |
| Sangeet | The couple’s faces meet in a pool of light | The festoon lights chase across the canopy. The chandeliers and the backlight between their faces pulse to the recording. |
| Wedding | The couple by the fire | Rose and jasmine petals fall from both sides as sparks rise. |

Each title catches the light after it appears. Bangles, Sangeet and the closing courtyard keep the petal canvas clear. The ceremony effects use the coordinates of the paintings in atmosphere.js. The crops, soft edges and transitions are in ceremonies.css, light.css and MAKE_WASH.cjs. When replacing a painting, align the highlights to the new scene and check portrait and landscape crops.

Sangeet uses a short list of musical accents measured from the supplied MP3. The chandeliers and the central light follow the playback position even when a guest skips a chapter. When the song is paused or blocked, the light changes gently on its own. To replace the song, update the accents array in atmosphere.js with timings in hundredths of a second from the start of the new file. For ambient lighting alone, return null from musicPosition in invitation.js.

The opening shows small embedded artwork while the browser decodes the full images. An early tap waits for the lettering and courtyard. A slow or interrupted connection can use the smaller illustrations. The first two scenes have separate portrait and landscape compositions.

## The illustrated invitation

Darshan and Raksha sit together on a flower-wrapped swing. Two green parakeets fly ahead of them into the courtyard at The Tamarind Tree and reappear above the veranda. There, guests find the family invitation, a scroll with the wedding date and the couple’s original photograph.

Jasmine, silk, green glass bangles and pearl mundavalya carry details from both families’ traditions through the story. The closing painting follows the couple into the lamplit courtyard, with the parakeets from the opening perched together above them.

The website uses different compositions for the swing and courtyard on wide displays. Each ceremony has an individual focal point, with colour and light placed inside the painting. All artwork, type and sound ship with this project.

## Adding the ceremony times

All five times are intentionally blank. Until a start is entered, guests see “Time to follow” under that event’s date. Calendar downloads use the confirmed dates as all-day entries.

1. Open config.js and locate the event by its title. Keep the date in YYYY-MM-DD format.
2. Set `start` to a 24-hour India time. Use two digits for each part. You can leave `end` empty or give a finishing time. An earlier end time means the following morning.
3. For example, the sample values `start:"16:30", end:"18:00"` would display “4:30 PM – 6:00 PM IST”. This is only a formatting example. Each event’s page, its menu entry and its calendar download read the same setting.
4. Redeploy the updated source. Calendar files already downloaded by guests cannot update automatically. The separate single-file HTML and video are snapshots.

The shared placeholder wording is editable through pendingTime. The display uses a 12-hour clock. Timed calendar downloads store the corresponding UTC timestamps.

## Updating the existing Git project on Vercel

1. Extract the archive. Copy the contents into the **same folder** as your current invitation index.html and package.json. Allow the matching files to be replaced, including package-lock.json. Keep the repository history. You can leave the previous dist, public and src folders in place. The new build ignores them.
2. In the Vercel project, check that Root Directory points to that folder. If index.html and vercel.json are in the repository root, use the repository root. Check that the connected repository and production branch match the branch you push.
3. Review your Git changes. Include the updated assets, first-paint.css, local.css, light.css, ceremonies.css, build.cjs, publish.json, vercel.json, both package files, the HTML, the scripts and the other CSS. Commit and push the extracted files. Uploading the ZIP as a single Git file will not replace the site.
4. Open the deployment for that commit. The build log should say “Invitation built in invitation-dist” and “The Painted Courtyard 6.6”. The supplied vercel.json sets the build command to `node build.cjs` and the output directory to `invitation-dist`. The framework preset is Other. No separate React or Vite build is required.
5. Open /version.json on that deployment URL, then on the domain you share with guests. For this copy the release is `fc31a7f1fdef0d7a`. The release changes when a published file changes. If Vercel exposes the Git commit SHA, the commit field should match it. A null commit is expected for local builds and environments without that variable.
6. If the deployment shows the new release and the shared domain shows a different one, check which production deployment the domain points to. Confirm the correct project, branch and domain before promoting the tested deployment. If both show an old release or a 404, inspect the build log, root directory and pushed files. If both are correct but a phone still shows the old invitation, open its URL in a new private browser session and compare. Check external proxy or browser caches if the result differs.

The original project had two different entry pages. Its root page loaded the invitation scripts, while dist/index.html referenced the previous React app. The new build takes only the root page and the files in publish.json. Each build groups CSS, scripts, fonts, photographs and music in one content-versioned directory. The server asks browsers to revalidate the page. The production domain itself was not available for inspection.

For any other static host, run `npm run build` and publish the contents of invitation-dist. The source files in the ZIP also run directly without a build. Keep all paths relative. The separate portable HTML preview contains all media inline and is intended for review.

## Controls and editing

The swing normally gives way to the courtyard after 6.7 seconds of display time. An early tap waits for the names to finish appearing. Edit timing.opening in config.js to change the opening duration. The clock advances one section at a time. A swipe during a reveal waits for the current text to finish and queues only one move. Scroll, swipe or use arrow keys. The menu jumps to a chapter. Use the monogram, Home key or Replay invitation to restart. Pause controls chapter progression. The music button is independent. Reduced motion starts in manual mode and shows still scenes. Data saving and slower devices use simpler movement and fewer petals. The venue page stays open until the guest chooses to replay or leave.

The separate phone video hides the web player controls. The supplied song starts at 20 seconds, fades in and loops from that point. The browser may require a first tap or keypress to enable sound. A deliberate pause persists through replay. The song link serves as a fallback if the MP3 cannot load. A server with byte-range support helps with audio seeking.

Edit config.js for names, dates, ceremony lines, playback and venue. Use trusted text only. Event IDs link the chapters to the matching images. Keep dates in YYYY-MM-DD. Enter confirmed times only in 24-hour HH:MM India time. Empty times create all-day calendar entries. The countdown targets midnight in India on the wedding day. Update the description in index.html after changing any wedding details. Leave siteUrl empty to share the current hosted URL or set it to the final public link.

The project includes one full photograph for the framed portrait, assets/couple.jpg, and the recording at assets/audio/song.mp3. The position field in config.js sets the portrait crop. The three new ceremony paintings are independent WebP files. When adding media, update publish.json. People who can access a public website can retrieve the published media.

The first-paint.css file contains the small WebP copies of the opening and courtyard paintings and a paper mask. If you replace one of these four paintings, refresh the corresponding CSS data URI to keep the initial image consistent with the final one.

The source-only local.css embeds the paper masks so a browser opening the extracted index.html can show the paintings. Run `node MAKE_PAPER.cjs` if you want to regenerate the textures and local.css. The production build loads these textures as separate files.

If you edit the paper transitions, run `node MAKE_WASH.cjs` to update the masks in light.css. The optional BUILD_PETALS.js contains the source of the precomputed petal texture. It does not run on the visitor's device. See TEST_REPORT.md and ASSET_CREDITS.md for checks and credits.
