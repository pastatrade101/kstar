<script lang="ts">
  import { Button, Countdown, Reveal } from '@kstar/ui';
  import { events } from '@kstar/content';

  const e = events.rap2026;
</script>

<!-- Featured event band on the home page. Text lives in packages/content/src/events.ts. -->
<section
  class="on-dark spotlight relative isolate overflow-hidden py-16 md:py-24"
  aria-labelledby="spotlight-title"
>
  <div class="stage-beams" aria-hidden="true">
    <span style="left:6%"></span>
    <span style="left:44%"></span>
    <span style="left:80%"></span>
  </div>
  <img
    src={e.images.emblem.src}
    alt=""
    aria-hidden="true"
    class="animate-rotate-slow pointer-events-none absolute -top-40 -right-40 w-[560px] opacity-[0.06]"
  />

  <div class="container-k relative">
    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
      <Reveal class="lg:col-span-5">
        <a href={e.spotlight.cta.href} class="block" aria-label={e.spotlight.cta.label}>
          <figure class="spot-photo mx-auto w-full max-w-[520px]">
            <img
              src={e.images.update[3].small}
              srcset={`${e.images.update[3].small} 800w, ${e.images.update[3].src} 1400w`}
              sizes="(max-width: 1024px) 86vw, 40vw"
              width={e.images.update[3].w}
              height={e.images.update[3].h}
              alt={e.images.update[3].alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{e.spotlight.photoCaption}</figcaption>
          </figure>
        </a>
      </Reveal>

      <div class="lg:col-span-7">
        <Reveal>
          <span class="p-title !text-gold">{e.spotlight.eyebrow}</span>
          <h2 id="spotlight-title" class="headline-lg text-white">{e.spotlight.title}</h2>
          <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p class="text-3xl leading-none font-black uppercase italic md:text-4xl">
              <span class="text-white">{e.prize.line1}</span>
              <span class="text-gold-grad">{e.prize.line2}</span>
            </p>
            <span class="red-tag text-xs md:text-sm">{e.prize.free}</span>
          </div>
          <p class="mt-5 max-w-2xl text-lg leading-relaxed">{e.spotlight.text}</p>
        </Reveal>

        <Reveal delay={120} class="mt-8">
          <Countdown
            to={e.startsAt}
            end={e.endsAt}
            labels={e.countdown.labels}
            live={e.countdown.live}
            over={e.countdown.over}
          />
        </Reveal>

        <Reveal delay={180} class="mt-8 flex flex-wrap gap-4">
          <Button href={e.spotlight.cta.href} label={e.spotlight.cta.label} variant="light" />
          <Button
            href={e.spotlight.secondary.href}
            label={e.spotlight.secondary.label}
            variant="outline"
            icon="arrow"
          />
        </Reveal>
      </div>
    </div>
  </div>
</section>

<style>
  .spot-photo {
    overflow: hidden;
    border-radius: var(--radius-2xl);
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
  }

  .spot-photo img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .spot-photo:hover img {
    transform: scale(1.03);
  }

  .spot-photo figcaption {
    padding: 12px 18px 16px;
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--muted);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .spotlight {
    background:
      radial-gradient(60% 70% at 20% 40%, rgba(43, 102, 166, 0.45) 0%, rgba(43, 102, 166, 0) 70%),
      radial-gradient(50% 60% at 100% 100%, rgba(198, 17, 47, 0.25) 0%, rgba(198, 17, 47, 0) 70%),
      linear-gradient(180deg, #0b1530 0%, #050c22 100%);
    border-block: 1px solid rgba(232, 184, 74, 0.22);
  }
</style>
