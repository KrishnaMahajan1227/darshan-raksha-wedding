# Courtyard verification

Tested in headless Chromium 131 on Linux with Playwright. Static HTTP and local file checks. Physical phones, iOS Safari, WhatsApp, live hosting, native share and calendar-app imports were not tested.

- Inspected entrance, landing, ivory invitation, date reveal, portrait, five ceremonies and venue screenshots at 390×844 and 1366×768 during development. Checked the final scene effects with emulated touch at 390×844.
- Checked heading width and ceremony control bounds at 320×568, 360×740, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080 in reduced motion. No tested collisions flagged.
- Tapped the doors and advanced during the invitation reveal. The invitation remained active and the date appeared afterwards. Tapped the tassel, advanced through the portrait, triggered all five ceremony effects and returned from the venue. Verified closed doors and rolled parchment.
- The supplied MP3 reported 331.39 seconds duration. In the local browser test its playback clock advanced from 21.67 to 36.74 seconds through the chapters and returned to 20.68 after replay. This checks playback state, not physical speaker output. Autoplay and accurate seeking depend on the browser and host.
- Inspected the downloaded Haldi ICS all-day entry for 21 February 2027. No JavaScript exceptions observed in the journey test.
