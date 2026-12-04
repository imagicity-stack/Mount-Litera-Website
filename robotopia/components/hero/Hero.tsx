import { ChevronDown, MapPin } from 'lucide-react';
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

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+2.5rem)]">
      <HeroBackdrop />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <p className="sys-tag flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-cyan" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-5 font-display font-bold leading-[0.95] tracking-tight text-ink">
            <DecodeText text="ROBOTOPIA" className="block text-[clamp(2.6rem,12.2vw,6.75rem)]" delay={150} />
            <span className="mt-2 flex items-center gap-3 text-[clamp(1.6rem,7vw,3.5rem)]">
              <span className="text-cyan text-glow">1.0</span>
              <span className="h-px flex-1 bg-gradient-to-r from-cyan/60 to-transparent" aria-hidden="true" />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink sm:text-xl">
            <span className="font-medium text-cyan-soft">{site.subLabel}.</span> Where young minds build the future.
          </p>

          <p className="mt-4 flex items-start gap-2 font-mono text-sm text-ink-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
            <span>
              <span className="sr-only">Venue: </span>
              {site.venue.short}
            </span>
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <MagneticButton href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </MagneticButton>
          </div>
        </div>

        <div className="lg:pl-4">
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
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint transition-colors hover:text-cyan sm:flex"
      >
        Scroll
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
