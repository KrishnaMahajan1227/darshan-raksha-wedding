# Media/performance notes

- Each of 11 states has a desktop 1600×900 and a portrait 900×1600 WebP delivery asset, totaling approximately 5.1 MB combined.
- Stage renders one current image and, briefly, its previous image for a crossfade. No frame-by-frame video seeking or giant autoplay cinema is used.
- Source includes three art/temple references preserved in `assets/source-visuals`; supplied bride/groom JPEG bytes are unchanged.
- Native YouTube/MP4 playback is opt-in when a real film is configured, never fake autoplay.
- Responsive screenshot QA found no horizontal overflow at tested 1440 and 390 widths. Body is fixed viewport; overflow inside stage remains available for accessibility on small displays.
- Load timing, dropped-frame measurements, physical device throughput and slow-network LCP were **not benchmarked**. Do not claim hard performance budgets passed.
