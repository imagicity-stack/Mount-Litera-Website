import { home } from '@/content/site';
import { script, serif } from '@/app/fonts';

/** The "Dear Hazaribagh," letter from the poster. */
export default function Letter() {
  const { letter } = home;
  return (
    <section id="letter" aria-labelledby="letter-title" className={`relative overflow-hidden bg-paper-2 py-20 sm:py-28 ${serif.variable} ${script.variable}`}>
      <div className="slash absolute -right-8 top-10 h-10 w-24 opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="tag">{letter.tag}</p>

        <p className="mt-6 flex flex-wrap items-baseline gap-x-2 border-l-4 border-brand pl-4">
          <span className="font-display text-xl font-black uppercase italic text-ink sm:text-2xl">{letter.kicker.lead}</span>
          <span className="font-script text-4xl leading-none text-brand sm:text-5xl">{letter.kicker.script}</span>
          <span className="w-full text-sm italic text-ink-muted">{letter.kicker.line}</span>
        </p>

        <div className="frame mt-10 p-6 sm:p-10">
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
    </section>
  );
}
