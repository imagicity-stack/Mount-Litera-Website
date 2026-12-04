import { JetBrains_Mono, Space_Grotesk, Unbounded } from 'next/font/google';

// Self-hosted at build time by next/font: no request to Google from the visitor's phone.
export const display = Unbounded({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display',
  display: 'swap'
});

export const sans = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans',
  display: 'swap'
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap'
});
