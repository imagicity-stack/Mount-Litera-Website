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
    <div className="hud hud-hover p-5 sm:p-7" role="group" aria-label={`Robotopia 1.0 takes place on ${dateLabel}`}>
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-signal" aria-hidden="true">
        <Unlock className="h-3.5 w-3.5" strokeWidth={2.2} />
        {phase === 'decrypt' ? decrypting : label}
      </div>

      <div className="mt-6 font-mono" aria-hidden="true">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_2fr] items-end gap-x-2 text-[10px] uppercase tracking-[0.3em] text-ink-faint sm:gap-x-3">
          <span>DD</span>
          <span />
          <span>MM</span>
          <span />
          <span>YYYY</span>
        </div>
        <div className="mt-1 grid grid-cols-[1fr_auto_1fr_auto_2fr] items-center gap-x-2 whitespace-nowrap text-[clamp(2.1rem,10vw,3.4rem)] font-medium leading-none tabular-nums text-cyan text-glow sm:gap-x-3">
          <span>{digits.dd}</span>
          <span className="text-ink-faint [text-shadow:none]">/</span>
          <span>{digits.mm}</span>
          <span className="text-ink-faint [text-shadow:none]">/</span>
          <span>{digits.yyyy}</span>
        </div>
      </div>
      <p className="mt-4 min-h-[1.75rem] text-base text-ink" aria-hidden="true">
        {phase === 'count' ? dateLabel : <span className="font-mono text-sm uppercase tracking-[0.2em] text-ink-muted">Decrypting transmission...</span>}
      </p>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan/50 via-cyan/10 to-transparent" aria-hidden="true" />

      {phase === 'count' && left?.done ? (
        <p className="mt-5 font-mono text-sm uppercase tracking-[0.2em] text-signal">[ MISSION LIVE ]</p>
      ) : (
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label="Countdown to Robotopia 1.0">
          {units.map((u, i) => (
            <div key={u.l} className="relative border border-cyan/20 bg-void-700/60 px-1 py-3 text-center">
              <div className="font-mono text-2xl font-medium tabular-nums text-ink sm:text-3xl">{phase === 'count' ? u.v : '--'}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">{u.l}</div>
              {i < 3 ? <span className="absolute -right-[7px] top-1/2 hidden -translate-y-1/2 font-mono text-cyan/50 sm:block" aria-hidden="true">:</span> : null}
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan" aria-hidden="true">
        {phase === 'decrypt' ? '[ STATUS: DECRYPTING ]' : status}
        <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-cyan" />
      </p>
    </div>
  );
}
