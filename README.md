# Sacred Sangam Atelier · Darshan & Raksha

A bespoke, one-viewport React + TypeScript wedding invitation for **Darshan & Raksha**. All five celebrations have independent scene artwork, typography, and transition styling. The event list is the **only navigation system** (one chapter strip). There is **no RSVP**.

## Dates and location

- **21 February 2027:** Haldi, Mehendi, Bangle Ceremony, Sangeet.
- **22 February 2027:** The Wedding.
- **Venue:** The Tamarind Tree, Bengaluru, India.
- **Timings:** deliberately empty — the site displays “Time to be announced.” Calendar downloads remain available as **all-day placeholders** on the correct dates. Once start and end times are provided, they become accurately timed calendar entries.

## Run on Windows / VS Code

The ZIP includes a **precompiled static preview** so it can be opened without an npm install.

1. Extract the entire project ZIP into a new folder.
2. Double-click `PREVIEW_NO_INSTALL.bat`, or run `node scripts/serve.mjs` in VS Code.
3. Visit `http://localhost:4173/` and leave that terminal open.

To develop using React + TypeScript / Vite:

```powershell
npm install
npm run dev
```

Visit `http://localhost:5173/`.

Production:

```powershell
npm run check
npm run build
npm run preview
```

The Vite production build requires npm packages installed locally. The included static preview was transpiled separately with an offline React compatibility adapter.

## Edit wedding information

Only edit **`src/config/invitation.ts`** for most changes. It contains:

- `couple.brideName`, `couple.groomName`, family details and image paths.
- `wedding.weddingDate`, `wedding.weddingStartTime`, `wedding.weddingEndTime`, venue/address/Maps URL.
- `events[]` — each ceremony's date, title, time, venue, dress code and notes.
- `media.bridePhoto`, `media.groomPhoto`, `media.coupleFilm`, `media.coupleFilmPoster`.
- `media.coupleYoutubeWatchUrl` — paste a normal `https://www.youtube.com/watch?v=...` or `https://youtu.be/...` URL.
- `website.siteUrl` — put your final **HTTPS** public URL here to generate an absolute Open Graph URL.

**Video:** When a YouTube URL is configured, the *Our Film* scene embeds the video using `youtube-nocookie.com`. Alternatively add `public/media/couple/prewedding.mp4` and set `media.coupleFilm` to `/media/couple/prewedding.mp4`. If both are set, YouTube takes priority. Until a real video exists, a deliberate visual placeholder is shown, not an imaginary video. The couple film does not autoplay.

**Photos:** Your supplied bride and groom JPEGs are included unchanged at `public/media/couple/bride.jpg` and `groom.jpg`. CSS `object-position` focal points are configurable; the original JPEG bytes are not modified.

**Calendar:** All five invitations can be saved now, without invented timings. Until times are set, exports use an all-day event with “Time to be announced” in its description. When valid start and end times are added, downloads use actual Asia/Kolkata ceremony times. The final Venue screen also offers “Add to calendar” for all five events.

**Maps:** The provided Google Maps search link is present. Confirm final venue address/directions independently with the venue before guest sharing.

## Art direction & media

- `public/media/new-scenes/` has **20 optimized WebP backgrounds** (10 chapters × desktop/portrait).
- `assets/source-visuals/` preserves the main scene art sources used for output, including user-supplied temple stills.
- `src/styles.css` contains the editorial layouts, scene palette and mobile styles. No persistent full-page card overlay or repeated event-navigation sidebar.
- Stage artwork is **illustrative/venue-inspired**, not a verified photograph of The Tamarind Tree. The venue scene says this explicitly.
- The experience works using native HTML/CSS transitions without requiring heavy scrubbed video loops.
- The media-generation helper is optional; the ready-made assets are already included and the website does not require Python.

## Sharing on WhatsApp

Once hosted, configure `website.siteUrl` as your actual HTTPS URL, then rebuild. The build runs `scripts/generate-meta.mjs` and writes static Open Graph tags plus `public/og-image.jpg`. WhatsApp may cache previews; share a link with a version query like `?v=2` after an update. The generic URL is the same for everyone.

## Deployment

Upload the contents of the separate **static deployment ZIP** to Cloudflare Pages or Netlify, or deploy the Vite `dist` directory after `npm run build`. Configure the public site URL before the final build for share-preview metadata.

## Quality assurance & caveats

Actual Chromium screenshots were rendered with an in-memory test harness because this hosted testing environment prevents browser URL navigation to localhost. Source/content checks and the offline static compiler pass. This is useful evidence for component rendering and responsive layout, **not proof of a real-device performance benchmark**. The normal Vite production build and physical iOS/Android testing were not completed here due environment limitations. Review on your own devices before sending the invitation broadly.

Artifacts and checks are in `reports/` and `screenshots/`. No RSVP or attendance tracking is implemented.


## Latest targeted update — Bangles, Sangeet, Place labels and music

- **Bangles & Sangeet:** only these two desktop/portrait backgrounds were replaced with single full-frame scene images. The rest of the site's approved artwork and wording remain unchanged.
- **Place:** hidden on the Haldi, Mehendi, Bangle Ceremony and Sangeet invitations. It remains on the main family invitation, Wedding invitation and final Venue scene. Wedding directions and Venue directions remain.
- **Music:** the existing header Music button opens a *visible* YouTube player linked to `media.backgroundSongYoutubeUrl`, starting at `media.backgroundSongStartSeconds` (20 seconds). The old local ambient soundtrack is no longer used.
- **Autoplay limitation:** browsers commonly block audible autoplay without a guest gesture. YouTube also requires that embedded players remain visible, so there is no hidden audio-only YouTube player. Guests can press **MUSIC ▷** to play, or use the “Listen on YouTube” link if embedding is restricted. Actual third-party YouTube availability depends on the video's permissions and connection.
- **Responsive:** on narrow screens the existing bottom navigation scrolls to center the selected event. There is no second event navigation.
- **Testing:** `reports/targeted-qa.json` contains 62 passing in-memory Chromium checks across 360, 390, 768, 1440 and 1920 pixel viewport widths, including calendar export and music-player visibility. This is not a real-device guarantee or proof of YouTube stream playback.

## Atelier edition update — enlarged folio and one couple photograph

- The main invitation still uses the **same scalloped-folio.svg artwork** and silhouette. The folio now fills much more of the available screen, with larger editorial typography and an adaptive internal text grid.
- The Couple chapter uses **one editorial heirloom portrait frame** instead of separate bride and groom portraits. The placeholder is intentional.
- When your shared couple portrait is ready, copy it into `public/media/couple/together.jpg` and set `media.togetherPhoto:'/media/couple/together.jpg'` in `src/config/invitation.ts`. The placeholder will be replaced automatically. For a 2:3 or 4:5 portrait, keep the faces close to the center and edit `media.photoFocalPoints.together` if necessary.
- No RSVP feature, no additional video chapter, and no duplicate centered logo were added. Alottt stays at the very bottom of the Venue chapter.

Run `npm install && npm run build` for the standard production build after you have working npm access. `dist/` also includes an updated offline preview in this ZIP. Browser visual validation was attempted but could not be completed in this execution environment; test on your actual devices before publishing.
