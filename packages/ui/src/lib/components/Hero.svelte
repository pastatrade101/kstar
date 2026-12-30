<script lang="ts">
  import Button from './Button.svelte';
  import Counter from './Counter.svelte';
  import HeroArt from './HeroArt.svelte';
  import HeroSlider from './HeroSlider.svelte';
  import Icon from './Icon.svelte';
  import Picture from './Picture.svelte';
  import type { Photo, PhotoName } from '@kstar/content';

  let {
    eyebrow = '',
    title = '',
    text = '',
    primary = undefined,
    secondary = undefined,
    supportingLink = undefined,
    stats = [] as { value: number; suffix?: string; label: string }[],
    photo = undefined,
    titleAccent = '',
    announcement = undefined,
    feature = undefined,
    image = undefined,
    slides = undefined,
    slidesCaption = ''
  }: {
    eyebrow?: string;
    title?: string;
    text?: string;
    primary?: { label: string; href: string };
    secondary?: { label: string; href: string };
    supportingLink?: { label: string; href: string };
    stats?: { value: number; suffix?: string; label: string }[];
    photo?: PhotoName | Photo;
    /** Ending of `title` to paint with the brand gradient, e.g. "Possibility." */
    titleAccent?: string;
    /** Small pill above the eyebrow that points to a featured page. */
    announcement?: { label: string; short?: string; href: string };
    /** Floating card over the photo, e.g. the featured event. */
    feature?: { image: string; kicker: string; title: string; meta: string; href: string };
    /** A real photo served from /static, used instead of `photo`. */
    image?: { src: string; srcset?: string; alt: string; ratio?: string; position?: string };
    slides?: {
      src: string;
      small?: string;
      w?: number;
      h?: number;
      alt: string;
      caption?: string;
    }[];
    slidesCaption?: string;
  } = $props();

  const split = $derived.by(() => {
    if (titleAccent && title.endsWith(titleAccent)) {
      return { lead: title.slice(0, title.length - titleAccent.length), accent: titleAccent };
    }
    return { lead: title, accent: '' };
  });
</script>

