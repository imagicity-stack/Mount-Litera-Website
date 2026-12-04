'use client';

import { useEffect, useRef, useState } from 'react';
import { detectMotionTier } from '@/lib/client/device';

type Item = { readonly time: string; readonly title: string; readonly text?: string };

/** Vertical timeline whose line draws itself as you scroll. Fully drawn for reduced motion. */
export default function Timeline({ items }: { items: readonly Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (detectMotionTier() === 'off') return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.7 - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const last = Math.max(1, items.length - 1);

  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <span className="absolute bottom-3 left-[11px] top-3 w-0.5 bg-brand/15 sm:left-[131px]" aria-hidden="true" />
      <span
        className="absolute left-[11px] top-3 w-0.5 origin-top bg-gradient-to-b from-brand-bright to-brand-deep sm:left-[131px]"
        style={{ height: `calc((100% - 1.5rem) * ${progress})` }}
        aria-hidden="true"
      />
      {items.map((item, i) => {
        const lit = progress >= i / last - 0.02;
        return (
          <li key={item.title} className="relative grid gap-1 pb-10 pl-10 last:pb-0 sm:grid-cols-[100px_1fr] sm:gap-14 sm:pl-0">
            <span className="text-sm font-bold uppercase italic tracking-[0.2em] text-brand sm:pt-1 sm:text-right">
              {item.time}
            </span>
            <span
              className={`absolute left-1 top-1.5 h-4 w-4 rotate-45 border-2 transition-colors duration-300 sm:left-[124px] ${
                lit ? 'border-brand bg-brand shadow-[0_0_0_4px_rgba(109,40,217,0.15)]' : 'border-brand/30 bg-paper'
              }`}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-xl font-extrabold italic text-ink sm:text-2xl">{item.title}</h3>
              {item.text ? <p className="mt-1 text-ink-muted">{item.text}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
