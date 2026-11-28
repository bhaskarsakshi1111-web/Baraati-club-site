import fs from 'node:fs';
import path from 'node:path';
import type { Invite } from './invites';

/** Date and time helpers shared by the online invite and its printable PDF card. All times are IST. */
export const TZ = 'Asia/Kolkata';
export const at = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`);
export const fmtDay = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'long', timeZone: TZ });
export const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });
export const fmtTime = (d: Date) =>
  d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TZ }).replace(/\s?([ap])\.?m\.?/i, ' $1m');
export const dayNum = (d: Date) => d.toLocaleDateString('en-IN', { day: '2-digit', timeZone: TZ });
export const monShort = (d: Date) => d.toLocaleDateString('en-IN', { month: 'short', timeZone: TZ });

/** The facts both views need: dated events, the main function and the date span. */
export function inviteFacts(invite: Invite) {
  const events = invite.events.map((e) => ({ ...e, start: at(e.date, e.start), end: at(e.date, e.end) }));
  const main = events.find((e) => e.isMain) ?? events[0];
  const first = events[0];
  const last = events[events.length - 1];
  const span = `${dayNum(first.start)}–${dayNum(last.start)} ${first.start.toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: TZ })}`;
  const dotDate = main.start
    .toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: TZ })
    .split('/')
    .join(' · ');
  return { events, main, span, dotDate, rsvpBy: fmtDate(at(invite.rsvpBy, '12:00')), couple: `${invite.partnerA} & ${invite.partnerB}` };
}

/** The PDF card lives at /invites/<slug>.pdf once `npm run invite-pdf` has made it. */
export const pdfHref = (slug: string) => `/invites/${slug}.pdf`;
export const pdfExists = (slug: string) => fs.existsSync(path.join(process.cwd(), 'public', 'invites', `${slug}.pdf`));
