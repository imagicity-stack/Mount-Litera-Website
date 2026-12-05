/**
 * ROBOTOPIA 1.0: ALL SITE CONTENT LIVES HERE.
 *
 * You can edit any text in this file without touching a component.
 * Keep the quotes and commas as they are, change only the words inside quotes.
 *
 * Anything marked [PLACEHOLDER] still needs a real value.
 *
 * IMPORTANT: this file is SERVER-ONLY. It holds the secret event date, so the
 * build fails on purpose if a browser component ever tries to import it.
 * Components receive only the safe values they need (see lib/event.ts).
 */
import 'server-only';

// ---------------------------------------------------------------------------
// 1. THE EVENT DATE (SUSPENSE MODE)
// ---------------------------------------------------------------------------
export const eventConfig = {
  /**
   * The real date and start time, in this exact format: 'YYYY-MM-DDT09:00:00+05:30'
   *
   * KEEP THIS EMPTY WHILE THE DATE IS SECRET. This code lives in a PUBLIC GitHub
   * repository, so anything typed here can be read by anyone, even before it
   * shows on the website. The hidden mode does not need the date at all.
   *
   * On reveal day: type the date here AND set dateRevealed to true, in the same
   * change. The build stops with an error if dateRevealed is true and this is empty.
   * [PLACEHOLDER: start time, 09:00 IST assumed]
   */
  eventDate: '',
  /** Set to true and redeploy to reveal the date to the world. */
  dateRevealed: false,
  /** What everyone sees while the date is hidden. */
  publicDateLabel: 'January 2027'
} as const;

// ---------------------------------------------------------------------------
// 2. BASICS
// ---------------------------------------------------------------------------
export const site = {
  name: 'Robotopia 1.0',
  wordmark: 'ROBOTOPIA 1.0',
  subLabel: 'The AI Expo',
  tagline: 'An experiment in artificial intelligence and authentic humanity.',
  motto: 'Come. Question. Explore. Imagine.',
  description:
    'Robotopia 1.0, The AI Expo: an experiment in artificial intelligence and authentic humanity. The first inter-school AI and innovation expo by The Elden Heights School and The Human Side, Hazaribagh.',
  url: 'https://robotopia.eldenheights.org',
  schoolName: 'The Elden Heights School',
  schoolShortName: 'TEHS',
  schoolUrl: 'https://eldenheights.org',
  hostedBy: 'Hosted by The Elden Heights School, Silwar, Hazaribagh, Jharkhand',

  venue: {
    short: 'The Elden Heights School, Silwar, Hazaribagh',
    full: 'The Elden Heights School, Silwar, Hazaribagh, Jharkhand', // [PLACEHOLDER: full street address]
    pin: '825301', // [PLACEHOLDER: confirm PIN code]
    mapEmbedUrl: '', // [PLACEHOLDER: Google Maps embed URL (Share > Embed a map > copy the src="...")]
    mapLinkUrl: 'https://maps.google.com/?q=The+Elden+Heights+School+Silwar+Hazaribagh' // [PLACEHOLDER: confirm map link]
  },

  contact: {
    email: 'robotopia@eldenheights.org',
    phoneDisplay: '+91 00000 00000', // [PLACEHOLDER: phone number]
    whatsappNumber: '910000000000', // [PLACEHOLDER: WhatsApp number, digits only with 91 in front]
    whatsappMessage: 'Hello Robotopia team, I have a query about Robotopia 1.0.'
  },

  /** Where every form submission is delivered. Not an env var on purpose. */
  mail: {
    to: 'robotopia@eldenheights.org',
    /** Preferred sender. If this mailbox cannot send yet, mail goes from MS_SENDER / SMTP_FROM instead. */
    from: 'robotopia@eldenheights.org',
    fromName: 'Robotopia 1.0'
  },

  social: [
    // [PLACEHOLDER: replace with Robotopia handles if you create any. These are the school's.]
    { label: 'Instagram', href: 'https://instagram.com/elden.heights' },
    { label: 'Facebook', href: 'https://facebook.com/theeldenheights' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/eldenheights/' }
  ]
} as const;

// ---------------------------------------------------------------------------
// 3. NAVIGATION
// ---------------------------------------------------------------------------
export const nav = {
  links: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Theme', href: '/#theme' },
    { label: 'Programme', href: '/#programme' },
    { label: 'Sponsors', href: '/sponsors' },
    { label: 'Contact', href: '/contact' }
  ],
  cta: { label: 'Get in Touch', href: '/contact' }
} as const;

