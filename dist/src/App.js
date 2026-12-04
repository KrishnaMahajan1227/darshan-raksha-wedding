import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { invitation, sortedEvents } from './config/invitation';
import { downloadICS, hasValidDate, googleCalendarUrl } from './lib/calendar';
import { showDate, showTime, safeMaps } from './lib/format';
import './styles.css';
const scenes = ['arrival', 'invitation', 'couple', 'haldi', 'mehendi', 'bangles', 'sangeet', 'wedding', 'venue'];
const titles = { arrival: 'Welcome', invitation: 'The Invitation', couple: 'The Couple', haldi: 'Haldi', mehendi: 'Mehendi', bangles: 'Bangle Ceremony', sangeet: 'Sangeet', wedding: 'The Wedding', venue: 'The Venue' };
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
const SCENE_LOCK_MS = 820;
const TRANSITION_SETTLE_MS = 860;
const WHEEL_TRIGGER = 72;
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
        React.createElement("img", { className: "hero-logo", src: "/media/brand/darshan-raksha-mark.webp", alt: "Darshan Raksha", fetchPriority: "high" }),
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
        React.createElement("div", { className: "invitation-aura", "aria-hidden": "true" },
            React.createElement("span", null, "\u274B"),
            React.createElement("span", null, "\u273F"),
            React.createElement("span", null, "\u274B")),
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
function Couple() {
    const photo = invitation.media.togetherPhoto;
    return React.createElement("div", { className: "act couple-act couple-editorial royal-couple" },
        React.createElement("div", { className: "couple-heading" },
            React.createElement("span", { className: "eyebrow" }, "A SIGNATURE PORTRAIT EXPERIENCE"),
            React.createElement("div", { className: "heading-rule", "aria-hidden": "true" }, "\u2727 \u2014 \u2727"),
            React.createElement("h2", null,
                "One celebration.",
                React.createElement("br", null),
                React.createElement("em", null, "One forever.")),
            React.createElement("p", null, "A grand keepsake portrait, styled like an heirloom invitation in itself."),
            React.createElement("div", { className: "couple-signature" },
                leadName,
                " ",
                React.createElement("i", null, "&"),
                " ",
                partnerName)),
        React.createElement("figure", { className: "couple-feature royal-portrait" },
            React.createElement("span", { className: "portrait-crown", "aria-hidden": "true" }, "\u274B"),
            React.createElement("span", { className: "portrait-side-flourish flourish-left", "aria-hidden": "true" }, "\u273F"),
            React.createElement("span", { className: "portrait-side-flourish flourish-right", "aria-hidden": "true" }, "\u273F"),
            React.createElement("div", { className: "portrait-plaque" },
                React.createElement("span", null, "THE COUPLE"),
                React.createElement("strong", null,
                    leadName,
                    " ",
                    React.createElement("i", null, "&"),
                    " ",
                    partnerName)),
            React.createElement("div", { className: "portrait-border" },
                React.createElement("div", { className: "couple-photo-window" }, photo ? React.createElement("img", { src: asset(photo), alt: `${leadName} and ${partnerName} together`, style: { objectPosition: invitation.media.photoFocalPoints.together } }) : React.createElement("div", { className: "couple-photo-placeholder", role: "img", "aria-label": "Space reserved for a single couple photograph" },
                    React.createElement("span", { className: "portrait-initials" },
                        "D ",
                        React.createElement("i", null, "&"),
                        " R"),
                    React.createElement("span", { className: "placeholder-divider" }, "\u2726"),
                    React.createElement("span", { className: "placeholder-label" }, "A BESPOKE COUPLE PORTRAIT"),
                    React.createElement("span", { className: "placeholder-instruction" }, "Your signature photograph will live here")))),
            React.createElement("figcaption", null,
                React.createElement("span", null, "AN HEIRLOOM PORTRAIT"),
                React.createElement("strong", null,
                    leadName,
                    " ",
                    React.createElement("i", null, "&"),
                    " ",
                    partnerName),
                React.createElement("span", null, "FEBRUARY \u00B7 2027 \u00B7 BENGALURU")),
            React.createElement("span", { className: "portrait-bottom-mark", "aria-hidden": "true" }, "\u2767")));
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
function Atmosphere() { return React.createElement("div", { className: "atmosphere", "aria-hidden": "true" },
    React.createElement("span", { className: "floral-sway floral-left" }),
    React.createElement("span", { className: "floral-sway floral-right" }),
    React.createElement("span", { className: "bloom-glow bloom-left" }),
    React.createElement("span", { className: "bloom-glow bloom-right" }),
    Array.from({ length: 6 }, (_, i) => React.createElement("span", { key: i, className: 'floating-petal petal-' + i }, "\u273F")),
    React.createElement("span", { className: "light-glimmer light-one" }),
    React.createElement("span", { className: "light-glimmer light-two" })); }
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
    const cooldown = useRef(0), sum = useRef(0), touch = useRef(null), clear = useRef(null);
    const scene = scenes[index];
    useEffect(() => {
        const next = scenes[index + 1];
        if (!next)
            return;
        const mobile = window.matchMedia('(max-width:700px)').matches;
        const image = new Image();
        image.decoding = 'async';
        image.src = `/media/new-scenes/${next}-${mobile ? 'mobile' : 'desktop'}.webp`;
    }, [index]);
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
        if (clamped === index || Date.now() - cooldown.current < SCENE_LOCK_MS)
            return;
        setMotionDirection(forcedDirection || (clamped > index ? 'forward' : 'reverse'));
        setPrior(scenes[index]);
        setIndex(clamped);
        sum.current = 0;
        cooldown.current = Date.now();
        if (clear.current)
            clearTimeout(clear.current);
        clear.current = setTimeout(() => setPrior(null), TRANSITION_SETTLE_MS);
    }, [index]);
    const step = useCallback((delta) => { if (Date.now() - cooldown.current < SCENE_LOCK_MS)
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
    useEffect(() => { function wheel(e) { if (e.target?.closest('iframe,video'))
        return; e.preventDefault(); if (Math.abs(e.deltaY) < 3)
        return; sum.current += e.deltaY; if (Math.abs(sum.current) >= WHEEL_TRIGGER) {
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
                current === 'venue' ? React.createElement(Venue, { start: () => change(0), share: share }) :
                    React.createElement(Ceremony, { scene: current }), [beginInvitation, change, share]);
    const element = useMemo(() => renderScene(scene), [scene, renderScene]);
    const previousElement = useMemo(() => prior ? renderScene(prior) : null, [prior, renderScene]);
    return React.createElement("div", { className: 'sangam-app motion-' + motionDirection + ' active-' + scene, onTouchStart: e => { if (e.touches.length === 1)
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, onTouchEnd: e => { const t = touch.current; touch.current = null; if (!t)
            return; const dy = t.y - e.changedTouches[0].clientY, dx = t.x - e.changedTouches[0].clientX; if (Math.abs(dy) > 65 && Math.abs(dy) > Math.abs(dx) * 1.15)
            step(dy > 0 ? 1 : -1); } },
        React.createElement("main", { className: "reels-world", "aria-label": "Wedding invitation experience" },
            prior && React.createElement("section", { className: 'reel-slide scene-' + prior + ' reel-leaving', key: 'previous-' + prior, "aria-hidden": "true" },
                React.createElement(Bg, { scene: prior }),
                React.createElement(Atmosphere, null),
                React.createElement("div", { className: "cinema-stage" },
                    React.createElement("div", { className: "stage-inner" }, previousElement))),
            React.createElement("section", { className: 'reel-slide scene-' + scene + ' ' + (prior ? 'reel-entering' : 'reel-settled'), key: scene },
                React.createElement(Bg, { scene: scene }),
                React.createElement(Atmosphere, null),
                React.createElement("div", { className: "cinema-stage" },
                    React.createElement("div", { className: "stage-inner" }, element),
                    index === 0 && React.createElement("span", { className: "scroll-discovery", "aria-hidden": "true" },
                        "SCROLL OR SWIPE UP ",
                        React.createElement("span", null, "\u2191"))))),
        React.createElement("header", { className: "topline" },
            React.createElement("button", { className: "brand", onClick: () => change(0), title: "Back to beginning" },
                React.createElement("img", { src: "/media/brand/darshan-raksha-mark.webp", alt: "Darshan Raksha" })),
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
                "AN INVITATION EXPERIENCE BY ",
                React.createElement("b", null, "Alottt"),
                React.createElement("small", null, "alottt.com \u2197")),
            React.createElement("span", { className: "credit-line" })),
        React.createElement(BackgroundMusic, { enabled: musicEnabled }),
        message && React.createElement("div", { className: "toast", role: "status" }, message));
}
