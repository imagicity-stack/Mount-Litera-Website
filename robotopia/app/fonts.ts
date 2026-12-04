import { Exo_2, Merriweather, Mrs_Saint_Delafield } from 'next/font/google';

// Self-hosted at build time by next/font: the visitor's phone never calls Google.

/** The poster's heavy italic techno face: wordmark, headings, labels, buttons and body. */
export const exo = Exo_2({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-exo',
  display: 'swap'
});

/** The poster's letter serif ("Dear Hazaribagh,"). Only loaded where the letter is shown. */
export const serif = Merriweather({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap'
});

/** Handwritten signature and the "Scindia" script. */
export const script = Mrs_Saint_Delafield({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap'
});
