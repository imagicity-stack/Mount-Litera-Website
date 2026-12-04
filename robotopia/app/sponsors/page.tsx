import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { Check, Crown, Download, Mail, X } from 'lucide-react';
import { formCopy, sponsors, site } from '@/content/site';
import { fillDate, getPublicEvent } from '@/lib/event';
import PageHero from '@/components/PageHero';
import { Section, SectionHeader } from '@/components/ui/Section';
import CountUp from '@/components/ui/CountUp';
import MagneticButton from '@/components/ui/MagneticButton';
import { iconFor } from '@/components/ui/icons';
import { PartnerCards } from '@/components/sections/Partners';
import SponsorForm from '@/components/forms/SponsorForm';

export function generateMetadata(): Metadata {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const title = 'Sponsor Robotopia 1.0';
  const description = `Put your brand in front of schools, students, parents and the Hazaribagh public at Robotopia 1.0, The AI Expo, ${when}. Title, Powered By, Associate and Stall partnerships.`;
  return {
    title,
    description,
    alternates: { canonical: '/sponsors' },
    openGraph: { title: `${title} | ${site.subLabel} | ${when}`, description, url: '/sponsors' },
    twitter: { title: `${title} | ${when}`, description }
  };
}

const NO = /^no$/i;

function Value({ v }: { v: string }) {
  if (NO.test(v)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-ink-faint">
        <X className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span>{v}</span>;
}

export default function SponsorsPage() {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const { why, tiers, current, form } = sponsors;
  const deckAvailable = existsSync(join(process.cwd(), 'public', form.deck.href));
  const tierNames = [...tiers.items.map((t) => t.name), 'Not sure yet'];

  return (
    <>
      <PageHero tag={sponsors.hero.tag} title={sponsors.hero.title} sub={fillDate(sponsors.hero.subLine, event)}>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <MagneticButton href="#enquiry">Enquire now</MagneticButton>
          <MagneticButton href="#tiers" variant="secondary">
            See the tiers
          </MagneticButton>
        </div>
      </PageHero>

      {/* WHY */}
      <Section id="why" tone="tint" labelledBy="why-title">
        <SectionHeader id="why-title" tag={why.tag} title={why.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.benefits.map((b) => {
            const Icon = iconFor(b.icon);
            return (
              <li key={b.title} className="frame frame-hover p-6 sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center bg-brand-tint text-brand">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-black italic text-ink">{b.title}</h3>
                <p className="mt-2 text-ink-muted">{b.text}</p>
              </li>
            );
          })}
        </ul>
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {why.audience.map((a) => (
            <div key={a.label} className="frame frame-dark p-6 text-center">
              <dd className="font-display text-[clamp(2.4rem,9vw,3.5rem)] font-black italic leading-none text-white">
                <CountUp value={a.value} suffix={a.suffix} />
              </dd>
              <dt className="mt-2 text-xs font-bold uppercase italic tracking-[0.22em] text-night-muted">{a.label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      {/* TIERS */}
      <Section id="tiers" labelledBy="tiers-title">
        <SectionHeader id="tiers-title" tag={tiers.tag} title={tiers.title} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {tiers.items.map((t) => (
            <li
              key={t.id}
              className={`frame flex flex-col p-6 sm:p-7 ${t.highlight ? 'frame-dark text-night-text xl:-my-3 xl:py-10' : 'frame-hover'}`}
            >
              {t.highlight ? (
                <span className="mb-4 inline-flex w-fit items-center gap-1.5 bg-brand-soft px-3 py-1 text-[11px] font-black uppercase italic tracking-[0.16em] text-night">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  Maximum visibility
                </span>
              ) : null}
              <h3 className={`font-display text-2xl font-black italic ${t.highlight ? 'text-white' : 'text-ink'}`}>{t.name}</h3>
              <p className={`mt-1 text-sm italic ${t.highlight ? 'text-night-muted' : 'text-ink-muted'}`}>{t.tagline}</p>
              <p className={`mt-5 font-display text-3xl font-black italic ${t.highlight ? 'text-brand-soft' : 'text-brand'}`}>{t.price}</p>
              <ul className={`mt-6 flex-1 space-y-3 border-t pt-5 text-[15px] ${t.highlight ? 'border-white/15' : 'border-ink/10'}`}>
                {tiers.features.map((f, i) => {
                  const v = t.values[i];
                  const off = NO.test(v);
                  return (
                    <li key={f} className={`flex gap-2.5 ${off ? 'opacity-60' : ''}`}>
                      {off ? (
                        <X className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Check className={`mt-1 h-4 w-4 shrink-0 ${t.highlight ? 'text-brand-soft' : 'text-brand'}`} aria-hidden="true" />
                      )}
                      <span>
                        <span className={`block text-[11px] font-bold uppercase italic tracking-[0.16em] ${t.highlight ? 'text-night-faint' : 'text-ink-faint'}`}>{f}</span>
                        {off ? 'Not included' : v}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <MagneticButton href="#enquiry" variant={t.highlight ? 'light' : 'secondary'} className="mt-7 w-full">
                Enquire
              </MagneticButton>
            </li>
          ))}
        </ul>

        {/* Comparison table */}
        <div className="mt-14">
          <h3 className="font-display text-2xl font-black italic text-ink">Compare the tiers</h3>
          <p className="mt-1 text-sm text-ink-muted sm:hidden">Swipe sideways to see every tier.</p>
          <div className="relative mt-5 overflow-x-auto border border-ink/10 bg-white" role="region" aria-label="Sponsorship tier comparison" tabIndex={0}>
            <table className="w-full min-w-[760px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="bg-paper-2">
                  <th scope="col" className="sticky left-0 bg-paper-2 p-4 text-xs font-bold uppercase italic tracking-[0.16em] text-ink-muted">
                    Benefit
                  </th>
                  {tiers.items.map((t) => (
                    <th key={t.id} scope="col" className={`p-4 font-display text-base font-black italic ${t.highlight ? 'bg-brand text-white' : 'text-ink'}`}>
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-ink/10">
                  <th scope="row" className="sticky left-0 bg-white p-4 font-bold text-ink">
                    Investment
                  </th>
                  {tiers.items.map((t) => (
                    <td key={t.id} className="p-4 font-bold text-brand">
                      {t.price}
                    </td>
                  ))}
                </tr>
                {tiers.features.map((f, i) => (
                  <tr key={f} className="border-t border-ink/10">
                    <th scope="row" className="sticky left-0 bg-white p-4 font-bold text-ink">
                      {f}
                    </th>
                    {tiers.items.map((t) => (
                      <td key={t.id} className={`p-4 text-ink-muted ${t.highlight ? 'bg-brand-tint/60' : ''}`}>
                        <Value v={t.values[i]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* CURRENT PARTNERS */}
      <Section id="current" tone="tint" labelledBy="current-title">
        <SectionHeader id="current-title" tag={current.tag} title={current.title} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:max-w-4xl">
          <PartnerCards />
        </ul>
      </Section>

      {/* ENQUIRY */}
      <Section id="enquiry" labelledBy="enquiry-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeader id="enquiry-title" tag={form.tag} title={form.title} />
            <p className="mt-5 text-lg text-ink-muted">
              Tell us about your brand and goals. The team replies within 24 hours.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              {deckAvailable ? (
                <MagneticButton href={form.deck.href} variant="secondary" external>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {form.deck.label}
                </MagneticButton>
              ) : (
                <p className="text-sm italic text-ink-muted">The sponsorship deck is available on request.</p>
              )}
              <a href={`mailto:${site.contact.email}?subject=Robotopia%201.0%20sponsorship`} className="inline-flex items-center gap-2 font-bold text-brand underline-offset-4 hover:underline">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {site.contact.email}
              </a>
            </div>
          </div>
          <SponsorForm tiers={tierNames} email={site.contact.email} copy={formCopy} />
        </div>
      </Section>
    </>
  );
}
