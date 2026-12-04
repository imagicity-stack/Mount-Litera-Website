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
    <div className="hud hud-hover p-5 sm:p-7" role="group" aria-label={ariaLabel}>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted" aria-hidden="true">
        <span className="flex items-center gap-2 text-signal">
          <Lock className="h-3.5 w-3.5" strokeWidth={2.2} />
          {label}
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" />
          SEC-LVL 5
        </span>
      </div>

      <div className="mt-6 font-mono" aria-hidden="true">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_2fr] items-end gap-x-2 text-[10px] uppercase tracking-[0.3em] text-ink-faint sm:gap-x-3">
          <span>DD</span>
          <span />
          <span>MM</span>
          <span />
          <span>YYYY</span>
        </div>
        <div className="mt-1 grid grid-cols-[1fr_auto_1fr_auto_2fr] items-center gap-x-2 text-[clamp(2.1rem,10vw,3.4rem)] font-medium leading-none tabular-nums sm:gap-x-3">
          <span className="text-cyan/80 [filter:blur(0.4px)]">{dd}</span>
          <span className="text-ink-faint">/</span>
          <span className="text-cyan/80 [filter:blur(0.4px)]">{mm}</span>
          <span className="text-ink-faint">/</span>
          <span className="text-glow text-cyan">{yyyy}</span>
        </div>
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan/50 via-cyan/10 to-transparent" aria-hidden="true" />

      <p className="mt-4 text-base text-ink">{subLine}</p>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan" aria-hidden="true">
        {status}
        <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-cyan" />
      </p>
    </div>
  );
}
