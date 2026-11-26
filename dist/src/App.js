import React, { useCallback, useEffect, useMemo, useRef, useState } from '/vendor/react-shim.mjs';
import { invitation, sortedEvents } from './config/invitation.js';
import { downloadICS, hasValidDate, googleCalendarUrl } from './lib/calendar.js';
import { showDate, showTime, safeMaps } from './lib/format.js';

const scenes = ['arrival', 'invitation', 'couple', 'film', 'haldi', 'mehendi', 'bangles', 'sangeet', 'wedding', 'venue'];
const titles = { arrival: 'Welcome', invitation: 'The Invitation', couple: 'The Couple', film: 'Our Film', haldi: 'Haldi', mehendi: 'Mehendi', bangles: 'Bangle Ceremony', sangeet: 'Sangeet', wedding: 'The Wedding', venue: 'The Venue' };
const sub = {
    haldi: { eyebrow: 'THE TURMERIC INVITATION', line: 'A golden beginning', copy: 'A joyful gathering of turmeric, blessings and laughter as we begin the celebrations in warmth and gold.', detail: 'Sunlit marigolds · turmeric · blessings', mark: '✺' },
    mehendi: { eyebrow: 'THE BOTANICAL INVITATION', line: 'Patterns of joy', copy: 'An intimate celebration of henna, florals and beautiful conversations, marked with artistry, fragrance and joy.', detail: 'Henna artistry · jasmine · garden', mark: '❧' },
    bangles: { eyebrow: 'THE HEIRLOOM INVITATION', line: 'Adorned with love', copy: 'A cherished ceremony of adornment, affection and blessings, woven with family warmth and tradition.', detail: 'Heirloom bangles · silk · affection', mark: '◎' },
    sangeet: { eyebrow: 'THE MUSICAL EVENING', line: 'An evening in rhythm', copy: 'An evening of melody, movement and celebration as loved ones come together in music and festive spirit.', detail: 'Music · rhythm · lamps', mark: '♫' },
    wedding: { eyebrow: 'THE SACRED CEREMONY', line: 'The beginning of forever', copy: 'With the blessings of our families, we invite you to witness our wedding and the beginning of a new chapter together.', detail: 'Family · vows · togetherness', mark: '✥' }
};
const bride = invitation.couple.brideName || 'Raksha';
const groom = invitation.couple.groomName || 'Darshan';
const leadName = groom;
const partnerName = bride;
const venue = invitation.wedding.weddingVenue || 'The Tamarind Tree';
const locationUrl = safeMaps(invitation.wedding.weddingMapsUrl);
const getEvent = (id) => sortedEvents.find(e => e.id === id);
const asset = (p) => (typeof window !== 'undefined' && window.__assetMap?.[p]) || p;
const youtube = invitation.media.coupleYoutubeWatchUrl || invitation.media.coupleYoutubeEmbed || '';
const backgroundSongUrl = invitation.media.backgroundSongYoutubeUrl;
const backgroundSongStart = invitation.media.backgroundSongStartSeconds;
const musicVideoId = (() => { try {
    const u = new URL(backgroundSongUrl);
    return u.searchParams.get('v') || '';
}
catch {
    return '';
} })();
const musicEmbed = musicVideoId ? `https://www.youtube-nocookie.com/embed/${musicVideoId}?autoplay=1&start=${backgroundSongStart}&playsinline=1&rel=0&controls=0&modestbranding=1&loop=1&playlist=${musicVideoId}&enablejsapi=1` : '';
const musicWatch = musicVideoId ? `https://www.youtube.com/watch?v=${musicVideoId}&t=${backgroundSongStart}s` : backgroundSongUrl;
function youtubeEmbed(input) {
    try {
        if (!input)
            return '';
        const u = new URL(input);
        let id = '';
        if (u.hostname.includes('youtu.be'))
            id = u.pathname.slice(1).split('/')[0];
        else if (u.pathname.startsWith('/embed/'))
            id = u.pathname.split('/')[2];
        else
            id = u.searchParams.get('v') || '';
        return /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : '';
    }
    catch {
        return '';
    }
}
const embed = youtubeEmbed(youtube);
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
        React.createElement("div", { className: "monogram", "aria-label": "D and R" },
            "D ",
            React.createElement("span", null, "\u2727"),
            " R"),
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
                React.createElement("div", { className: "small-seal" }, "\u2725"),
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
function Couple() {
    return React.createElement("div", { className: "act couple-act" },
        React.createElement("div", { className: "intro-label" },
            React.createElement("span", { className: "eyebrow" }, "THE PEOPLE AT THE HEART OF OUR STORY"),
            React.createElement("h2", null, "Two hearts, one beginning."),
            React.createElement("p", { className: "couple-note" }, "A meeting of traditions, families and a shared future.")),
        React.createElement("div", { className: "portrait-gallery" },
            React.createElement("figure", { className: "portrait-card" },
                React.createElement("div", { className: "portrait-frame" },
                    React.createElement("div", { className: "portrait-arch" },
                        React.createElement("img", { src: asset(invitation.media.bridePhoto), alt: `${bride}, the bride`, style: { objectPosition: invitation.media.photoFocalPoints.bride } }))),
                React.createElement("figcaption", null,
                    React.createElement("small", null, "THE BRIDE"),
                    React.createElement("b", null, bride))),
            React.createElement("div", { className: "portrait-divider" },
                React.createElement("span", { className: "portrait-amp" }, "&"),
                React.createElement("i", null, "celebrating together")),
            React.createElement("figure", { className: "portrait-card" },
                React.createElement("div", { className: "portrait-frame" },
                    React.createElement("div", { className: "portrait-arch" },
                        React.createElement("img", { src: asset(invitation.media.groomPhoto), alt: `${groom}, the groom`, style: { objectPosition: invitation.media.photoFocalPoints.groom } }))),
                React.createElement("figcaption", null,
                    React.createElement("small", null, "THE GROOM"),
                    React.createElement("b", null, groom)))));
}
function Film() {
    return React.createElement("div", { className: "act film-act" },
        React.createElement("div", { className: "film-copy" },
            React.createElement("span", { className: "eyebrow" }, "A MOMENT IN MOTION"),
            React.createElement("h2", null, "Our film"),
            React.createElement("p", null, "A little story of us, told in moments worth keeping.")),
        React.createElement("div", { className: "film-screen" }, embed ? React.createElement("iframe", { title: "Darshan and Raksha pre-wedding film", src: embed, allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share", allowFullScreen: true }) : invitation.media.coupleFilm ? React.createElement("video", { controls: true, playsInline: true, preload: "metadata", poster: invitation.media.coupleFilmPoster || undefined, src: invitation.media.coupleFilm }) : React.createElement("div", { className: "film-poster" },
            React.createElement("span", { className: "film-play" }, "\u25B7"),
            React.createElement("strong", null, "Our story, coming to the screen."),
            React.createElement("small", null, "Ready for the couple's YouTube or pre-wedding film."))));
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
function Bg({ scene }) {
    return React.createElement("div", { className: "background-host" },
        React.createElement("picture", { className: "bg-layer bg-current" },
            React.createElement("source", { media: "(max-width:700px)", srcSet: asset('/media/new-scenes/' + scene + '-mobile.webp') }),
            React.createElement("img", { src: asset('/media/new-scenes/' + scene + '-desktop.webp'), alt: "" })),
        React.createElement("div", { className: 'bg-tonal bg-' + scene }));
}
export default function App() {
    const [index, setIndex] = useState(() => { if (typeof window === 'undefined')
        return 0; const n = Number(new URLSearchParams(location.search).get('scene')); return Number.isFinite(n) && n >= 0 && n < scenes.length ? n : 0; });
    const [prior, setPrior] = useState(null);
    const [motionDirection, setMotionDirection] = useState('forward');
    const [message, setMessage] = useState('');
    const [musicEnabled, setMusicEnabled] = useState(true);
    const [autoPaused, setAutoPaused] = useState(false);
    const cooldown = useRef(0), sum = useRef(0), touch = useRef(null), clear = useRef(null);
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
    const change = useCallback((next, forcedDirection) => {
        const clamped = Math.min(scenes.length - 1, Math.max(0, next));
        if (clamped === index || Date.now() - cooldown.current < 755)
            return;
        setMotionDirection(forcedDirection || (clamped > index ? 'forward' : 'reverse'));
        setPrior(scenes[index]);
        setIndex(clamped);
        sum.current = 0;
        cooldown.current = Date.now();
        if (clear.current)
            clearTimeout(clear.current);
        clear.current = setTimeout(() => setPrior(null), 780);
    }, [index]);
    const step = useCallback((delta) => { if (Date.now() - cooldown.current < 755)
        return; change(index + delta); }, [change, index]);
    const share = useCallback(async () => {
        const url = invitation.website.siteUrl || location.origin + location.pathname;
        try {
            if (navigator.share) {
                await navigator.share({ title: 'Darshan & Raksha · Wedding Invitation', text: '21–22 February 2027 · The Tamarind Tree, Bengaluru', url });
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
    useEffect(() => { if (autoPaused)
        return; const timer = setTimeout(() => change(index === scenes.length - 1 ? 0 : index + 1, 'forward'), 5800); return () => clearTimeout(timer); }, [autoPaused, index, change]);
    useEffect(() => { function wheel(e) { if (e.target?.closest('iframe,video'))
        return; e.preventDefault(); if (Math.abs(e.deltaY) < 3)
        return; sum.current += e.deltaY; if (Math.abs(sum.current) >= 90) {
        const dir = sum.current > 0 ? 1 : -1;
        sum.current = 0;
        step(dir);
    } } function key(e) { if (e.target?.closest('input,textarea,iframe,video'))
        return; if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        step(1);
    } if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        step(-1);
    } if (e.key === 'Home') {
        e.preventDefault();
        change(0);
    } if (e.key === 'End') {
        e.preventDefault();
        change(scenes.length - 1);
    } } window.addEventListener('wheel', wheel, { passive: false }); window.addEventListener('keydown', key); return () => { window.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key); }; }, [step, change]);
    const renderScene = useCallback((current) => current === 'arrival' ? React.createElement(Arrive, { next: beginInvitation }) :
        current === 'invitation' ? React.createElement(Family, null) :
            current === 'couple' ? React.createElement(Couple, null) :
                current === 'film' ? React.createElement(Film, null) :
                    current === 'venue' ? React.createElement(Venue, { start: () => change(0), share: share }) :
                        React.createElement(Ceremony, { scene: current }), [beginInvitation, change, share]);
    const element = useMemo(() => renderScene(scene), [scene, renderScene]);
    const previousElement = useMemo(() => prior ? renderScene(prior) : null, [prior, renderScene]);
    return React.createElement("div", { className: 'sangam-app motion-' + motionDirection, onPointerDown: () => setAutoPaused(true), onPointerUp: () => setAutoPaused(false), onPointerCancel: () => setAutoPaused(false), onTouchStart: e => { setAutoPaused(true); if (e.touches.length === 1)
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, onTouchEnd: e => { setAutoPaused(false); const t = touch.current; touch.current = null; if (!t)
            return; const dy = t.y - e.changedTouches[0].clientY, dx = t.x - e.changedTouches[0].clientX; if (Math.abs(dy) > 65 && Math.abs(dy) > Math.abs(dx) * 1.15)
            step(dy > 0 ? 1 : -1); } },
        React.createElement("main", { className: "reels-world", "aria-label": "Wedding invitation experience" },
            prior && React.createElement("section", { className: 'reel-slide scene-' + prior + ' reel-leaving', key: 'previous-' + prior, "aria-hidden": "true" },
                React.createElement(Bg, { scene: prior }),
                React.createElement("div", { className: "cinema-stage" },
                    React.createElement("div", { className: "stage-inner" }, previousElement))),
            React.createElement("section", { className: 'reel-slide scene-' + scene + ' ' + (prior ? 'reel-entering' : 'reel-settled'), key: scene },
                React.createElement(Bg, { scene: scene }),
                React.createElement("div", { className: "cinema-stage" },
                    React.createElement("div", { className: "stage-inner" }, element),
                    index === 0 && React.createElement("span", { className: "scroll-discovery", "aria-hidden": "true" },
                        "SCROLL OR SWIPE UP ",
                        React.createElement("span", null, "\u2191"))))),
        React.createElement("header", { className: "topline" },
            React.createElement("button", { className: "brand", onClick: () => change(0), title: "Back to beginning" },
                "D ",
                React.createElement("span", null, "\u00B7"),
                " R"),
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
        React.createElement(BackgroundMusic, { enabled: musicEnabled }),
        message && React.createElement("div", { className: "toast", role: "status" }, message));
}
