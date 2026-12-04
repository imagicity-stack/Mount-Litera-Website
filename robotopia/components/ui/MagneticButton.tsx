'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { detectMotionTier } from '@/lib/client/device';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
};

/** Primary CTA with a gentle magnetic pull on devices that have a real pointer. */
export default function MagneticButton({ href, children, variant = 'primary', className = '' }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || detectMotionTier() !== 'full') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  const cls = `${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} transition-transform will-change-transform ${className}`;
  const isHash = href.startsWith('#');

  if (isHash) {
    return (
      <a ref={ref} href={href} className={cls} onPointerMove={onMove} onPointerLeave={reset}>
        {children}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </Link>
  );
}
