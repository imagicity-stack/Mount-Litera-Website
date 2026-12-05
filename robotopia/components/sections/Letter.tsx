import Image from 'next/image';
import { home } from '@/content/site';
import { script, serif } from '@/app/fonts';

const chamfer = (cut: string) =>
  `polygon(0 0, calc(100% - ${cut}) 0, 100% ${cut}, 100% 100%, ${cut} 100%, 0 calc(100% - ${cut}))`;

/** The author's portrait as a poster-style "access card": duotone violet, full colour on hover. */
function PortraitCard() {
  const { letter } = home;
  const { photo, photoCard } = letter;

  return (
    <div className="group relative mx-auto w-full max-w-[290px] lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:max-w-none">
      {/* Offset violet slab behind the card, like the poster's slanted banners */}
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 bg-gradient-to-br from-brand-bright via-brand to-brand-deep transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
        style={{ clipPath: chamfer('22px') }}
        aria-hidden="true"
      />

      <figure className="frame p-2 transition-transform duration-500 [--cut:22px] lg:-rotate-[1.5deg] lg:group-hover:rotate-0">
        <div className="relative aspect-[4/5] overflow-hidden bg-night" style={{ clipPath: chamfer('16px') }}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 320px, 290px"
            className="object-cover object-top transition duration-700 group-hover:scale-[1.03] [@media(hover:hover)]:contrast-[1.15] [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:contrast-100 [@media(hover:hover)]:group-hover:grayscale-0"
          />

          {/* Violet duotone: strong on desktop until hover, a light tint on touch screens */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-brand/40 to-brand-bright/20 mix-blend-multiply transition-opacity duration-700 [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:none)]:opacity-50"
            aria-hidden="true"
          />
          {/* Scanlines and a slow scanning bar */}
          <div
            className="absolute inset-0 opacity-25 mix-blend-overlay"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.5) 0 1px, transparent 1px 4px)' }}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-0 h-1/5 animate-scan bg-gradient-to-b from-transparent via-white/25 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-night/70 to-transparent" aria-hidden="true" />

          {/* HUD corner brackets */}
          <span className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-white/85" aria-hidden="true" />
          <span className="absolute right-5 top-3 h-5 w-5 border-r-2 border-t-2 border-white/85" aria-hidden="true" />
          <span className="absolute bottom-3 left-5 h-5 w-5 border-b-2 border-l-2 border-white/85" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-white/85" aria-hidden="true" />

          <p className="absolute left-6 top-4 flex items-center gap-2 text-[10px] font-bold uppercase italic tracking-[0.28em] text-white" aria-hidden="true">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-soft" />
            {photoCard.top}
          </p>
          <p
            className="absolute bottom-5 right-5 -skew-x-12 bg-white px-2.5 py-1 text-[10px] font-black uppercase italic tracking-[0.22em] text-brand-deep shadow-lg"
            aria-hidden="true"
          >
            <span className="inline-block skew-x-12">[ {photoCard.chip} ]</span>
          </p>
        </div>

        <figcaption className="px-3 pb-2 pt-4">
          <span className="block font-display text-2xl font-black uppercase italic leading-none tracking-tight text-ink">{letter.signature}</span>
          <span className="mt-2 block text-[11px] font-bold uppercase italic tracking-[0.22em] text-brand">
            {letter.signatureRole || photoCard.caption}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/** The "Dear Hazaribagh," letter from the poster, with the author's portrait. */
export default function Letter() {
  const { letter } = home;
  return (
    <section id="letter" aria-labelledby="letter-title" className={`relative overflow-hidden bg-paper-2 py-20 sm:py-28 ${serif.variable} ${script.variable}`}>
      <div className="slash absolute -right-8 top-10 h-10 w-24 opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="tag">{letter.tag}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-2 border-l-4 border-brand pl-4">
            <span className="font-display text-xl font-black uppercase italic text-ink sm:text-2xl">{letter.kicker.lead}</span>
            <span className="font-script text-4xl leading-none text-brand sm:text-5xl">{letter.kicker.script}</span>
            <span className="w-full text-sm italic text-ink-muted">{letter.kicker.line}</span>
          </p>
        </div>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
          <PortraitCard />

          <div className="frame p-6 sm:p-10">
            <h2 id="letter-title" className="border-l-4 border-brand pl-4 font-serif text-3xl font-bold italic text-brand-deep sm:text-4xl">
              {letter.greeting}
            </h2>
            <div className="mt-6 space-y-5 font-serif text-[17px] leading-[1.8] text-ink">
              {letter.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 font-serif italic text-ink-muted">{letter.signOff}</p>
            <p className="mt-1 font-script text-5xl leading-tight text-ink sm:text-6xl">{letter.signature}</p>
            <span className="mt-1 block h-0.5 w-48 -rotate-2 bg-gradient-to-r from-brand-bright to-transparent" aria-hidden="true" />
            {letter.signatureRole ? <p className="mt-3 text-sm font-semibold text-ink-muted">{letter.signatureRole}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
