/**
 * Robotopia's thin wrapper around the school's mailer (lib/mailer.js, unchanged).
 *
 * 1. Try to send AS robotopia@eldenheights.org (site.mail.from).
 * 2. If that mailbox cannot send yet (not created, or not allowed by the
 *    Microsoft 365 access policy), retry from the school's existing sender
 *    (MS_SENDER or SMTP_FROM). Mail keeps flowing either way, and reply-to
 *    always points at the right person.
 */
import 'server-only';
import { sendEmail } from './mailer';
import { site } from '@/content/site';

type Message = { to: string; subject: string; text: string; html: string; replyTo?: string };

const usesGraph = () => Boolean(process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET);

/** Graph needs a bare mailbox address. SMTP (nodemailer) accepts a display name. */
function formatFrom(address: string) {
  if (usesGraph() || address.includes('<')) return address;
  return `"${site.mail.fromName}" <${address}>`;
}

export async function sendRobotopiaMail(msg: Message) {
  const preferred = site.mail.from;
  const fallback = process.env.MS_SENDER || process.env.SMTP_FROM || '';

  try {
    await sendEmail({ ...msg, replyTo: msg.replyTo, from: formatFrom(preferred) });
    return { sender: preferred };
  } catch (error) {
    const fallbackBare = fallback.replace(/^.*<([^>]+)>.*$/, '$1').trim().toLowerCase();
    if (!fallback || fallbackBare === preferred.toLowerCase()) throw error;
    console.warn(`[robotopia-mail] Sending as ${preferred} failed, retrying from ${fallbackBare}:`, (error as Error)?.message);
    await sendEmail({ ...msg, replyTo: msg.replyTo, from: formatFrom(fallback) });
    return { sender: fallbackBare };
  }
}
