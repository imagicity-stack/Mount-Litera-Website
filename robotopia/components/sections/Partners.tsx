import { ArrowUpRight, Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { home, partners } from '@/content/site';
import { Section, SectionHeader } from '@/components/ui/Section';

export function PartnerCards() {
  return (
    <>
      {partners.map((p) => {
        const body = (
          <>
            <div className="flex h-28 items-center justify-center bg-white">
              <Image src={p.logo} alt={p.name} width={240} height={140} className="h-24 w-auto object-contain" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase italic tracking-[0.24em] text-brand">{p.role}</p>
            <h3 className="mt-1 font-display text-2xl font-black italic text-ink">{p.name}</h3>
            {p.note ? <p className="mt-1 text-ink-muted">{p.note}</p> : null}
          </>
        );
        return (
          <li key={p.name} className="frame frame-hover p-6 sm:p-7">
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </>
  );
}

export default function Partners() {
  const { partners: copy } = home;
  return (
    <Section id="partners" tone="tint" labelledBy="partners-title">
      <SectionHeader id="partners-title" tag={copy.tag} title={copy.title} />
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        <PartnerCards />
        <li className="frame frame-hover p-6 sm:p-7 [--fill:#efe8fc]">
          <Link href={copy.sponsorCard.cta.href} className="flex h-full flex-col">
            <div className="flex h-28 items-center justify-center border-2 border-dashed border-brand/35">
              <Plus className="h-10 w-10 text-brand" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase italic tracking-[0.24em] text-brand">Open slot</p>
            <h3 className="mt-1 font-display text-2xl font-black italic text-ink">{copy.sponsorCard.title}</h3>
            <p className="mt-1 text-ink-muted">{copy.sponsorCard.text}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold italic text-brand">
              {copy.sponsorCard.cta.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </li>
      </ul>
    </Section>
  );
}
