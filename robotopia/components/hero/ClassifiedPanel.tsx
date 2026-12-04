'use client';

import { Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { detectMotionTier } from '@/lib/client/device';

type Props = {
  label: string;
  subLine: string;
  status: string;
  ariaLabel: string;
  /** The public year, e.g. "2027". The only real digits this component ever knows. */
  year: string;
};

const rand2 = () => String(Math.floor(Math.random() * 100)).padStart(2, '0');
const rand4 = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');

/**
 * Date hidden: DD and MM are random digits forever. This component never
 * receives the real date, so it cannot leak it.
 */
export default function ClassifiedPanel({ label, subLine, status, ariaLabel, year }: Props) {
  const [dd, setDd] = useState('##');
  const [mm, setMm] = useState('##');
  const [yyyy, setYyyy] = useState(year);

  useEffect(() => {
    const tier = detectMotionTier();
    if (tier === 'off') return;
    const speed = tier === 'lite' ? 160 : 85;
    const settleAt = performance.now() + 1400;
    setYyyy(rand4());
    const id = window.setInterval(() => {
      setDd(rand2());
      setMm(rand2());
      setYyyy(performance.now() < settleAt ? rand4() : year);
    }, speed);
    return () => window.clearInterval(id);
  }, [year]);

  return (
    <div className="frame frame-hover p-6 sm:p-8" role="group" aria-label={ariaLabel}>
      <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase italic tracking-[0.24em] text-ink-muted" aria-hidden="true">
        <span className="flex items-center gap-2 text-brand">
          <Lock className="h-3.5 w-3.5" strokeWidth={2.2} />
          {label}
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand" />
          SEC-LVL 5
        </span>
      </div>

      <div className="mt-6 grid grid-cols-[repeat(5,auto)] items-center justify-start gap-x-3 gap-y-1 font-display sm:gap-x-4" aria-hidden="true">
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">DD</span>
        <span />
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">MM</span>
        <span />
        <span className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-ink-faint">YYYY</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums text-brand/75">{dd}</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-light leading-none text-ink-faint">/</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums text-brand/75">{mm}</span>
        <span className="text-[clamp(2.1rem,10vw,3.4rem)] font-light leading-none text-ink-faint">/</span>
        <span className="text-gradient pr-1 text-[clamp(2.1rem,10vw,3.4rem)] font-black italic leading-none tabular-nums">{yyyy}</span>
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-brand/50 via-brand/10 to-transparent" aria-hidden="true" />

      <p className="mt-4 text-lg font-semibold italic text-ink">{subLine}</p>
      <p className="mt-2 text-xs font-bold uppercase italic tracking-[0.22em] text-brand" aria-hidden="true">
        {status}
        <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-brand" />
      </p>
    </div>
  );
}
