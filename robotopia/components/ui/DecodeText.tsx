'use client';

import { useEffect, useRef, useState } from 'react';
import { detectMotionTier } from '@/lib/client/device';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>[]';

type Props = {
  text: string;
  className?: string;
  /** ms before the decode starts */
  delay?: number;
  /** Run when scrolled into view instead of on mount */
  onView?: boolean;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
};

/**
 * One-time "decode" effect. The real text is in the HTML from the start
 * (good for SEO and screen readers); the scramble is visual only.
 */
export default function DecodeText({ text, className, delay = 0, onView = false, as = 'span' }: Props) {
  const [shown, setShown] = useState(text);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (detectMotionTier() === 'off') return;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const total = Math.min(900, 300 + text.length * 40);
      const begin = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - begin) / total);
        const settled = Math.floor(p * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          out += i < settled || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setShown(out);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    if (onView && ref.current && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            timer = setTimeout(run, delay);
            io.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      io.observe(ref.current);
      return () => {
        io.disconnect();
        clearTimeout(timer);
        cancelAnimationFrame(raf);
      };
    }

    timer = setTimeout(run, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, delay, onView]);

  const Tag = as as 'span';
  return (
    <Tag ref={ref as React.Ref<HTMLSpanElement>} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </Tag>
  );
}
