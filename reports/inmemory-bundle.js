/* A dependency-free static preview adapter for the local React 16 UMD runtime.
   Full source uses normal React 19 hooks when built with npm/Vite. */
const React=window.React;
let active=null;
const eq=(a,b)=>a&&b&&a.length===b.length&&a.every((x,i)=>Object.is(x,b[i]));
class HookHost extends React.Component{
 constructor(props){super(props);this.hooks=[];this.index=0;this.pending=[];this.dead=false;}
 render(){this.index=0;this.pending=[];active=this;let out;try{out=this.props.fn(this.props.props||{})}finally{active=null}return out;}
 componentDidMount(){this.commit()}
 componentDidUpdate(){this.commit()}
 componentWillUnmount(){this.dead=true;for(const h of this.hooks)if(h&&typeof h.cleanup==='function')try{h.cleanup()}catch{}}
 commit(){for(const i of this.pending){const h=this.hooks[i];if(h.cleanup)try{h.cleanup()}catch{};h.cleanup=h.effect?.()||null;}}
}
const useState=(init)=>{const host=active;if(!host)throw Error('useState without HookHost');const i=host.index++;if(!host.hooks[i])host.hooks[i]={value:typeof init==='function'?init():init};const value=host.hooks[i].value;return [value,(v)=>{const prev=host.hooks[i].value;const next=typeof v==='function'?v(prev):v;if(Object.is(prev,next)||host.dead)return;host.hooks[i].value=next;host.forceUpdate();}];};
const useRef=(initial)=>{const h=active,i=h.index++;if(!h.hooks[i])h.hooks[i]={current:initial};return h.hooks[i];};
const useMemo=(fn,deps)=>{const h=active,i=h.index++;if(!h.hooks[i]||!eq(h.hooks[i].deps,deps))h.hooks[i]={value:fn(),deps};return h.hooks[i].value;};
const useEffect=(fn,deps)=>{const h=active,i=h.index++;if(!h.hooks[i])h.hooks[i]={deps:null,cleanup:null};const record=h.hooks[i];if(!deps||!eq(record.deps,deps)){record.deps=deps;record.effect=fn;h.pending.push(i);}};
const useCallback=(fn,deps)=>useMemo(()=>fn,deps);
// Offline UMD React 16.0 does not provide native hooks. Wrap functional children
// in an instance-local hook host; the real Vite/React 19 build uses native hooks.
const _createElement=React.createElement.bind(React);
React.createElement=function(type,props,...children){
 // React 16.0 UMD predates object refs: bridge useRef objects to callback refs.
 if(props && props.ref && typeof props.ref==='object' && 'current' in props.ref){const r=props.ref;props={...props,ref:(element)=>{r.current=element;}};}
 if(typeof type==='function' && type!==HookHost && !type.prototype?.isReactComponent){
  return _createElement(HookHost,{fn:type,props:{...(props||{}),children}});
 }
 return _createElement(type,props,...children);
};