// ---------------------------------------------------------------------------
// 4. LANDING PAGE
// ---------------------------------------------------------------------------
export const home = {
  hero: {
    presenters: 'Present',
    headline: 'ROBOTOPIA',
    version: '1.0',
    expo: 'The AI Expo',
    subHeadline: 'An experiment in artificial intelligence and authentic humanity.',
    classified: {
      label: 'LAUNCH DATE: CLASSIFIED',
      subLine: 'January 2027. Date reveal coming soon.',
      status: '[ STATUS: ENCRYPTED ]',
      ariaLabel: 'Event date to be revealed, January 2027'
    },
    revealed: {
      label: 'LAUNCH SEQUENCE ACTIVE',
      decrypting: 'DECRYPTING...',
      status: '[ STATUS: DECRYPTED ]'
    },
    primaryCta: { label: 'Explore the Expo', href: '#about' },
    secondaryCta: { label: 'Become a Sponsor', href: '/sponsors' }
  },

  about: {
    tag: '01 // About',
    title: 'Where young minds build the future.',
    body: [
      'Robotopia 1.0 is the first inter-school AI and innovation expo hosted by The Elden Heights School, in collaboration with The Human Side, our school\'s student-led NGO.',
      'Invited schools from Hazaribagh, Ranchi and nearby cities come together for one day of building, presenting and competing.'
    ],
    // From the poster
    highlights: [
      { icon: 'bot', label: 'AI & Robotics Showcase' },
      { icon: 'cog', label: 'Technology for Human Problems' },
      { icon: 'layers', label: 'Student-led Innovations' },
      { icon: 'users', label: 'The Human Side Zone' },
      { icon: 'store', label: 'Interactive Exhibits & Stalls' }
    ],
    stats: [
      { value: 20, suffix: '+', label: 'Schools' }, // [PLACEHOLDER: number of schools]
      { value: 200, suffix: '+', label: 'Student innovators' }, // [PLACEHOLDER: number of students]
      { value: 1, suffix: '', label: 'Day' },
      { value: 3, suffix: '', label: 'Challenges' }
    ]
  },

  theme: {
    tag: '03 // Theme',
    title: 'Tech with a Human Side',
    intro:
      'This edition is about social causes, in collaboration with The Human Side. Every project answers one question: how can technology keep people safe?',
    causes: [
      {
        icon: 'pill',
        title: 'Drug Abuse',
        text: 'Ideas that help young people spot, avoid and recover from substance abuse.'
      },
      {
        icon: 'shield',
        title: 'Human Violence',
        text: 'Tools that prevent harm, raise alerts and bring help faster.'
      },
      {
        icon: 'siren',
        title: 'Women Safety',
        text: 'Solutions that make streets, homes and campuses safer for women.'
      }
    ],
    closing: 'Build technology that protects people, not just impresses them.'
  },

  challenges: {
    tag: '04 // Challenges',
    title: 'Three missions. Pick your arena.',
    items: [
      {
        code: 'M-01',
        title: 'Innovation Expo',
        badge: 'Main project · Competitive',
        points: [
          'One project per school on the social cause theme',
          'Team of up to 5 students',
          'Judged live, on the spot'
        ]
      },
      {
        code: 'M-02',
        title: 'AI Quiz',
        badge: 'Competitive',
        points: [
          '2 students per school',
          'Questions on the same social cause theme',
          'Two qualifier halves, then a final'
        ]
      },
      {
        code: 'M-03',
        title: 'Mini Demonstration',
        badge: 'Non-competitive',
        points: [
          'Up to 4 students',
          'Show anything your team has built',
          'No judging, just pure showcase'
        ]
      }
    ],
    rules: {
      title: 'Team rules',
      points: [
        'Maximum 10 per school: 8 students + 2 staff',
        'Students must carry school ID cards, verified on arrival'
      ]
    }
  },

  programme: {
    tag: '05 // The Day',
    title: 'Mission timeline',
    // [PLACEHOLDER: all times]
    items: [
      { time: '08:30', title: 'Arrival and ID verification' },
      { time: '09:30', title: 'Welcome ceremony', text: 'A welcome song for guest schools, parents and chief guests.' },
      { time: '10:30', title: 'Expo judging + AI Quiz qualifiers', text: 'Running in parallel.' },
      { time: '13:00', title: 'AI Quiz final' },
      { time: '14:00', title: 'Gates open to the public', text: 'The fest begins, with food and shopping stalls.' },
      { time: '15:30', title: 'AI-based English play' },
      { time: '16:30', title: 'Closing ceremony', text: 'Speeches, felicitation and awards.' }
    ]
  },

  letter: {
    tag: '02 // A Letter',
    kicker: { lead: 'Blame it on', script: 'Scindia.', line: 'They taught me to think differently. Unfortunately, I took it rather seriously.' },
    greeting: 'Dear Hazaribagh,',
    paragraphs: [
      'Somewhere between the classrooms of The Scindia School, the evenings of reflection, and winning two consecutive Sam Pitroda Awards for Best Innovative Science Model, approved by DRDO, I developed a rather inconvenient habit of questioning conventional education.',
      'That is why, in collaboration with our school\'s student-led NGO, The Human Side, we invite you to Robotopia 1.0: a platform where artificial intelligence meets empathy, creativity and responsibility.',
      'Come witness what young minds can build when innovation is guided by character.'
    ],
    signOff: 'Yours in curiosity,',
    signature: 'Dewesh Karan',
    // Portrait beside the letter. Replace the file in public/people/ to change it (4:5 portrait works best).
    photo: { src: '/people/dewesh-karan.jpg', alt: 'Dewesh Karan, author of the letter', width: 640, height: 800 },
    photoCard: { top: 'Transmission origin', chip: 'Human // Verified', caption: 'The human behind Robotopia' },
    signatureRole: '' // [PLACEHOLDER: optional title under the signature, e.g. "Director, The Elden Heights School"]
  },

  forSchools: {
    tag: '06 // For Schools',
    title: 'Want your school in the room?',
    body:
      'Robotopia 1.0 is an invite-based inter-school expo. Want your school to be part of it? Reach out to us at robotopia@eldenheights.org.',
    cta: { label: 'Contact the Team', href: '/contact' }
  },

  partners: {
    tag: '07 // Partners',
    title: 'Mission partners',
    sponsorCard: {
      title: 'Your brand here',
      text: 'Put your name next to the future.',
      cta: { label: 'Become a sponsor', href: '/sponsors' }
    }
  },

  faq: {
    tag: '08 // FAQ',
    title: 'Frequently asked questions',
    // {date} is replaced with the real date once it is revealed.
    items: [
      {
        q: 'When is the event?',
        aHidden: 'Robotopia 1.0 takes place in January 2027. The exact date will be revealed soon.',
        aRevealed: 'Robotopia 1.0 takes place on {date} at The Elden Heights School, Silwar, Hazaribagh.'
      },
      { q: 'Who takes part?', a: 'Invited schools from Hazaribagh, Ranchi and nearby cities.' },
      {
        q: 'What are the challenges?',
        a: 'Three: the Innovation Expo (main competitive project), the AI Quiz (competitive) and the Mini Demonstration (non-competitive showcase).'
      },
      { q: 'Is the event open to the public?', a: 'Yes, the fest section opens to the public after judging.' },
      {
        q: 'How can my brand get involved?',
        a: 'We have sponsorship tiers and stall spaces for brands of every size.',
        link: { label: 'See sponsorship options', href: '/sponsors' }
      }
    ]
  },

  finalCta: {
    titleHidden: 'The future is being built in January. Be part of it.',
    titleRevealed: 'The future is being built on {date}. Be part of it.',
    primary: { label: 'Get in Touch', href: '/contact' },
    secondary: { label: 'Become a Sponsor', href: '/sponsors' }
  }
} as const;

