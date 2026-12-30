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
    /**
     * Photographs from the competition itself (18 Dec 2026, Dodoma), supplied by
     * Kstar. `caption` is Kstar's own wording and appears under the photo;
     * captions still to come are left out and only `alt` is used.
     */
    update: [
      {
        src: `${base}/update-1-1400.webp`,
        small: `${base}/update-1-800.webp`,
        w: 1400,
        h: 1047,
        alt: 'Washindi 10 wa Kstar Rap Competition 2026 wakiwa pamoja na waandaji, Jijini Dodoma',
        caption:
          'Washindi 10 wa Shindano la Kstar Rap Competition 2026 wakiwa pamoja na waandaji wa shindano hilo lililofanyika tarehe 18 Desemba 2026 katika Hoteli ya Royal Ambassador (Nashera Hotel), Jijini Dodoma.'
      },
      {
        src: `${base}/update-2-1400.webp`,
        small: `${base}/update-2-800.webp`,
        w: 1400,
        h: 1032,
        alt: 'Picha ya pamoja mbele ya bango la Kstar Rap Competition 2026, Dodoma'
      },
      {
        src: `${base}/update-3-1400.webp`,
        small: `${base}/update-3-800.webp`,
        w: 1400,
        h: 2102,
        alt: 'Washiriki wawili mbele ya bango la Kstar Rap Competition 2026, Dodoma'
      },
      {
        src: `${base}/update-4-1400.webp`,
        small: `${base}/update-4-800.webp`,
        w: 1400,
        h: 933,
        alt: 'Meza kuu ya Kstar Rap Competition 2026: CEO & Founder wa Kstar International katikati, Jaji Mkuu Dark Master kulia',
        caption:
          'CEO & Founder wa Kstar International (katikati) akiwa pamoja na Jaji Mkuu Dark Master wa Shindano la Kstar Rap Competition 2026 (kulia) na Mtangazaji wa EastAfrica Radio Alwatan Jr Junior wakati wa shindano hilo.'
      },
      {
        src: `${base}/update-5-1400.webp`,
        small: `${base}/update-5-800.webp`,
        w: 1400,
        h: 933,
        alt: 'Meza kuu ya Kstar Rap Competition 2026, Dodoma'
      },
      {
        src: `${base}/van-1-1400.webp`,
        small: `${base}/van-1-800.webp`,
        w: 1400,
        h: 1867,
        alt: 'Gari lenye nembo ya Kstar Rap Competition 2026 nyuma'
      },
      {
        src: `${base}/van-2-1400.webp`,
        small: `${base}/van-2-800.webp`,
        w: 1400,
        h: 1867,
        alt: 'Nembo ya Kstar Rap Competition 2026 ubavuni mwa gari'
      },
      {
        src: `${base}/van-3-1400.webp`,
        small: `${base}/van-3-800.webp`,
        w: 1400,
        h: 1867,
        alt: 'Gari lenye nembo ya Kstar Rap Competition 2026, mtazamo wa nyuma'
      },
      {
        src: `${base}/van-4-1400.webp`,
        small: `${base}/van-4-800.webp`,
        w: 1400,
        h: 1050,
        alt: 'Gari rasmi lenye nembo ya Kstar Rap Competition 2026'
      }
    ],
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
    text: 'Rappers aged 18+ brought their bars to Dodoma for a TSh 5 million prize, and entry was free.',
    primary: { label: 'See the Photos', href: '#update-title' },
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

  /** Post-event photo band under the hero. (`update` below is the /updates card.) */
  recap: {
    eyebrow: 'Event update',
    title: 'Shindano Lilifanyika.',
    text: 'Picha kutoka Kstar Rap Competition 2026, tarehe 18 Desemba 2026, Jijini Dodoma.',
    date: '18 Desemba 2026',
    /** Shown under any photo Kstar has not written its own caption for. */
    generalCaption:
      'Kstar Rap Competition 2026 · 18 Desemba 2026 · Hoteli ya Royal Ambassador (Nashera Hotel), Jijini Dodoma.'
  },

  /** Hero slider on the home page — at most six frames. */
  slider: [0, 3, 1, 2, 8, 5],

  countdown: {
    eyebrow: 'Event day',
    title: 'The Stage Has Closed.',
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
    pill: 'Update · KSTAR Rap Competition 2026',
    pillShort: 'KSTAR Rap 2026',
    eyebrow: 'Event Update',
    /** One-line strip under the home-page photo. */
    photoCaption: 'Meza kuu · Kstar Rap Competition 2026, Dodoma',
    title: 'KSTAR Rap Competition 2026',
    text: 'Ten winners took the stage on Friday, 18 December 2026 at Royal Ambassador Hotel (Nashera Hotel), Dodoma, with a TSh 5 million prize on the line.',
    meta: '18 Dec 2026 · Dodoma · 10 washindi',
    cta: { label: 'See How It Went', href: '/kstar-rap-2026' },
    secondary: { label: 'See the Photos', href: '/kstar-rap-2026#update-title' }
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
