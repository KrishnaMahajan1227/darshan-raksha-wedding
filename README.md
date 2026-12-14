# Darshan & Raksha · Courtyard Nocturne 3.0

The invitation opens directly from index.html after you extract the ZIP. It has no runtime dependencies. To see the production build locally, run `npm run dev` with a recent Node.js installation. Open http://127.0.0.1:4173/ in a browser. Restart this command after edits. Run `npm test` for a fresh build and file checks.

## Updating the existing Git project on Vercel

1. Extract the archive. Copy the contents into the **same folder** as your current invitation index.html and package.json. Allow the matching files to be replaced, including package-lock.json. Keep the repository history. You can leave the previous dist, public and src folders in place. The new build ignores them.
2. In the Vercel project, check that Root Directory points to that folder. If index.html and vercel.json are in the repository root, use the repository root. Check that the connected repository and production branch match the branch you push.
3. Review your Git changes. Include the updated assets, light.css, build.cjs, publish.json, vercel.json, both package files, the HTML, the scripts and the other CSS. Commit and push the extracted files. Uploading the ZIP as a single Git file will not replace the site.
4. Open the deployment for that commit. The build log should say “Invitation built in invitation-dist” and “Courtyard Nocturne 3.0”. The supplied vercel.json sets the build command to `node build.cjs` and the output directory to `invitation-dist`. The framework preset is Other. No separate React or Vite build is required.
5. Open /version.json on that deployment URL, then on the domain you share with guests. For this copy the release is `b275785d19678694`. The release changes when a published file changes. If Vercel exposes the Git commit SHA, the commit field should match it. A null commit is expected for local builds and environments without that variable.
6. If the deployment shows the new release and the shared domain shows a different one, check which production deployment the domain points to. Confirm the correct project, branch and domain before promoting the tested deployment. If both show an old release or a 404, inspect the build log, root directory and pushed files. If both are correct but a phone still shows the old invitation, open its URL in a new private browser session and compare. Check external proxy or browser caches if the result differs.

The ZIP you supplied had two different entry pages. Its root page loaded the invitation scripts, while dist/index.html referenced the previous React app. The new build takes only the root page and the files in publish.json. Each build groups CSS, scripts, fonts, photographs and music in one content-versioned directory. The server asks browsers to revalidate the page. The production domain itself was not available for inspection.

For any other static host, run `npm run build` and publish the contents of invitation-dist. The source files in the ZIP also run directly without a build. Keep all paths relative. The separate portable HTML preview contains all media inline and is intended for review.

## Controls and editing

The doors open automatically after 4.2 seconds, or immediately on a tap. The clock advances one section at a time. A swipe during a reveal waits for the current text to finish and queues only one move. Scroll, swipe or use arrow keys. The menu jumps to a chapter. Use the monogram, Home key or Replay invitation to restart. Pause controls chapter progression. The music button is independent. Reduced motion starts in manual mode.

The supplied song starts at 20 seconds, fades in and loops from that point. The browser may require a first tap or keypress to enable sound. A deliberate pause persists through replay. The song link serves as a fallback if the MP3 cannot load. A server with byte-range support helps with audio seeking.

Edit config.js for names, dates, ceremony lines, playback and venue. Use trusted text only. Event IDs link the chapters to the matching images. Keep dates in YYYY-MM-DD. Enter confirmed times only in 24-hour HH:MM India time. Empty times create all-day calendar entries. The countdown targets midnight in India on the wedding day. Update the description in index.html after changing any wedding details. Leave siteUrl empty to share the current hosted URL or set it to the final public link.

Replace assets/couple.jpg and assets/audio/song.mp3 under their existing names. Adjust position in config.js to change the photo crop. If you rename or add an asset, update publish.json too. Anyone who can access a public invitation can retrieve its media. Confirm publication permissions before sharing it.

The optional BUILD_PETALS.js contains the source of the precomputed petal texture. It does not run on the visitor's device. See TEST_REPORT.md and ASSET_CREDITS.md for checks and credits.
