'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useMotionTier } from '@/lib/client/device';

const NeuralField = dynamic(() => import('./NeuralField'), { ssr: false });

/**
 * Static poster light, grid and HUD rings are painted first with zero JS.
 * The particle canvas loads only after the browser is idle, never for reduced motion.
 */
export default function HeroBackdrop() {
  const tier = useMotionTier();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!tier || tier === 'off') return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, [tier]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="paper-glow absolute inset-0" />
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_30%,black_20%,transparent_75%)]" />

      {/* HUD rings, like the arcs around the robot on the poster */}
      <svg className="absolute left-1/2 top-[44%] h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-70" viewBox="0 0 1100 1100" fill="none">
        <g className="origin-center animate-spin-slow" style={{ transformBox: 'fill-box' }}>
          <circle cx="550" cy="550" r="520" stroke="rgba(109,40,217,0.16)" strokeWidth="1.5" strokeDasharray="420 160 80 160" />
        </g>
        <g className="origin-center animate-spin-slower" style={{ transformBox: 'fill-box' }}>
          <circle cx="550" cy="550" r="430" stroke="rgba(124,58,237,0.22)" strokeWidth="3" strokeDasharray="260 520" strokeLinecap="round" />
          <circle cx="550" cy="550" r="400" stroke="rgba(109,40,217,0.1)" strokeWidth="1" strokeDasharray="4 10" />
        </g>
      </svg>

      {ready && tier && tier !== 'off' ? <NeuralField tier={tier} /> : null}

      {/* Poster corner slashes */}
      <div className="slash absolute -right-6 top-24 hidden h-16 w-24 opacity-80 sm:block" />
      <div className="slash absolute -left-10 bottom-10 hidden h-10 w-24 opacity-60 sm:block" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
    </div>
  );
}
