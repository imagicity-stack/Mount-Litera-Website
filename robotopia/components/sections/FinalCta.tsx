import { home } from '@/content/site';
import { fillDate, type PublicEvent } from '@/lib/event';
import MagneticButton from '@/components/ui/MagneticButton';

/** The poster's "JOIN US AT ROBOTOPIA 1.0" banner, as a closing call to action. */
export default function FinalCta({ event }: { event: PublicEvent }) {
  const { finalCta } = home;
  const title = fillDate(event.revealed ? finalCta.titleRevealed : finalCta.titleHidden, event);
  return (
    <section aria-labelledby="final-cta-title" className="relative overflow-hidden bg-gradient-to-r from-brand-deep via-brand to-brand-bright py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:44px_44px]" aria-hidden="true" />
      <div className="absolute -right-10 top-8 h-14 w-32 -skew-x-[38deg] bg-white/15" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase italic tracking-[0.45em] text-white/85">Join us at Robotopia 1.0</p>
        <h2 id="final-cta-title" className="mt-5 font-display text-[clamp(2rem,7vw,3.75rem)] font-black italic leading-[1.05]">
          {title}
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href={finalCta.primary.href} variant="light" className="w-full max-w-xs sm:w-auto">
            {finalCta.primary.label}
          </MagneticButton>
          <MagneticButton href={finalCta.secondary.href} variant="ghost-light" className="w-full max-w-xs sm:w-auto">
            {finalCta.secondary.label}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
