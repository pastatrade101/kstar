<script lang="ts">
  import EventUpdate from '$lib/EventUpdate.svelte';
  import { Button, Countdown, Icon, Reveal, SectionHeading, Seo, StepList } from '@kstar/ui';
  import { events } from '@kstar/content';

  const e = events.rap2026;
  const origin = 'https://kstar.co.tz';

  // Event structured data, so search engines can show the date, venue and free entry.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.name,
    description: e.seo.description,
    startDate: '2026-12-18',
    endDate: '2026-12-18',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    image: [`${origin}${e.images.og}`, `${origin}${e.images.poster.download}`],
    url: `${origin}${e.href}`,
    location: {
      '@type': 'Place',
      name: 'Royal Ambassador Hotel (Nashera Hotel)',
      address: { '@type': 'PostalAddress', addressLocality: 'Dodoma', addressCountry: 'TZ' }
    },
    organizer: { '@type': 'Organization', name: 'Kstar International', url: origin },
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'TZS',
      availability: 'https://schema.org/InStock',
      url: `${origin}${e.href}`
    }
  }).replace(/</g, '\\u003c');
</script>

<Seo
  title={e.seo.title}
  description={e.seo.description}
  url={e.href}
  image={e.images.og}
  imageAlt={e.images.poster.alt}
/>

