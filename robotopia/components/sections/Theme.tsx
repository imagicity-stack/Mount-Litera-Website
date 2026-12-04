import Image from 'next/image';
import { home } from '@/content/site';
import { Section, SectionHeader } from '@/components/ui/Section';
import { iconFor } from '@/components/ui/icons';

export default function Theme() {
  const { theme } = home;
  return (
    <Section id="theme" labelledBy="theme-title">
      <SectionHeader id="theme-title" tag={theme.tag} title={theme.title} intro={theme.intro} />

      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {theme.causes.map((c, i) => {
          const Icon = iconFor(c.icon);
          return (
            <li key={c.title} className="frame frame-hover p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center bg-brand-tint text-brand">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <span className="font-display text-4xl font-black italic text-brand/15" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-black italic text-ink">{c.title}</h3>
              <p className="mt-2 text-ink-muted">{c.text}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 flex flex-col gap-6 border-l-4 border-brand pl-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="display max-w-2xl text-2xl leading-snug sm:text-3xl">{theme.closing}</p>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase italic tracking-[0.2em] text-ink-muted">In collaboration with</span>
          <Image src="/logos/the-human-side.webp" alt="The Human Side" width={600} height={361} className="h-12 w-auto" />
        </div>
      </div>
    </Section>
  );
}