// ---------------------------------------------------------------------------
// 5. PARTNERS (logos live in /public/logos)
// ---------------------------------------------------------------------------
export const partners = [
  {
    name: 'Elden Academic Press',
    role: 'Publishing Partner',
    note: '',
    logo: '/logos/elden-academic-press.webp',
    url: 'https://eldenap.in'
  },
  {
    name: 'The Human Side',
    role: 'Social Cause Partner',
    note: 'Our school\'s student-led NGO',
    logo: '/logos/the-human-side.webp',
    url: '' // [PLACEHOLDER: The Human Side website, optional]
  }
] as const;

// ---------------------------------------------------------------------------
// 6. SPONSORS PAGE
// ---------------------------------------------------------------------------
export const sponsors = {
  hero: {
    tag: 'Sponsor // Robotopia 1.0',
    title: 'Power the Future. Sponsor Robotopia 1.0.',
    subLine:
      'Put your brand in front of schools, students, parents and the Hazaribagh public in one day, {dateLabel}.'
  },
  why: {
    tag: '01 // Why Sponsor',
    title: 'One day. Every audience that matters.',
    benefits: [
      { icon: 'school', title: 'Students, teachers and principals', text: 'Reach decision makers from multiple schools in one place.' },
      { icon: 'users', title: 'Parents and the public', text: 'The open fest brings families and the Hazaribagh public through the gates.' },
      { icon: 'sparkles', title: 'Innovation with purpose', text: 'Link your brand to education, technology and social good.' },
      { icon: 'store', title: 'Stalls and activations', text: 'Stall space and on-ground activation at the public fest.' },
      { icon: 'megaphone', title: 'Social and print visibility', text: 'Featured across our social posts, banners and printed material.' }
    ],
    // [PLACEHOLDER: all three numbers]
    audience: [
      { value: 20, suffix: '+', label: 'Schools' },
      { value: 200, suffix: '+', label: 'Participants' },
      { value: 2000, suffix: '+', label: 'Expected public footfall' }
    ]
  },
  tiers: {
    tag: '02 // Tiers',
    title: 'Choose your orbit',
    features: ['Logo placement', 'Stage mentions', 'Stall space', 'Social media posts', 'Certificate and award branding'],
    items: [
      {
        id: 'title',
        name: 'Title Sponsor',
        tagline: '"Robotopia 1.0 presented by ___"',
        price: 'On request', // [PLACEHOLDER: amount, e.g. '₹ 50,000']
        highlight: true,
        // [PLACEHOLDER: confirm benefits]
        values: ['Top billing on everything', 'Every major segment', 'Premium large stall', '6 dedicated posts', 'Name on every certificate']
      },
      {
        id: 'powered',
        name: 'Powered By Sponsor',
        tagline: '"Powered by ___"',
        price: 'On request', // [PLACEHOLDER: amount, e.g. '₹ 50,000']
        highlight: false,
        values: ['Prominent on banners and stage', 'Opening and closing', 'Large stall', '4 posts', 'Logo on award certificates']
      },
      {
        id: 'associate',
        name: 'Associate Sponsor',
        tagline: 'Support the mission',
        price: 'On request', // [PLACEHOLDER: amount, e.g. '₹ 50,000']
        highlight: false,
        values: ['Logo on banners', 'Closing ceremony', 'Standard stall', '2 posts', 'No']
      },
      {
        id: 'stall',
        name: 'Stall Partner',
        tagline: 'Food, retail and edtech stalls at the public fest',
        price: 'On request', // [PLACEHOLDER: amount, e.g. '₹ 50,000']
        highlight: false,
        values: ['Stall signage', 'No', 'One stall', '1 group post', 'No']
      }
    ]
  },
  current: {
    tag: '03 // Current Partners',
    title: 'Already on board'
  },
  form: {
    tag: '04 // Enquiry',
    title: 'Open a sponsorship channel',
    deck: { label: 'Download Sponsorship Deck', href: '/robotopia-sponsor-deck.pdf' } // [PLACEHOLDER: add the PDF to /public]
  }
} as const;

// ---------------------------------------------------------------------------
// 7. CONTACT PAGE
// ---------------------------------------------------------------------------
export const contactPage = {
  tag: 'Contact // Robotopia 1.0',
  title: 'Open a Channel',
  intro: 'Questions about Robotopia 1.0, school participation, sponsorship or media? Send a transmission.',
  howToReach: {
    title: 'How to reach',
    // [PLACEHOLDER: real directions]
    routes: [
      { from: 'From Hazaribagh city', text: 'About [PLACEHOLDER] km by road towards Silwar. [PLACEHOLDER: landmark directions]' },
      { from: 'From Ranchi', text: 'About [PLACEHOLDER] km via NH-20 to Hazaribagh, then on to Silwar. [PLACEHOLDER: landmark directions]' }
    ]
  },
  roles: ['Teacher', 'Principal', 'Parent', 'Student', 'Sponsor', 'Other'],
  queryTypes: ['School Participation', 'Sponsorship', 'Media', 'General']
} as const;

export const formCopy = {
  successTitle: 'TRANSMISSION RECEIVED.',
  successText: 'We will get back to you within 24 hours.',
  errorTitle: 'TRANSMISSION FAILED.',
  errorText: 'Something went wrong on our side. Please email us directly at'
} as const;