<svelte:head>
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- ============ HERO ============ -->
<section class="on-dark rap-hero relative isolate overflow-hidden pt-32 pb-20 md:pt-40 lg:pb-28">
  <div class="stage-beams" aria-hidden="true">
    <span style="left:4%"></span>
    <span style="left:39%"></span>
    <span style="left:74%"></span>
  </div>
  <div class="rap-glow" aria-hidden="true"></div>

  <div class="container-k relative">
    <nav class="mb-8 text-sm" aria-label="Breadcrumb">
      <a href="/" class="hover:text-fg">Home</a>
      <span class="mx-2 opacity-50">/</span>
      <span class="text-fg">{e.name}</span>
    </nav>

    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-6">
        <p class="text-sm font-bold tracking-[3px] text-gold uppercase">{e.hero.presenter}</p>
        <h1 class="sr-only">{e.name}</h1>
        <img
          src={e.images.lockup.src}
          srcset={`${e.images.lockup.small} 640w, ${e.images.lockup.src} 1200w`}
          sizes="(max-width: 1024px) 90vw, 46vw"
          width={e.images.lockup.w}
          height={e.images.lockup.h}
          alt=""
          class="lockup mt-4 w-full max-w-[560px]"
          fetchpriority="high"
        />
        <p class="mt-6 text-xl font-semibold text-fg italic md:text-2xl">{e.hero.tagline}</p>
      </div>

      <div class="lg:col-span-6">
        <div class="prize-card">
          <p class="leading-none">
            <span class="gold-band text-3xl font-black uppercase italic md:text-4xl"
              >{e.prize.kicker}</span
            >
          </p>
          <p
            class="mt-4 text-4xl leading-[0.95] font-black text-white uppercase italic md:text-6xl"
          >
            {e.prize.line1}
          </p>
          <p class="text-gold-grad prize-big font-black uppercase italic">{e.prize.line2}</p>
          <p class="mt-2 text-lg font-semibold text-fg">{e.prize.english}</p>
          <p class="mt-5"><span class="red-tag text-sm md:text-base">{e.prize.free}</span></p>
          <p class="mt-6 max-w-lg text-lg leading-relaxed">{e.hero.text}</p>
          <div class="mt-8 flex flex-wrap gap-4">
            <Button href={e.hero.primary.href} label={e.hero.primary.label} icon="arrow" />
            <Button
              href={e.hero.secondary.href}
              label={e.hero.secondary.label}
              variant="outline"
              icon="phone"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- key facts -->
    <ul class="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
      {#each e.facts as fact, i}
        <li>
          <Reveal delay={i * 60} class="fact-chip h-full">
            <span class="fact-icon"><Icon name={fact.icon} size={20} /></span>
            <span class="min-w-0">
              <span class="block text-xs font-bold tracking-[1.5px] text-gold uppercase"
                >{fact.label}</span
              >
              <span
                class={`mt-1 block font-semibold ${fact.placeholder ? 'text-muted italic' : 'text-fg'}`}
              >
                {fact.value}
              </span>
            </span>
          </Reveal>
        </li>
      {/each}
    </ul>
  </div>
</section>

<EventUpdate />

<!-- ============ COUNTDOWN ============ -->
<section class="on-dark relative overflow-hidden bg-band py-16 md:py-20">
  <img
    src={e.images.emblem.src}
    alt=""
    aria-hidden="true"
    class="animate-rotate-slow pointer-events-none absolute -right-24 -bottom-24 w-[360px] opacity-[0.07] md:w-[520px]"
  />
  <div class="container-k relative">
    <div class="grid items-center gap-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <span class="p-title">{e.countdown.eyebrow}</span>
        <h2 class="headline-md">{e.countdown.title}</h2>
        <p class="mt-3 text-lg">Friday, 18 December 2026 · Dodoma</p>
      </div>
      <div class="lg:col-span-8">
        <Countdown
          to={e.startsAt}
          end={e.endsAt}
          labels={e.countdown.labels}
          live={e.countdown.live}
          over={e.countdown.over}
        />
      </div>
    </div>
  </div>
</section>

<!-- ============ ABOUT ============ -->
<section class="section">
  <div class="container-k">
    <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-6">
        <SectionHeading
          eyebrow={e.about.eyebrow}
          title={e.about.title}
          paragraphs={e.about.paragraphs}
        />
      </div>
      <div class="lg:col-span-6">
        <Reveal delay={120}>
          <figure class="on-dark vision-card">
            <img
              src={e.images.emblem.small}
              alt=""
              class="animate-float h-24 w-24 md:h-28 md:w-28"
            />
            <figcaption>
              <span class="text-xs font-bold tracking-[3px] text-gold uppercase"
                >{e.about.vision.label}</span
              >
              <blockquote class="mt-2 text-2xl leading-snug font-bold text-white md:text-3xl">
                “{e.about.vision.text}”
              </blockquote>
            </figcaption>
          </figure>
        </Reveal>
        <div class="mt-6 grid gap-4 sm:grid-cols-3">
          {#each e.about.pillars as pillar, i}
            <Reveal delay={180 + i * 80} class="panel h-full p-6">
              <span class="pillar-icon"><Icon name={pillar.icon} size={22} /></span>
              <h3 class="mt-4 text-xl font-bold text-fg">{pillar.title}</h3>
              <p class="mt-1 leading-relaxed">{pillar.text}</p>
            </Reveal>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ TEAM PHOTO ============ -->
<section class="section pt-0">
  <div class="container-k">
    <SectionHeading eyebrow={e.team.eyebrow} title={e.team.title} />
    <Reveal delay={100} class="mt-10">
      <figure class="team-photo">
        <img
          src={e.images.team.src}
          srcset={`${e.images.team.small} 960w, ${e.images.team.src} 1600w`}
          sizes="(max-width: 1320px) 94vw, 1240px"
          width={e.images.team.w}
          height={e.images.team.h}
          alt={e.images.team.alt}
          loading="lazy"
          decoding="async"
          class="w-full"
        />
        <figcaption class="on-dark">
          <span class="text-gold"><Icon name="mic" size={20} /></span>
          <span class="text-base text-white md:text-lg">{e.team.caption}</span>
        </figcaption>
      </figure>
    </Reveal>
  </div>
</section>

<!-- ============ HOW TO TAKE PART ============ -->
<section id="take-part" class="section section-band scroll-mt-24">
  <div class="container-k">
    <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-5">
        <SectionHeading eyebrow={e.takePart.eyebrow} title={e.takePart.title} />
        <Reveal delay={120} class="mt-8">
          <Button href={e.takePart.cta.href} label={e.takePart.cta.label} />
        </Reveal>
      </div>
      <div class="lg:col-span-7">
        <StepList steps={e.takePart.steps} />
      </div>
    </div>
  </div>
</section>

<!-- ============ POSTER ============ -->
<section class="section">
  <div class="container-k">
    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-7 lg:order-2">
        <Reveal>
          <a
            href={e.images.poster.download}
            class="poster-frame block"
            aria-label={e.poster.download}
          >
            <img
              src={e.images.poster.src}
              srcset={`${e.images.poster.small} 900w, ${e.images.poster.src} 1600w`}
              sizes="(max-width: 1024px) 92vw, 56vw"
              width={e.images.poster.w}
              height={e.images.poster.h}
              alt={e.images.poster.alt}
              loading="lazy"
              class="w-full"
            />
          </a>
        </Reveal>
      </div>
      <div class="lg:col-span-5 lg:order-1">
        <SectionHeading eyebrow={e.poster.eyebrow} title={e.poster.title} lead={e.poster.text} />
        <Reveal delay={120} class="mt-8">
          <a
            href={e.images.poster.download}
            download="KSTAR-Rap-Competition-2026-poster.jpg"
            class="btn btn-primary"
          >
            <span class="btn-label">{e.poster.download}</span>
            <span class="btn-capsule"><Icon name="download" size={18} /></span>
          </a>
        </Reveal>
      </div>
    </div>
  </div>
</section>

<!-- ============ ORGANIZER + SPONSOR ============ -->
<section class="section pt-0">
  <div class="container-k">
    <div class="grid gap-6 lg:grid-cols-2">
      <Reveal class="panel h-full p-8 md:p-10">
        <span class="p-title">{e.organizer.eyebrow}</span>
        <h2 class="headline-md">{e.organizer.title}</h2>
        <p class="mt-4 text-lg leading-relaxed">{e.organizer.text}</p>
        <div class="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {#each e.organizer.links as link}
            <a href={link.href} class="btn-line font-semibold text-fg">{link.label}</a>
          {/each}
        </div>
      </Reveal>
      <Reveal delay={100} class="on-dark sponsor-card h-full p-8 md:p-10">
        <Icon name="megaphone" size={36} class="text-gold" />
        <h2 class="headline-md mt-5">{e.organizer.sponsor.title}</h2>
        <p class="mt-4 text-lg leading-relaxed">{e.organizer.sponsor.text}</p>
        <div class="mt-8">
          <Button
            href={e.organizer.sponsor.cta.href}
            label={e.organizer.sponsor.cta.label}
            variant="light"
          />
        </div>
      </Reveal>
    </div>
  </div>
</section>

<!-- ============ CONTACT ============ -->
<section class="section section-band">
  <div class="container-k">
    <SectionHeading eyebrow={e.contact.eyebrow} title={e.contact.title} align="center" />
    <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {#each e.contact.items as item, i}
        <Reveal delay={i * 70}>
          <a
            href={item.href}
            class="contact-tile panel"
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
          >
            <span class="pillar-icon"
              ><Icon name={item.icon} size={22} set={item.social ? 'social' : 'line'} /></span
            >
            <span class="mt-4 block text-xs font-bold tracking-[1.5px] uppercase">{item.label}</span
            >
            <span class="mt-1 block text-lg font-bold break-words text-fg">{item.value}</span>
          </a>
        </Reveal>
      {/each}
    </div>
  </div>
</section>

<style>
  .rap-hero {
    background:
      radial-gradient(70% 60% at 50% 0%, rgba(43, 102, 166, 0.45) 0%, rgba(43, 102, 166, 0) 70%),
      radial-gradient(50% 50% at 90% 80%, rgba(198, 17, 47, 0.22) 0%, rgba(198, 17, 47, 0) 70%),
      linear-gradient(180deg, #050c22 0%, #0b1530 60%, #081235 100%);
  }
  .rap-glow {
    position: absolute;
    left: 50%;
    bottom: -280px;
    width: 900px;
    height: 520px;
    transform: translateX(-50%);
    background: radial-gradient(closest-side, rgba(232, 184, 74, 0.18), rgba(232, 184, 74, 0));
    pointer-events: none;
  }
  .lockup {
    filter: drop-shadow(0 24px 50px rgba(0, 0, 0, 0.55));
  }
  .prize-card {
    position: relative;
    padding: clamp(28px, 4vw, 48px);
    border-radius: 28px;
    background: linear-gradient(
      160deg,
      rgba(255, 255, 255, 0.07) 0%,
      rgba(255, 255, 255, 0.015) 100%
    );
    border: 1px solid rgba(232, 184, 74, 0.3);
    box-shadow:
      0 30px 80px rgba(0, 0, 0, 0.45),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(6px);
  }
  .prize-big {
    font-size: clamp(3.4rem, 2rem + 6vw, 6.5rem);
    line-height: 0.95;
    padding-right: 0.08em;
    filter: drop-shadow(0 6px 22px rgba(232, 184, 74, 0.25));
  }
  :global(.fact-chip) {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 18px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  .fact-icon {
    flex: none;
    display: inline-flex;
    width: 40px;
    height: 40px;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    color: #0b1530;
    background: var(--grad-gold);
  }
  .vision-card {
    display: flex;
    gap: 24px;
    align-items: center;
    padding: 32px;
    border-radius: 24px;
    background:
      radial-gradient(80% 120% at 0% 0%, rgba(43, 102, 166, 0.5) 0%, rgba(43, 102, 166, 0) 60%),
      linear-gradient(140deg, #0b1530 0%, #12224f 100%);
    border: 1px solid rgba(232, 184, 74, 0.28);
  }
  .pillar-icon {
    display: inline-flex;
    width: 48px;
    height: 48px;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    color: #fff;
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 140%);
  }
  .team-photo {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    border: 1px solid rgba(232, 184, 74, 0.3);
    box-shadow: 0 30px 70px rgba(5, 12, 34, 0.4);
  }
  .team-photo figcaption {
    position: absolute;
    inset: auto 0 0 0;
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 56px 28px 22px;
    background: linear-gradient(180deg, rgba(5, 12, 34, 0) 0%, rgba(5, 12, 34, 0.9) 100%);
  }
  @media (max-width: 640px) {
    .team-photo figcaption {
      position: static;
      padding: 16px 18px;
      background: #0b1530;
    }
  }
  .poster-frame {
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid var(--border);
    box-shadow: 0 30px 70px rgba(5, 12, 34, 0.35);
    transition: transform 0.4s ease;
  }
  .poster-frame:hover {
    transform: translateY(-4px) rotate(-0.4deg);
  }
  :global(.sponsor-card) {
    border-radius: 24px;
    background:
      radial-gradient(70% 90% at 100% 0%, rgba(198, 17, 47, 0.45) 0%, rgba(198, 17, 47, 0) 65%),
      linear-gradient(150deg, #12224f 0%, #081235 100%);
  }
  .contact-tile {
    display: block;
    height: 100%;
    padding: 26px;
    transition:
      transform 0.25s ease,
      border-color 0.25s ease;
  }
  .contact-tile:hover {
    transform: translateY(-4px);
  }
  @media (max-width: 640px) {
    .vision-card {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
