'use client';

import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type NavLink = { label: string; href: string };
type Props = {
  links: NavLink[];
  cta: NavLink;
  wordmark: string;
  subLabel: string;
  schoolName: string;
  email: string;
};

export default function NavbarClient({ links, cta, wordmark, subLabel, schoolName, email }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, Esc to close, focus the first link
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => firstLinkRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : !href.includes('#') && pathname.startsWith(href));

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open ? 'glass border-brand/15 shadow-[0_8px_30px_-18px_rgba(59,26,120,0.45)]' : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-[var(--nav-h)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${wordmark}, ${subLabel}. Home`}>
            <Image src="/logos/tehs-shield.webp" alt={`${schoolName} crest`} width={36} height={32} className="h-8 w-auto" priority />
            <span className="h-8 w-px bg-ink/20" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="display text-[17px] leading-none transition-colors group-hover:text-brand">{wordmark}</span>
              <span className="mt-1 text-[10px] font-bold uppercase italic tracking-[0.34em] text-brand">{subLabel}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`relative px-3 py-2 text-[13px] font-bold uppercase italic tracking-[0.14em] transition-colors hover:text-brand ${
                    isActive(l.href) ? 'text-brand' : 'text-ink'
                  }`}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link href={cta.href} className="btn-primary hidden !min-h-[42px] !px-5 !text-xs sm:inline-flex">
              <span className="btn-inner">{cta.label}</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center border border-brand/40 bg-white/70 text-brand-deep transition-colors hover:border-brand hover:bg-brand-tint lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-paper/[0.98] overflow-y-auto px-6 pb-10 pt-[calc(var(--nav-h)+2rem)] lg:hidden"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
            <p className="tag relative">Menu // Robotopia 1.0</p>
            <ul className="relative mt-6 flex flex-col">
              {links.map((l, i) => (
                <m.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.045, duration: 0.3 }}
                >
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-ink/10 py-4 font-display text-[1.65rem] font-black italic text-ink transition-colors hover:text-brand"
                  >
                    <span className="text-xs font-bold italic text-brand">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </Link>
                </m.li>
              ))}
            </ul>
            <m.div className="relative mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Link href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                <span className="btn-inner">
                  {cta.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
              <a href={`mailto:${email}`} className="mt-6 block text-center text-[15px] font-semibold text-brand-deep hover:text-brand">
                {email}
              </a>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
