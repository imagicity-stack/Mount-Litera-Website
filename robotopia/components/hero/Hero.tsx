import { Building2, CalendarDays, MapPin, Users } from 'lucide-react';
import Image from 'next/image';
import { home, site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';
import DecodeText from '@/components/ui/DecodeText';
import MagneticButton from '@/components/ui/MagneticButton';
import HeroBackdrop from './HeroBackdrop';
import ClassifiedPanel from './ClassifiedPanel';
import RevealPanel from './RevealPanel';

export default function Hero() {
  const event = getPublicEvent();
  const { hero } = home;
  const year = event.dateLabel.match(/\d{4}/)?.[0] ?? '2027';
  const when = event.revealed ? event.shortLabel : event.dateLabel;

  return (
    <section id="top" className="relative isolate overflow-hidden pb-16 pt-[calc(var(--nav-h)+1.75rem)] sm:pb-24">
      <HeroBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        {/* Presenters, as on the poster */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6">
          <Image src="/logos/tehs-header.webp" alt={site.schoolName} width={640} height={201} priority className="h-10 w-auto sm:h-12" />
          <span className="text-2xl font-light text-ink-muted" aria-hidden="true">
            ×
          </span>
          <Image src="/logos/the-human-side.webp" alt="The Human Side" width={600} height={361} priority className="h-10 w-auto sm:h-12" />
          <span className="hidden h-10 w-px bg-ink/20 sm:block" aria-hidden="true" />
          <span className="spaced w-full text-[11px] text-ink sm:w-auto sm:text-xs">{hero.presenters}</span>
        </div>

        <h1 className="display mt-8 leading-[0.9] sm:mt-10">
          <DecodeText
            text={hero.headline}
            className="inline-block text-[clamp(3rem,15vw,8.25rem)] [filter:drop-shadow(0_10px_22px_rgba(109,40,217,0.22))]"
            delay={150}
          />{' '}
          <span className="text-gradient ml-[0.18em] inline-block pr-2 text-[clamp(3rem,15vw,8.25rem)]">{hero.version}</span>
        </h1>

        <p className="mx-auto mt-4 flex max-w-2xl items-center justify-center gap-4">
          <span className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-ink" aria-hidden="true" />
          <span className="spaced text-[15px] text-ink sm:text-2xl">{hero.expo}</span>
          <span className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-ink" aria-hidden="true" />
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-lg font-medium italic text-ink-muted sm:text-xl">{hero.subHeadline}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href={hero.primaryCta.href} variant="primary" className="w-full max-w-xs sm:w-auto">
            {hero.primaryCta.label}
          </MagneticButton>
          <MagneticButton href={hero.secondaryCta.href} variant="secondary" className="w-full max-w-xs sm:w-auto">
            {hero.secondaryCta.label}
          </MagneticButton>
        </div>

        <div className="mt-12 grid gap-6 text-left lg:mt-16 lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-10">
          {event.revealed ? (
            <RevealPanel
              isoDate={event.isoDate}
              dateLabel={event.dateLabel}
              label={hero.revealed.label}
              decrypting={hero.revealed.decrypting}
              status={hero.revealed.status}
            />
          ) : (
            <ClassifiedPanel
              label={hero.classified.label}
              subLine={hero.classified.subLine}
              status={hero.classified.status}
              ariaLabel={hero.classified.ariaLabel}
              year={year}
            />
          )}

          {/* The poster's info column */}
          <ul className="flex flex-col justify-center gap-5 lg:border-l lg:border-ink/15 lg:pl-10">
            <li className="flex items-center gap-4">
              <CalendarDays className="h-8 w-8 shrink-0 text-brand" aria-hidden="true" />
              <span className="display text-2xl uppercase not-italic sm:text-3xl">{when}</span>
            </li>
            <li className="flex items-start gap-4">
              <Building2 className="mt-1 h-8 w-8 shrink-0 text-brand" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold uppercase leading-tight text-ink sm:text-2xl">
                <span className="sr-only">Venue: </span>
                {site.venue.short}
              </span>
            </li>
            <li className="flex items-start gap-4 border-t border-ink/15 pt-5">
              <Users className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
              <span className="text-[15px] font-medium italic leading-snug text-ink-muted">
                A collaboration of {site.schoolName} × The Human Side (our school&apos;s student-led NGO)
              </span>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
              <a href={site.venue.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold text-brand underline-offset-4 hover:underline">
                Open in Google Maps
              </a>
            </li>
          </ul>
        </div>

        <p className="spaced mt-14 text-[11px] text-ink-muted sm:text-sm">{site.motto}</p>
      </div>
    </section>
  );
}
