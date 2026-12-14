<script lang="ts">
  let {
    title = '',
    description = '',
    url = '',
    image = '',
    imageAlt = '',
    type = 'website',
    siteName = 'Kstar International',
    origin = 'https://kstar.co.tz'
  }: {
    title?: string;
    description?: string;
    /** Path or absolute URL of this page — used for canonical and og:url. */
    url?: string;
    /** Path or absolute URL of a 1200x630 share image. */
    image?: string;
    imageAlt?: string;
    type?: string;
    siteName?: string;
    origin?: string;
  } = $props();

  const abs = (v: string) => (v && v.startsWith('/') ? `${origin}${v}` : v);
  const pageUrl = $derived(abs(url));
  const imageUrl = $derived(abs(image));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if pageUrl}<link rel="canonical" href={pageUrl} />{/if}
  <meta property="og:type" content={type} />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  {#if pageUrl}<meta property="og:url" content={pageUrl} />{/if}
  {#if imageUrl}
    <meta property="og:image" content={imageUrl} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    {#if imageAlt}<meta property="og:image:alt" content={imageAlt} />{/if}
    <meta name="twitter:image" content={imageUrl} />
  {/if}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</svelte:head>