const invitation = {
    couple: { brideName: 'Dr. Raksha', groomName: 'Darshan', displayOrder: 'bride-first', brideNativeName: '', groomNativeName: '', brideFamily: '', groomFamily: '', parents: { bride: '', groom: '' }, blessing: '', sacredInvocation: '' },
    wedding: { weddingDate: '2027-02-22', weddingStartTime: '', weddingEndTime: '', weddingVenue: 'The Tamarind Tree', weddingAddress: '88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108', weddingCity: 'Bengaluru, Karnataka', weddingMapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', timeZone: 'Asia/Kolkata' },
    events: [
        { id: 'haldi', title: 'Haldi', alternateTitle: '', subtitle: 'The Turmeric Invitation', date: '2027-02-21', startTime: '', endTime: '', venue: 'The Tamarind Tree', address: 'Bengaluru, Karnataka', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', dressCode: '', dressCodeColors: [], note: 'Join us for a joyful gathering of turmeric, blessings, laughter and the warmth of family.', accentTheme: 'turmeric', icon: 'sun', order: 1, optionalLivestreamUrl: '' },
        { id: 'mehendi', title: 'Mehendi', alternateTitle: '', subtitle: 'The Botanical Invitation', date: '2027-02-21', startTime: '', endTime: '', venue: 'The Tamarind Tree', address: 'Bengaluru, Karnataka', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', dressCode: '', dressCodeColors: [], note: 'Join us for a beautiful celebration of henna, flowers, laughter and cherished company.', accentTheme: 'mehendi', icon: 'leaf', order: 2, optionalLivestreamUrl: '' },
        { id: 'bangles', title: 'Bangle Ceremony', alternateTitle: 'Bangles Bharna', subtitle: 'The Heirloom Invitation', date: '2027-02-21', startTime: '', endTime: '', venue: 'The Tamarind Tree', address: 'Bengaluru, Karnataka', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', dressCode: '', dressCodeColors: [], note: 'Together, let us celebrate this cherished tradition with colour, warm wishes and blessings.', accentTheme: 'vermilion', icon: 'circle', order: 3, optionalLivestreamUrl: '' },
        { id: 'sangeet', title: 'Sangeet', alternateTitle: '', subtitle: 'The Musical Evening', date: '2027-02-21', startTime: '', endTime: '', venue: 'The Tamarind Tree', address: 'Bengaluru, Karnataka', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', dressCode: '', dressCodeColors: [], note: 'An evening of music, fond memories and joyful celebration awaits. Join us.', accentTheme: 'plum', icon: 'music', order: 4, optionalLivestreamUrl: '' },
        { id: 'wedding', title: 'The Wedding', alternateTitle: '', subtitle: 'The Wedding Mahotsav Folio', date: '2027-02-22', startTime: '', endTime: '', venue: 'The Tamarind Tree', address: '88, Avalahalli, Anjanapura Post, JP Nagar 9th Phase, Kanakapura Road, Bengaluru, Karnataka 560108', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The%20Tamarind%20Tree%2C%20Kanakapura%20Road%2C%20Bengaluru', dressCode: '', dressCodeColors: [], note: 'With the blessings of our families, we request the honour of your presence as we begin our new chapter together.', accentTheme: 'ivory', icon: 'flower', order: 5, optionalLivestreamUrl: '' }
    ],
    media: { templeVideos: { clips: [] }, templeStills: [1, 2, 3, 4, 5, 6].map(i => ({ landscape: '/media/scenes/entrance.webp', portrait: '/media/scenes/entrance-mobile.webp' })), portraitStills: [], bridePhoto: '/media/couple/bride.jpg', groomPhoto: '/media/couple/groom.jpg', togetherPhoto: '', coupleFilm: '', coupleFilmPoster: '', coupleYoutubeWatchUrl: '', coupleYoutubeEmbed: '', extraCoupleMoments: [], audio: '', backgroundSongYoutubeUrl: 'https://music.youtube.com/watch?v=xOieuWZmhYc&si=ydAXORKkjul1zLYy&drli=1', backgroundSongStartSeconds: 20, photoFocalPoints: { bride: '50% 40%', groom: '50% 37%', together: '50% 50%' } },
    website: { siteUrl: '', language: 'en', regionalLanguage: '', theme: 'sacred-sangam', hashtag: '', helpContacts: [], parkingInformation: '', accommodationInformation: '', hideEmptyMedia: false, reducedMotionSettings: 'respect' }
};
// Wedding shorthand and the fifth ceremony always resolve to one consistent event.
// Prefer top-level wedding values if present, otherwise take the event's own values.
const resolvedEvents = invitation.events.map(e => e.id === 'wedding' ? {
    ...e,
    date: invitation.wedding.weddingDate || e.date,
    startTime: invitation.wedding.weddingStartTime || e.startTime,
    endTime: invitation.wedding.weddingEndTime || e.endTime,
    venue: invitation.wedding.weddingVenue || e.venue,
    address: invitation.wedding.weddingAddress || e.address,
    mapsUrl: invitation.wedding.weddingMapsUrl || e.mapsUrl
} : e);
const sortedEvents = [...resolvedEvents].sort((a, b) => a.order - b.order);

const showDate = (date) => date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Date to be announced';
const showTime = (e) => e.startTime ? `${e.startTime}${e.endTime ? ' – ' + e.endTime : ''} IST` : 'Time to be announced';
const showVenue = (e) => e.venue || 'Venue to be announced';
const safeMaps = (s) => { try {
    const u = new URL(s);
    return u.protocol === 'https:' && (u.hostname.endsWith('google.com') || u.hostname.endsWith('goo.gl') || u.hostname.endsWith('google.co.in')) ? u.toString() : '';
}
catch {
    return '';
} };

const hasDate = (event) => Boolean(/^\d{4}-\d{2}-\d{2}$/.test(event.date) && !isNaN(Date.parse(`${event.date}T00:00:00`)));
const hasTimeRange = (event) => Boolean(/^\d{2}:\d{2}$/.test(event.startTime) && /^\d{2}:\d{2}$/.test(event.endTime) && !isNaN(Date.parse(`${event.date}T${event.startTime}:00`)) && event.endTime > event.startTime);
const hasValidDate = (event) => hasDate(event);
const basic = (s) => s.replace(/[-:]/g, '');
const escapeICS = (s) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const fold = (s) => { const lines = []; let current = ''; for (const char of s) {
    if (new TextEncoder().encode(current + char).length > 74) {
        lines.push(current);
        current = ' ' + char;
    }
    else
        current += char;
} lines.push(current); return lines.join('\r\n'); };
const vtz = (timeZone) => timeZone === 'Asia/Kolkata' ? ['BEGIN:VTIMEZONE', 'TZID:Asia/Kolkata', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0530', 'TZOFFSETTO:+0530', 'TZNAME:IST', 'END:STANDARD', 'END:VTIMEZONE'] : [];
const utc = (date, time, zone) => {
    const [y, m, d] = date.split('-').map(Number);
    const [h, min] = time.split(':').map(Number);
    let value = Date.UTC(y, m - 1, d, h, min);
    for (let i = 0; i < 3; i++) {
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(value);
        const p = (kind) => Number(parts.find(x => x.type === kind)?.value || 0);
        const existing = Date.UTC(p('year'), p('month') - 1, p('day'), p('hour'), p('minute'));
        value += Date.UTC(y, m - 1, d, h, min) - existing;
    }
    return new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
};
const linesFor = (e, tz, now) => {
    const timed = hasTimeRange(e);
    if (timed) {
        const local = tz === 'Asia/Kolkata';
        const start = local ? `${basic(e.date)}T${basic(e.startTime)}00` : utc(e.date, e.startTime, tz);
        const end = local ? `${basic(e.date)}T${basic(e.endTime)}00` : utc(e.date, e.endTime, tz);
        return ['BEGIN:VEVENT', `UID:${e.id}-temple-five-invitations@invitation`, `DTSTAMP:${now}`, `DTSTART${local ? ';TZID=Asia/Kolkata' : ''}:${start}`, `DTEND${local ? ';TZID=Asia/Kolkata' : ''}:${end}`, `SUMMARY:${escapeICS(e.title)}`, `LOCATION:${escapeICS([e.venue, e.address].filter(Boolean).join(', '))}`, `DESCRIPTION:${escapeICS(e.note || 'Wedding celebration')}`, 'END:VEVENT'];
    }
    const [y, m, d] = e.date.split('-').map(Number);
    const next = new Date(Date.UTC(y, m - 1, d));
    next.setUTCDate(next.getUTCDate() + 1);
    const end = `${next.getUTCFullYear()}${String(next.getUTCMonth() + 1).padStart(2, '0')}${String(next.getUTCDate()).padStart(2, '0')}`;
    return ['BEGIN:VEVENT', `UID:${e.id}-temple-five-invitations@invitation`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${basic(e.date)}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:${escapeICS(e.title)}`, `LOCATION:${escapeICS([e.venue, e.address].filter(Boolean).join(', '))}`, `DESCRIPTION:${escapeICS((e.note || 'Wedding celebration') + ' · Time to be announced')}`, 'END:VEVENT'];
};
function createICS(events, tz = 'Asia/Kolkata') {
    const valid = events.filter(hasDate);
    if (!valid.length)
        return '';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Temple of Five Invitations//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...vtz(tz), ...valid.flatMap(e => linesFor(e, tz, stamp)), 'END:VCALENDAR'];
    return body.map(fold).join('\r\n') + '\r\n';
}
function downloadICS(events, tz = 'Asia/Kolkata') {
    const str = createICS(events, tz);
    if (!str)
        return;
    const blob = new Blob([str], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = events.length > 1 ? 'all-wedding-celebrations.ics' : `${events[0].id}-invitation.ics`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function googleCalendarUrl(e, tz = 'Asia/Kolkata') {
    if (!hasDate(e))
        return '';
    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.set('action', 'TEMPLATE');
    url.searchParams.set('text', e.title);
    if (hasTimeRange(e))
        url.searchParams.set('dates', `${utc(e.date, e.startTime, tz)}/${utc(e.date, e.endTime, tz)}`);
    else {
        const [y, m, d] = e.date.split('-').map(Number);
        const next = new Date(Date.UTC(y, m - 1, d));
        next.setUTCDate(next.getUTCDate() + 1);
        const nextStr = `${next.getUTCFullYear()}${String(next.getUTCMonth() + 1).padStart(2, '0')}${String(next.getUTCDate()).padStart(2, '0')}`;
        url.searchParams.set('dates', `${basic(e.date)}/${nextStr}`);
        url.searchParams.set('details', (e.note || 'Wedding celebration') + ' · Time to be announced');
    }
    if (!url.searchParams.has('details'))
        url.searchParams.set('details', e.note || 'Wedding celebration');
    url.searchParams.set('location', [e.venue, e.address].filter(Boolean).join(', '));
    return url.toString();
}






const scenes = ['arrival', 'invitation', 'couple', 'film', 'haldi', 'mehendi', 'bangles', 'sangeet', 'wedding', 'venue'];
const titles = { arrival: 'Welcome', invitation: 'The Invitation', couple: 'The Couple', film: 'Our Film', haldi: 'Haldi', mehendi: 'Mehendi', bangles: 'Bangle Ceremony', sangeet: 'Sangeet', wedding: 'The Wedding', venue: 'The Venue' };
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
        React.createElement("div", { className: "film-screen" }, embed ? React.createElement("iframe", { title: "Darshan and Dr. Raksha pre-wedding film", src: embed, allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share", allowFullScreen: true }) : invitation.media.coupleFilm ? React.createElement("video", { controls: true, playsInline: true, preload: "metadata", poster: invitation.media.coupleFilmPoster || undefined, src: invitation.media.coupleFilm }) : React.createElement("div", { className: "film-poster" },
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
function App() {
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

ReactDOM.render(React.createElement(App),document.getElementById('root'))