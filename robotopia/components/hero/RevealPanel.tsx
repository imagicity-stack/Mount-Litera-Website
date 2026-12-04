'use client';

import { Unlock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { detectMotionTier, safeSession } from '@/lib/client/device';

type Props = {
  isoDate: string;
  dateLabel: string;
  label: string;
  decrypting: string;
  status: string;
};

const STORAGE_KEY = 'robotopia:decrypted';
const rand = (n: number) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');

function istParts(iso: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { dd: get('day'), mm: get('month'), yyyy: get('year') };
}

function remaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  const s = Math.floor(diff / 1000);
  return {
    done: diff === 0,
    days: Math.floor(s / 86400),
    hrs: Math.floor((s % 86400) / 3600),
    min: Math.floor((s % 3600) / 60),
    sec: s % 60
  };
}

/** Date revealed: one-time "DECRYPTING..." per visit, then a live countdown. */
export default function RevealPanel({ isoDate, dateLabel, label, decrypting, status }: Props) {
  const real = istParts(isoDate);
  const target = Date.parse(isoDate);
  const [phase, setPhase] = useState<'decrypt' | 'count'>('count');
  const [digits, setDigits] = useState(real);
  const [left, setLeft] = useState<ReturnType<typeof remaining> | null>(null);

  // One-time decrypt sequence
  useEffect(() => {
    if (detectMotionTier() === 'off' || safeSession.get(STORAGE_KEY)) return;
    setPhase('decrypt');
    const start = performance.now();
    const total = 2200;
    const id = window.setInterval(() => {
      const p = (performance.now() - start) / total;
      setDigits({
        dd: p > 0.45 ? real.dd : rand(2),
        mm: p > 0.7 ? real.mm : rand(2),
        yyyy: p > 0.9 ? real.yyyy : rand(4)
      });
      if (p >= 1.15) {
        window.clearInterval(id);
        setDigits(real);
        safeSession.set(STORAGE_KEY, '1');
        setPhase('count');
      }
    }, 70);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isoDate]);

  // Live countdown
  useEffect(() => {
    if (phase !== 'count') return;
    setLeft(remaining(target));
    const id = window.setInterval(() => setLeft(remaining(target)), 1000);
    return () => window.clearInterval(id);
  }, [phase, target]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const units = left
    ? [
        { v: String(left.days).padStart(2, '0'), l: 'Days' },
        { v: pad(left.hrs), l: 'Hrs' },
        { v: pad(left.min), l: 'Min' },
        { v: pad(left.sec), l: 'Sec' }
      ]
    : [
        { v: '--', l: 'Days' },
        { v: '--', l: 'Hrs' },
        { v: '--', l: 'Min' },
        { v: '--', l: 'Sec' }
      ];

  return (
    <div className="frame frame-hover p-6 sm:p-8" role="group" aria-label={`Robotopia 1.0 takes place on ${dateLabel}`}>
      <div className="flex items-center gap-2 text-xs font-bold uppercase italic tracking-[0.24em] text-brand" aria-hidden="true">
        <Unlock className="h-3.5 w-3.5" strokeWidth={2.2} />
        {phase === 'decrypt' ? decrypting : label}
      </div>

      <div className="mt-6 grid grid-cols-[repeat(5,auto)] items-center justify-start gap-x-3 gap-y-1 font-display sm:gap-x-4" aria-hidden="true">
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">DD</span>
        <span />
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">MM</span>
        <span />
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">YYYY</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums text-brand">{digits.dd}</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-light leading-none text-ink-faint">/</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums text-brand">{digits.mm}</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-light leading-none text-ink-faint">/</span>
        <span className="text-gradient pr-1 text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums">{digits.yyyy}</span>
      </div>
      <p className="mt-4 min-h-[1.75rem] text-base text-ink" aria-hidden="true">
        {phase === 'count' ? dateLabel : <span className="text-sm font-bold uppercase italic tracking-[0.2em] text-ink-muted">Decrypting transmission...</span>}
      </p>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-brand/50 via-brand/10 to-transparent" aria-hidden="true" />

      {phase === 'count' && left?.done ? (
        <p className="mt-5 text-sm font-bold uppercase italic tracking-[0.2em] text-brand">[ MISSION LIVE ]</p>
      ) : (
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label="Countdown to Robotopia 1.0">
          {units.map((u, i) => (
            <div key={u.l} className="relative border border-brand/20 bg-brand-tint/60 px-1 py-3 text-center">
              <div className="font-display text-2xl font-black italic tabular-nums text-ink sm:text-3xl">{phase === 'count' ? u.v : '--'}</div>
              <div className="mt-1 text-[11px] font-bold uppercase italic tracking-[0.2em] text-ink-muted">{u.l}</div>
              {i < 3 ? <span className="absolute -right-[7px] top-1/2 hidden -translate-y-1/2 text-brand/50 sm:block" aria-hidden="true">:</span> : null}
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs font-bold uppercase italic tracking-[0.22em] text-brand" aria-hidden="true">
        {phase === 'decrypt' ? '[ STATUS: DECRYPTING ]' : status}
        <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-brand" />
      </p>
    </div>
  );
}
