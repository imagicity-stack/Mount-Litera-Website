'use client';

import { useEffect, useState } from 'react';

export type MotionTier = 'full' | 'lite' | 'off';

/**
 * full: normal effects
 * lite: low-end phone (<= 4 cores, or Save-Data on): fewer particles, no cursor tracking
 * off:  prefers-reduced-motion: no non-essential animation
 *
 * Starts as 'off' so the server HTML and the first paint never animate.
 */
export function detectMotionTier(): MotionTier {
  if (typeof window === 'undefined') return 'off';
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'off';
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency ?? 4;
  const saveData = Boolean(nav.connection?.saveData);
  if (saveData || cores <= 4) return 'lite';
  return 'full';
}

export function useMotionTier(): MotionTier | null {
  const [tier, setTier] = useState<MotionTier | null>(null);
  useEffect(() => {
    setTier(detectMotionTier());
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onChange = () => setTier(detectMotionTier());
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, []);
  return tier;
}

/** sessionStorage can throw (Safari private mode, blocked storage). Never let it break the page. */
export const safeSession = {
  get(key: string) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  }
};
