import { ChevronRight, IdCard } from 'lucide-react';
import { home } from '@/content/site';
import { Section, SectionHeader } from '@/components/ui/Section';

export default function Challenges() {
  const { challenges } = home;
  return (
    <Section id="challenges" tone="tint" labelledBy="challenges-title">
      <SectionHeader id="challenges-title" tag={challenges.tag} title={challenges.title} />

      <ul className="mt-12 grid gap-5 lg:grid-cols-3">
        {challenges.items.map((c) => (
          <li key={c.code} className="frame frame-hover flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-black italic text-brand">{c.code}</span>
              <span className="bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase italic tracking-[0.14em] text-brand-deep">{c.badge}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-black italic text-ink">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.points.map((p) => (
                <li key={p} className="flex gap-2 text-ink-muted">
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="frame frame-dark mt-6 flex flex-col gap-5 p-6 text-night-text sm:flex-row sm:items-center sm:p-8">
        <IdCard className="h-10 w-10 shrink-0 text-brand-soft" aria-hidden="true" />
        <div>
          <h3 className="text-xs font-bold uppercase italic tracking-[0.3em] text-brand-soft">{challenges.rules.title}</h3>
          <ul className="mt-2 space-y-1 text-lg font-semibold text-white">
            {challenges.rules.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
