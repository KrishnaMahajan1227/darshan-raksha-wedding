# Darshan & Raksha · Royal edition

Extract all the files, then open index.html in a modern browser. A local HTTP preview is also available with `python -m http.server 8080`. The HTML, CSS and JavaScript are the entire editable site. No installation or build is needed.

## Music

The approved song is supplied as a YouTube Music URL only. On a hosted page, Our song opens a visible player and requests playback from 20 seconds. Closing it stops playback. If embedding is restricted, use the link below the player. When opened directly from disk, Our song opens YouTube Music.

For continuous background music, copy an authorised track to assets/song.mp3 and set audio to "assets/song.mp3" in config.js. Use a host with byte-range support for seeking. Set localStartSeconds to 0 if already trimmed.

An audio-enabled ZIP attempts playback on load with a short fade-in where supported. A blocked attempt retries on the first tap, including the cover tap. Guests can explicitly play and pause. Music loops from the chosen point. Returning to the top restarts the local song unless the guest paused it. A missing or unsupported file restores the YouTube Music link. Test the specific track in your target browsers. Only publish music and photos you have permission to distribute. Anyone with the public URL can access the assets.

## Replay and movement

Tap Explore to pan across a ceremony, then close the view to return to your place. Use the logo, Chapters → Replay invitation or Return to beginning. Scrolling back to the very top after leaving the opening also resets the cover, scroll, portrait and ceremony reveals. An explicit chapter URL such as #wedding goes directly to that chapter. Native scrolling and the real countdown continue independently of the effects. Reduced motion keeps all interactions available.

## Personalise in config.js

- Set photo to "assets/photos/couple.webp" after adding a single combined portrait. Use a vertical image with faces near the centre. Adjust position horizontally and vertically to fit the frame. The supplied courtyard artwork appears while photo is empty.
- Set start and optional same-day end in 24-hour HH:MM for India. Blank start gives an all-day entry. Fill dress and colour only when confirmed. Keep the event IDs and order. The first event supplies the celebrations date. The wedding date defines midnight in India for the countdown.
- Set siteUrl to your public invitation URL or leave it empty to share the current hosted address. Local sharing uses the invitation details.
- Only use trusted, owner-edited content in config.js. Some fields support HTML.

## Publish

Upload the extracted site folder to Netlify Drop, or import the project in Vercel using Other, leave the build command empty and serve the folder containing index.html. Keep all relative paths together. Use HTTPS for sharing. Check the public URL and imported calendar events before sending it to guests. The separate single-file preview is for local use only.
