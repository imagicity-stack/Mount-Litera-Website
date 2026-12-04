'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useMotionTier } from '@/lib/client/device';

const NeuralField = dynamic(() => import('./NeuralField'), { ssr: false });

/**
 * The static gradient is always painted first (server HTML, zero JS).
 * The canvas loads only after the browser is idle, and never for reduced motion.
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
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Static fallback: always present */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(0,229,255,0.16),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_90%,rgba(255,107,26,0.10),transparent_60%)]" />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      {ready && tier && tier !== 'off' ? <NeuralField tier={tier} /> : null}
      {/* fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
    </div>
  );
}
