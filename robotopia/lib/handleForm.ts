import 'server-only';
import { NextResponse } from 'next/server';
import { site } from '@/content/site';
import { HONEYPOT_FIELD, MIN_FILL_MS, type Errors } from '@/lib/validation';
import { autoReplyEmail, teamEmail } from '@/lib/emailTemplates';
import { sendRobotopiaMail } from '@/lib/robotopiaMail';

type Valid<T> = { ok: true; data: T } | { ok: false; errors: Errors };

type Config<T extends { name: string; email: string; message: string }> = {
  validate: (input: Record<string, unknown>) => Valid<T>;
  subject: (data: T) => string;
  title: (data: T) => string;
  rows: (data: T) => [string, string][];
  topic: (data: T) => string;
};

export async function handleForm<T extends { name: string; email: string; message: string }>(request: Request, cfg: Config<T>) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 20_000) return NextResponse.json({ ok: false, error: 'Message too large.' }, { status: 413 });

  let input: Record<string, unknown> = {};
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Spam traps: answer like a success so bots learn nothing.
  const startedAt = Number(input.startedAt);
  const honeypot = typeof input[HONEYPOT_FIELD] === 'string' && (input[HONEYPOT_FIELD] as string).trim() !== '';
  if (honeypot || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const result = cfg.validate(input);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  const data = result.data;

  try {
    const team = teamEmail(cfg.title(data), cfg.rows(data), data.message);
    await sendRobotopiaMail({ to: site.mail.to, subject: cfg.subject(data), replyTo: data.email, ...team });
  } catch (error) {
    const e = error as { message?: string; responseCode?: number; response?: unknown };
    console.error('[robotopia-form] team email failed:', { message: e?.message, responseCode: e?.responseCode });
    const body: Record<string, unknown> = { ok: false, error: 'send_failed' };
    if (process.env.DEBUG_EMAIL === '1') body.detail = e?.message;
    return NextResponse.json(body, { status: 500 });
  }

  // The confirmation is a nice-to-have: never fail the request because of it.
  try {
    const reply = autoReplyEmail(data.name, cfg.topic(data));
    await sendRobotopiaMail({
      to: data.email,
      subject: 'Transmission received: Robotopia 1.0',
      replyTo: site.mail.to,
      ...reply
    });
  } catch (error) {
    console.warn('[robotopia-form] auto-reply failed:', (error as Error)?.message);
  }

  return NextResponse.json({ ok: true });
}
