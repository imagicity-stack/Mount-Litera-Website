import type { Metadata } from 'next';
import Hero from '@/components/hero/Hero';
import About from '@/components/sections/About';
import Letter from '@/components/sections/Letter';
import Theme from '@/components/sections/Theme';
import Challenges from '@/components/sections/Challenges';
import Programme from '@/components/sections/Programme';
import ForSchools from '@/components/sections/ForSchools';
import Partners from '@/components/sections/Partners';
import Faq, { faqAnswers } from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import JsonLd from '@/components/JsonLd';
import { site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';

export const metadata: Metadata = {
  alternates: { canonical: '/' }
};

export default function HomePage() {
  const event = getPublicEvent();

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqAnswers(event).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  // Google needs a full date for an Event, so this only exists once the date is revealed.
  const eventLd = event.revealed
    ? {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: `${site.name}, ${site.subLabel}`,
        description: site.description,
        startDate: event.isoDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        url: site.url,
        image: [`${site.url}/opengraph-image`],
        location: {
          '@type': 'Place',
          name: site.schoolName,
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.venue.full,
            addressLocality: 'Hazaribagh',
            addressRegion: 'Jharkhand',
            postalCode: site.venue.pin,
            addressCountry: 'IN'
          }
        },
        organizer: { '@type': 'Organization', name: site.schoolName, url: site.schoolUrl }
      }
    : null;

  return (
    <>
      <Hero />
      <About />
      <Letter />
      <Theme />
      <Challenges />
      <Programme />
      <ForSchools />
      <Partners />
      <Faq event={event} />
      <FinalCta event={event} />
      <JsonLd data={faqLd} />
      {eventLd ? <JsonLd data={eventLd} /> : null}
    </>
  );
}
