import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { nav, partners, site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';

export default function Footer() {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-night text-night-text">
      <div className="slash absolute -right-8 top-10 h-12 w-28 opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-3xl font-black italic tracking-tight text-white">
              ROBOTOPIA <span className="text-brand-soft">1.0</span>
            </p>
            <p className="mt-2 text-xs font-bold uppercase italic tracking-[0.45em] text-brand-soft">{site.subLabel}</p>
            <dl className="mt-7 space-y-3">
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 pt-0.5 text-xs font-bold uppercase italic tracking-[0.2em] text-night-faint">Date</dt>
                <dd className="font-semibold text-white">{when}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 pt-0.5 text-xs font-bold uppercase italic tracking-[0.2em] text-night-faint">Venue</dt>
                <dd className="flex items-start gap-1.5 text-night-muted">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-soft" aria-hidden="true" />
                  {site.venue.short}
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase italic tracking-[0.32em] text-brand-soft">Quick links</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-night-muted transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold uppercase italic tracking-[0.32em] text-brand-soft">Contact</p>
            <a href={`mailto:${site.contact.email}`} className="mt-5 inline-flex items-center gap-2 break-all font-semibold text-white transition-colors hover:text-brand-soft">
              <Mail className="h-4 w-4 shrink-0 text-brand-soft" aria-hidden="true" />
              {site.contact.email}
            </a>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center border border-white/20 px-4 text-xs font-bold uppercase italic tracking-[0.16em] text-night-muted transition-colors hover:border-brand-soft hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Image src="/logos/tehs-header-light.webp" alt={site.schoolName} width={640} height={201} className="h-12 w-auto" />
            <div>
              <p className="text-sm text-night-muted">{site.hostedBy}</p>
              <a
                href={site.schoolUrl}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-flex items-center gap-1 text-xs font-bold uppercase italic tracking-[0.16em] text-brand-soft hover:text-white"
              >
                Visit the school website
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase italic tracking-[0.3em] text-night-faint">Partners</p>
            <ul className="mt-3 flex flex-wrap items-center gap-3">
              {partners.map((p) => (
                <li key={p.name} className="flex h-14 items-center bg-white px-3" title={`${p.name}, ${p.role}`}>
                  <Image src={p.logo} alt={`${p.name}, ${p.role}`} width={120} height={56} className="h-10 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-xs text-night-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.schoolName}. {site.name}, {site.subLabel}.
          </p>
          <p className="font-bold uppercase italic tracking-[0.3em]">{site.motto}</p>
        </div>
      </div>
    </footer>
  );
}
