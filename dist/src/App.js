import React, { useCallback, useEffect, useMemo, useRef, useState } from '/vendor/react-shim.mjs';
import { invitation, sortedEvents } from './config/invitation.js';
import { downloadICS, hasValidDate, googleCalendarUrl } from './lib/calendar.js';
import { showDate, showTime, safeMaps } from './lib/format.js';

const scenes = ['arrival', 'invitation', 'couple', 'haldi', 'mehendi', 'bangles', 'sangeet', 'wedding', 'venue'];
const titles = { arrival: 'Welcome', invitation: 'The Invitation', couple: 'The Couple', haldi: 'Haldi', mehendi: 'Mehendi', bangles: 'Bangle Ceremony', sangeet: 'Sangeet', wedding: 'The Wedding', venue: 'The Venue' };
const sub = {
    haldi: { eyebrow: 'THE TURMERIC INVITATION', line: 'A golden beginning', copy: 'A joyful gathering of turmeric, blessings and laughter as we begin the celebrations in warmth and gold.', detail: 'Sunlit marigolds · turmeric · blessings', mark: '✺' },
    mehendi: { eyebrow: 'THE BOTANICAL INVITATION', line: 'Patterns of joy', copy: 'An intimate celebration of henna, florals and beautiful conversations, marked with artistry, fragrance and joy.', detail: 'Henna artistry · jasmine · garden', mark: '❧' },
    bangles: { eyebrow: 'THE HEIRLOOM INVITATION', line: 'Adorned with love', copy: 'A cherished ceremony of adornment, affection and blessings, woven with family warmth and tradition.', detail: 'Heirloom bangles · silk · affection', mark: '◎' },
    sangeet: { eyebrow: 'THE MUSICAL EVENING', line: 'An evening in rhythm', copy: 'An evening of melody, movement and celebration as loved ones come together in music and festive spirit.', detail: 'Music · rhythm · lamps', mark: '♫' },
    wedding: { eyebrow: 'THE SACRED CEREMONY', line: 'The beginning of forever', copy: 'With the blessings of our families, we invite you to witness our wedding and the beginning of a new chapter together.', detail: 'Family · vows · togetherness', mark: '✥' }
};
const bride = invitation.couple.brideName || 'Dr. Raksha';
const groom = invitation.couple.groomName || 'Darshan';
const leadName = groom;
const partnerName = bride;
const venue = invitation.wedding.weddingVenue || 'The Tamarind Tree';
const locationUrl = safeMaps(invitation.wedding.weddingMapsUrl);
const getEvent = (id) => sortedEvents.find(e => e.id === id);
const asset = (p) => (typeof window !== 'undefined' && window.__assetMap?.[p]) || p;
const backgroundSongUrl = invitation.media.backgroundSongYoutubeUrl;
const backgroundSongStart = invitation.media.backgroundSongStartSeconds;
const musicVideoId = (() => { try {
    const u = new URL(backgroundSongUrl);
    return u.searchParams.get('v') || '';
}
catch {
    return '';
} })();
const musicEmbed = musicVideoId ? `https://www.youtube-nocookie.com/embed/${musicVideoId}?autoplay=1&start=${backgroundSongStart}&playsinline=1&rel=0&controls=0&loop=1&playlist=${musicVideoId}` : '';
function Glyph({ type }) {
    return React.createElement("span", { className: "glyph", "aria-hidden": "true" }, type === 'haldi' ? '✺' : type === 'mehendi' ? '❧' : type === 'bangles' ? '◎' : type === 'sangeet' ? '♫' : type === 'wedding' ? '✥' : '✧');
}
function EventInfo({ event }) {
    const available = hasValidDate(event);
    const url = safeMaps(event.mapsUrl);
    return React.createElement("div", { className: "event-info-wrap" },
        React.createElement("div", { className: "details-inline" },
            React.createElement("span", null,
                React.createElement("small", null, "DATE"),
                React.createElement("strong", null, showDate(event.date))),
            React.createElement("span", null,
                React.createElement("small", null, "TIME"),
                React.createElement("strong", null, showTime(event))),
            event.id === 'wedding' && React.createElement("span", null,
                React.createElement("small", null, "PLACE"),
                React.createElement("strong", null, event.venue || venue))),
        React.createElement("div", { className: "ceremony-links" },
            React.createElement("button", { disabled: !available, onClick: () => downloadICS([event], invitation.wedding.timeZone), title: !available ? 'Available after a date is added' : 'Save to calendar' },
                "Add to calendar ",
                React.createElement("b", null, "\u2197")),
            available && React.createElement("a", { target: "_blank", rel: "noreferrer", href: googleCalendarUrl(event, invitation.wedding.timeZone) }, "Google Calendar \u2197"),
            event.id === 'wedding' && url && React.createElement("a", { target: "_blank", rel: "noreferrer", href: url },
                "Directions ",
                React.createElement("b", null, "\u2197"))));
}
function Ceremony({ scene }) {
    const e = getEvent(scene), m = sub[scene];
    const showOrnament = scene !== 'bangles' && scene !== 'sangeet';
    return React.createElement("div", { className: 'act ceremony-act ceremony-' + scene },
        showOrnament && React.createElement("div", { className: "ceremony-ornament", "aria-hidden": "true" },
            React.createElement("span", null, m.mark),
            React.createElement("i", null)),
        React.createElement("div", { className: "ceremony-copy" },
            React.createElement("span", { className: "eyebrow" }, scene === 'wedding' ? '22 FEBRUARY 2027 · THE WEDDING' : '21 FEBRUARY 2027 · THE CELEBRATIONS'),
            React.createElement("span", { className: "eyebrow secondary" }, m.eyebrow),
            React.createElement("h2", null, scene === 'wedding' ? React.createElement("span", { className: "wedding-names" },
                React.createElement("span", null, leadName),
                React.createElement("em", null, "&"),
                React.createElement("span", null, partnerName)) : e.title),
            React.createElement("p", { className: "scriptline" }, m.line),
            React.createElement("p", { className: "bodycopy" }, m.copy),
            React.createElement(EventInfo, { event: e })));
}
function Arrive({ next }) {
    return React.createElement("div", { className: "act arrival-act" },
        React.createElement("img", { className: "hero-logo", src: asset("/media/brand/darshan-raksha-mark.webp"), alt: "Darshan Dr. Raksha", fetchPriority: "high" }),
        React.createElement("p", { className: "eyebrow" }, "THE WEDDING CELEBRATION OF"),
        React.createElement("h1", null,
            leadName,
            " ",
            React.createElement("em", null, "&"),
            " ",
            partnerName),
        React.createElement("div", { className: "filigree" }, "\u2014 \u2725 \u2014"),
        React.createElement("p", { className: "arrival-copy" }, "Together with their families invite you to celebrate a beautiful new beginning."),
        React.createElement("div", { className: "date-pair" },
            React.createElement("span", null,
                React.createElement("small", null, "THE CELEBRATIONS"),
                React.createElement("strong", null, "21 FEB 2027")),
            React.createElement("i", null),
            React.createElement("span", null,
                React.createElement("small", null, "THE WEDDING"),
                React.createElement("strong", null, "22 FEB 2027"))),
        React.createElement("p", { className: "arrival-venue" },
            venue,
            " ",
            React.createElement("b", null, "\u00B7"),
            " Bengaluru"),
        React.createElement("button", { className: "invitation-cta", onClick: next },
            "Open invitation ",
            React.createElement("span", null, "\u2192")));
}
function Family() {
    return React.createElement("div", { className: "act family-act" },
        React.createElement("div", { className: "palm-arch" },
            React.createElement("div", { className: "paper-content" },
                React.createElement("span", { className: "eyebrow dark-label" }, "WITH THE BLESSINGS OF BOTH FAMILIES"),
                React.createElement("h2", null,
                    leadName,
                    React.createElement("em", null, "&"),
                    partnerName),
                React.createElement("p", null, "request the honour of your presence as they celebrate their wedding and begin a beautiful new chapter together."),
                React.createElement("div", { className: "paper-date" },
                    React.createElement("div", null,
                        "21 FEBRUARY 2027 ",
                        React.createElement("small", null, "PRE-WEDDING CELEBRATIONS")),
                    React.createElement("div", null,
                        "22 FEBRUARY 2027 ",
                        React.createElement("small", null, "THE WEDDING"))),
                React.createElement("h3", null, venue),
                React.createElement("p", { className: "paper-venue" }, "Bengaluru \u00B7 Ceremony timings to be announced"))));
}
// Engraved corner ornament, drawn as vector geometry (not an image overlay).
function Engraving({ className }) {
    return React.createElement("svg", { className: className, viewBox: "0 0 100 100", fill: "none", "aria-hidden": "true" },
        React.createElement("g", { stroke: "currentColor", strokeWidth: "1.1", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M5 96V16Q5 5 16 5H96 M12 90V23Q12 12 23 12H90 M19 76V37Q19 19 37 19H76 M7 65C26 57 42 41 55 7 M12 47C33 48 45 34 43 15 M22 65C43 53 58 32 70 12 M28 29C45 28 47 43 35 46C25 49 22 37 29 34 M48 24C62 32 73 24 73 13 M24 48C31 63 24 76 13 75" }),
            React.createElement("path", { d: "M33 33Q33 22 43 22Q44 32 33 33Z M47 46Q47 33 61 33Q60 46 47 46Z M23 71Q37 65 35 53Q23 57 23 71Z M71 23Q64 13 54 15Q55 26 71 23Z" }),
            React.createElement("circle", { cx: "10", cy: "10", r: "2.5", fill: "currentColor" }),
            React.createElement("circle", { cx: "38", cy: "38", r: "2", fill: "currentColor" })));
}
function Couple() {
    const photo = invitation.media.togetherPhoto;
    return React.createElement("div", { className: "act portrait-chapter" },
        React.createElement("article", { className: "keepsake-spread", "aria-label": "The couple" },
            React.createElement("figure", { className: "keepsake-photo" },
                React.createElement("div", { className: "keepsake-mat" },
                    React.createElement("div", { className: "keepsake-window" }, photo ? React.createElement("img", { src: asset(photo), alt: `${leadName} and ${partnerName} together`, style: { objectPosition: invitation.media.photoFocalPoints.together } }) : React.createElement("div", { className: "keepsake-placeholder", role: "img", "aria-label": "Couple portrait placeholder" },
                        React.createElement("svg", { viewBox: "0 0 120 130", fill: "none", "aria-hidden": "true" },
                            React.createElement("g", { stroke: "currentColor", strokeWidth: ".9" },
                                React.createElement("path", { d: "M12 122V49C12 22 41 16 60 5C79 16 108 22 108 49V122Z M18 116V50C18 28 42 21 60 12C78 21 102 28 102 50V116Z" }),
                                React.createElement("circle", { cx: "47", cy: "59", r: "11" }),
                                React.createElement("circle", { cx: "74", cy: "59", r: "11" }),
                                React.createElement("path", { d: "M27 103V91C27 77 37 73 47 73C57 73 64 80 64 89V103 M56 103V89C56 80 64 73 74 73C85 73 94 79 94 91V103 M25 105H96" }))),
                        React.createElement("span", null, "COUPLE PORTRAIT"))),
                    React.createElement(Engraving, { className: "engraving e-tl" }),
                    React.createElement(Engraving, { className: "engraving e-tr" }),
                    React.createElement(Engraving, { className: "engraving e-bl" }),
                    React.createElement(Engraving, { className: "engraving e-br" }))),
            React.createElement("div", { className: "keepsake-letter" },
                React.createElement(Engraving, { className: "engraving e-tl" }),
                React.createElement(Engraving, { className: "engraving e-tr" }),
                React.createElement(Engraving, { className: "engraving e-bl" }),
                React.createElement(Engraving, { className: "engraving e-br" }),
                React.createElement("span", { className: "keepsake-kicker" }, "THE COUPLE"),
                React.createElement("div", { className: "keepsake-lotus", "aria-hidden": "true" },
                    React.createElement("svg", { viewBox: "0 0 130 52", fill: "none" },
                        React.createElement("g", { stroke: "currentColor", strokeWidth: "1.1" },
                            React.createElement("path", { d: "M65 40C42 27 51 12 65 2C79 12 88 27 65 40ZM65 40C35 43 23 23 26 10C45 10 60 24 65 40ZM65 40C95 43 107 23 104 10C85 10 70 24 65 40ZM65 40C38 55 16 39 5 27C27 22 45 30 65 40ZM65 40C92 55 114 39 125 27C103 22 85 30 65 40Z M45 50H85" })))),
                React.createElement("h2", null,
                    leadName,
                    React.createElement("em", null, "&"),
                    partnerName),
                React.createElement("div", { className: "keepsake-rule" }),
                React.createElement("p", null,
                    "Two lives, one promise.",
                    React.createElement("br", null),
                    "A lifetime of moments together."),
                React.createElement("span", { className: "keepsake-date" }, "22 FEBRUARY 2027"))));
}
function Venue({ share, start }) {
    return React.createElement("div", { className: "act venue-act" },
        React.createElement("div", { className: "venue-accent" }, "\u2727"),
        React.createElement("span", { className: "eyebrow" }, "WHERE WE COME TOGETHER"),
        React.createElement("h2", null, venue),
        React.createElement("p", { className: "venue-city" }, "Bengaluru"),
        React.createElement("p", { className: "venue-note" }, "A setting for the moments we will remember, surrounded by those who mean the most."),
        React.createElement("address", null, "88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108"),
        React.createElement("div", { className: "venue-links" },
            locationUrl && React.createElement("a", { className: "invitation-cta", href: locationUrl, target: "_blank", rel: "noreferrer" },
                "View directions ",
                React.createElement("span", null, "\u2197")),
            React.createElement("button", { className: "invitation-cta alt", onClick: () => downloadICS(sortedEvents, invitation.wedding.timeZone) },
                "Add to calendar ",
                React.createElement("span", null, "\u2197")),
            React.createElement("button", { className: "invitation-cta alt", onClick: share },
                "Share invitation ",
                React.createElement("span", null, "\u2197")),
            React.createElement("button", { className: "invitation-cta alt", onClick: start },
                "Beginning ",
                React.createElement("span", null, "\u2191"))));
}
function BackgroundMusic({ enabled }) {
    if (!enabled || !musicEmbed)
        return null;
    return React.createElement("div", { className: "bg-music-holder", "aria-hidden": "true" },
        React.createElement("iframe", { key: musicEmbed, title: "Background wedding song", src: musicEmbed, allow: "autoplay; encrypted-media; picture-in-picture", referrerPolicy: "strict-origin-when-cross-origin" }));
}
// One persistent, edge-weighted petal layer. No extra image, filters or per-frame JS.
function RoyalAtmosphere() {
    return React.createElement("div", { className: "royal-atmosphere", "aria-hidden": "true" }, Array.from({ length: 6 }, (_, i) => React.createElement("span", { key: i, className: 'royal-petal royal-petal-' + i })));
}
// Keep real picture nodes mounted after loading. The outgoing image stays visible
// until its replacement is decoded; chapter navigation itself never waits.
function Backdrop({ index }) {
    const [requested, setRequested] = useState(() => new Set([index]));
    const [ready, setReady] = useState(() => new Set());
    const [failed, setFailed] = useState(() => new Set());
    const [shown, setShown] = useState({ current: index, previous: -1 });
    useEffect(() => { setRequested(old => old.has(index) ? old : new Set([...old, index])); }, [index]);
    useEffect(() => { if (ready.has(index))
        setShown(old => old.current === index ? old : { current: index, previous: old.current }); }, [ready, index]);
    // Sequential warm-up uses the browser's responsive picture selection, not both variants.
    useEffect(() => {
        if (!ready.has(index) && !failed.has(index))
            return;
        if ([...requested].some(i => !ready.has(i) && !failed.has(i)))
            return;
        const order = scenes.map((_, i) => i).sort((a, b) => Math.abs(a - index) - Math.abs(b - index) || b - a);
        const next = order.find(i => !requested.has(i));
        if (next === undefined)
            return;
        const t = setTimeout(() => setRequested(old => new Set([...old, next])), 100);
        return () => clearTimeout(t);
    }, [ready, requested, failed, index]);
    const decoded = useCallback(async (i, img) => {
        try {
            await img.decode();
        }
        catch {
            if (!img.naturalWidth)
                return;
        }
        setReady(old => old.has(i) ? old : new Set([...old, i]));
    }, []);
    return React.createElement("div", { className: "backdrop-stack", "aria-hidden": "true" }, scenes.map((scene, i) => requested.has(i) && React.createElement("div", { key: scene, className: 'backdrop-scene scene-' + scene + (shown.current === i ? ' backdrop-current' : shown.previous === i ? ' backdrop-previous' : '') },
        React.createElement("picture", { className: "bg-layer" },
            React.createElement("source", { media: "(max-width:700px)", srcSet: asset('/media/new-scenes/' + scene + '-mobile.webp') }),
            React.createElement("img", { src: asset('/media/new-scenes/' + scene + '-desktop.webp'), alt: "", decoding: "async", fetchPriority: i === index ? 'high' : 'low', onLoad: e => void decoded(i, e.currentTarget), onError: () => setFailed(old => new Set([...old, i])) })),
        React.createElement("div", { className: 'bg-tonal bg-' + scene }))));
}
export default function App() {
    const [index, setIndex] = useState(() => { if (typeof window === 'undefined')
        return 0; const n = Number(new URLSearchParams(location.search).get('scene')); return Number.isInteger(n) && n >= 0 && n < scenes.length ? n : 0; });
    const [message, setMessage] = useState('');
    // Avoid an iframe/network request before an actual user gesture.
    const [musicEnabled, setMusicEnabled] = useState(false);
    const touch = useRef(null);
    const activeIndex = useRef(index);
    const scene = scenes[index];
    // Keep the active chapter visible in the existing single navigation strip on mobile.
    useEffect(() => {
        const strip = document.querySelector('.chapter-items');
        const active = strip?.querySelector('button.selected');
        if (!strip || !active)
            return;
        const a = active.getBoundingClientRect(), b = strip.getBoundingClientRect();
        const left = strip.scrollLeft + (a.left - b.left) - (strip.clientWidth - active.clientWidth) / 2;
        strip.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
    }, [index]);
    const change = useCallback((next) => {
        const clamped = Math.min(scenes.length - 1, Math.max(0, next));
        if (clamped === activeIndex.current)
            return;
        activeIndex.current = clamped;
        setIndex(clamped);
    }, []);
    const step = useCallback((delta) => change(activeIndex.current + delta), [change]);
    const share = useCallback(async () => {
        const url = invitation.website.siteUrl || location.origin + location.pathname;
        try {
            if (navigator.share) {
                await navigator.share({ title: 'Darshan & Dr. Raksha · Wedding Invitation', text: '21–22 February 2027 · The Tamarind Tree, Bengaluru', url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setMessage('Invitation link copied');
        }
        catch {
            setMessage('Share this invitation using your browser');
        }
    }, []);
    const toggleMusic = useCallback(() => setMusicEnabled(v => !v), []);
    const beginInvitation = useCallback(() => change(1), [change]);
    useEffect(() => { if (!message)
        return; const t = setTimeout(() => setMessage(''), 2800); return () => clearTimeout(t); }, [message]);
    useEffect(() => {
        let lastWheel = 0, accumulated = 0, consumed = false, direction = 0;
        function wheel(e) {
            const origin = e.target;
            if (origin?.closest('iframe,video,.chapter-items') || Math.abs(e.deltaX) > Math.abs(e.deltaY))
                return;
            const scrollArea = origin?.closest('.stage-inner');
            if (scrollArea && scrollArea.scrollHeight > scrollArea.clientHeight + 5) {
                const up = e.deltaY < 0, atTop = scrollArea.scrollTop <= 2, atBottom = scrollArea.scrollTop + scrollArea.clientHeight >= scrollArea.scrollHeight - 2;
                if ((up && !atTop) || (!up && !atBottom))
                    return;
            }
            e.preventDefault();
            const now = performance.now(), d = Math.sign(e.deltaY);
            if (now - lastWheel > 140 || d !== direction) {
                consumed = false;
                accumulated = 0;
                direction = d;
            }
            lastWheel = now;
            if (consumed)
                return;
            accumulated += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
            if (Math.abs(accumulated) >= 45) {
                consumed = true;
                step(accumulated > 0 ? 1 : -1);
            }
        }
        function key(e) {
            if (e.repeat || e.target?.closest('input,textarea,iframe,video'))
                return;
            if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) {
                e.preventDefault();
                step(1);
            }
            else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
                e.preventDefault();
                step(-1);
            }
            else if (e.key === 'Home') {
                e.preventDefault();
                change(0);
            }
            else if (e.key === 'End') {
                e.preventDefault();
                change(scenes.length - 1);
            }
        }
        window.addEventListener('wheel', wheel, { passive: false });
        window.addEventListener('keydown', key);
        return () => { window.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key); };
    }, [step, change]);
    const renderScene = useCallback((current) => current === 'arrival' ? React.createElement(Arrive, { next: beginInvitation }) :
        current === 'invitation' ? React.createElement(Family, null) :
            current === 'couple' ? React.createElement(Couple, null) :
                current === 'venue' ? React.createElement(Venue, { start: () => change(0), share: share }) :
                    React.createElement(Ceremony, { scene: current }), [beginInvitation, change, share]);
    const element = useMemo(() => renderScene(scene), [scene, renderScene]);
    return React.createElement("div", { className: 'sangam-app active-' + scene, onTouchStart: e => { const target = e.target; if (e.touches.length !== 1 || target.closest('button,a,.chapter-nav,.topline')) {
            touch.current = null;
            return;
        } const area = target.closest('.stage-inner'); touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, scroll: !!area && area.scrollHeight > area.clientHeight + 5 }; }, onTouchCancel: () => { touch.current = null; }, onTouchEnd: e => { const t = touch.current; touch.current = null; if (!t || t.scroll)
            return; const dy = t.y - e.changedTouches[0].clientY, dx = t.x - e.changedTouches[0].clientX; if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx) * 1.15)
            step(dy > 0 ? 1 : -1); } },
        React.createElement("main", { className: "reels-world", "aria-label": "Wedding invitation experience" },
            React.createElement(Backdrop, { index: index }),
            React.createElement("section", { className: 'reel-slide scene-' + scene + ' reel-settled content-only', key: scene },
                React.createElement("div", { className: "cinema-stage" },
                    React.createElement("div", { className: "stage-inner" }, element),
                    index === 0 && React.createElement("span", { className: "scroll-discovery", "aria-hidden": "true" },
                        "SCROLL OR SWIPE UP ",
                        React.createElement("span", null, "\u2191")))),
            React.createElement(RoyalAtmosphere, null)),
        React.createElement("header", { className: "topline" },
            React.createElement("button", { className: "brand", onClick: () => change(0), title: "Back to beginning" },
                React.createElement("img", { src: asset("/media/brand/darshan-raksha-mark.webp"), alt: "Darshan Dr. Raksha" })),
            React.createElement("span", { className: "top-caption" }, "A WEDDING INVITATION"),
            React.createElement("div", { className: "top-actions" },
                React.createElement("button", { className: "sound-link", onClick: toggleMusic, "aria-label": musicEnabled ? 'Mute wedding song' : 'Play wedding song from 20 seconds' }, musicEnabled ? 'MUSIC ON' : 'MUSIC OFF'),
                React.createElement("button", { className: "share-link", onClick: share }, "SHARE \u2197"))),
        React.createElement("nav", { className: "chapter-nav", "aria-label": "Wedding invitation chapters" },
            React.createElement("button", { className: "nav-arrow", disabled: index === 0, onClick: () => change(index - 1), "aria-label": "Previous chapter" }, "\u2039"),
            React.createElement("div", { className: "chapter-items" }, scenes.map((s, i) => React.createElement("button", { key: s, onClick: () => change(i), className: scene === s ? 'selected' : '', "aria-label": 'Go to ' + titles[s], "aria-current": scene === s ? 'step' : undefined },
                React.createElement(Glyph, { type: s }),
                React.createElement("span", null, titles[s])))),
            React.createElement("button", { className: "nav-arrow", disabled: index === scenes.length - 1, onClick: () => change(index + 1), "aria-label": "Next chapter" }, "\u203A")),
        scene === 'venue' && React.createElement("a", { className: "alottt-credit", href: "https://alottt.com", target: "_blank", rel: "noopener noreferrer" },
            React.createElement("span", { className: "credit-line" }),
            React.createElement("strong", null,
                "DESIGNED BY ",
                React.createElement("b", null, "Alottt"),
                React.createElement("small", null, "alottt.com \u2197")),
            React.createElement("span", { className: "credit-line" })),
        React.createElement(BackgroundMusic, { enabled: musicEnabled }),
        message && React.createElement("div", { className: "toast", role: "status" }, message));
}
