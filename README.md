# Darshan & Raksha · The Painted Courtyard 6.0

The invitation opens directly from index.html after you extract the ZIP. It has no runtime dependencies. To see the production build locally, run `npm run dev` with a recent Node.js installation. Open http://127.0.0.1:4173/ in a browser. Restart this command after edits. Run `npm test` for a fresh build and file checks.

## The illustrated invitation

Darshan and Raksha sit together on a flower-wrapped swing. Two green parakeets fly ahead of them into the courtyard at The Tamarind Tree and reappear above the veranda. There, guests find the family invitation, a scroll with the wedding date and the couple’s original photograph.

Five paintings follow. Raksha colours Darshan’s cheek with turmeric, he searches for his name in her mehendi, a green bangle slips onto her wrist, and one song turns into an evening of dancing. The wedding brings the couple together by the fire. Jasmine, a silk sari, green glass bangles and pearl mundavalya carry the two families’ traditions through the story. These illustrated details introduce no extra events or dress requirements.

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
3. Review your Git changes. Include the updated assets, local.css, light.css, build.cjs, publish.json, vercel.json, both package files, the HTML, the scripts and the other CSS. Commit and push the extracted files. Uploading the ZIP as a single Git file will not replace the site.
4. Open the deployment for that commit. The build log should say “Invitation built in invitation-dist” and “The Painted Courtyard 6.0”. The supplied vercel.json sets the build command to `node build.cjs` and the output directory to `invitation-dist`. The framework preset is Other. No separate React or Vite build is required.
5. Open /version.json on that deployment URL, then on the domain you share with guests. For this copy the release is `99a7d88f1a7376f3`. The release changes when a published file changes. If Vercel exposes the Git commit SHA, the commit field should match it. A null commit is expected for local builds and environments without that variable.
6. If the deployment shows the new release and the shared domain shows a different one, check which production deployment the domain points to. Confirm the correct project, branch and domain before promoting the tested deployment. If both show an old release or a 404, inspect the build log, root directory and pushed files. If both are correct but a phone still shows the old invitation, open its URL in a new private browser session and compare. Check external proxy or browser caches if the result differs.

The original project had two different entry pages. Its root page loaded the invitation scripts, while dist/index.html referenced the previous React app. The new build takes only the root page and the files in publish.json. Each build groups CSS, scripts, fonts, photographs and music in one content-versioned directory. The server asks browsers to revalidate the page. The production domain itself was not available for inspection.

For any other static host, run `npm run build` and publish the contents of invitation-dist. The source files in the ZIP also run directly without a build. Keep all paths relative. The separate portable HTML preview contains all media inline and is intended for review.

## Controls and editing

The swing gives way to the courtyard after 6.7 seconds. An early tap waits for the names to finish appearing. Edit timing.opening in config.js to change the opening duration. The clock advances one section at a time. A swipe during a reveal waits for the current text to finish and queues only one move. Scroll, swipe or use arrow keys. The menu jumps to a chapter. Use the monogram, Home key or Replay invitation to restart. Pause controls chapter progression. The music button is independent. Reduced motion starts in manual mode and shows still scenes. Data saving and slower devices use simpler movement and fewer petals. The venue page stays open until the guest chooses to replay or leave.

The supplied song starts at 20 seconds, fades in and loops from that point. The browser may require a first tap or keypress to enable sound. A deliberate pause persists through replay. The song link serves as a fallback if the MP3 cannot load. A server with byte-range support helps with audio seeking.

Edit config.js for names, dates, ceremony lines, playback and venue. Use trusted text only. Event IDs link the chapters to the matching images. Keep dates in YYYY-MM-DD. Enter confirmed times only in 24-hour HH:MM India time. Empty times create all-day calendar entries. The countdown targets midnight in India on the wedding day. Update the description in index.html after changing any wedding details. Leave siteUrl empty to share the current hosted URL or set it to the final public link.

Replace assets/couple.jpg and assets/audio/song.mp3 under their existing names. Adjust position in config.js to change the photo crop. If you rename or add an asset, update publish.json too. Anyone who can access a public invitation can retrieve its media. Confirm publication permissions before sharing it.

The source-only local.css embeds the paper masks so a browser opening the extracted index.html can show the paintings. Run `node MAKE_PAPER.cjs` if you want to regenerate the textures and local.css. The production build loads these textures as separate files.

The optional BUILD_PETALS.js contains the source of the precomputed petal texture. It does not run on the visitor's device. See TEST_REPORT.md and ASSET_CREDITS.md for checks and credits.
