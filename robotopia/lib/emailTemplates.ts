import 'server-only';
import { site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';

export const escapeHtml = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

type Row = [label: string, value: string];

const shell = (inner: string) => `<!doctype html><html><body style="margin:0;padding:0;background:#F7F5FC;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5FC;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #DDD3F3;">
<tr><td style="background:linear-gradient(100deg,#3B1A78,#6D28D9);background-color:#4C1D95;padding:22px 28px;">
<div style="font-size:22px;font-weight:900;font-style:italic;color:#ffffff;letter-spacing:.5px;">ROBOTOPIA 1.0</div>
<div style="font-size:11px;font-weight:700;font-style:italic;color:#E4DAFB;letter-spacing:5px;margin-top:4px;">THE AI EXPO</div>
</td></tr>
<tr><td style="padding:28px;color:#170E2C;font-size:15px;line-height:1.6;">${inner}</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #EEE8FA;color:#675C80;font-size:12px;">${escapeHtml(site.hostedBy)}<br/>${escapeHtml(site.contact.email)}</td></tr>
</table></td></tr></table></body></html>`;

/** The email the Robotopia team receives. */
export function teamEmail(title: string, rows: Row[], message: string) {
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#675C80;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:8px 0;font-weight:bold;">${escapeHtml(v)}</td></tr>`
    )
    .join('');
  const html = shell(`<div style="font-size:12px;font-weight:700;letter-spacing:3px;color:#6D28D9;">INCOMING TRANSMISSION</div>
<h1 style="margin:6px 0 18px;font-size:20px;">${escapeHtml(title)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0">${table}</table>
<div style="margin-top:18px;padding:14px 16px;background:#F7F5FC;border-left:4px solid #6D28D9;white-space:pre-wrap;">${escapeHtml(message)}</div>
<p style="margin-top:18px;color:#675C80;font-size:13px;">Reply to this email to answer them directly.</p>`);
  const text = [title, '', ...rows.map(([k, v]) => `${k}: ${v}`), '', 'Message:', message].join('\n');
  return { html, text };
}

/** The confirmation the visitor receives. Uses only the PUBLIC date label. */
export function autoReplyEmail(name: string, topic: string) {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const first = name.split(/\s+/)[0] || name;
  const html = shell(`<div style="font-size:12px;font-weight:700;letter-spacing:3px;color:#6D28D9;">TRANSMISSION RECEIVED</div>
<h1 style="margin:6px 0 16px;font-size:22px;">Signal locked, ${escapeHtml(first)}.</h1>
<p>Your message about <strong>${escapeHtml(topic)}</strong> has reached the Robotopia 1.0 team. A human (not a robot, we promise) will get back to you within 24 hours.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;border:1px solid #DDD3F3;width:100%;">
<tr><td style="padding:14px 16px;">
<div style="font-size:11px;font-weight:700;letter-spacing:3px;color:#675C80;">EVENT</div>
<div style="font-weight:bold;">${escapeHtml(site.name)}, ${escapeHtml(site.subLabel)}</div>
<div style="font-size:11px;font-weight:700;letter-spacing:3px;color:#675C80;margin-top:10px;">DATE</div>
<div style="font-weight:bold;">${escapeHtml(when)}${event.revealed ? '' : ' (exact date: classified, reveal coming soon)'}</div>
<div style="font-size:11px;font-weight:700;letter-spacing:3px;color:#675C80;margin-top:10px;">VENUE</div>
<div style="font-weight:bold;">${escapeHtml(site.venue.short)}</div>
</td></tr></table>
<p style="font-style:italic;color:#463B5E;">${escapeHtml(site.motto)}</p>
<p>Team Robotopia<br/><a href="${site.url}" style="color:#6D28D9;">${site.url.replace('https://', '')}</a></p>`);
  const text = [
    `Signal locked, ${first}.`,
    '',
    `Your message about ${topic} has reached the Robotopia 1.0 team. A human (not a robot, we promise) will get back to you within 24 hours.`,
    '',
    `Event: ${site.name}, ${site.subLabel}`,
    `Date: ${when}${event.revealed ? '' : ' (exact date: classified, reveal coming soon)'}`,
    `Venue: ${site.venue.short}`,
    '',
    site.motto,
    '',
    'Team Robotopia',
    site.url
  ].join('\n');
  return { html, text };
}
