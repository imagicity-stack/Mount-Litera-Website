import { Plus } from 'lucide-react';
import Link from 'next/link';
import { home } from '@/content/site';
import { fillDate, type PublicEvent } from '@/lib/event';
import { Section, SectionHeader } from '@/components/ui/Section';

export function faqAnswers(event: PublicEvent) {
  return home.faq.items.map((item) => ({
    q: item.q,
    a: 'a' in item ? item.a : fillDate(event.revealed ? item.aRevealed : item.aHidden, event),
    link: 'link' in item ? item.link : undefined
  }));
}

export default function Faq({ event }: { event: PublicEvent }) {
  const items = faqAnswers(event);
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeader id="faq-title" tag={home.faq.tag} title={home.faq.title} />
        <div className="space-y-4">
          {items.map((item) => (
            <details key={item.q} className="frame group [--cut:14px]">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-extrabold italic text-ink transition-colors hover:text-brand sm:px-7">
                {item.q}
                <Plus className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <div className="px-5 pb-5 text-ink-muted sm:px-7">
                <p>{item.a}</p>
                {item.link ? (
                  <Link href={item.link.href} className="mt-2 inline-block font-bold italic text-brand underline-offset-4 hover:underline">
                    {item.link.label}
                  </Link>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