<!-- Full-bleed band: the fixed header floats over it. -->
<section class="on-dark relative overflow-hidden bg-band pb-14 pt-32 lg:pb-24 lg:pt-44">
  <div
    class="pointer-events-none absolute inset-0"
    style="background:
        radial-gradient(70% 55% at 12% 0%, rgba(91, 138, 240,0.18) 0%, rgba(91, 138, 240,0) 60%),
        radial-gradient(60% 60% at 95% 30%, rgba(26, 59, 143,0.9) 0%, rgba(5, 12, 34,0) 70%);"
  ></div>
  <div
    class="pointer-events-none absolute inset-0 opacity-[0.07]"
    style="background-image: linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 84px 84px;"
  ></div>

  <div class="stage-beams opacity-60" aria-hidden="true">
    <span style="left:58%"></span>
    <span style="left:76%"></span>
  </div>

  <div class="container-wide relative">
    <div class="grid items-center gap-12 lg:grid-cols-12">
      <div class={image || slides?.length ? 'lg:col-span-6' : 'lg:col-span-7'}>
        {#if announcement}
          <a href={announcement.href} class="hero-announce mb-6">
            <span class="nav-highlight-dot"></span>
            <span class="hidden sm:inline">{announcement.label}</span>
            <span class="sm:hidden">{announcement.short ?? announcement.label}</span>
            <Icon name="arrow" size={16} />
          </a>
        {/if}
        {#if eyebrow}
          <span
            class="panel-glass inline-flex rounded-2lg px-4 py-2 text-[13px] font-bold uppercase tracking-[3px] text-primarylight"
          >
            {eyebrow}
          </span>
        {/if}
        <h1 class="headline-xl hero-title mt-6 text-fg">
          {split.lead}{#if split.accent}<span class="text-accent-grad">{split.accent}</span>{/if}
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{text}</p>

        <div class="mt-10 flex flex-wrap items-center gap-4">
          {#if primary}
            <Button href={primary.href} label={primary.label} variant="light" />
          {/if}
          {#if secondary}
            <Button href={secondary.href} label={secondary.label} variant="outline" />
          {/if}
        </div>

        {#if supportingLink}
          <a href={supportingLink.href} class="btn-line mt-8">
            {supportingLink.label}
            <Icon name="arrow" size={16} />
          </a>
        {/if}
      </div>

      <div class={image || slides?.length ? 'lg:col-span-6' : 'lg:col-span-5'}>
        {#if slides?.length}
          <div class="relative mx-auto w-full">
            <span
              class="pointer-events-none absolute left-1/2 top-1/2 w-[135%] -translate-x-1/2 -translate-y-1/2 opacity-40"
            >
              <HeroArt />
            </span>
            <HeroSlider {slides} fallbackCaption={slidesCaption} class="relative" />
          </div>
        {:else if photo || image}
          <div class={`relative mx-auto ${image ? 'max-w-xl' : 'max-w-md'}`}>
            <span
              class="pointer-events-none absolute left-1/2 top-1/2 w-[135%] -translate-x-1/2 -translate-y-1/2 opacity-60"
            >
              <HeroArt />
            </span>
            {#if image}
              <figure
                class="hero-photo relative overflow-hidden rounded-4xl border border-fg/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                style={`aspect-ratio: ${(image.ratio ?? '5/4').replace('/', ' / ')};`}
              >
                <img
                  src={image.src}
                  srcset={image.srcset}
                  sizes="(max-width: 992px) 92vw, 44vw"
                  alt={image.alt}
                  fetchpriority="high"
                  decoding="async"
                  class="size-full object-cover"
                  style={`object-position: ${image.position ?? 'center'};`}
                />
                <span
                  class="pointer-events-none absolute inset-0"
                  style="background: linear-gradient(180deg, rgba(5, 12, 34, 0) 45%, rgba(5, 12, 34, 0.7) 100%);"
                ></span>
              </figure>
            {:else if photo}
              <Picture
                {photo}
                ratio="4/5"
                rounded="rounded-4xl"
                priority
                sizes="(max-width: 992px) 88vw, 38vw"
                class="relative border border-fg/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
              />
            {/if}
            {#if feature}
              <a
                href={feature.href}
                class={`hero-feature animate-float ${image ? 'is-photo' : ''}`}
              >
                <img src={feature.image} alt="" width="64" height="64" class="size-16 flex-none" />
                <span class="min-w-0">
                  <span class="block text-[11px] font-bold tracking-[2px] text-gold uppercase">
                    {feature.kicker}
                  </span>
                  <span class="mt-0.5 block font-bold leading-tight text-white"
                    >{feature.title}</span
                  >
                  <span class="mt-1 block text-sm text-[#c7d2ea]">{feature.meta}</span>
                </span>
              </a>
            {/if}
          </div>
        {:else}
          <HeroArt class="mx-auto max-w-md" />
        {/if}
      </div>
    </div>

    {#if stats.length}
      <div
        class={`grid gap-4 sm:grid-cols-3 ${image && feature ? 'mt-12 sm:mt-32 lg:mt-28' : 'mt-16'}`}
      >
        {#each stats as stat, i}
          <div class={`hero-stat flex items-center gap-4 px-6 py-6 ${i === 1 ? 'is-accent' : ''}`}>
            <span class="text-4xl font-bold text-fg">
              <Counter value={stat.value} suffix={stat.suffix ?? ''} />
            </span>
            <p class={`text-[15px] font-medium ${i === 1 ? 'text-fg' : 'text-fg/85'}`}>
              {stat.label}
            </p>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</section>

<style>
  .hero-title {
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .hero-announce {
    display: flex;
    width: fit-content;
    align-items: center;
    gap: 10px;
    padding: 8px 16px 8px 12px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 700;
    color: #fce086;
    background: rgba(232, 184, 74, 0.1);
    border: 1px solid rgba(232, 184, 74, 0.4);
    transition:
      background 0.2s ease,
      transform 0.2s ease;
  }
  .hero-announce:hover {
    background: rgba(232, 184, 74, 0.18);
    transform: translateY(-1px);
  }
  .hero-feature {
    position: absolute;
    left: -28px;
    bottom: -32px;
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: 300px;
    padding: 14px 18px 14px 14px;
    border-radius: 20px;
    background: rgba(11, 21, 48, 0.82);
    border: 1px solid rgba(232, 184, 74, 0.45);
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(10px);
  }
  .hero-feature.is-photo {
    left: 24px;
    bottom: -88px;
  }
  @media (max-width: 640px) {
    .hero-feature {
      left: 12px;
      right: 12px;
      bottom: 12px;
      max-width: none;
    }
    .hero-feature.is-photo {
      position: relative;
      left: auto;
      right: auto;
      bottom: auto;
      margin-top: 16px;
    }
  }
  .hero-stat {
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(6px);
  }
  .hero-stat.is-accent {
    background: linear-gradient(135deg, #c6112f 0%, #8e0d27 100%);
    border-color: transparent;
    box-shadow: 0 20px 40px rgba(198, 17, 47, 0.3);
  }
</style>
