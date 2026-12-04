import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { nav, partners, site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';

export default function Footer() {
  const event = getPublicEvent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan/15 bg-void-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* Event */}
          <div>
            <p className="font-display text-2xl font-bold text-ink">{site.wordmark}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.28em] text-cyan">{site.subLabel}</p>
            <dl className="mt-6 space-y-3 text-ink-muted">
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">Date</dt>
                <dd className="text-ink">{event.dateLabel}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">Venue</dt>
                <dd className="flex items-start gap-1.5">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
                  {site.venue.short}
                </dd>
              </div>
            </dl>
          </div>

          {/* Links */}
          <nav aria-label="Footer">
            <p className="sys-tag">[ Quick links ]</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-muted transition-colors hover:text-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + host */}
          <div>
            <p className="sys-tag">[ Comms ]</p>
            <a href={`mailto:${site.contact.email}`} className="mt-5 inline-flex items-center gap-2 break-all text-ink transition-colors hover:text-cyan">
              <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              {site.contact.email}
            </a>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center border border-cyan/20 px-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-cyan hover:text-cyan"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Host + partners */}
        <div className="mt-12 grid gap-8 border-t border-cyan/10 pt-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Image src="/logos/tehs-header-light.webp" alt={site.schoolName} width={640} height={201} className="h-12 w-auto" />
            <div>
              <p className="text-sm text-ink-muted">{site.hostedBy}</p>
              <a
                href={site.schoolUrl}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-cyan hover:text-cyan-soft"
              >
                Visit the school website
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">Partners</p>
            <ul className="mt-3 flex flex-wrap items-center gap-3">
              {partners.map((p) => (
                <li key={p.name} className="flex h-14 items-center rounded-sm bg-white px-3" title={`${p.name}, ${p.role}`}>
                  <Image src={p.logo} alt={`${p.name}, ${p.role}`} width={120} height={56} className="h-10 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 font-mono text-xs text-ink-faint">
          © {year} {site.schoolName}. {site.name}, {site.subLabel}.
        </p>
      </div>
    </footer>
  );
}
