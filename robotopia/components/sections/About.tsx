import { home } from '@/content/site';
import { Section, SectionHeader } from '@/components/ui/Section';
import CountUp from '@/components/ui/CountUp';
import { iconFor } from '@/components/ui/icons';

export default function About() {
  const { about } = home;
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <div>
          <SectionHeader id="about-title" tag={about.tag} title={about.title} />
          <div className="mt-6 space-y-4 text-lg text-ink-muted">
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {about.highlights.map((h) => {
              const Icon = iconFor(h.icon);
              return (
                <li key={h.label} className="flex items-center gap-4 py-3.5">
                  <Icon className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
                  <span className="font-display text-lg font-bold text-ink">{h.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <dl className="grid grid-cols-2 gap-4 sm:gap-5">
          {about.stats.map((s) => (
            <div key={s.label} className="frame frame-hover flex flex-col justify-between p-5 sm:p-7">
              <dt className="order-2 mt-2 text-xs font-bold uppercase italic tracking-[0.22em] text-ink-muted">{s.label}</dt>
              <dd className="order-1 font-display text-[clamp(2.4rem,11vw,4rem)] font-black italic leading-none text-brand">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
