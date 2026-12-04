'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { detectMotionTier } from '@/lib/client/device';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'ghost-light';
  className?: string;
  external?: boolean;
};

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  light: 'btn-light',
  'ghost-light': 'btn-ghost-light'
} as const;

/** Slanted poster-style button with a gentle magnetic pull for real mouse pointers. */
export default function MagneticButton({ href, children, variant = 'primary', className = '', external = false }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || detectMotionTier() !== 'full') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - (r.left + r.width / 2)) * 0.2).toFixed(1)}px`);
    el.style.setProperty('--my', `${((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1)}px`);
  };

  const reset = () => {
    ref.current?.style.setProperty('--mx', '0px');
    ref.current?.style.setProperty('--my', '0px');
  };

  const cls = `${VARIANTS[variant]} ${className}`;
  const inner = <span className="btn-inner">{children}</span>;

  if (href.startsWith('#') || href.startsWith('mailto:') || external) {
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        onPointerMove={onMove}
        onPointerLeave={reset}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} onPointerMove={onMove} onPointerLeave={reset}>
      {inner}
    </Link>
  );
}
