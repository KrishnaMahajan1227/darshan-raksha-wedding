# Targeted Scroll Motion & Responsive QA

Changes in this revision only:
- Upward-moving chapter transition on next/swipe up/scroll down; reversed vertical motion on previous/swipe down/scroll up.
- Small first-chapter swipe/scroll hint, without adding an action button.
- Responsive sizing/spacing of the existing Film content and poster, with native video/iframe support retained.
- Small-screen readability of the existing date label.

Visual artwork, five ceremonies, portraits, names, venue, event content, chapter sequence, music integration, calendar features and existing navigation remain unchanged.

Checks:
- 110 Chromium geometry checks across 320×568, 360×640, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080 (10 chapters each) passed.
- Real CSS animation names and outgoing layer verified in Chromium for both forward and reverse navigation.
- 20 responsive background images opened and verified; previous artwork remains unchanged.
- `npm run check`, `npm run test`, offline compile and compiled JavaScript syntax checks passed.
- Hosted YouTube sound autoplay and physical phone hardware performance cannot be guaranteed from headless browser tests.

The zipped static site is the verified offline-preview build. Standard `npm run build` needs project dependencies installed and was not verified in this restricted environment.
