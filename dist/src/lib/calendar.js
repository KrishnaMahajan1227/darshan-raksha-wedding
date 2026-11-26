const hasDate = (event) => Boolean(/^\d{4}-\d{2}-\d{2}$/.test(event.date) && !isNaN(Date.parse(`${event.date}T00:00:00`)));
const hasTimeRange = (event) => Boolean(/^\d{2}:\d{2}$/.test(event.startTime) && /^\d{2}:\d{2}$/.test(event.endTime) && !isNaN(Date.parse(`${event.date}T${event.startTime}:00`)) && event.endTime > event.startTime);
export const hasValidDate = (event) => hasDate(event);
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
export function createICS(events, tz = 'Asia/Kolkata') {
    const valid = events.filter(hasDate);
    if (!valid.length)
        return '';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Temple of Five Invitations//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...vtz(tz), ...valid.flatMap(e => linesFor(e, tz, stamp)), 'END:VCALENDAR'];
    return body.map(fold).join('\r\n') + '\r\n';
}
export function downloadICS(events, tz = 'Asia/Kolkata') {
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
export function googleCalendarUrl(e, tz = 'Asia/Kolkata') {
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
