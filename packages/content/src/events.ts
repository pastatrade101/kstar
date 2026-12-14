import type { Seo } from './types';

/**
 * KSTAR Rap Competition 2026 — event page copy.
 *
 * Facts come from the official event poster (Kstar International, Dec 2026):
 * prize, date, venue, age limit, free entry, contacts, vision line.
 *
 * Anything marked PLACEHOLDER was not on the poster or anywhere else we could
 * check. Replace it here — the page reads every line from this file.
 */

const base = '/events/kstar-rap-2026';

export const rap2026 = {
  slug: 'kstar-rap-2026',
  href: '/kstar-rap-2026',
  name: 'KSTAR Rap Competition 2026',

  seo: {
    title: 'KSTAR Rap Competition 2026 | Win TSh 5 Million | 18 Dec, Dodoma',
    description:
      'KSTAR Rap Competition 2026 by Kstar International: win TSh 5 million on 18 December 2026 at Royal Ambassador Hotel (Nashera Hotel), Dodoma. Free entry, rappers aged 18+.'
  } satisfies Seo,

  /**
   * Countdown target. The poster gives the date only.
   * PLACEHOLDER: start time not confirmed — set the real start time (EAT, +03:00).
   */
  startsAt: '2026-12-18T00:00:00+03:00',
  endsAt: '2026-12-18T23:59:59+03:00',

  images: {
    lockup: { src: `${base}/lockup-1200.webp`, small: `${base}/lockup-640.webp`, w: 1200, h: 974 },
    emblem: { src: `${base}/emblem-640.webp`, small: `${base}/emblem-320.webp` },
    poster: {
      src: `${base}/poster-1600.webp`,
      small: `${base}/poster-900.webp`,
      download: `${base}/poster.jpg`,
      w: 1600,
      h: 1339,
      alt: 'Official KSTAR Rap Competition 2026 poster: Shinda Shilingi Milioni 5, 18 Desemba 2026, Royal Ambassador Hotel (Nashera Hotel), Dodoma, washiriki miaka 18+'
    },
    og: `${base}/og.jpg`,
    /** Photo of the Kstar team with the event banner, supplied by Kstar (Dec 2026). */
    team: {
      src: `${base}/team-1600.webp`,
      small: `${base}/team-960.webp`,
      w: 1600,
      h: 1200,
      /** 5:4 crop that keeps all three people, for the home hero and cards. */
      crop: { src: `${base}/team-5x4-1200.webp`, small: `${base}/team-5x4-720.webp` },
      alt: 'Three members of the Kstar team holding KSTAR Rap Competition 2026 posters in front of the event banner'
    }
  },

  hero: {
    presenter: 'Kstar International presents',
    tagline: 'Every Gift Deserves the Opportunity to Grow.',
    text: 'Bring your bars to Dodoma. Rappers aged 18+ take the stage for a TSh 5 million prize, and entry is free.',
    primary: { label: 'How to Take Part', href: '#take-part' },
    secondary: { label: 'Call 066 414 4495', href: 'tel:+255664144495' }
  },

  prize: {
    kicker: 'Shinda',
    line1: 'Shilingi',
    line2: 'Milioni 5',
    value: 5_000_000,
    english: 'Win TSh 5,000,000',
    free: 'Hakuna kiingilio, ni bure'
  },

  countdown: {
    eyebrow: 'Countdown',
    title: 'The Stage Opens In',
    labels: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
    live: 'It’s showtime — KSTAR Rap Competition is happening today in Dodoma.',
    over: 'KSTAR Rap Competition 2026 has taken place. Thank you to every rapper and fan who came through.'
  },

  facts: [
    { icon: 'event', label: 'Tarehe · Date', value: 'Friday, 18 December 2026' },
    // PLACEHOLDER: start time not found on the poster.
    { icon: 'clock', label: 'Saa · Time', value: 'To be announced', placeholder: true },
    {
      icon: 'pin',
      label: 'Ukumbi · Venue',
      value: 'Royal Ambassador Hotel (Nashera Hotel), Dodoma'
    },
    { icon: 'users', label: 'Washiriki · Who can enter', value: 'Rappers aged 18 and over' },
    { icon: 'ticket', label: 'Kiingilio · Entry', value: 'Free — Hakuna kiingilio, ni bure' }
  ],

  about: {
    eyebrow: 'The Competition',
    title: 'A Stage Built for Tanzania’s Next Rap Voices.',
    paragraphs: [
      'KSTAR Rap Competition 2026 is presented by Kstar International, whose Department of Music creates spaces where emerging artists can perform, be heard and connect with real opportunities.',
      'Talent can begin anywhere. On 18 December, it gets a stage in Dodoma, an audience, and a TSh 5 million reason to give everything.'
    ],
    vision: {
      label: 'Vision',
      text: 'To be a place where every talent has the opportunity to grow.'
    },
    pillars: [
      { icon: 'music', title: 'Perform', text: 'Take the mic in front of a live audience.' },
      { icon: 'megaphone', title: 'Be Heard', text: 'Get your voice and your story seen.' },
      { icon: 'trophy', title: 'Win', text: 'Compete for Shilingi Milioni 5.' }
    ]
  },

  team: {
    eyebrow: 'Behind the Stage',
    title: 'The Kstar Team Is Getting Dodoma Ready.',
    caption:
      'The Kstar team with the KSTAR Rap Competition 2026 banner: cash prizes and a development opportunity for Tanzania’s rappers.'
  },

  takePart: {
    eyebrow: 'How to Take Part',
    title: 'From Your Notebook to the Stage.',
    steps: [
      {
        title: 'Check You Qualify',
        text: 'The competition is open to rappers aged 18 and over. Washiriki miaka 18+.'
      },
      {
        // PLACEHOLDER: registration method, deadline and fee (if any) not found.
        title: 'Register Your Spot',
        text: 'Registration details will be announced here. Until then, call 066 414 4495 or email info@kstar.co.tz to ask how to enter.'
      },
      {
        title: 'Come to Dodoma',
        text: 'Be at Royal Ambassador Hotel (Nashera Hotel), Dodoma on Friday, 18 December 2026.'
      },
      {
        title: 'Give It Everything',
        text: 'Perform your best verse for the crowd and the TSh 5 million prize.'
      }
    ],
    cta: { label: 'Ask About Registration', href: '/contact' }
  },

  poster: {
    eyebrow: 'Official Poster',
    title: 'Spread the Word.',
    text: 'Share the official poster with every rapper you know. Entry is free.',
    download: 'Download the Poster'
  },

  organizer: {
    eyebrow: 'Organizer',
    title: 'Presented by Kstar International.',
    text: 'Kstar International creates platforms where creativity, talent, sports and ideas connect with meaningful opportunities. The Department of Music supports emerging musical talent through learning, performance and connection.',
    links: [
      { label: 'Department of Music', href: '/what-we-do/music' },
      { label: 'About Kstar', href: '/about' }
    ],
    sponsor: {
      title: 'Want Your Brand on This Stage?',
      text: 'Kstar welcomes partners and sponsors who want to back young talent.',
      cta: { label: 'Partner With Us', href: '/partner-with-us' }
    }
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Questions? Talk to the Kstar Team.',
    items: [
      { icon: 'phone', label: 'Phone', value: '066 414 4495', href: 'tel:+255664144495' },
      { icon: 'mail', label: 'Email', value: 'info@kstar.co.tz', href: 'mailto:info@kstar.co.tz' },
      {
        icon: 'instagram',
        label: 'Instagram',
        value: '@kstar_foundation',
        href: 'https://www.instagram.com/kstar_foundation/',
        social: true
      },
      { icon: 'globe', label: 'Website', value: 'www.kstar.co.tz', href: '/' }
    ]
  },

  /** Home page spotlight and the announcement pill in the hero. */
  spotlight: {
    pill: 'New · KSTAR Rap Competition 2026',
    pillShort: 'KSTAR Rap 2026',
    eyebrow: 'Featured Event',
    title: 'KSTAR Rap Competition 2026',
    text: 'Win TSh 5 million. Friday, 18 December 2026 at Royal Ambassador Hotel (Nashera Hotel), Dodoma. Free entry, rappers aged 18+.',
    meta: '18 Dec 2026 · Dodoma · Win TSh 5M',
    cta: { label: 'See the Event', href: '/kstar-rap-2026' },
    secondary: { label: 'How to Take Part', href: '/kstar-rap-2026#take-part' }
  },

  /** Card on /updates. */
  update: {
    title: 'KSTAR Rap Competition 2026: Win TSh 5 Million',
    category: 'Events',
    date: '2026-12-14',
    excerpt:
      'Rappers aged 18+ compete in Dodoma on 18 December 2026 at Royal Ambassador Hotel (Nashera Hotel). Free entry.',
    href: '/kstar-rap-2026',
    image: {
      src: `${base}/team-5x4-720.webp`,
      alt: 'Three members of the Kstar team holding KSTAR Rap Competition 2026 posters in front of the event banner'
    }
  }
};
