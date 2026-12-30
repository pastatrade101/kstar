<script lang="ts">
  import { Reveal } from '@kstar/ui';
  import { events } from '@kstar/content';

  const e = events.rap2026;
  const photos = e.images.update;

  /** The two Kstar has captioned lead the band; the rest run as a supporting row. */
  const featured = photos.filter((p) => 'caption' in p && p.caption);
  const rest = photos.filter((p) => !('caption' in p) || !p.caption);
</script>

<!-- Photographs from the competition itself. Copy and captions: packages/content/src/events.ts -->
<section
  class="on-dark relative overflow-hidden bg-band py-14 md:py-20"
  aria-labelledby="update-title"
>
  <div class="container-k relative">
    <Reveal>
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="p-title !text-gold">{e.recap.eyebrow}</span>
          <h2 id="update-title" class="headline-md text-white">{e.recap.title}</h2>
        </div>
        <p class="text-lg">{e.recap.text}</p>
      </div>
    </Reveal>

    <div class="mt-10 grid gap-6 lg:grid-cols-12">
      {#each featured as photo, i}
        <Reveal delay={i * 120} class={i === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}>
          <figure class="update-card h-full">
            <img
              src={photo.small}
              srcset={`${photo.small} 800w, ${photo.src} 1400w`}
              sizes="(max-width: 1024px) 92vw, {i === 0 ? '55vw' : '40vw'}"
              width={photo.w}
              height={photo.h}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              class="update-img"
            />
            <figcaption class="update-caption">{photo.caption}</figcaption>
          </figure>
        </Reveal>
      {/each}
    </div>

    {#if rest.length}
      <div class="mt-6 grid items-start gap-6 sm:grid-cols-3">
        {#each rest as photo, i}
          <Reveal delay={i * 100}>
            <figure class="update-card">
              <img
                src={photo.small}
                srcset={`${photo.small} 800w, ${photo.src} 1400w`}
                sizes="(max-width: 640px) 92vw, 30vw"
                width={photo.w}
                height={photo.h}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                class="update-img update-tile"
              />
              <figcaption class="update-caption is-general">{e.recap.generalCaption}</figcaption>
            </figure>
          </Reveal>
        {/each}
      </div>
    {/if}
  </div>
</section>

<style>
  .update-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--radius-2xl);
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
  }

  .update-img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .update-card:hover .update-img {
    transform: scale(1.03);
  }

  /* Frames keep their own proportions — nothing is cropped, so no heads are cut.
     The row runs ragged at the bottom by design. */
  .update-tile {
    height: auto;
  }

  .update-caption.is-general {
    font-size: 0.8125rem;
    opacity: 0.75;
  }

  .update-caption {
    padding: 18px 22px 22px;
    font-size: 0.9375rem;
    line-height: 1.65;
    color: var(--muted);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
</style>
