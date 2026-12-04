import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone, Route } from 'lucide-react';
import { contactPage, formCopy, site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';
import PageHero from '@/components/PageHero';
import MapEmbed from '@/components/MapEmbed';
import ContactForm from '@/components/forms/ContactForm';

export function generateMetadata(): Metadata {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const title = 'Contact';
  const description = `Questions about Robotopia 1.0, The AI Expo (${when})? School participation, sponsorship or media: email ${site.contact.email} or send us a message.`;
  return {
    title,
    description,
    alternates: { canonical: '/contact' },
    openGraph: { title: `Contact Robotopia 1.0 | ${when}`, description, url: '/contact' },
    twitter: { title: `Contact Robotopia 1.0 | ${when}`, description }
  };
}

/** Anything still marked [PLACEHOLDER] (or an all-zero phone number) is hidden instead of shown. */
const isPlaceholder = (v: string) => /\[PLACEHOLDER/i.test(v) || /^[+\s0]*9?1?[\s0]+$/.test(v.trim());

export default function ContactPage() {
  const hasPhone = !isPlaceholder(site.contact.phoneDisplay) && !isPlaceholder(site.contact.whatsappNumber);
  const routes = contactPage.howToReach.routes.filter((r) => !isPlaceholder(r.text));
  const wa = `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;
  const tel = `tel:${site.contact.phoneDisplay.replace(/[^\d+]/g, '')}`;

  return (
    <>
      <PageHero tag={contactPage.tag} title={contactPage.title} sub={contactPage.intro} />

      <section aria-label="Contact details and form" className="pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:px-8">
          {/* Mobile order: quick contacts, form, location. Desktop: contacts + location left, form right. */}
          <div className="space-y-5 lg:col-start-1">
            <a href={`mailto:${site.contact.email}`} className="frame frame-hover flex items-center gap-4 p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-tint text-brand">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase italic tracking-[0.2em] text-ink-faint">Email</span>
                <span className="block break-all font-display text-lg font-extrabold italic text-ink">{site.contact.email}</span>
              </span>
            </a>

            {hasPhone ? (
            <div className="frame p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-tint text-brand">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase italic tracking-[0.2em] text-ink-faint">Phone / WhatsApp</span>
                  <a href={tel} className="block font-display text-lg font-extrabold italic text-ink hover:text-brand">
                    {site.contact.phoneDisplay}
                  </a>
                </span>
              </div>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-5 w-full bg-[#1F8A4C] text-white hover:bg-[#18723E]">
                <span className="btn-inner">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </span>
              </a>
            </div>
            ) : null}

          </div>

          <div className="py-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:py-0">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
              <h2 className="sr-only">Send a message</h2>
              <ContactForm roles={contactPage.roles} queryTypes={contactPage.queryTypes} email={site.contact.email} copy={formCopy} />
            </div>
          </div>

          <div className="space-y-5 lg:col-start-1">
            <div className="frame flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-tint text-brand">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase italic tracking-[0.2em] text-ink-faint">Venue</span>
                <span className="block font-display text-lg font-extrabold italic text-ink">{site.venue.full}</span>
                <span className="text-ink-muted">PIN {site.venue.pin}</span>
              </span>
            </div>

            <MapEmbed embedUrl={site.venue.mapEmbedUrl} linkUrl={site.venue.mapLinkUrl} venue={site.venue.short} />

            {routes.length ? (
            <div className="frame p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-black italic text-ink">
                <Route className="h-5 w-5 text-brand" aria-hidden="true" />
                {contactPage.howToReach.title}
              </h2>
              <dl className="mt-4 space-y-4">
                {routes.map((r) => (
                  <div key={r.from}>
                    <dt className="text-xs font-bold uppercase italic tracking-[0.2em] text-brand">{r.from}</dt>
                    <dd className="mt-1 text-ink-muted">{r.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
