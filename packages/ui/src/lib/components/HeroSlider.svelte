<script lang="ts">
  import Icon from './Icon.svelte';

  type Slide = {
    src: string;
    small?: string;
    w?: number;
    h?: number;
    alt: string;
    caption?: string;
  };

  let {
    slides = [] as Slide[],
    fallbackCaption = '',
    interval = 5500,
    ratio = '4/3',
    class: klass = ''
  }: {
    slides?: Slide[];
    /** Used for any slide without its own caption. */
    fallbackCaption?: string;
    interval?: number;
    ratio?: string;
    class?: string;
  } = $props();

  let index = $state(0);
  let paused = $state(false);
  let reduced = $state(false);

  const count = $derived(slides.length);

  const go = (n: number) => {
    index = (n + count) % count;
  };

  $effect(() => {
    reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  $effect(() => {
    // Auto-advance, unless the viewer is interacting or prefers less motion.
    if (paused || reduced || count < 2) return;
    const id = setInterval(() => (index = (index + 1) % count), interval);
    return () => clearInterval(id);
  });

  function onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') go(index - 1);
    if (event.key === 'ArrowRight') go(index + 1);
  }
</script>

<!-- Frames keep their own proportions: the photo is contained, never cropped, and a
     blurred copy of it fills the rest of the frame so the slider stays one size. -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<!-- Hover/focus only pauses the auto-advance; every control below is a real button. -->
<div
  class={`hero-slider ${klass}`}
  style={`--slider-ratio: ${ratio.replace('/', ' / ')};`}
  role="group"
  aria-roledescription="carousel"
  aria-label="Moments from KSTAR Rap Competition 2026"
  onmouseenter={() => (paused = true)}
  onmouseleave={() => (paused = false)}
  onfocusin={() => (paused = true)}
  onfocusout={() => (paused = false)}
>
  <div class="slider-frame">
    {#each slides as slide, i}
      <figure
        class="slide"
        class:is-active={i === index}
        aria-hidden={i === index ? undefined : 'true'}
        aria-roledescription="slide"
        aria-label={`${i + 1} of ${count}`}
      >
        <img src={slide.src} alt="" aria-hidden="true" class="slide-wash" />
        <img
          src={slide.src}
          srcset={slide.small ? `${slide.small} 800w, ${slide.src} 1400w` : undefined}
          sizes="(max-width: 992px) 92vw, 44vw"
          width={slide.w}
          height={slide.h}
          alt={slide.alt}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchpriority={i === 0 ? 'high' : 'auto'}
          decoding="async"
          class="slide-img"
        />
      </figure>
    {/each}

    {#if count > 1}
      <button
        type="button"
        class="slider-nav is-prev"
        aria-label="Previous photo"
        onclick={() => go(index - 1)}
        onkeydown={onKey}
      >
        <Icon name="arrow" size={18} class="rotate-180" />
      </button>
      <button
        type="button"
        class="slider-nav is-next"
        aria-label="Next photo"
        onclick={() => go(index + 1)}
        onkeydown={onKey}
      >
        <Icon name="arrow" size={18} />
      </button>
    {/if}
  </div>

  {#key index}
    <p class="slide-caption" aria-live="polite">
      {slides[index]?.caption ?? fallbackCaption}
    </p>
  {/key}

  {#if count > 1}
    <div class="slider-dots" role="tablist" aria-label="Choose a photo">
      {#each slides as slide, i}
        <button
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={`Photo ${i + 1}`}
          class="dot"
          class:is-active={i === index}
          onclick={() => go(i)}
          onkeydown={onKey}
        ></button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .hero-slider {
    width: 100%;
  }

  .hero-slider:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 6px;
    border-radius: var(--radius-4xl);
  }

  .slider-frame {
    position: relative;
    aspect-ratio: var(--slider-ratio, 4 / 3);
    overflow: hidden;
    border-radius: var(--radius-4xl);
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #050c22;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
  }

  .slide {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.55s ease,
      visibility 0.55s ease;
  }

  .slide.is-active {
    opacity: 1;
    visibility: visible;
  }

  /* Blurred, scaled copy behind the photo — fills the frame without cropping it. */
  .slide-wash {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: blur(28px) saturate(1.1) brightness(0.55);
    transform: scale(1.15);
  }

  .slide-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .slider-nav {
    position: absolute;
    top: 50%;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    transform: translateY(-50%);
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(5, 12, 34, 0.55);
    color: #fff;
    backdrop-filter: blur(8px);
    transition: all 0.35s ease;
  }

  .slider-nav:hover {
    background: var(--primary);
    border-color: var(--primary);
  }

  .is-prev {
    left: 14px;
  }
  .is-next {
    right: 14px;
  }

  .slide-caption {
    margin-top: 14px;
    animation: caption-in 0.55s ease both;
    min-height: 3.2em;
    font-size: 0.9375rem;
    line-height: 1.6;
    color: var(--muted);
  }

  .slider-dots {
    display: flex;
    gap: 8px;
    margin-top: 10px;
  }

  .dot {
    width: 26px;
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.22);
    transition: all 0.35s ease;
  }

  .dot.is-active {
    width: 42px;
    background: var(--primary);
  }

  @keyframes caption-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide {
      transition: none;
    }
    .slide-caption {
      animation: none;
    }
  }
</style>
