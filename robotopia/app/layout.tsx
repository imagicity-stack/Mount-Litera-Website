import type { Metadata, Viewport } from 'next';
import './globals.css';
import { exo } from './fonts';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { site } from '@/content/site';
import { getPublicEvent } from '@/lib/event';

export function generateMetadata(): Metadata {
  const event = getPublicEvent();
  const when = event.revealed ? event.shortLabel : event.dateLabel;
  const title = `${site.name} | ${site.subLabel} | ${when}`;
  const description = `${site.description} ${when}, ${site.venue.short}.`;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description,
      url: '/',
      locale: 'en_IN'
    },
    twitter: { card: 'summary_large_image', title, description },
    formatDetection: { telephone: false }
  };
}

export const viewport: Viewport = {
  themeColor: '#F7F5FC',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={exo.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
